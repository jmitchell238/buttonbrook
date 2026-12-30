/** The world and everything that can happen to it. The view shows what these calls report. */
import {
  BASKET_SIZE,
  BIG_CATCH,
  dollStart,
  FLOOR_BOTTOM,
  NEAR_MISS,
  boxAt,
  boxOf,
  defOf,
  distToBox,
  isDoll,
  isInside,
  isVisible,
  posOf,
  rootOf,
  sceneOf,
  sizeOf,
  touchBox,
  type Pt,
} from './geometry';
import { COOKING, DEFAULT_COOKING, PARTS } from './registry';
import { MAX_RULES_PER_ACTION, findRule, isQuiet } from './rules';
import type { Content, DollLook, DollSlot, GameEvent, Inst, Parts, Place, RuleDef, SceneDef, Time, World } from './types';

export const UNDO_STEPS = 20;
export const MAX_LOOSE = 150;
export const MAX_SEWN = 24;
export const MAKE_LIMIT = 3;
/** Seconds until a quality has worn off, unless a rule says it stays. */
const FADE = 15;
/** What a quality shows when a thing gets it, and for how long. Nothing goes on puffing by itself. */
const SHOWS: Record<string, [effect: string, seconds: number]> = { warm: ['steam', 6], wet: ['drips', 2], soapy: ['bubbles', 2], messy: ['crumbs', 2], glowing: ['sparkle', 2], musical: ['notes', 2] };
const SEAT_REACH = 140;

export function newWorld(content: Content): World {
  return { nextUid: 1, things: {}, visited: [], packs: {}, scene: content.baseScenes[0] ?? '', time: 'day' };
}

type Snapshot = Record<number, Inst>;

export class Game {
  private history: Snapshot[] = [];
  private events: GameEvent[] = [];
  private rulesLeft = MAX_RULES_PER_ACTION;
  /** Counts changes, so the save knows there is something to write. */
  revision = 0;

  constructor(
    readonly content: Content,
    public world: World,
    private random: () => number = Math.random,
  ) {}

  /* ------------------------------------------------------------ reading */

  readonly maxLoose = MAX_LOOSE;
  /** The first place on the map: where things go when their own place is put away. */
  get homeScene(): string {
    return this.content.baseScenes[0] ?? '';
  }
  partsOf(inst: Inst): Parts {
    return defOf(this.content, inst)?.parts ?? {};
  }
  size(inst: Inst): [number, number] {
    return sizeOf(this.content, inst);
  }
  /** False for a thing whose set is not loaded (or is gone): it waits, unseen and untouched, until it is. */
  known(inst: Inst): boolean {
    return isDoll(inst) || !!this.content.items[inst.def];
  }
  get(uid: number): Inst | undefined {
    return this.world.things[uid];
  }
  all(): Inst[] {
    return Object.values(this.world.things);
  }
  inScene(scene: string): Inst[] {
    return this.all().filter((i) => sceneOf(this.world, i) === scene);
  }
  pos(inst: Inst): Pt {
    return posOf(this.content, this.world, inst);
  }
  visible(inst: Inst): boolean {
    return this.known(inst) && isVisible(this.content, this.world, inst);
  }
  isFixed(inst: Inst): boolean {
    return !!defOf(this.content, inst)?.parts.fixed;
  }
  childrenOf(uid: number): Inst[] {
    return this.all().filter((i) => 'of' in i.at && i.at.of === uid);
  }
  basket(): (Inst | undefined)[] {
    const slots: (Inst | undefined)[] = new Array(BASKET_SIZE).fill(undefined);
    for (const i of this.all()) if (i.at.k === 'basket') slots[i.at.slot] = i;
    return slots;
  }
  mendingBox(): Inst[] {
    return this.all().filter((i) => i.at.k === 'box');
  }
  dolls(): Inst[] {
    return this.all().filter(isDoll);
  }
  looseCount(scene: string): number {
    return this.inScene(scene).filter((i) => !this.isFixed(i)).length;
  }
  has(pack: string): boolean {
    return this.world.packs[pack] === 'got';
  }
  /** Scenes on the town map: only places the player has. */
  places(): SceneDef[] {
    const ids = [...this.content.baseScenes];
    for (const p of Object.values(this.content.packs)) if (this.has(p.id)) ids.push(...p.scenes);
    return ids.map((id) => this.content.scenes[id]).filter((s): s is SceneDef => !!s);
  }
  /** Item sets the player has, for the item drawer. */
  ownedSets(): string[] {
    const sets = new Set<string>();
    for (const id of this.content.baseScenes) for (const s of this.content.scenes[id]?.sets ?? []) sets.add(s);
    for (const p of Object.values(this.content.packs)) if (this.has(p.id)) for (const s of p.sets) sets.add(s);
    // A set only a pack brings is not the player's until the pack is.
    for (const p of Object.values(this.content.packs)) if (!this.has(p.id)) for (const s of p.sets) sets.delete(s);
    return [...sets];
  }

  /** Larger is nearer the front. */
  depth(inst: Inst): number {
    const root = rootOf(this.world, inst);
    const base = root.at.k === 'scene' ? root.at.y : 0;
    // A rug lies under everything that stands, but over the room behind it.
    if (root.at.k === 'scene' && this.content.items[root.def]?.parts.flat) return -5 + base / 10_000 + (inst.uid % 1000) / 1_000_000;
    let n = 0;
    let cur: Inst | undefined = inst;
    while (cur && cur.uid !== root.uid && n < 50) {
      n++;
      cur = 'of' in cur.at ? this.world.things[cur.at.of] : undefined;
    }
    return base * 100 + n * 10 + (inst.uid % 1000) / 1000;
  }

  /** Where a thing held here would come to rest: for its shadow. */
  groundUnder(scene: string, uid: number, x: number, y: number): number {
    const self = this.world.things[uid];
    const under = self && this.surfaceAt(scene, { x, y }, NEAR_MISS, NEAR_MISS, new Set(this.all().filter((i) => isInside(this.world, i, uid)).map((i) => i.uid)));
    return under ? under.y : Math.max(900, Math.min(FLOOR_BOTTOM, y));
  }

  /** The front-most thing under a finger. Things that can be carried win over furniture. */
  pickAt(scene: string, x: number, y: number, skip: ReadonlySet<number> = new Set()): Inst | undefined {
    let best: Inst | undefined;
    let bestKey: [number, number, number] = [-1, -1, -Infinity];
    for (const i of this.inScene(scene)) {
      if (skip.has(i.uid) || !this.visible(i)) continue;
      const box = boxOf(this.content, this.world, i);
      if (distToBox({ x, y }, touchBox(box)) > 0) continue;
      const key: [number, number, number] = [this.isFixed(i) ? 0 : 1, distToBox({ x, y }, box) === 0 ? 1 : 0, this.depth(i)];
      const d = key[0] - bestKey[0] || key[1] - bestKey[1] || key[2] - bestKey[2];
      if (d > 0) {
        best = i;
        bestKey = key;
      }
    }
    return best;
  }

