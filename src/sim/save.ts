/** The save format: text in, text out. Versioned, with one small upgrade per version. */
import { BASKET_SIZE } from './geometry';
import type { Content, Inst, World } from './types';

export const SCHEMA = 2;

export interface SaveData {
  app: 'buttonbrook';
  schema: number;
  savedAt: number;
  world: World;
}

/** upgrades[n] turns a version n save into version n + 1. Keep a sample save of each released version in the tests. */
export type Upgrades = Record<number, (data: any) => any>;
export const UPGRADES: Upgrades = {
  // Pip used to look worried all the time, and children thought he was scared. Happens once, so the chilly face can still be chosen.
  1: (data) => {
    for (const i of Object.values(data.world.things ?? {}) as Inst[]) if (i.look?.name === 'Pip' && i.look.face === 'brr') i.look.face = 'happy';
    return data;
  },
};

export class NewerSaveError extends Error {
  constructor() {
    super('This save was made by a newer Buttonbrook');
  }
}
export class DamagedSaveError extends Error {}

/** FNV-1a: enough to notice a half-written or changed copy. */
export function checksum(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

export function serialize(world: World, now = Date.now()): string {
  const data: SaveData = { app: 'buttonbrook', schema: SCHEMA, savedAt: now, world };
  return JSON.stringify(data);
}

export function deserialize(text: string, content: Content, upgrades: Upgrades = UPGRADES, current = SCHEMA): World {
  let data: any;
  try {
    data = JSON.parse(text);
  } catch {
    throw new DamagedSaveError('not readable');
  }
  if (!data || data.app !== 'buttonbrook' || typeof data.schema !== 'number' || !data.world) throw new DamagedSaveError('not a Buttonbrook save');
  if (data.schema > current) throw new NewerSaveError();
  for (let v = data.schema; v < current; v++) {
    const up = upgrades[v];
    if (!up) throw new DamagedSaveError(`no upgrade from version ${v}`);
    data = up(data);
    data.schema = v + 1;
  }
  return repair(data.world as World, content);
}

/**
 * Put right anything that could not be. A thing whose item is not known is left exactly where it is (its pack
 * may not be loaded); a thing with nowhere to be goes to the mending box. Nothing is ever thrown away.
 */
export function repair(world: World, content: Content): World {
  if (typeof world.things !== 'object' || !world.things) throw new DamagedSaveError('no things');
  world.visited ??= [];
  world.packs ??= {};
  world.time ??= 'day';
  const all: Inst[] = Object.values(world.things);
  world.nextUid = Math.max(world.nextUid ?? 1, ...all.map((i) => i.uid + 1));
  const box = (i: Inst): void => {
    i.at = { k: 'box' };
  };
  // Nothing starts off dripping or steaming: an older game may have left these behind.
  for (const i of all) {
    if (!i.q) continue;
    for (const name of ['wet', 'warm']) if (!i.kept?.includes(name)) delete i.q[name];
    if (!Object.keys(i.q).length) delete i.q;
  }
  for (const i of all) {
    // An id that was retired becomes the thing that replaced it.
    for (const key of ['def', 'was'] as const) {
      const old = i[key];
      if (old && content.retired[old] && !content.items[old]) {
        i[key] = content.retired[old]!;
        i.set = content.items[i[key]!]?.set ?? i.set;
      }
    }
  }
  const taken = new Set<string>();
  for (const i of all) {
    const at = i.at;
    let key = '';
    if (!at) box(i);
    else if (at.k === 'scene') {
    } else if (at.k === 'basket') {
      if (at.slot < 0 || at.slot >= BASKET_SIZE) box(i);
      else key = `b${at.slot}`;
    } else if (at.k === 'on' || at.k === 'slot' || at.k === 'seat' || at.k === 'doll') {
      const holder = world.things[at.of];
      if (!holder || holder.at.k === 'box') box(i);
      else if (at.k === 'slot') key = `${at.of}s${at.slot}`;
      else if (at.k === 'seat') key = `${at.of}t${at.seat}`;
      else if (at.k === 'doll') key = `${at.of}d${at.at}`;
    } else if (at.k !== 'box') box(i);
    if (key) {
      if (taken.has(key)) box(i);
      else taken.add(key);
    }
  }
  // Break any thing that has ended up inside itself.
  for (const i of all) {
    const seen = new Set<number>();
    let cur: Inst | undefined = i;
    while (cur && 'of' in cur.at) {
      if (seen.has(cur.uid)) {
        box(cur);
        break;
      }
      seen.add(cur.uid);
      cur = world.things[cur.at.of];
    }
  }
  return world;
}
