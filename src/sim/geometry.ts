/** Where things are. Positions are the bottom centre of a picture, in scene units. */
import type { Content, DollSlot, Inst, ItemDef, World } from './types';

export const SCENE_HEIGHT = 1200;
export const FLOOR_TOP = 880;
export const FLOOR_BOTTOM = 1160;
export const NEAR_MISS = 60;
export const MIN_TOUCH = 100;
export const BASKET_SIZE = 8;
export const DOLL_WIDTH = 190;
export const DOLL_HEIGHT = 400;

export interface Pt {
  x: number;
  y: number;
}
export interface Box {
  l: number;
  r: number;
  t: number;
  b: number;
}

/** The picture a thing shows now: one a rule chose, switched on, open, partly eaten, or plain. */
export function artState(def: ItemDef, inst: Inst): string {
  if (inst.art && def.states.includes(inst.art)) return inst.art;
  if (inst.on && def.parts.toggle && def.states.includes(def.parts.toggle.on)) return def.parts.toggle.on;
  if (inst.open && def.states.includes('open')) return 'open';
  if (inst.bites !== undefined && def.states.includes('bitten')) return 'bitten';
  return def.states.includes('base') ? 'base' : (def.states[0] ?? 'base');
}

/** Where a scene's nth doll starts when the scene file does not say. tools/contact.mjs uses the same. */
export const dollStart = (n: number, width: number): Pt => ({ x: Math.min(width - 100, 420 + n * 260), y: 1050 + (n % 2) * 60 });

/** Where a place first opens: its first doll a third in from the left, never past either end. */
export function openingScroll(dolls: number[], viewW: number, width: number): number {
  const spare = width - viewW;
  if (spare <= 0) return spare / 2;
  return Math.max(0, Math.min(spare, dolls.length ? Math.min(...dolls) - viewW / 3 : spare / 2));
}

/** Furniture this wide with seats or room inside catches whatever is dropped anywhere on its picture. */
export const BIG_CATCH = 250;

export const DOLL_ANCHORS: Record<DollSlot, Pt> = {
  hat: { x: 0, y: -370 },
  face: { x: 0, y: -300 },
  neck: { x: 0, y: -210 },
  back: { x: 0, y: -170 },
  handL: { x: -94, y: -114 },
  handR: { x: 94, y: -114 },
};

export const isDoll = (i: Inst): boolean => i.def === 'doll';
export const isItem = (content: Content, id: string): boolean => !!content.items[id];

export function defOf(content: Content, inst: Inst): ItemDef | undefined {
  return isDoll(inst) ? undefined : content.items[inst.def];
}

export function sizeOf(content: Content, inst: Inst): [number, number] {
  if (isDoll(inst)) {
    const s = inst.look?.size ?? 1;
    if (inst.look?.fig) return [230 * s, 180 * s];
    return [DOLL_WIDTH * s, DOLL_HEIGHT * s];
  }
  return content.items[inst.def]?.size ?? [100, 100];
}

/** Offset of a worn or held thing's bottom centre from the doll's feet. */
export function wornOffset(content: Content, doll: Inst, at: DollSlot, item: Inst): Pt {
  const s = doll.look?.size ?? 1;
  const a = DOLL_ANCHORS[at];
  const h = sizeOf(content, item)[1];
  let dy = a.y * s;
  if (at === 'hat') dy += Math.min(28, h * 0.25);
  else if (at === 'face' || at === 'neck' || at === 'back') dy += h / 2;
  else dy += h * 0.4;
  return { x: a.x * s, y: dy };
}

/** The scene a thing is in, following what it rests on. Basket and mending box have none. */
export function sceneOf(world: World, inst: Inst): string | null {
  let cur: Inst | undefined = inst;
  for (let n = 0; cur && n < 1000; n++) {
    const at: Inst['at'] = cur.at;
    if (at.k === 'scene') return at.scene;
    if (at.k === 'basket' || at.k === 'box') return null;
    cur = world.things[at.of];
  }
  return null;
}

/** The outermost thing this one is inside, on or worn by. */
export function rootOf(world: World, inst: Inst): Inst {
  let cur = inst;
  for (let n = 0; n < 1000; n++) {
    const at = cur.at;
    if (at.k === 'scene' || at.k === 'basket' || at.k === 'box') return cur;
    const up = world.things[at.of];
    if (!up) return cur;
    cur = up;
  }
  return cur;
}