  /* ------------------------------------------------------------ making things */

  add(def: string, at: Place, extra: Partial<Inst> = {}): Inst {
    const set = this.content.items[def]?.set;
    const inst: Inst = { uid: this.world.nextUid++, def, at, ...(set ? { set } : {}), ...extra };
    if (inst.look) inst.uses = this.setsOfLook(inst.look);
    const source = this.content.items[def]?.parts.source;
    if (source && inst.left === undefined) inst.left = source.max;
    this.world.things[inst.uid] = inst;
    return inst;
  }

  /** Has everything this scene is made of been loaded? */
  ready(id: string): boolean {
    return this.content.loaded.includes(`scene:${id}`) && this.content.scenes[id]!.sets.every((s) => this.content.loaded.includes(s));
  }

  private setsOfLook(look: DollLook): string[] {
    const p = this.content.pieces;
    const worn = [p.head[look.head], p.hair[look.hair], p.face[look.face], p.outfit[look.outfit], p.shoes[look.shoes], p.hat[look.hat], ...look.extras.map((e) => p.extra[e])];
    return [...new Set(worn.map((x) => x?.set ?? '').filter((s) => s && s !== 'dolls'))];
  }

  /** Make the things a scene starts with, the first time it is visited. */
  ensureScene(id: string): void {
    const scene = this.content.scenes[id];
    if (!scene || this.world.visited.includes(id) || !this.ready(id)) return;
    this.world.visited.push(id);
    const before = this.world.nextUid;
    const order = [...scene.place].sort((a, b) => Number(!!this.content.items[b.item]?.parts.fixed) - Number(!!this.content.items[a.item]?.parts.fixed));
    for (const p of order) {
      const def = this.content.items[p.item];
      if (!def) continue;
      let at: Place = { k: 'scene', scene: id, x: p.x, y: p.y };
      if (!def.parts.fixed) {
        const under = this.surfaceAt(id, { x: p.x, y: p.y }, 0, 30, new Set());
        if (under) at = { k: 'on', of: under.of.uid, dx: p.x - this.pos(under.of).x, dy: under.y - this.pos(under.of).y };
      }
      const start = p.state && p.state !== 'base' ? (p.state === 'open' ? { open: true } : p.state === def.parts.toggle?.on ? { on: true } : { art: p.state }) : undefined;
      const inst = this.add(p.item, at, { home: { ...at }, homeScene: id, ...start, ...(start ? { start } : {}) });
      (p.has ?? []).forEach((childId, n) => {
        const child = this.content.items[childId];
        if (!child) return;
        const slots = def.parts.container?.slots ?? [];
        const where: Place = n < slots.length ? { k: 'slot', of: inst.uid, slot: n } : { k: 'on', of: inst.uid, dx: (n - (p.has!.length - 1) / 2) * 60, dy: -def.size[1] };
        this.add(childId, where, { home: { ...where }, homeScene: id });
      });
    }
    let n = 0;
    for (const entry of scene.dolls) {
      const person = typeof entry === 'string' ? entry : entry.id;
      if (this.all().some((i) => isDoll(i) && i.look?.name === this.person(person).name && i.born === undefined)) continue;
      const at: Place = { k: 'scene', scene: id, ...(typeof entry === 'string' ? dollStart(n, scene.width) : { x: entry.x, y: entry.y }) };
      this.add('doll', at, { home: { ...at }, homeScene: id, look: this.person(person) });
      n++;
    }
    // Things that arrive with a new scene are not something undo should take away.
    for (const snap of this.history) for (let uid = before; uid < this.world.nextUid; uid++) if (this.world.things[uid]) snap[uid] = clone(this.world.things[uid]!);
    this.revision++;
  }

  person(id: string): DollLook {
    const found = this.content.people[id];
    if (found) return { ...found };
    const name = id.charAt(0).toUpperCase() + id.slice(1);
    return { ...defaultLook(this.content), name };
  }

  /* ------------------------------------------------------------ actions */

  private begin(): void {
    this.events = [];
    this.rulesLeft = MAX_RULES_PER_ACTION;
  }
  remember(): void {
    this.history.push(clone(this.world.things));
    if (this.history.length > UNDO_STEPS) this.history.shift();
    this.revision++;
  }
  private finish(): GameEvent[] {
    const out = this.events;
    this.events = [];
    return out;
  }
  emit(e: GameEvent): void {
    this.events.push(e);
  }
  sound(id: string): void {
    this.emit({ type: 'sound', id });
  }
  effect(id: string, inst: Inst, dy = 0): void {
    if (id === 'steam' && !this.steams(inst)) return;
    const scene = sceneOf(this.world, inst);
    if (!scene) return;
    const p = this.pos(inst);
    this.emit({ type: 'effect', id, x: p.x, y: p.y - sizeOf(this.content, inst)[1] / 2 + dy, scene });
  }

  canUndo(): boolean {
    return this.history.length > 0;
  }

  undo(): boolean {
    const snap = this.history.pop();
    if (!snap) return false;
    this.world.things = snap;
    this.revision++;
    return true;
  }

  /** Let go of a thing with its bottom centre at x, y. */
  drop(uid: number, scene: string, x: number, y: number): GameEvent[] {
    const inst = this.world.things[uid];
    const def = this.content.scenes[scene];
    if (!inst || !def || this.isFixed(inst)) return [];
    this.begin();
    this.remember();
    this.land(inst, def, { x, y });
    return this.finish();
  }

  private candidates(scene: string, self: Inst): Inst[] {
    return this.inScene(scene)
      .filter((i) => !isInside(this.world, i, self.uid) && this.visible(i))
      .sort((a, b) => this.depth(b) - this.depth(a));
  }

  private surfaceAt(scene: string, p: Pt, above: number, side: number, skip: ReadonlySet<number>): { of: Inst; x: number; y: number } | undefined {
    let best: { of: Inst; x: number; y: number } | undefined;
    for (const of of Object.values(this.world.things)) {
      if (skip.has(of.uid)) continue;
      const surfaces = defOf(this.content, of)?.parts.surface;
      if (!surfaces || sceneOf(this.world, of) !== scene || !this.visible(of)) continue;
      const o = this.pos(of);
      for (const [x1, x2, sy] of surfaces) {
        const y = o.y + sy;
        if (p.x < o.x + x1 - side || p.x > o.x + x2 + side) continue;
        // The surface is below the thing, or only just above it (a near miss).
        if (y < p.y - Math.max(above, side)) continue;
        if (above === 0 && Math.abs(y - p.y) > side) continue;
        if (!best || y < best.y) best = { of, x: Math.max(o.x + x1, Math.min(o.x + x2, p.x)), y };
      }
    }
    return best;
  }

