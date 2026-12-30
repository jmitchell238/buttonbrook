/** Play: one place, its things and dolls, the basket, the item shelf, the undo bird and up to four fingers. */
import Phaser from 'phaser';
import { BASKET_SIZE, isDoll, isLying, openingScroll, rootOf, sceneOf, sizeOf } from '../../sim/geometry';
import type { Game } from '../../sim/game';
import type { GameEvent, Inst, ItemDef, SceneDef, Time } from '../../sim/types';
import { ALWAYS_SETS, hex } from '../art';
import { h, holdable, svgIcon, virtualGrid, type VirtualList } from '../dom';
import { Fx } from '../fx';
import { MOTIONS } from '../motions';
import { ThingView, type Sway } from '../things';
import { Screen } from './screen';

const MAX_FINGERS = 4;
const MOVE = 10;
/** At this zoom a 100-unit thing is still a 44 pixel touch. */
const MIN_ZOOM = 0.44;
const HELD_DEPTH = 1e7;
/** Seconds things keep bobbing after a touch or on coming in. */
const LIVELY = 6;

interface Finger {
  id: number;
  sx: number;
  sy: number;
  x: number;
  y: number;
  moved: boolean;
  /** The thing under the finger when it went down. */
  uid?: number;
  basket?: number;
  item?: string;
  holding?: Held;
  pan?: { x: number; y: number };
}

/** A thing in the air: itself and everything that travels with it. */
interface Held {
  uid: number;
  parts: { view: ThingView; dx: number; dy: number; order: number }[];
  /** From the finger to the thing's bottom centre, in units. */
  ox: number;
  oy: number;
  ghost?: boolean;
}

type Selection = { uid: number; basket?: boolean } | { item: string };

function blend(a: number, b: number, t: number): number {
  const ch = (s: number): number => Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * t) << s;
  return ch(16) | ch(8) | ch(0);
}

export class PlayScene extends Screen {
  private sim!: Game;
  private def!: SceneDef;
  private views = new Map<number, ThingView>();
  private fingers = new Map<number, Finger>();
  private fx!: Fx;
  private zoom = 1;
  private scrollX = 0;
  private scrollY = 0;
  private velocity = 0;
  private viewW = 1;
  private viewH = 1;
  private placed = false;
  private tiles: Phaser.GameObjects.Image[] = [];
  private oldTiles: Phaser.GameObjects.Image[] = [];
  private fade = 1;
  private plain?: Phaser.GameObjects.Graphics;
  private glows: Phaser.GameObjects.Image[] = [];
  private shownTime: Time = 'day';
  private lightFrom: Time = 'day';
  private marker!: Phaser.GameObjects.Image;
  private selection: Selection | null = null;
  private handMode = false;
  private clock = 0;
  /** Seconds of idle movement left: bobbing and rocking settle when nobody is playing. */
  private lively = 0;
  private sinceTick = 0;
  private sincePuff = 0;
  private extraSets = new Set<string>();
  private loading: Promise<void> = Promise.resolve();
  private ready = false;
  private basketEl!: HTMLElement;
  private drawerEl!: HTMLElement;
  private drawerGrid?: VirtualList;
  private drawerItems: ItemDef[] = [];
  private basketKey = '';
  private moreUp!: HTMLButtonElement;
  private moreDown!: HTMLButtonElement;
  private panTo: number | null = null;
  private ghostUid = -1;

  constructor() {
    super('play');
  }

  create(data: { scene?: string }): void {
    this.setup('play');
    this.sim = this.app.game!;
    this.views = new Map();
    this.fingers = new Map();
    this.tiles = [];
    this.oldTiles = [];
    this.glows = [];
    this.extraSets = new Set();
    this.selection = null;
    this.handMode = false;
    this.basketKey = '';
    this.placed = false;
    this.ready = false;
    this.velocity = 0;
    const id = data.scene && this.sim.content.scenes[data.scene] ? data.scene : this.sim.world.scene;
    this.def = this.sim.content.scenes[id]!;
    this.sim.world.scene = id;
    this.sim.revision++;
    this.shownTime = this.lightFrom = this.sim.world.time;
    this.fade = 1;
    this.fx = new Fx(this, this.app.calm);
    this.marker = this.add.image(0, 0, 'fx-star').setVisible(false).setDepth(9.5e6).setTint(0xe8ae4a);
    this.buildHud();
    this.panTo = null;
    const arrow = (dir: 'up' | 'down', label: string): HTMLButtonElement => {
      const b = this.button('go', label, () => void (this.panTo = dir === 'up' ? 0 : 1200 - this.viewH), `panhint ${dir}`);
      b.dataset.id = `pan-${dir}`;
      b.hidden = true;
      this.root.append(b);
      return b;
    };
    this.moreUp = arrow('up', 'See higher');
    this.moreDown = arrow('down', 'See lower');
    this.input.enabled = false;
    this.wire();
    void this.busy(async () => {
      await this.app.art.loadScene(id);
      await this.app.art.loadSets(this.sets());
      this.sim.ensureScene(id);
      await this.refreshTextures();
    }).then((ok) => {
      if (!ok) return;
      this.ready = true;
      this.lively = LIVELY;
      this.showBackdrop(false);
      this.layout();
      this.syncViews();
      this.drawBasket();
      this.root.dataset.ready = '1';
      this.app.prefetch();
    });
    this.cleanup(() => {
      if (this.placed) this.app.looks.set(this.def.id, { x: this.scrollX + this.viewW / 2, bottom: this.scrollY + this.viewH });
      for (const v of this.views.values()) v.destroy();
      this.views.clear();
    });
  }