export function isInside(world: World, inst: Inst, maybeAncestor: number): boolean {
  let cur: Inst | undefined = inst;
  for (let n = 0; cur && n < 1000; n++) {
    if (cur.uid === maybeAncestor) return true;
    const at: Inst['at'] = cur.at;
    if (at.k === 'scene' || at.k === 'basket' || at.k === 'box') return false;
    cur = world.things[at.of];
  }
  return false;
}

/** Position of a thing's bottom centre. Things in the basket or box have none; they report 0,0. */
export function posOf(content: Content, world: World, inst: Inst, depth = 0): Pt {
  const at = inst.at;
  if (at.k === 'scene') return { x: at.x, y: at.y };
  if (at.k === 'basket' || at.k === 'box' || depth > 100) return { x: 0, y: 0 };
  const up = world.things[at.of];
  if (!up) return { x: 0, y: 0 };
  const p = posOf(content, world, up, depth + 1);
  if (at.k === 'on') return { x: p.x + at.dx, y: p.y + at.dy };
  const def = defOf(content, up);
  if (at.k === 'slot') {
    const s = def?.parts.container?.slots[at.slot] ?? [0, 0];
    return { x: p.x + s[0], y: p.y + s[1] };
  }
  if (at.k === 'seat') {
    const s = def?.parts.seat?.[at.seat] ?? { x: 0, y: 0, pose: 'sit' as const };
    // A seated doll's hips rest on the seat; its feet hang below.
    const size = inst.look?.size ?? 1;
    return { x: p.x + s.x, y: p.y + s.y + (s.pose === 'sit' ? 55 * size : 0) };
  }
  const o = wornOffset(content, up, at.at, inst);
  return { x: p.x + o.x, y: p.y + o.y };
}

/** Is this thing drawn? Things in a shut or hiding container are not. */
export function isVisible(content: Content, world: World, inst: Inst): boolean {
  let cur: Inst | undefined = inst;
  for (let n = 0; cur && n < 100; n++) {
    const at: Inst['at'] = cur.at;
    if (at.k === 'scene') return true;
    if (at.k === 'box') return false;
    if (at.k === 'basket') return true;
    const up: Inst | undefined = world.things[at.of];
    if (!up) return false;
    if (at.k === 'slot') {
      const c = defOf(content, up)?.parts.container;
      if (c && (c.opens ? !up.open : c.hidden)) return false;
    }
    cur = up;
  }
  return true;
}

export function boxAt(content: Content, inst: Inst, p: Pt): Box {
  const [w, h] = sizeOf(content, inst);
  return { l: p.x - w / 2, r: p.x + w / 2, t: p.y - h, b: p.y };
}

/** A box grown so that it is at least a child's finger wide and tall. */
export function touchBox(b: Box, min = MIN_TOUCH): Box {
  const gx = Math.max(0, (min - (b.r - b.l)) / 2);
  const gy = Math.max(0, (min - (b.b - b.t)) / 2);
  return { l: b.l - gx, r: b.r + gx, t: b.t - gy, b: b.b + gy };
}

export const distToBox = (p: Pt, b: Box): number => Math.hypot(Math.max(b.l - p.x, 0, p.x - b.r), Math.max(b.t - p.y, 0, p.y - b.b));

export function isLying(content: Content, world: World, inst: Inst): boolean {
  const at = inst.at;
  if (at.k !== 'seat') return false;
  const holder = world.things[at.of];
  return !!holder && defOf(content, holder)?.parts.seat?.[at.seat]?.pose === 'lie';
}

/** The space a thing takes up where it is now. A lying doll is wide, not tall. */
export function boxOf(content: Content, world: World, inst: Inst): Box {
  const p = posOf(content, world, inst);
  if (isDoll(inst) && isLying(content, world, inst)) {
    const [w, h] = sizeOf(content, inst);
    return { l: p.x - h / 2, r: p.x + h / 2, t: p.y - w * 0.8, b: p.y + w * 0.2 };
  }
  return boxAt(content, inst, p);
}