  private restOn(inst: Inst, under: { of: Inst; x: number; y: number }): void {
    const o = this.pos(under.of);
    inst.at = { k: 'on', of: under.of.uid, dx: under.x - o.x, dy: under.y - o.y };
  }

  /** The free place nearest to `near`, or the first free one. */
  private freeSlot(holder: Inst, except?: number, near?: Pt): number {
    const slots = defOf(this.content, holder)?.parts.container?.slots ?? [];
    const used = new Set(this.childrenOf(holder.uid).filter((c) => c.at.k === 'slot' && c.uid !== except).map((c) => (c.at as { slot: number }).slot));
    const o = near && this.pos(holder);
    const far = ([x, y]: readonly number[]): number => (near && o ? Math.hypot(near.x - o.x - x!, near.y - o.y - y!) : 0);
    let best = -1;
    slots.forEach((s, i) => {
      if (!used.has(i) && (best < 0 || far(s) < far(slots[best]!))) best = i;
    });
    return best;
  }

  private accepts(holder: Inst, item: Inst): boolean {
    const c = defOf(this.content, holder)?.parts.container;
    if (!c) return false;
    if (isDoll(item)) return !!c.accepts?.includes('doll');
    const tags = this.content.items[item.def]?.tags ?? [];
    if (c.accepts && !c.accepts.some((t) => tags.includes(t) || t === item.def)) return false;
    // Nothing big goes into something small.
    const [w, h] = sizeOf(this.content, item);
    const [hw, hh] = sizeOf(this.content, holder);
    return w * h <= hw * hh;
  }

  private land(inst: Inst, scene: SceneDef, p: Pt): void {
    const [, h] = sizeOf(this.content, inst);
    const mid: Pt = { x: p.x, y: p.y - h / 2 };
    // Lift it out first, so it cannot be its own target.
    inst.at = { k: 'scene', scene: scene.id, x: p.x, y: p.y };
    delete inst.cook;
    const near = this.candidates(scene.id, inst);
    const aimedAt = (o: Inst): boolean => {
      const b = touchBox(boxAt(this.content, o, this.pos(o)));
      return distToBox(mid, b) === 0 || distToBox(p, b) === 0;
    };
    const aimed = near.filter((o) => aimedAt(o));
    const done = (): void => {
      this.sound(defOf(this.content, inst)?.parts.bounce ? 'boing' : defOf(this.content, inst)?.parts.weight === 'heavy' ? 'thud' : isDoll(inst) ? 'cloth' : 'drop');
      this.emit({ type: 'landed', uid: inst.uid });
      this.afterLanding(inst, scene.id);
    };

    // Clothes dropped anywhere on a doll go on.
    if (this.content.items[inst.def]?.parts.dress) {
      const wearer = near
        .filter((o) => isDoll(o))
        .map((o) => {
          const b = boxAt(this.content, o, this.pos(o));
          return { o, d: Math.min(distToBox(mid, b), distToBox(p, b)), across: Math.abs(this.pos(o).x - p.x) };
        })
        .filter((c) => c.d <= NEAR_MISS)
        .sort((a, b) => a.d - b.d || a.across - b.across)[0]?.o;
      if (wearer && this.dress(wearer, inst, scene.id)) return;
    }

    // 1. A rule or a container aimed at directly.
    for (const target of aimed) {
      const def = defOf(this.content, target);
      const rule = findRule(this.content, 'drop', inst, target);
      if (rule) {
        const was = inst.def;
        const applied = this.apply(rule, inst, target);
        if (applied === 'gone') return;
        // A thing the rule left as it was still goes into what it was dropped on.
        const held = inst.def === was && this.world.things[target.uid] && def && def === defOf(this.content, target);
        if (held && PARTS.some((k) => def.parts[k.key] && k.aim?.(this, inst, target, def.parts[k.key]))) return done();
        break;
      }
      if (def?.tags.includes('sewing') && isDoll(inst)) this.emit({ type: 'sew', uid: inst.uid });
      if (def && PARTS.some((k) => def.parts[k.key] && k.aim?.(this, inst, target, def.parts[k.key]))) return done();
    }

    if (!isDoll(inst)) {
      // 3. A doll: head, face or hand.
      const dolls = near
        .filter((o) => isDoll(o))
        .map((o) => {
          const b = boxAt(this.content, o, this.pos(o));
          return { o, d: Math.min(distToBox(mid, b), distToBox(p, b)), across: Math.abs(this.pos(o).x - p.x) };
        })
        .filter((c) => c.d <= NEAR_MISS)
        .sort((a, b) => a.d - b.d || a.across - b.across);
      const doll = dolls[0]?.o;
      if (doll) {
        const r = this.giveToDoll(doll, inst, mid, scene);
        if (r === 'gone') return;
        if (r) return done();
      }
    } else {
      // 4. A seat.
      let seat: { of: Inst; n: number; d: number } | undefined;
      for (const o of near) {
        (defOf(this.content, o)?.parts.seat ?? []).forEach((s, n) => {
          if (this.childrenOf(o.uid).some((c) => c.uid !== inst.uid && c.at.k === 'seat' && c.at.seat === n)) return;
          const op = this.pos(o);
          const d = Math.hypot(p.x - (op.x + s.x), mid.y - (op.y + s.y));
          const d2 = Math.hypot(p.x - (op.x + s.x), p.y - (op.y + s.y));
          const best = Math.min(d, d2);
          if (best <= SEAT_REACH && (!seat || best < seat.d)) seat = { of: o, n, d: best };
        });
      }
      // Anywhere on a big bed or bench will do.
      if (!seat) {
        for (const o of near) {
          if (!this.isBig(o) || !this.onPicture(o, mid, p)) continue;
          const op = this.pos(o);
          (this.partsOf(o).seat ?? []).forEach((s, n) => {
            if (this.childrenOf(o.uid).some((c) => c.uid !== inst.uid && c.at.k === 'seat' && c.at.seat === n)) return;
            const d = Math.hypot(p.x - (op.x + s.x), mid.y - (op.y + s.y));
            if (!seat || d < seat.d) seat = { of: o, n, d };
          });
          if (seat) break;
        }
      }
      if (seat) {
        inst.at = { k: 'seat', of: seat.of.uid, seat: seat.n };
        this.emit({ type: 'react', uid: inst.uid, face: 'happy' });
        return done();
      }
    }

    // A wall board keeps wall things just where they are let go.
    const pinned = !!defOf(this.content, inst)?.tags.some((t) => t === 'wall' || t === 'hanging');
    if (pinned && scene.board?.some(([x1, y1, x2, y2]) => [mid, p].some((q) => q.x >= x1 && q.x <= x2 && q.y >= y1 && q.y <= y2))) {
      inst.at = { k: 'scene', scene: scene.id, x: p.x, y: Math.max(h, p.y) };
      return done();
    }

    // 5. A surface.
    const skip = new Set(this.all().filter((i) => isInside(this.world, i, inst.uid)).map((i) => i.uid));
    const under = this.surfaceAt(scene.id, p, NEAR_MISS, NEAR_MISS, skip);
    if (under) {
      this.restOn(inst, under);
      return done();
    }

    // Low on the front of a big tub or bed still counts: into it, or on top of it.
    if (!isDoll(inst)) {
      for (const o of near) {
        if (!this.isBig(o) || !this.onPicture(o, mid, p)) continue;
        if (this.putIn(o, inst)) return done();
        if (this.partsOf(o).surface && this.putOnTop(o, inst)) return done();
      }
    }

    // 6. The floor.
    const hangs = !!defOf(this.content, inst)?.tags.some((t) => t === 'wall' || t === 'hanging');
    const [w] = sizeOf(this.content, inst);
    const x = Math.max(Math.min(w / 2, 80), Math.min(scene.width - Math.min(w / 2, 80), p.x));
    const y = hangs && p.y < 880 ? Math.max(h, p.y) : Math.max(900, Math.min(FLOOR_BOTTOM, p.y));
    inst.at = { k: 'scene', scene: scene.id, x, y };
    done();
  }