  /* ------------------------------------------------------------ loading */

  private sets(): string[] {
    const sets = new Set<string>([...ALWAYS_SETS.filter((s) => this.app.art.art.setData[s]), ...this.def.sets, ...this.extraSets]);
    for (const i of this.sim.all()) {
      if (!i.set) continue;
      const where = rootOf(this.sim.world, i).at;
      if (where.k === 'basket' || (where.k === 'scene' && where.scene === this.def.id)) sets.add(i.set);
    }
    for (const d of this.sim.dolls()) {
      const where = rootOf(this.sim.world, d).at;
      if (where.k === 'basket' || (where.k === 'scene' && where.scene === this.def.id)) for (const s of d.uses ?? []) sets.add(s);
    }
    return [...sets];
  }

  private tileFiles(time: Time): { key: string; file: string; x: number; w: number }[] {
    return (this.app.art.art.backdrops[this.def.id]?.[time] ?? []).map((t, n) => ({ ...t, key: `bg:${this.def.id}:${time}:${n}` }));
  }

  private refreshTextures(): Promise<void> {
    const run = async (): Promise<void> => {
      if (!this.alive) return;
      const keep = this.tileFiles(this.sim.world.time);
      // Tiles still fading out stay until they have gone.
      if (this.fade < 1) keep.push(...this.tileFiles(this.lightFrom));
      await this.app.art.useSets(this.sets(), keep);
    };
    this.loading = this.loading.then(run, run);
    return this.loading;
  }

  private showBackdrop(fadeIn: boolean): void {
    const time = this.sim.world.time;
    this.plain?.destroy();
    this.plain = undefined;
    for (const t of this.oldTiles) t.destroy();
    this.oldTiles = this.tiles;
    this.tiles = this.tileFiles(time).map((t) => this.add.image(t.x, 0, t.key).setOrigin(0, 0).setDisplaySize(t.w, 1200).setDepth(-10).setAlpha(fadeIn ? 0 : 1));
    if (!this.tiles.length) {
      const g = (this.plain = this.add.graphics().setDepth(-11));
      const [wall, floor] = time === 'day' ? [0xf6e3c5, 0xcf9a6b] : time === 'dusk' ? [0xdcae9c, 0xa87460] : [0x5a548a, 0x57445e];
      g.fillStyle(wall).fillRect(0, 0, this.def.width, 880).fillStyle(floor).fillRect(0, 880, this.def.width, 320);
    }
    this.fade = fadeIn && !this.app.calm ? 0 : 1;
    if (this.fade === 1) this.dropOldTiles();
  }

  private dropOldTiles(): void {
    for (const t of this.tiles) t.setAlpha(1);
    for (const t of this.oldTiles) {
      const key = t.texture.key;
      t.destroy();
      if (!this.tiles.some((n) => n.texture.key === key)) this.app.art.dropTexture(key);
    }
    this.oldTiles = [];
  }

  private changeTime(): void {
    if (!this.ready) return;
    this.lightFrom = this.shownTime;
    this.sim.cycleTime();
    const time = this.sim.world.time;
    this.app.audio.play(time === 'night' ? 'lullaby' : 'chime');
    this.shownTime = time;
    void this.busy(async () => {
      await this.app.art.useSets(this.sets(), [...this.tileFiles(this.lightFrom), ...this.tileFiles(time)]);
    }).then((ok) => ok && this.showBackdrop(true));
    this.updateTimeButton();
  }

  /* ------------------------------------------------------------ buttons */

  private buildHud(): void {
    const map = this.button('map', 'Town map', () => this.app.show('map'));
    const bird = h('button', { type: 'button', class: 'btn bird', 'aria-label': 'Undo. Hold to put this place back as it began', 'data-id': 'undo' });
    this.setIcon(bird, 'undo');
    holdable(bird, 1000, () => this.askReset(), () => this.undo());
    const drawer = this.button('drawer', 'Item shelf', () => this.toggleDrawer());
    const time = this.button(this.sim.world.time, 'Day, evening or night', () => this.changeTime(), 'time');
    time.dataset.id = 'time';
    const hand = this.button('hand', 'Tap to pick up, tap to put down', () => this.setHandMode(!this.handMode), 'hand');
    hand.setAttribute('aria-pressed', 'false');
    const sound = this.button(this.app.audio.muted ? 'sound_off' : 'sound_on', 'Sound', () => {
      this.app.audio.setMuted(!this.app.audio.muted);
      this.setIcon(sound, this.app.audio.muted ? 'sound_off' : 'sound_on');
      sound.setAttribute('aria-pressed', String(!this.app.audio.muted));
    });
    sound.dataset.id = 'sound';
    sound.setAttribute('aria-pressed', String(!this.app.audio.muted));
    const top = h('div', { class: 'hud top' }, map, h('span', { class: 'gap' }), bird, drawer, time, hand, sound);

    this.basketEl = h('div', { class: 'basket', 'data-drop': 'basket', role: 'group', 'aria-label': 'Basket' });
    for (let i = 0; i < BASKET_SIZE; i++) this.basketEl.append(h('button', { type: 'button', class: 'slot', 'data-drop': 'basket', 'data-slot': i, 'aria-label': `Basket space ${i + 1}, empty` }));
    this.basketEl.addEventListener('pointerdown', (e) => this.basketDown(e));
    this.drawerEl = h('div', { class: 'drawer', 'data-drop': 'drawer', hidden: true });
    const bottom = h('div', { class: 'bottom' }, this.drawerEl, this.basketEl);
    this.root.append(top, bottom);
  }

