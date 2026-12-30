/** Ten thousand random actions: nothing is lost, copied, stuck or inside itself. */
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { isDoll, sceneOf } from '../../src/sim/geometry';
import { Game, defaultLook, newWorld } from '../../src/sim/game';
import { deserialize, serialize } from '../../src/sim/save';
import type { Content } from '../../src/sim/types';
import { fixture } from '../fixtures/content';
import { loadSite } from '../fixtures/load';

function rng(seed: number) {
  return () => {
    seed = (seed * 48271) % 2147483647;
    return seed / 2147483647;
  };
}

function check(g: Game, step: number): void {
  const things = g.world.things;
  const taken = new Set<string>();
  for (const [key, i] of Object.entries(things)) {
    expect(String(i.uid), `step ${step}`).toBe(key);
    const at = i.at;
    let place = '';
    if (at.k === 'basket') place = `b${at.slot}`;
    if (at.k === 'slot') place = `${at.of}s${at.slot}`;
    if (at.k === 'seat') place = `${at.of}t${at.seat}`;
    if (at.k === 'doll') place = `${at.of}d${at.at}`;
    if (place) {
      if (taken.has(place)) throw new Error(`step ${step}: two things in ${place}`);
      taken.add(place);
    }
    // Following the holders must end somewhere real.
    const seen = new Set<number>();
    let cur = i;
    while ('of' in cur.at) {
      if (seen.has(cur.uid)) throw new Error(`step ${step}: ${i.def} is inside itself`);
      seen.add(cur.uid);
      const up = things[cur.at.of];
      if (!up) throw new Error(`step ${step}: ${cur.def} is held by nothing`);
      cur = up;
    }
    if (cur.at.k === 'scene') {
      expect(g.content.scenes[cur.at.scene], `step ${step}`).toBeTruthy();
      expect(Number.isFinite(cur.at.x + cur.at.y), `step ${step}`).toBe(true);
      expect(cur.at.x).toBeGreaterThanOrEqual(0);
      expect(cur.at.x).toBeLessThanOrEqual(g.content.scenes[cur.at.scene]!.width);
      expect(cur.at.y).toBeLessThanOrEqual(1200);
    }
  }
}

function play(content: Content, steps: number, seed: number): void {
  const r = rng(seed);
  const g = new Game(content, newWorld(content), r);
  const pickOne = <T>(a: T[]): T => a[Math.floor(r() * a.length)]!;
  for (const p of Object.keys(content.packs)) g.getPack(p);
  const scenes = g.places().map((s) => s.id);
  scenes.forEach((s) => g.ensureScene(s));
  const items = Object.values(content.items).filter((i) => !i.parts.fixed).map((i) => i.id);
  // Things the world started with can be moved, never removed.
  const originals = g.all().map((i) => i.uid);
  const sewn: number[] = [];
  for (let step = 0; step < steps; step++) {
    const roll = r();
    const things = g.all();
    const scene = pickOne(scenes);
    const thing = pickOne(things);
    if (roll < 0.55) {
      // Half the drops are aimed at another thing.
      const target = pickOne(g.inScene(scene).length ? g.inScene(scene) : things);
      const p = r() < 0.5 && sceneOf(g.world, target) === scene ? g.pos(target) : { x: r() * content.scenes[scene]!.width, y: r() * 1200 };
      g.drop(thing.uid, scene, p.x + (r() - 0.5) * 80, p.y - r() * 200);
    } else if (roll < 0.68) g.tap(thing.uid);
    else if (roll < 0.76) g.toBasket(thing.uid);
    else if (roll < 0.82) g.takeFromDrawer(pickOne(items), scene, r() * 2000, 900 + r() * 200);
    else if (roll < 0.86) g.putAway(thing.uid);
    else if (roll < 0.9) g.tick(r() * 3);
    else if (roll < 0.93) g.undo();
    else if (roll < 0.94) {
      const uid = g.sew(defaultLook(content), undefined, scene);
      if (uid !== null) sewn.push(uid);
    } else if (roll < 0.945) g.resetScene(scene);
    else if (roll < 0.95) {
      const pack = pickOne(Object.keys(content.packs));
      if (pack) g.has(pack) ? g.putAwayPack(pack) : g.getPack(pack);
    } else g.tick(0.25);
    if (step % 50 === 0 || step === steps - 1) {
      check(g, step);
      for (const uid of originals) expect(g.get(uid), `step ${step}: an original thing is gone`).toBeTruthy();
    }
  }
  // The world survives a trip through a save.
  const back = deserialize(serialize(g.world), content);
  // Water and warmth are not carried over a save.
  const dry = (key: string, value: any) => (key === 'q' && value ? (({ wet, warm, ...rest }) => (Object.keys(rest).length ? rest : undefined))(value) : value);
  expect(back.things).toEqual(JSON.parse(JSON.stringify(g.world.things, dry)));
  expect(g.dolls().every(isDoll)).toBe(true);
}

describe('random play', () => {
  it('ten thousand moves in the test world', () => play(fixture(), 10_000, 7), 120_000);
  const project = fileURLToPath(new URL('../../', import.meta.url));
  it.skipIf(!existsSync(`${project}src/generated/index.json`))('ten thousand moves with the game content', () => play(loadSite(project).content, 10_000, 11), 400_000);
});