  private isBig(o: Inst): boolean {
    const parts = this.partsOf(o);
    return !!(parts.container || parts.seat) && this.size(o)[0] >= BIG_CATCH;
  }

  private onPicture(o: Inst, mid: Pt, p: Pt): boolean {
    const b = boxAt(this.content, o, this.pos(o));
    return distToBox(mid, b) === 0 || distToBox(p, b) === 0;
  }

  isQuiet(inst: Inst): boolean {
    return isQuiet(this.content, inst);
  }

  putIn(holder: Inst, item: Inst): boolean {
    if (!this.accepts(holder, item)) return false;
    const slot = this.freeSlot(holder, item.uid, this.pos(item));
    if (slot < 0) return false;
    if (defOf(this.content, holder)?.parts.container?.opens && !holder.open) holder.open = true;
    item.at = { k: 'slot', of: holder.uid, slot };
    return true;
  }

  putOnTop(holder: Inst, item: Inst): boolean {
    if (isDoll(item)) return false;
    const def = defOf(this.content, holder)!;
    const surface = def.parts.surface?.[0];
    const p = this.pos(item);
    const h = this.pos(holder);
    const dx = surface ? Math.max(surface[0], Math.min(surface[1], p.x - h.x)) : 0;
    item.at = { k: 'on', of: holder.uid, dx, dy: surface ? surface[2] : -def.size[1] * 0.85 };
    return true;
  }

  /** The item that is this piece of clothing, the one of the same color if there is one. */
  private clothing(kind: string, piece: string, color: string): string | undefined {
    const all = Object.values(this.content.items).filter((i) => i.parts.dress?.kind === kind && i.parts.dress.piece === piece);
    return (all.find((i) => this.content.colors.outfit[i.parts.dress!.color ?? -1] === color) ?? all[0])?.id;
  }

  /**
   * Put a piece of clothing on a doll. What it replaces becomes its own item beside them when some item is that piece:
   * the dropped thing turns into it (and turns back on reset). Otherwise the dropped thing is used up.
   * False when there is nothing to do: the piece is not loaded, or is already on.
   */
  private dress(doll: Inst, item: Inst, scene: string): boolean {
    const { kind, piece, color } = this.content.items[item.def]!.parts.dress!;
    const found = this.content.pieces[kind]?.[piece];
    const look = doll.look;
    if (!found || !look || look.fig) return false;
    const tint = kind !== 'outfit' ? look.outfitColor : (this.content.colors.outfit[color ?? -1] ?? found.color ?? look.outfitColor);
    const next: DollLook = { ...look, extras: [...look.extras], outfitColor: tint };
    let off: string[];
    if (kind === 'extra') {
      if (look.extras.includes(piece)) return false;
      const group = found.wear ?? piece;
      off = look.extras.filter((e) => (this.content.pieces.extra[e]?.wear ?? e) === group);
      next.extras = [...look.extras.filter((e) => !off.includes(e)), piece];
    } else {
      if (look[kind] === piece && look.outfitColor === tint) return false;
      off = look[kind] && look[kind] !== piece ? [look[kind]] : [];
      next[kind] = piece;
    }
    const old = off.map((o) => this.clothing(kind, o, look.outfitColor)).filter((id): id is string => !!id);
    doll.look = next;
    doll.uses = this.setsOfLook(next);
    const beside = this.beside(doll, scene);
    const first = old.shift();
    if (first) {
      this.release(item, scene, this.pos(item));
      item.was ??= item.def;
      item.def = first;
      item.set = this.content.items[first]!.set;
      delete item.q;
      delete item.art;
      delete item.open;
      delete item.on;
      item.at = beside;
      this.settle(item, scene);
      this.emit({ type: 'made', uid: item.uid });
    } else this.useUp(item);
    for (const id of old) {
      const extra = this.add(id, this.beside(doll, scene), { born: 'made', homeScene: scene });
      this.settle(extra, scene);
      this.emit({ type: 'made', uid: extra.uid });
    }
    this.sound('cloth');
    this.effect('sparkle', doll);
    this.emit({ type: 'react', uid: doll.uid, face: 'happy' });
    return true;
  }

  private worn(doll: Inst, at: DollSlot): Inst | undefined {
    return this.childrenOf(doll.uid).find((c) => c.at.k === 'doll' && c.at.at === at);
  }