  private updateTimeButton(): void {
    const el = this.root.querySelector<HTMLElement>('.btn.time');
    if (el) this.setIcon(el, this.sim.world.time);
  }

  private setHandMode(on: boolean): void {
    this.handMode = on;
    this.select(null);
    this.root.querySelector('.btn.hand')?.setAttribute('aria-pressed', String(on));
    this.root.classList.toggle('hand-mode', on);
  }

  private undo(): void {
    if (!this.ready) return;
    this.cancelFingers();
    this.select(null);
    if (this.sim.undo()) {
      this.app.audio.play('undo');
      void this.afterChange([]);
    } else this.app.audio.play('no');
  }

  private askReset(): void {
    if (!this.ready) return;
    this.cancelFingers();
    const close = (): void => ask.remove();
    const yes = this.button('check', 'Yes, put this place back as it began', () => {
      close();
      const events = this.sim.resetScene(this.def.id);
      void this.afterChange(events);
      this.fx.burst('sparkle', this.scrollX + this.viewW / 2, this.scrollY + this.viewH / 2);
    }, 'big yes');
    const no = this.button('cross', 'No, leave it', close, 'big no');
    const bird = h('div', { class: 'ask-picture' });
    bird.innerHTML = svgIcon('undo') + svgIcon('home');
    const ask = h('div', { class: 'overlay ask', role: 'dialog', 'aria-label': 'Put this place back as it began?' }, h('div', { class: 'card' }, bird, h('div', { class: 'row' }, yes, no)));
    this.root.append(ask);
  }

  /* ------------------------------------------------------------ basket */

  private drawBasket(): void {
    const slots = this.sim.basket();
    const held = new Set([...this.fingers.values()].map((f) => f.holding?.uid));
    const chosen = this.selection && 'uid' in this.selection ? this.selection.uid : undefined;
    const px = Math.max(36, (this.basketEl.firstElementChild as HTMLElement).clientWidth - 10);
    const key = slots.map((s) => (s ? `${s.uid}:${s.def}:${held.has(s.uid)}:${chosen === s.uid}:${s.look ? JSON.stringify(s.look) : ''}` : '')).join('|') + px;
    if (key === this.basketKey) return;
    this.basketKey = key;
    slots.forEach((inst, i) => {
      const el = this.basketEl.children[i] as HTMLElement;
      el.replaceChildren();
      el.classList.toggle('full', !!inst);
      el.classList.toggle('chosen', !!inst && chosen === inst.uid);
      el.setAttribute('aria-label', `Basket space ${i + 1}, ${inst ? this.nameOf(inst) : 'empty'}`);
      if (!inst || held.has(inst.uid)) return;
      el.append(inst.look ? this.app.art.portrait(inst.look, px) : this.app.art.picture(`item/${inst.def}/base`, px, inst.set ? [inst.set] : []));
    });
  }

  private nameOf(inst: Inst): string {
    return inst.look?.name ?? this.sim.content.items[inst.def]?.name ?? 'something';
  }

  private basketDown(e: PointerEvent): void {
    const el = (e.target as HTMLElement).closest<HTMLElement>('.slot');
    if (!el || !this.ready) return;
    e.preventDefault();
    const inst = this.sim.basket()[Number(el.dataset.slot)];
    this.fingers.set(e.pointerId, { id: e.pointerId, sx: e.clientX, sy: e.clientY, x: e.clientX, y: e.clientY, moved: false, basket: Number(el.dataset.slot), uid: inst?.uid });
  }

  /* ------------------------------------------------------------ the item shelf */

  private toggleDrawer(): void {
    if (!this.drawerEl.hidden) {
      this.drawerEl.hidden = true;
      this.drawerEl.replaceChildren();
      this.drawerGrid = undefined;
      this.extraSets.clear();
      this.select(null);
      this.layout();
      return;
    }
    this.drawerEl.hidden = false;
    this.app.audio.play('open');
    void this.busy(() => this.app.art.loadSets(this.sim.ownedSets())).then((ok) => {
      if (ok && !this.drawerEl.hidden) this.fillDrawer();
    });
  }

