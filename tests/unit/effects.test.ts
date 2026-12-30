/** An effect makes sense, comes from its source and stops by itself. Run against the real content. */
import { describe, expect, it } from 'vitest';
import { Game, newWorld } from '../../src/sim/game';
import { deserialize, serialize } from '../../src/sim/save';
import type { GameEvent, Inst } from '../../src/sim/types';
import { fixture } from '../fixtures/content';
import { loadSite } from '../fixtures/load';

const site = loadSite(new URL('../..', import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
const real = site.content;

/** Let time pass, collecting what happened in the last five seconds. */
function wait(g: Game, seconds: number): GameEvent[] {
  const late: GameEvent[] = [];
  for (let t = 0; t < seconds; t += 0.25) {
    const events = g.tick(0.25);
    if (t >= seconds - 5) late.push(...events);
  }
  return late;
}
const quiet = (g: Game) => g.all().filter((i) => g.effectsOn(i).length).map((i) => i.def);

describe('every real place, left alone', () => {
  it.each(Object.keys(real.scenes))('%s is still after 20 seconds, with no doll or toy ever steaming', (id) => {
    const g = new Game(real, newWorld(real), () => 0.5);
    for (const pack of Object.keys(real.packs)) g.getPack(pack);
    g.world.scene = id;
    g.ensureScene(id);
    g.tick(0.25);
    for (const i of g.all()) if (g.effectsOn(i).includes('steam')) expect(g.steams(i), i.def).toBe(true);
    expect(wait(g, 20).filter((e) => e.type === 'effect')).toEqual([]);
    expect(quiet(g)).toEqual([]);
  });
});

describe('effects', () => {
  const content = fixture();
  const thing = (id: string, parts: object, tags: string[] = [], size: [number, number] = [80, 80], states = ['base']) => (content.items[id] = { id, name: id, set: 'home', size, tags, parts: parts as never, states });
  thing('soup', { food: { bites: 2 } }, ['food']);
  thing('ted', {}, ['toy', 'soft']);
  thing('stove', { fixed: true, cook: 'bake', toggle: { on: 'on' }, emits: 'warm', surface: [[-150, 150, -200]] }, ['furniture'], [320, 200], ['base', 'on']);
  thing('sink', { fixed: true, source: { gives: 'wet' }, surface: [[-100, 100, -150]] }, ['furniture'], [240, 150]);
  thing('jar', { source: { gives: 'soup', max: 6 } }, [], [90, 120]);
  thing('chair', {}, ['furniture'], [220, 260]);
  const game = () => {
    const g = new Game(content, newWorld(content), () => 0.5);
    g.ensureScene('kitchen');
    for (const i of [...g.all()]) delete g.world.things[i.uid];
    return g;
  };
  const put = (g: Game, def: string, x: number, y = 1100): Inst => g.add(def, { k: 'scene', scene: 'kitchen', x, y });

  it('steams only from hot food and drink, and stops', () => {
    const g = game();
    const soup = put(g, 'soup', 500);
    const ted = put(g, 'ted', 900);
    g.setQuality(soup, 'warm', 1);
    g.setQuality(ted, 'warm', 1);
    expect([g.effectsOn(soup), g.effectsOn(ted)]).toEqual([['steam'], []]);
    wait(g, 7);
    expect(g.effectsOn(soup)).toEqual([]);
    wait(g, 9);
    expect(soup.q).toBeUndefined();
  });
  it('drips for two seconds, never from food in a hand, and old games load dry', () => {
    const g = game();
    const ted = put(g, 'ted', 500);
    g.setQuality(ted, 'wet', 1);
    expect(g.effectsOn(ted)).toEqual(['drips']);
    expect(Object.values(deserialize(serialize(g.world), content).things).some((i) => i.q?.wet)).toBe(false);
    wait(g, 2.5);
    expect(g.effectsOn(ted)).toEqual([]);
    const soup = put(g, 'soup', 900);
    soup.at = { k: 'doll', of: put(g, 'ted', 100).uid, at: 'handR' };
    g.setQuality(soup, 'wet', 1);
    expect(g.effectsOn(soup)).toEqual([]);
  });
  it('gives out heat only while on and only by touching; being near a sink does nothing', () => {
    const g = game();
    const stove = put(g, 'stove', 600);
    const near = put(g, 'ted', 700);
    const touching = put(g, 'ted', 600);
    touching.at = { k: 'on', of: stove.uid, dx: 0, dy: -200 };
    g.tick(0.25);
    expect(touching.q?.warm).toBeUndefined();
    stove.on = true;
    g.tick(0.25);
    expect(near.q?.warm).toBeUndefined();
    expect(touching.q?.warm).toBeGreaterThan(0.9);
    const sink = put(g, 'sink', 1500);
    const beside = put(g, 'ted', 1650);
    const inside = put(g, 'ted', 1500);
    inside.at = { k: 'on', of: sink.uid, dx: 0, dy: -150 };
    g.tap(sink.uid);
    expect([beside.q?.wet, inside.q?.wet]).toEqual([undefined, 1]);
  });
  it('gives things out in front, never behind anything', () => {
    const g = game();
    const jar = put(g, 'jar', 1200, 950);
    put(g, 'chair', 1320, 1040);
    put(g, 'chair', 1060, 1040);
    g.tap(jar.uid);
    const soup = g.all().find((i) => i.def === 'soup')!;
    const p = g.pos(soup);
    for (const o of g.all()) {
      if (o.uid === soup.uid || g.depth(o) <= g.depth(soup)) continue;
      const [w] = g.size(o);
      expect(Math.abs(g.pos(o).x - p.x)).toBeGreaterThanOrEqual((w + 80) / 2);
    }
  });
  it('gives every cookie its own spot, so each can be picked up', () => {
    const g = new Game(real, newWorld(real), () => 0.5);
    g.world.scene = 'kitchen';
    g.ensureScene('kitchen');
    const jar = g.all().find((i) => i.def === 'home_cookie_jar')!;
    for (let i = 0; i < 5; i++) g.tap(jar.uid);
    const spots = g.all().filter((i) => i.def === 'home_cookie').map((i) => g.pos(i));
    expect(spots.length).toBeGreaterThanOrEqual(3);
    spots.forEach((p, i) => spots.slice(i + 1).forEach((q) => expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeGreaterThan(40)));
  });

  it('takes a bite when the doll or the food in its hand is tapped', () => {
    for (const which of ['doll', 'food'] as const) {
      const g = new Game(content, newWorld(content), () => 0.5);
      g.ensureScene('kitchen');
      const doll = g.dolls()[0]!;
      const soup = put(g, 'soup', 900);
      soup.at = { k: 'doll', of: doll.uid, at: 'handR' };
      const events = g.tap(which === 'doll' ? doll.uid : soup.uid);
      expect(events).toContainEqual({ type: 'react', uid: doll.uid, face: 'eat' });
      expect(soup.bites).toBe(1);
    }
  });
});