  private giveToDoll(doll: Inst, item: Inst, mid: Pt, scene: SceneDef): boolean | 'gone' {
    const def = defOf(this.content, item);
    if (!def || (doll.look?.fig && !def.parts.food)) return false;
    const p = this.pos(doll);
    const s = doll.look?.size ?? 1;
    const atHead = mid.y < p.y - 200 * s;
    const wear = def.parts.wear;
    if ((def.parts.food || def.parts.drink) && atHead) {
      this.eat(doll, item);
      return 'gone';
    }
    let slot: DollSlot | undefined;
    if (wear && wear !== 'hand') slot = wear;
    else {
      const first: DollSlot = mid.x < p.x ? 'handL' : 'handR';
      const second: DollSlot = first === 'handL' ? 'handR' : 'handL';
      slot = !this.worn(doll, first) ? first : !this.worn(doll, second) ? second : undefined;
    }
    if (!slot) return false;
    const old = this.worn(doll, slot);
    if (old && old.uid !== item.uid) {
      // Swap: the old one is set down beside the doll.
      old.at = { k: 'scene', scene: scene.id, x: Math.max(60, Math.min(scene.width - 60, p.x + (slot === 'handL' ? -150 : 150))), y: Math.max(900, Math.min(FLOOR_BOTTOM, p.y + 40)) };
      if (doll.at.k !== 'scene') {
        const under = this.surfaceAt(scene.id, this.pos(old), NEAR_MISS, NEAR_MISS, new Set([old.uid]));
        if (under) this.restOn(old, under);
      }
    }
    item.at = { k: 'doll', of: doll.uid, at: slot };
    this.emit({ type: 'react', uid: doll.uid, face: wear ? 'giggle' : 'happy' });
    if (wear) this.effect('sparkle', item);
    return true;
  }

  private eat(doll: Inst, item: Inst): void {
    const def = this.content.items[item.def]!;
    this.emit({ type: 'react', uid: doll.uid, face: 'eat' });
    const y = -this.sizeOfDoll(doll) * 0.68;
    if (def.parts.drink && !def.parts.food) {
      this.sound('sip');
      this.effect('hearts', doll, y / 2);
      // A drink is not used up: it goes into a free hand.
      const slot = (['handR', 'handL'] as const).find((h) => !this.worn(doll, h) || this.worn(doll, h) === item);
      if (slot) item.at = { k: 'doll', of: doll.uid, at: slot };
      else this.useUp(item);
      return;
    }
    this.sound('munch');
    this.effect('crumbs', doll, y / 2);
    const bites = (item.bites ?? def.parts.food!.bites) - 1;
    if (bites > 0) {
      item.bites = bites;
      const slot = (['handR', 'handL'] as const).find((h) => !this.worn(doll, h) || this.worn(doll, h) === item);
      item.at = slot ? { k: 'doll', of: doll.uid, at: slot } : { ...(doll.at as Extract<Place, { k: 'scene' }>) };
      if (!slot && doll.at.k !== 'scene') this.useUp(item);
      return;
    }
    this.useUp(item);
  }

  private sizeOfDoll(doll: Inst): number {
    return sizeOf(this.content, doll)[1];
  }

  /** Move a thing that has been taken off or out, keeping the one-place rule. */
  private toFloor(inst: Inst, scene: string, x: number, y: number): void {
    const width = this.content.scenes[scene]?.width ?? 2000;
    inst.at = { k: 'scene', scene, x: Math.max(60, Math.min(width - 60, x)), y: Math.max(900, Math.min(FLOOR_BOTTOM, y)) };
  }

  /** Used up or eaten: it goes back to where it started. */
  private useUp(inst: Inst): void {
    if (isDoll(inst)) return;
    const scene = sceneOf(this.world, inst) ?? this.world.scene;
    const here = this.pos(inst);
    // Whatever was on it or in it stays behind.
    this.release(inst, scene, here);
    delete inst.q;
    delete inst.cook;
    delete inst.bites;
    delete inst.open;
    delete inst.on;
    delete inst.art;
    Object.assign(inst, inst.start);
    if (inst.was) {
      inst.def = inst.was;
      inst.set = this.content.items[inst.was]?.set ?? inst.set;
      delete inst.was;
    }
    if (inst.born === 'source') {
      const from = inst.from !== undefined ? this.world.things[inst.from] : undefined;
      if (from) from.left = (from.left ?? 0) + 1;
    }
    if (inst.home) {
      this.goHome(inst);
      this.emit({ type: 'returned', uid: inst.uid });
    } else {
      delete this.world.things[inst.uid];
      this.emit({ type: 'removed', uid: inst.uid });
    }
  }

  private release(inst: Inst, scene: string, here: Pt): void {
    this.childrenOf(inst.uid).forEach((c, n) => this.toFloor(c, scene, here.x + (n - 1) * 90, 1040 + n * 12));
  }

  private goHome(inst: Inst): void {
    const home = inst.home!;
    const scene = inst.homeScene ?? this.homeScene;
    const fallback = (): void => this.toFloor(inst, scene, 400 + this.random() * 800, 1000 + this.random() * 120);
    if (home.k === 'scene') {
      inst.at = { ...home };
      return;
    }
    if (home.k === 'basket' || home.k === 'box') return fallback();
    const holder = this.world.things[home.of];
    if (!holder || isInside(this.world, holder, inst.uid)) return fallback();
    if (home.k === 'slot') {
      const taken = this.childrenOf(holder.uid).some((c) => c.uid !== inst.uid && c.at.k === 'slot' && c.at.slot === home.slot);
      const slot = taken ? this.freeSlot(holder, inst.uid) : home.slot;
      if (slot < 0) return fallback();
      inst.at = { k: 'slot', of: holder.uid, slot };
      return;
    }
    if (home.k === 'seat' && this.childrenOf(holder.uid).some((c) => c.uid !== inst.uid && c.at.k === 'seat' && c.at.seat === home.seat)) return fallback();
    inst.at = { ...home };
  }

  /* ------------------------------------------------------------ qualities and rules */

  /** Seconds each thing has left to steam, drip and so on. Never saved: a game always opens quiet. */
  private showing = new Map<number, Record<string, number>>();

  /** Hot food and drink steam; dolls, toys, cloth, cookies and furniture never do. */
  steams(inst: Inst): boolean {
    const def = isDoll(inst) ? undefined : this.content.items[inst.def];
    if (!def || /cookie|biscuit|gingerbread/i.test(def.id)) return false;
    if (def.tags.some((t) => ['toy', 'fabric', 'clothing', 'furniture', 'soft'].includes(t))) return false;
    return !!(def.parts.food || def.parts.drink) || def.tags.some((t) => ['food', 'drink', 'cup', 'cocoa'].includes(t));
  }

  /** Let a thing show a quality for its few seconds. */
  puff(inst: Inst, quality: string): void {
    const shows = SHOWS[quality];
    if (!shows || isDoll(inst) || (quality === 'warm' && !this.steams(inst))) return;
    const now = this.showing.get(inst.uid) ?? {};
    now[quality] = shows[1];
    this.showing.set(inst.uid, now);
  }

  /** The effects coming off a thing right now. */
  effectsOn(inst: Inst): string[] {
    if (isDoll(inst)) return [];
    const out = inst.cook ? ['steam'] : [];
    for (const quality of Object.keys(this.showing.get(inst.uid) ?? {})) {
      // Food in a doll's hand never drips.
      if (quality === 'wet' && inst.at.k === 'doll' && this.content.items[inst.def]?.parts.food) continue;
      const id = SHOWS[quality]![0];
      if (inst.q?.[quality] && !out.includes(id)) out.push(id);
    }
    return out;
  }