  private fillDrawer(): void {
    const owned = new Set(this.sim.ownedSets());
    const items = Object.values(this.sim.content.items).filter((i) => owned.has(i.set) && !i.parts.fixed);
    // Grouped by what they are, each group shown by one of its own pictures.
    const groups = new Map<string, ItemDef[]>();
    for (const i of items) {
      const tag = i.tags[0] ?? 'thing';
      (groups.get(tag) ?? groups.set(tag, []).get(tag)!).push(i);
    }
    const big = [...groups].sort((a, b) => b[1].length - a[1].length);
    const shown = big.slice(0, 16);
    const rest = big.slice(16).flatMap((g) => g[1]);
    if (rest.length) shown.push(['more', rest]);
    const cell = (): number => (window.innerHeight < 500 ? 68 : window.innerWidth < 700 ? 84 : 104);
    const grid = virtualGrid({
      direction: 'x',
      lanes: window.innerHeight < 500 ? 1 : 2,
      class: 'items',
      cell: () => [cell(), cell()],
      make: (i) => {
        const item = this.drawerItems[i]!;
        const b = h('button', { type: 'button', class: 'item', 'aria-label': item.name, 'data-item': item.id }, this.app.art.picture(`item/${item.id}/base`, cell() - 12, [item.set]));
        if (this.selection && 'item' in this.selection && this.selection.item === item.id) b.classList.add('chosen');
        return b;
      },
    });
    grid.el.addEventListener('pointerdown', (e) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('.item');
      if (el) this.fingers.set(e.pointerId, { id: e.pointerId, sx: e.clientX, sy: e.clientY, x: e.clientX, y: e.clientY, moved: false, item: el.dataset.item });
    });
    // Keyboard and screen readers choose with a click that no pointer made.
    grid.el.addEventListener('click', (e) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('.item');
      if (el && (e as MouseEvent).detail === 0) this.select({ item: el.dataset.item! });
    });
    this.drawerGrid = grid;
    const tabs = h('div', { class: 'tabs', role: 'tablist' });
    const show = (tag: string, list: ItemDef[], tab: HTMLElement): void => {
      for (const t of tabs.children) t.setAttribute('aria-selected', String(t === tab));
      this.drawerItems = list;
      grid.el.dataset.group = tag;
      grid.set(list.length);
    };
    for (const [tag, list] of shown) {
      const first = list[0]!;
      const tab = h('button', { type: 'button', class: 'tab', role: 'tab', 'aria-label': tag.replace(/_/g, ' '), onclick: () => show(tag, list, tab) }, this.app.art.picture(`item/${first.id}/base`, 40, [first.set]));
      tabs.append(tab);
    }
    this.drawerEl.replaceChildren(tabs, grid.el);
    if (shown.length) show(shown[0]![0], shown[0]![1], tabs.firstElementChild as HTMLElement);
    this.layout();
  }

  /* ------------------------------------------------------------ the view of the room */

  override layout(): void {
    if (!this.root || !this.basketEl) return;
    const W = this.app.width;
    const H = this.app.height;
    // The room sits above the basket, so nothing in play hides under the buttons.
    const strip = Math.max(0, H - this.basketEl.getBoundingClientRect().top);
    const avail = Math.max(100, H - strip);
    const centre = this.scrollX + this.viewW / 2;
    const fromBottom = this.scrollY + this.viewH;
    this.zoom = Math.max(avail / 1200, Math.min(MIN_ZOOM, avail / 500), W / this.def.width);
    // A wide screen may show a little bare felt at the sides rather than lose too much height.
    if (this.zoom * 1200 > avail * 1.5) this.zoom = Math.max(avail / 800, MIN_ZOOM);
    this.viewW = W / this.zoom;
    this.viewH = avail / this.zoom;
    if (!this.placed) {
      const last = this.app.looks.get(this.def.id);
      const dolls = this.sim.inScene(this.def.id).filter(isDoll).map((d) => this.sim.pos(d).x);
      this.scrollX = last ? last.x - this.viewW / 2 : openingScroll(dolls, this.viewW, this.def.width);
      this.scrollY = (last?.bottom ?? 1200) - this.viewH;
      this.placed = this.ready;
    } else {
      this.scrollX = centre - this.viewW / 2;
      this.scrollY = fromBottom - this.viewH;
    }
    this.clampScroll();
    this.basketKey = '';
  }

  private clampScroll(): void {
    const spare = this.def.width - this.viewW;
    this.scrollX = spare <= 0 ? spare / 2 : Math.max(0, Math.min(spare, this.scrollX));
    const up = 1200 - this.viewH;
    this.scrollY = up <= 0 ? up / 2 : Math.max(0, Math.min(up, this.scrollY));
  }

  private toWorld(x: number, y: number): { x: number; y: number } {
    return { x: this.scrollX + x / this.zoom, y: this.scrollY + y / this.zoom };
  }
  toScreen(x: number, y: number): { x: number; y: number } {
    return { x: (x - this.scrollX) * this.zoom, y: (y - this.scrollY) * this.zoom };
  }

  /* ------------------------------------------------------------ fingers */

  private wire(): void {
    const canvas = this.game.canvas;
    const down = (e: PointerEvent): void => this.canvasDown(e);
    canvas.addEventListener('pointerdown', down);
    this.cleanup(() => canvas.removeEventListener('pointerdown', down));
    this.listen('pointermove', (e) => this.move(e));
    this.listen('pointerup', (e) => this.up(e, false));
    this.listen('pointercancel', (e) => this.up(e, true));
    this.listen('keydown', (e) => {
      if (e.key === 'z' && (e.ctrlKey || e.metaKey)) this.undo();
      if (e.key === 'Escape') this.select(null);
    });
  }

  private heldUids(): Set<number> {
    const out = new Set<number>();
    for (const f of this.fingers.values()) for (const p of f.holding?.parts ?? []) out.add(p.view.inst.uid);
    return out;
  }

  private canvasDown(e: PointerEvent): void {
    if (!this.ready || e.button > 0) return;
    e.preventDefault();
    this.lively = LIVELY;
    this.velocity = 0;
    this.panTo = null;
    const w = this.toWorld(e.clientX, e.clientY);
    const inst = this.sim.pickAt(this.def.id, w.x, w.y, this.heldUids());
    this.fingers.set(e.pointerId, { id: e.pointerId, sx: e.clientX, sy: e.clientY, x: e.clientX, y: e.clientY, moved: false, uid: inst?.uid });
  }

  private move(e: PointerEvent): void {
    const f = this.fingers.get(e.pointerId);
    if (!f) return;
    const lastX = f.x;
    const lastY = f.y;
    f.x = e.clientX;
    f.y = e.clientY;
    if (!f.moved && Math.hypot(f.x - f.sx, f.y - f.sy) > MOVE) {
      f.moved = true;
      this.startDrag(f);
    }
    if (f.pan) {
      this.scrollX -= (f.x - lastX) / this.zoom;
      this.scrollY -= (f.y - lastY) / this.zoom;
      this.velocity = -(f.x - lastX) / this.zoom;
      this.clampScroll();
    }
  }

  private startDrag(f: Finger): void {
    const holding = [...this.fingers.values()].filter((o) => o.holding).length;
    const inst = f.uid !== undefined ? this.sim.get(f.uid) : undefined;
    this.select(null);
    if (f.item) {
      if (holding < MAX_FINGERS) f.holding = this.liftNew(f.item);
    } else if (inst && !this.sim.isFixed(inst) && !this.heldUids().has(inst.uid)) {
      if (holding < MAX_FINGERS) {
        f.holding = this.lift(inst, f);
        this.app.audio.play('pick');
      }
    } else if (f.basket === undefined && holding === 0) f.pan = { x: this.scrollX, y: this.scrollY };
  }

  /** Make the pictures for a thing and all it carries, and put them under the finger's control. */
  private lift(inst: Inst, f: Finger): Held {
    const fromBasket = f.basket !== undefined;
    const origin = this.sim.pos(inst);
    const family: { inst: Inst; order: number }[] = [{ inst, order: 0 }];
    for (let n = 0; n < family.length; n++) for (const c of this.sim.childrenOf(family[n]!.inst.uid)) if (this.sim.visible(c)) family.push({ inst: c, order: family[n]!.order + 1 });
    const start = this.toWorld(f.sx, f.sy);
    const [, height] = sizeOf(this.sim.content, inst);
    // Just above the finger, so it can be seen.
    let ox = 0;
    let oy = Math.min(height * 0.55, 150);
    if (!fromBasket) {
      const view = this.views.get(inst.uid);
      ox = (view?.x ?? origin.x) - start.x;
      oy = (view?.y ?? origin.y) - start.y - 20;
    }
    const parts = family.map(({ inst: i, order }) => {
      const p = this.sim.pos(i);
      const view = this.viewFor(i);
      const dx = p.x - origin.x;
      const dy = p.y - origin.y;
      if (fromBasket) view.place(start.x + ox + dx, start.y + oy + dy);
      view.held = true;
      view.ground = null;
      view.sync(i, true);
      return { view, dx, dy, order };
    });
    this.basketKey = '';
    return { uid: inst.uid, parts, ox, oy };
  }

  /** A not-yet-real thing from the shelf, shown while it is carried. */
  private liftNew(item: string): Held {
    const def = this.sim.content.items[item]!;
    const uid = this.ghostUid--;
    const view = new ThingView(this, this.app.art, this.sim, { uid, def: item, set: def.set, at: { k: 'scene', scene: this.def.id, x: 0, y: 0 } });
    view.held = true;
    this.views.set(uid, view);
    this.extraSets.add(def.set);
    void this.refreshTextures()
      .then(() => this.alive && view.sync(view.inst, true))
      .catch(() => undefined);
    this.app.audio.play('pick');
    return { uid, parts: [{ view, dx: 0, dy: 0, order: 0 }], ox: 0, oy: Math.min(def.size[1] * 0.6, 150), ghost: true };
  }

  private up(e: PointerEvent, cancelled: boolean): void {
    const f = this.fingers.get(e.pointerId);
    if (!f) return;
    this.fingers.delete(e.pointerId);
    if (!cancelled) {
      f.x = e.clientX;
      f.y = e.clientY;
    }
    if (f.holding) return this.release(f, cancelled);
    if (f.pan || f.moved || cancelled || !this.ready) return;
    this.tapped(f);
  }

  /** Let go. An interrupted touch counts as a drop. */
  private release(f: Finger, cancelled: boolean): void {
    const held = f.holding!;
    for (const p of held.parts) p.view.held = false;
    const under = cancelled ? null : document.elementFromPoint(f.x, f.y)?.closest<HTMLElement>('[data-drop]');
    const to = under?.dataset.drop;
    const at = this.toWorld(f.x, f.y);
    const x = Math.max(this.scrollX, Math.min(this.scrollX + this.viewW, at.x + held.ox));
    const y = Math.max(0, Math.min(1190, at.y + held.oy));
    let events: GameEvent[] = [];
    if (held.ghost) {
      const item = held.parts[0]!.view.inst.def;
      const ghost = held.parts[0]!.view;
      this.views.delete(held.uid);
      if (to !== 'drawer') {
        const made = this.sim.takeFromDrawer(item, this.def.id, x, y);
        if (made) {
          events = made.events;
          const view = this.viewFor(this.sim.get(made.uid)!);
          view.place(ghost.x, ghost.y);
          if (to === 'basket') this.sim.toBasket(made.uid, under!.dataset.slot === undefined ? undefined : Number(under!.dataset.slot));
        } else this.app.audio.play('no');
      }
      ghost.destroy();
    } else if (to === 'basket') {
      if (this.sim.toBasket(held.uid, under!.dataset.slot === undefined ? undefined : Number(under!.dataset.slot))) this.app.audio.play('rustle');
      else this.app.audio.play('no');
    } else if (to === 'drawer' && this.sim.putAway(held.uid).length) {
      this.app.audio.play('close');
    } else events = this.sim.drop(held.uid, this.def.id, x, y);
    this.basketKey = '';
    void this.afterChange(events);
  }

  private cancelFingers(): void {
    for (const f of this.fingers.values()) {
      for (const p of f.holding?.parts ?? []) p.view.held = false;
      if (f.holding?.ghost) {
        this.views.get(f.holding.uid)?.destroy();
        this.views.delete(f.holding.uid);
      }
    }
    this.fingers.clear();
    this.basketKey = '';
  }

  private select(s: Selection | null): void {
    if (this.selection && 'uid' in this.selection) {
      const v = this.views.get(this.selection.uid);
      if (v) v.held = false;
    }
    this.selection = s;
    if (s && 'uid' in s && !s.basket) {
      const v = this.views.get(s.uid);
      if (v) {
        v.held = true;
        v.ty -= 40;
      }
    }
    this.root.classList.toggle('choosing', !!s);
    this.basketKey = '';
    for (const el of this.drawerEl.querySelectorAll<HTMLElement>('.item')) el.classList.toggle('chosen', !!s && 'item' in s && s.item === el.dataset.item);
    if (s) this.app.audio.play('pick');
    if (s === null && this.ready) this.syncViews();
  }

  /** A tap: chooses, puts down what was chosen, or plays with what was tapped. */
  private tapped(f: Finger): void {
    if (f.item) return this.select(this.selection && 'item' in this.selection && this.selection.item === f.item ? null : { item: f.item });
    const chosen = this.selection;
    if (f.basket !== undefined) {
      if (chosen && 'uid' in chosen && f.uid === undefined) {
        this.sim.toBasket(chosen.uid, f.basket);
        this.select(null);
        return void this.afterChange([]);
      }
      return this.select(f.uid === undefined || (chosen && 'uid' in chosen && chosen.uid === f.uid) ? null : { uid: f.uid, basket: true });
    }
    const at = this.toWorld(f.x, f.y);
    if (chosen) {
      let events: GameEvent[] = [];
      if ('item' in chosen) events = this.sim.takeFromDrawer(chosen.item, this.def.id, at.x, at.y)?.events ?? [];
      else {
        const inst = this.sim.get(chosen.uid);
        const v = this.views.get(chosen.uid);
        if (v) v.held = false;
        if (inst) events = this.sim.drop(chosen.uid, this.def.id, at.x, at.y);
      }
      this.selection = null;
      this.select(null);
      return void this.afterChange(events);
    }
    if (f.uid === undefined) return;
    const inst = this.sim.get(f.uid);
    if (!inst) return;
    if (this.handMode && !this.sim.isFixed(inst)) return this.select({ uid: f.uid });
    void this.afterChange(this.sim.tap(f.uid));
  }

  /* ------------------------------------------------------------ showing what happened */

  private viewFor(inst: Inst): ThingView {
    let v = this.views.get(inst.uid);
    if (!v) {
      v = new ThingView(this, this.app.art, this.sim, inst);
      this.views.set(inst.uid, v);
    }
    return v;
  }

  private syncViews(): void {
    const held = this.heldUids();
    const present = new Set<number>();
    for (const inst of this.sim.all()) {
      if (sceneOf(this.sim.world, inst) !== this.def.id || !this.sim.known(inst)) continue;
      present.add(inst.uid);
      const view = this.viewFor(inst);
      if (!held.has(inst.uid)) view.sync(inst, this.sim.visible(inst));
    }
    for (const [uid, view] of this.views) {
      if (present.has(uid) || held.has(uid) || uid < 0) continue;
      view.destroy();
      this.views.delete(uid);
    }
  }

  private async afterChange(events: GameEvent[]): Promise<void> {
    if (!this.alive) return;
    // Something made may come from a set that is not in memory yet.
    const missing = this.sets().some((s) => (this.app.art.art.sheets[s] ?? []).some((n) => !this.textures.exists(n)));
    if (missing) await this.busy(() => this.refreshTextures());
    if (!this.alive) return;
    this.syncViews();
    this.drawBasket();
    this.handle(events);
  }

  private handle(events: GameEvent[]): void {
    for (const e of events) {
      if (e.type === 'sound') this.app.audio.play(e.id);
      else if (e.type === 'effect') {
        if (e.scene === this.def.id) this.fx.burst(e.id, e.x, e.y);
      } else if (e.type === 'react') this.views.get(e.uid)?.doll?.react(e.face);
      else if (e.type === 'wobble') this.views.get(e.uid)?.wobble();
      else if (e.type === 'made') this.views.get(e.uid)?.wobble();
      else if (e.type === 'sew') {
        const uid = e.uid;
        this.time.delayedCall(450, () => this.app.show('sew', { uid, from: this.def.id }));
      }
    }
  }

  /** The turn a moving part gives this thing now: its own, or that of the seat it is in. */
  private swayOf(inst: Inst): Sway | null {
    const mover = inst.at.k === 'seat' ? this.sim.get(inst.at.of) : inst;
    if (!mover) return null;
    const parts = this.sim.partsOf(mover);
    const motion = MOTIONS.find((m) => parts[m.id]);
    if (!motion) return null;
    if (motion.when === 'seated' && !this.sim.childrenOf(mover.uid).some((c) => c.at.k === 'seat')) return null;
    const view = this.views.get(mover.uid);
    if (!view || view.held) return null;
    const [, height] = sizeOf(this.sim.content, mover);
    const amount = Math.min(1, this.lively / 2);
    const m = motion.apply(this.clock, mover.uid);
    return { angle: (m.angle ?? 0) * amount, dy: (m.dy ?? 0) * amount, px: view.x, py: view.y - height * motion.pivot };
  }

  private tickWorld(seconds: number): void {
    this.sinceTick += seconds;
    this.sincePuff += seconds;
    if (this.sinceTick >= 0.25) {
      const events = this.sim.tick(this.sinceTick);
      this.sinceTick = 0;
      if (events.length) void this.afterChange(events);
    }
    if (this.sincePuff < 0.6) return;
    this.sincePuff = 0;
    for (const v of this.views.values()) {
      const inst = this.sim.get(v.inst.uid);
      if (!inst || !v.visible) continue;
      const h2 = sizeOf(this.sim.content, inst)[1];
      for (const id of this.sim.effectsOn(inst)) this.fx.burst(id, v.x, v.y - h2 * (id === 'steam' || id === 'notes' ? 1 : 0.5), v);
      // What a doll is feeling shows on its face; so does being tucked up at night.
      const asleep = !!inst.q?.sleepy || (this.sim.world.time === 'night' && inst.at.k === 'seat' && isLying(this.sim.content, this.sim.world, inst));
      if (v.doll && asleep) v.doll.react('sleepy', 1.2);
      else if (v.doll && inst.q?.cold) v.doll.react('brr', 1.2);
    }
  }

  private glow(time: number): void {
    const night = this.sim.world.time;
    const strength = night === 'night' ? 0.55 : night === 'dusk' ? 0.3 : 0;
    const list: [number, number, number, string, number][] = [];
    if (strength) for (const [x, y, r, c] of this.def.lights) list.push([x, y, r, c, strength]);
    for (const v of this.views.values()) {
      const inst = this.sim.get(v.inst.uid);
      const light = inst?.on ? this.sim.content.items[inst.def]?.parts.toggle?.light : undefined;
      if (light && v.visible) list.push([v.x + light[0], v.y + light[1], light[2], light[3], Math.max(0.22, strength)]);
    }
    list.forEach(([x, y, r, c, a], i) => {
      const g = (this.glows[i] ??= this.add.image(0, 0, 'fx-glow').setBlendMode(Phaser.BlendModes.ADD).setDepth(8e6));
      const flicker = this.app.calm ? 1 : 1 + Math.sin(time * 3 + i) * 0.03;
      g.setVisible(true).setPosition(x, y).setDisplaySize(r * 2 * flicker, r * 2 * flicker).setTint(parseInt(c.slice(1), 16)).setAlpha(a * this.fade);
    });
    for (let i = list.length; i < this.glows.length; i++) this.glows[i]!.setVisible(false);
  }

  override update(_t: number, deltaMs: number): void {
    if (!this.ready) return;
    const dt = Math.min(0.05, deltaMs / 1000);
    this.clock += dt;
    const calm = this.app.calm;

    // Held things follow their fingers; the room moves along when one nears an edge.
    this.lively = Math.max(0, this.lively - dt);
    if (this.panTo !== null) {
      this.scrollY += (this.panTo - this.scrollY) * (this.app.calm ? 1 : Math.min(1, dt * 8));
      if (Math.abs(this.panTo - this.scrollY) < 2) this.panTo = null;
      this.clampScroll();
    }
    const spareY = 1200 - this.viewH;
    this.moreUp.hidden = !(spareY > 60 && this.scrollY > 40);
    this.moreDown.hidden = !(spareY > 60 && this.scrollY < spareY - 40);
    let carried: ThingView | undefined;
    for (const f of this.fingers.values()) {
      const held = f.holding;
      if (!held) continue;
      const edge = 56;
      const speed = (650 * dt) / 1;
      if (f.x < edge) this.scrollX -= speed;
      if (f.x > this.app.width - edge) this.scrollX += speed;
      if (f.y < edge) this.scrollY -= speed;
      this.clampScroll();
      const at = this.toWorld(f.x, f.y);
      const x = at.x + held.ox;
      const y = Math.min(1190, at.y + held.oy);
      for (const p of held.parts) {
        p.view.tx = x + p.dx;
        p.view.ty = y + p.dy;
      }
      const root = held.parts[0]!.view;
      carried = root;
      root.ground = held.ghost ? Math.max(900, y) : this.sim.groundUnder(this.def.id, held.uid, x, y);
    }
    if (this.velocity && ![...this.fingers.values()].some((f) => f.pan)) {
      this.scrollX += this.velocity;
      this.velocity *= Math.exp(-dt / 0.3);
      if (Math.abs(this.velocity) < 0.3) this.velocity = 0;
      this.clampScroll();
    }

    if (this.fade < 1) {
      this.fade = Math.min(1, this.fade + dt / 0.8);
      for (const t of this.tiles) t.setAlpha(this.fade);
      if (this.fade === 1) this.dropOldTiles();
    }
    // The same tints the contact sheets use, from the content.
    const tint = (time: Time, of: 'things' | 'dolls'): number => hex(this.app.art.art.rig.light[time]?.[of] ?? '#ffffff');
    const object = blend(tint(this.lightFrom, 'things'), tint(this.shownTime, 'things'), this.fade);
    const doll = blend(tint(this.lightFrom, 'dolls'), tint(this.shownTime, 'dolls'), this.fade);
    const heldOrder = new Map<number, number>();
    for (const f of this.fingers.values()) for (const p of f.holding?.parts ?? []) heldOrder.set(p.view.inst.uid, p.order * 20 + 1);

    for (const [uid, view] of this.views) {
      const inst = uid < 0 ? view.inst : this.sim.get(uid);
      if (!inst) continue;
      const chosen = this.selection && 'uid' in this.selection && this.selection.uid === uid;
      const order = heldOrder.get(uid);
      const depth = order !== undefined ? HELD_DEPTH + order : chosen ? HELD_DEPTH : this.sim.depth(inst);
      if (view.doll) {
        const g = view.doll.glance;
        g.x = g.y = 0;
        if (carried && carried !== view) {
          const dx = carried.x - view.x;
          const dy = carried.y - (view.y - 280);
          if (Math.hypot(dx, dy) < 560) {
            g.x = Math.max(-6, Math.min(6, dx / 60));
            g.y = Math.max(-4, Math.min(4, dy / 70));
          }
        }
      }
      view.sway = calm || this.lively <= 0 || uid < 0 ? null : this.swayOf(inst);
      view.update(dt, this.clock, depth, { object, doll: isDoll(inst) ? doll : object }, calm);
    }

    const mark = this.selection && 'uid' in this.selection ? this.views.get(this.selection.uid) : undefined;
    const inst = mark ? this.sim.get(mark.inst.uid) : undefined;
    this.marker.setVisible(!!mark && !!inst && !(this.selection as { basket?: boolean }).basket);
    if (mark && inst) this.marker.setPosition(mark.x, mark.y - sizeOf(this.sim.content, inst)[1] - 40 + (calm ? 0 : Math.sin(this.clock * 5) * 10)).setDisplaySize(56, 56);

    this.tickWorld(dt);
    this.glow(this.clock);
    this.fx.update(dt, this.def.ambient, this.scrollX + this.viewW / 2, this.scrollY);
    this.cameras.main.setZoom(this.zoom * this.app.ratio).setScroll(this.scrollX, this.scrollY);
    this.drawBasket();
  }

  /* ------------------------------------------------------------ for tests */

  /** Where a thing's middle is on the screen, in CSS pixels. */
  screenOf(uid: number): { x: number; y: number } | null {
    const inst = this.sim.get(uid);
    if (!inst) return null;
    const p = this.sim.pos(inst);
    return this.toScreen(p.x, p.y - sizeOf(this.sim.content, inst)[1] / 2);
  }
  /** Bring a thing into view. */
  lookAt(uid: number): void {
    const inst = this.sim.get(uid);
    if (!inst) return;
    const p = this.sim.pos(inst);
    this.scrollX = p.x - this.viewW / 2;
    this.scrollY = p.y - this.viewH * 0.7;
    this.velocity = 0;
    this.clampScroll();
  }
  get state() {
    return { ready: this.ready, zoom: this.zoom, views: this.views.size, held: [...this.fingers.values()].filter((f) => f.holding).length, drawerShowing: this.drawerGrid ? this.drawerItems.length : 0 };
  }
}