  private settleDown(seconds: number): void {
    for (const [uid, now] of this.showing) {
      for (const quality of Object.keys(now)) if ((now[quality]! -= seconds) <= 0) delete now[quality];
      if (!Object.keys(now).length) this.showing.delete(uid);
    }
  }

  /** Whether two things' pictures overlap, or one is inside the other. */
  touching(a: Inst, b: Inst): boolean {
    if (isInside(this.world, a, b.uid) || isInside(this.world, b, a.uid)) return true;
    const x = boxAt(this.content, a, this.pos(a));
    const y = boxAt(this.content, b, this.pos(b));
    return x.l < y.r && y.l < x.r && x.t < y.b && y.t < x.b;
  }

  /** `spread`: passed on by being touched, which shows nothing. */
  setQuality(inst: Inst, quality: string, to: number, spread = false): void {
    if (to >= 1 && !spread) this.puff(inst, quality);
    const q = (inst.q ??= {});
    if (to > 0) q[quality] = Math.min(1, to);
    else delete q[quality];
    // Water and warmth undo each other.
    if (to > 0 && quality === 'warm') delete q.cold;
    if (to > 0 && quality === 'cold') delete q.warm;
    if (!Object.keys(q).length) delete inst.q;
  }

  private apply(rule: RuleDef, item: Inst, on: Inst | undefined): 'gone' | 'stays' {
    if (this.rulesLeft <= 0) return 'stays';
    this.rulesLeft--;
    const scene = sceneOf(this.world, item) ?? (on && sceneOf(this.world, on)) ?? this.world.scene;
    const consumes = new Set(rule.then.filter((t) => t.consume).map((t) => t.consume!));
    // When both are used up the new thing is left where the target was.
    const onTurns = consumes.has('on') && !!on && !isDoll(on) && (!consumes.has('item') || !this.isFixed(on));
    const transform: 'item' | 'on' | null = rule.then.some((t) => t.make) ? (onTurns ? 'on' : consumes.has('item') ? 'item' : null) : null;
    const pick = (w: 'item' | 'on'): Inst | undefined => (w === 'item' ? item : on);
    const changed: Inst[] = [];
    let gone = false;
    for (const t of rule.then) {
      if (t.make && this.content.items[t.make]) {
        const target = transform ? pick(transform) : undefined;
        if (target) {
          this.release(target, scene, this.pos(target));
          target.was ??= target.def;
          target.def = t.make;
          target.set = this.content.items[t.make]!.set;
          delete target.q;
          delete target.bites;
          const source = this.content.items[t.make]!.parts.source;
          if (source) target.left = source.max;
          changed.push(target);
          this.emit({ type: 'made', uid: target.uid });
        } else if (this.inScene(scene).filter((i) => i.def === t.make).length >= (t.max ?? MAKE_LIMIT)) {
          // Enough of those about: the fuss without another one.
          if (!rule.then.some((x) => x.effect)) this.effect('sparkle', on ?? item);
        } else if (this.looseCount(scene) < MAX_LOOSE) {
          const p = this.pos(on ?? item);
          const made = this.add(t.make, { k: 'scene', scene, x: p.x + 90, y: Math.max(900, Math.min(FLOOR_BOTTOM, p.y)) }, { born: 'made', homeScene: scene });
          const under = this.surfaceAt(scene, { x: p.x + 90, y: (on ? p.y - sizeOf(this.content, on)[1] : p.y) - 1 }, NEAR_MISS, NEAR_MISS, new Set([made.uid]));
          if (under) this.restOn(made, under);
          changed.push(made);
          this.emit({ type: 'made', uid: made.uid });
        }
      } else if (t.set && t.quality) {
        const target = pick(t.set);
        if (target) {
          this.setQuality(target, t.quality, Number(t.to ?? 1));
          if (t.stays) target.kept = [...new Set([...(target.kept ?? []), t.quality])];
          changed.push(target);
        }
      } else if (t.state) {
        const target = pick(t.state);
        const to = String(t.to);
        if (target) {
          if (to === 'open' || to === 'closed') target.open = to === 'open';
          else if (to === 'on' || to === 'off' || to === this.partsOf(target).toggle?.on) target.on = to !== 'off';
          else if (to === 'base') {
            delete target.art;
            delete target.on;
            delete target.open;
          } else target.art = to;
        }
      } else if (t.react && t.all) {
        for (const d of this.inScene(scene)) if (isDoll(d)) this.emit({ type: 'react', uid: d.uid, face: t.react });
      } else if (t.react) {
        const doll = on && isDoll(on) ? on : isDoll(item) ? item : this.inScene(scene).find((d) => isDoll(d) && Math.abs(this.pos(d).x - this.pos(item).x) < 400);
        if (doll) this.emit({ type: 'react', uid: doll.uid, face: t.react });
      } else if (t.sound) this.sound(t.sound);
      else if (t.effect) this.effect(t.effect, on ?? item);
    }
    for (const w of ['item', 'on'] as const) {
      if (!consumes.has(w) || transform === w) continue;
      const target = pick(w);
      if (!target || isDoll(target) || this.isFixed(target)) continue;
      this.useUp(target);
      if (w === 'item') gone = true;
    }
    // What changed may set off more, up to the limit.
    for (const c of changed) if (this.world.things[c.uid] && this.rulesLeft > 0) this.nearRules(c, scene);
    return gone || !this.world.things[item.uid] ? 'gone' : 'stays';
  }

  private nearRules(inst: Inst, scene: string): void {
    const p = this.pos(inst);
    for (const other of this.inScene(scene)) {
      if (this.rulesLeft <= 0) return;
      if (other.uid === inst.uid || !this.visible(other) || !this.world.things[inst.uid]) continue;
      const o = this.pos(other);
      if (Math.hypot(o.x - p.x, o.y - p.y) > 160) continue;
      const rule = findRule(this.content, 'near', inst, other);
      if (rule) {
        this.apply(rule, inst, other);
        return;
      }
    }
  }

  private afterLanding(inst: Inst, scene: string): void {
    this.nearRules(inst, scene);
  }

  private cooking(appliance: Inst) {
    return COOKING[this.partsOf(appliance).cook ?? ''] ?? DEFAULT_COOKING;
  }

  startCooking(item: Inst, appliance: Inst): void {
    const rule = findRule(this.content, 'cook', item, appliance);
    const style = this.cooking(appliance);
    item.cook = { left: style.seconds, rule: rule?.id ?? '', by: appliance.uid };
    this.sound(style.start);
  }

  /* ------------------------------------------------------------ taps */

  tap(uid: number): GameEvent[] {
    const inst = this.world.things[uid];
    if (!inst) return [];
    this.begin();
    const scene = sceneOf(this.world, inst);
    this.emit({ type: 'wobble', uid });
    // Food or drink in a doll's hand: tapping it, or the doll, is a mouthful.
    const edible = (i: Inst): boolean => !!(this.partsOf(i).food || this.partsOf(i).drink);
    const holder = isDoll(inst) ? inst : inst.at.k === 'doll' ? this.world.things[inst.at.of] : undefined;
    const bite = isDoll(inst) ? this.childrenOf(uid).find((c) => c.at.k === 'doll' && c.at.at.startsWith('hand') && edible(c)) : holder && edible(inst) ? inst : undefined;
    if (holder && bite && !holder.look?.fig) {
      this.remember();
      this.eat(holder, bite);
      return this.finish();
    }
    if (isDoll(inst)) {
      this.emit({ type: 'react', uid, face: 'giggle' });
      this.sound('giggle');
      return this.finish();
    }
    const def = this.content.items[inst.def];
    if (!def || !scene) return this.finish();
    const parts = def.parts;
    const rule = findRule(this.content, 'tap', inst);
    let acted = false;
    if (rule) {
      this.remember();
      this.apply(rule, inst, undefined);
      acted = true;
    } else acted = PARTS.some((k) => !!parts[k.key] && !!k.tap?.(this, inst, parts[k.key], scene));
    if (parts.tap?.effect) this.effect(parts.tap.effect, inst);
    if (!acted) this.sound(parts.tap?.sound ?? 'pop');
    return this.finish();
  }

  beside(inst: Inst, scene: string): Place {
    const p = this.pos(inst);
    const width = this.content.scenes[scene]?.width ?? 2000;
    const side = p.x > width / 2 ? -1 : 1;
    return { k: 'scene', scene, x: Math.max(60, Math.min(width - 60, p.x + side * (sizeOf(this.content, inst)[0] / 2 + 60 + this.random() * 60))), y: Math.max(900, Math.min(FLOOR_BOTTOM, p.y + 60)) };
  }

  /** Put something just given out where it can be seen: beside its source, with nothing drawn over it. */
  inFront(made: Inst, source: Inst, scene: string): void {
    const width = this.content.scenes[scene]?.width ?? 2000;
    const from = this.pos(source);
    const [sw] = sizeOf(this.content, source);
    const toward = from.x > width / 2 ? -1 : 1;
    const hidden = (): boolean => {
      const mine = boxAt(this.content, made, this.pos(made));
      return this.inScene(scene).some((o) => {
        if (o.uid === made.uid || !this.visible(o)) return false;
        const b = boxAt(this.content, o, this.pos(o));
        // Two given-out things never land on top of each other, or only one could be picked up.
        if (o.born && o.at.k !== 'doll' && Math.abs(b.l + b.r - mine.l - mine.r) / 2 < (mine.r - mine.l) * 0.7 && Math.abs(b.b - mine.b) < 50) return true;
        if (this.depth(o) <= this.depth(made)) return false;
        return mine.l < b.r && b.l < mine.r && mine.t < b.b && b.t < mine.b;
      });
    };
    const xs = [70, 150, 230, 320].flatMap((d) => [toward * (sw / 2 + d), -toward * (sw / 2 + d)]).map((d) => Math.max(60, Math.min(width - 60, from.x + d)));
    // First along whatever the source stands on, then on the floor in front.
    const under = source.at.k === 'on' ? this.world.things[source.at.of] : undefined;
    if (under) {
      const o = this.pos(under);
      for (const [x1, x2, sy] of this.partsOf(under).surface ?? []) {
        if (Math.abs(o.y + sy - from.y) > 30) continue;
        for (const x of xs.filter((v) => v >= o.x + x1 && v <= o.x + x2)) {
          made.at = { k: 'on', of: under.uid, dx: x - o.x, dy: sy };
          if (!hidden()) return;
        }
      }
    }
    const front = Math.max(960, Math.min(FLOOR_BOTTOM, rootOf(this.world, source).at.k === 'scene' ? (rootOf(this.world, source).at as { y: number }).y + 60 : from.y + 60));
    for (const y of [front, Math.min(FLOOR_BOTTOM, front + 70), FLOOR_BOTTOM]) {
      for (const x of xs) {
        made.at = { k: 'scene', scene, x, y };
        if (!hidden()) return;
      }
    }
    made.at = { k: 'scene', scene, x: xs[0]!, y: FLOOR_BOTTOM };
  }

  settle(inst: Inst, scene: string): void {
    if (inst.at.k !== 'scene') return;
    const under = this.surfaceAt(scene, { x: inst.at.x, y: inst.at.y - 200 }, NEAR_MISS, 30, new Set([inst.uid]));
    if (under && under.y > inst.at.y - 320) this.restOn(inst, under);
  }

  /* ------------------------------------------------------------ basket, drawer, box */

  toBasket(uid: number, wanted?: number): boolean {
    const inst = this.world.things[uid];
    if (!inst || this.isFixed(inst)) return false;
    const slots = this.basket();
    let slot = wanted !== undefined && wanted >= 0 && wanted < BASKET_SIZE && (!slots[wanted] || slots[wanted] === inst) ? wanted : slots.findIndex((s) => !s);
    if (slot < 0) return false;
    this.remember();
    delete inst.cook;
    inst.at = { k: 'basket', slot };
    return true;
  }

  /** A new one from the shelf, put down at x, y. */
  takeFromDrawer(item: string, scene: string, x: number, y: number): { uid: number; events: GameEvent[] } | null {
    const def = this.content.items[item];
    const s = this.content.scenes[scene];
    if (!def || !s || def.parts.fixed || this.looseCount(scene) >= MAX_LOOSE) return null;
    this.begin();
    this.remember();
    const inst = this.add(item, { k: 'scene', scene, x, y }, { born: 'drawer', homeScene: scene });
    this.land(inst, s, { x, y });
    return { uid: inst.uid, events: this.finish() };
  }

  /** Put a thing from the shelf back on the shelf. Only things that came from it can go. */
  putAway(uid: number): GameEvent[] {
    const inst = this.world.things[uid];
    if (!inst || (inst.born !== 'drawer' && inst.born !== 'made' && inst.born !== 'source')) return [];
    this.begin();
    this.remember();
    this.useUp(inst);
    this.sound('pop');
    return this.finish();
  }

  /* ------------------------------------------------------------ dolls */

  sewnCount(): number {
    return this.all().filter((i) => i.born === 'sewn').length;
  }

  /** Make a new doll, or change one. Returns its uid, or null when the shelf of dolls is full. */
  sew(look: DollLook, uid?: number, scene = this.world.scene): number | null {
    const old = uid !== undefined ? this.world.things[uid] : undefined;
    if (old && isDoll(old)) {
      this.remember();
      old.look = { ...look };
      old.uses = this.setsOfLook(look);
      return old.uid;
    }
    if (this.sewnCount() >= MAX_SEWN) return null;
    const s = this.content.scenes[scene];
    if (!s) return null;
    this.remember();
    const inst = this.add('doll', { k: 'scene', scene, x: this.roomiest(scene, s.width), y: 1040 + this.random() * 80 }, { born: 'sewn', homeScene: scene, look: { ...look } });
    return inst.uid;
  }

  /** The stretch of floor furthest from any other doll, so new ones do not pile up. */
  private roomiest(scene: string, width: number): number {
    const others = this.inScene(scene).filter(isDoll).map((d) => this.pos(d).x);
    let best = width / 2;
    let room = -1;
    for (let x = 200; x <= width - 200; x += 100) {
      const gap = Math.min(10_000, ...others.map((o) => Math.abs(o - x))) + this.random() * 40;
      if (gap > room) {
        room = gap;
        best = x;
      }
    }
    return best;
  }

  /* ------------------------------------------------------------ time, cooking, fading */

  setTime(time: Time): void {
    this.world.time = time;
    this.revision++;
  }
  cycleTime(): Time {
    const next: Record<Time, Time> = { day: 'dusk', dusk: 'night', night: 'day' };
    this.setTime(next[this.world.time]);
    return this.world.time;
  }

  /** Called several times a second while playing. */
  tick(seconds: number): GameEvent[] {
    this.begin();
    this.settleDown(seconds);
    for (const inst of this.all()) {
      if (inst.q) {
        for (const [name, v] of Object.entries(inst.q)) if (!inst.kept?.includes(name)) this.setQuality(inst, name, v - seconds / FADE);
        if (!inst.q) this.revision++;
      }
      const parts = this.partsOf(inst);
      for (const k of PARTS) if (k.tick && parts[k.key]) k.tick(this, inst, parts[k.key], seconds);
      if (inst.cook) {
        const by = this.world.things[inst.cook.by];
        if (!by || !('of' in inst.at) || inst.at.of !== by.uid) {
          delete inst.cook;
          continue;
        }
        if (!this.known(by) || !this.known(inst)) continue;
        inst.cook.left -= seconds;
        if (inst.cook.left > 0) continue;
        const rule = this.content.rules.find((r) => r.id === inst.cook!.rule);
        const style = this.cooking(by);
        delete inst.cook;
        this.rulesLeft = MAX_RULES_PER_ACTION;
        if (rule) this.apply(rule, inst, by);
        else this.setQuality(inst, style.quality, 1);
        const still = this.world.things[inst.uid];
        if (still) this.puff(still, 'warm');
        if (this.partsOf(by).container?.opens) by.open = true;
        this.sound(style.done);
        if (still) this.effect(style.effect, still);
        this.revision++;
      }
    }
    return this.finish();
  }

  /* ------------------------------------------------------------ putting a scene back */

  /** Put a scene back as it began. Dolls a child made stay; the basket is left alone. */
  resetScene(scene: string): GameEvent[] {
    if (!this.content.scenes[scene]) return [];
    this.begin();
    this.remember();
    const inBasket = (i: Inst): boolean => rootOf(this.world, i).at.k === 'basket';
    const belongs: Inst[] = [];
    const leaving: Inst[] = [];
    for (const i of this.all()) {
      const here = sceneOf(this.world, i) === scene;
      if (i.homeScene === scene && i.home && !inBasket(i)) belongs.push(i);
      else if (here && i.born !== 'sewn' && i.born !== undefined) leaving.push(i);
      else if (here && i.homeScene !== scene && i.home) belongs.push(i);
    }
    for (const i of leaving) {
      // Anything resting on it is set down first.
      this.release(i, scene, this.pos(i));
      const from = i.from !== undefined ? this.world.things[i.from] : undefined;
      if (i.born === 'source' && from) from.left = (from.left ?? 0) + 1;
      delete this.world.things[i.uid];
      this.emit({ type: 'removed', uid: i.uid });
    }
    // Take them all out before putting any back, so no slot or seat looks taken.
    for (const i of belongs) {
      i.at = { k: 'box' };
      delete i.q;
      delete i.cook;
      delete i.bites;
      delete i.open;
      delete i.on;
      delete i.art;
      Object.assign(i, i.start);
      if (i.was) {
        i.def = i.was;
        delete i.was;
      }
    }
    for (const i of belongs) this.goHome(i);
    for (const i of this.all()) if (sceneOf(this.world, i) === scene && i.born === 'sewn') delete i.q;
    this.sound('rustle');
    return this.finish();
  }

  /* ------------------------------------------------------------ packs */

  getPack(id: string): boolean {
    if (!this.content.packs[id]) return false;
    this.world.packs[id] = 'got';
    this.revision++;
    return true;
  }

  /** Put a pack's places away. Nothing is lost: it is all there when the pack is got again. */
  putAwayPack(id: string): boolean {
    const pack = this.content.packs[id];
    if (!pack || !this.has(id)) return false;
    this.world.packs[id] = 'away';
    const mine = new Set(this.content.packPeople[id] ?? []);
    const home = this.homeScene;
    this.ensureScene(home);
    // The player's own dolls come home rather than waiting out of reach.
    let n = 0;
    for (const d of this.dolls()) {
      const scene = sceneOf(this.world, d);
      if (!scene || !pack.scenes.includes(scene)) continue;
      if (d.born === undefined && [...mine].some((m) => this.content.people[m]?.name === d.look?.name)) continue;
      this.toFloor(d, home, 300 + (n % 10) * 180, 1060 + (n++ % 3) * 40);
    }
    if (pack.scenes.includes(this.world.scene)) this.world.scene = home;
    // Undo must not bring back the places that were put away.
    this.history = [];
    this.revision++;
    return true;
  }
}

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v)) as T;
}

/** The plainest doll the pieces allow. */
export function defaultLook(content: Content): DollLook {
  const first = (k: keyof Content['pieces']): string => {
    const list = Object.values(content.pieces[k]).filter((p) => !p.pack);
    return list[0]?.id ?? '';
  };
  return {
    name: 'Doll',
    size: 0.78,
    skin: first('skin'),
    skinColor: content.colors.skin[0] ?? '#f0c7a0',
    head: first('head'),
    hair: first('hair'),
    hairColor: content.colors.hair[0] ?? '#4b2f2a',
    face: first('face'),
    outfit: first('outfit'),
    outfitColor: content.colors.outfit[0] ?? '#6fa8b8',
    shoes: first('shoes'),
    hat: '',
    extras: [],
  };
}
