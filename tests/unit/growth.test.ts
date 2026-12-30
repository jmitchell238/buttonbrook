/** The game is built to keep growing: a new pack is content only, and a lot of content costs little at the start. */
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, describe, expect, it } from 'vitest';
import { addData, emptyContent } from '../../src/sim/content';
import { Game, defaultLook, newWorld } from '../../src/sim/game';
import { deserialize, serialize } from '../../src/sim/save';
// @ts-expect-error plain JavaScript
import { item, writePack, writeWorld } from '../fixtures/world.mjs';
import { loadSite } from '../fixtures/load';

const project = fileURLToPath(new URL('../../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'buttonbrook-'));
afterAll(() => rmSync(temp, { recursive: true, force: true }));

const build = (site: string) => {
  execFileSync(process.execPath, [join(project, 'tools/art.mjs'), '--root', site, '--out', site], { stdio: 'pipe' });
  return loadSite(site).content;
};

const THIRD = {
  id: 'fx_third', name: 'Third', color: '#7e9b5b', scene: 'fx_pond', sceneName: 'Pond',
  items: ['a', 'b', 'c', 'd', 'e'].map((n, i) => item(`fx_third_${n}`, `Thing ${n}`, [80 + i * 8, 80], '#4f9a95', { tags: ['toy'] })),
  dolls: `export default [{ type: 'outfit', id: 'fx_smock', name: 'Smock', color: '#c8506b', layers: { torso: f => f.path('M-40-220h80l20 160h-120z', '#f4f2f1') } }];\n`,
  pieces: { outfits: ['fx_smock'] },
  place: [{ item: 'fx_third_a', x: 600, y: 1080 }, { item: 'fx_third_b', x: 900, y: 1080 }],
  rules: [{ id: 'fx_third_rule', when: { do: 'drop', item: { id: 'fx_third_c' }, on: { id: 'fx_third_a' } }, then: [{ set: 'on', quality: 'glowing', to: 1 }] }],
};

describe('a third pack', () => {
  it('is content only, and everything comes back after it is removed and added again', { timeout: 120_000 }, () => {
    const two = join(temp, 'two');
    const three = join(temp, 'three');
    mkdirSync(join(two, 'content'), { recursive: true });
    writeWorld(project, join(two, 'content'));
    cpSync(two, three, { recursive: true });
    writePack(join(three, 'content'), THIRD);
    const without = build(two);
    const withIt = build(three);

    const game = new Game(withIt, newWorld(withIt), () => 0.5);
    game.ensureScene(withIt.baseScenes[0]!);
    expect(game.places().map((s) => s.id)).not.toContain('fx_pond');
    expect(game.getPack('fx_third')).toBe(true);
    game.ensureScene('fx_pond');
    const a = game.all().find((i) => i.def === 'fx_third_a')!;
    const made = game.takeFromDrawer('fx_third_c', 'fx_pond', 600, 1040)!;
    expect(game.get(a.uid)!.q?.glowing).toBe(1);
    game.drop(made.uid, 'fx_pond', 1500, 1100);
    game.toBasket(game.all().find((i) => i.def === 'fx_third_b')!.uid);
    const doll = game.sew({ ...defaultLook(withIt), outfit: 'fx_smock' }, undefined, 'fx_pond')!;
    expect(game.get(doll)!.uses).toEqual(['fx_third']);
    const saved = serialize(game.world);
    const things = JSON.parse(saved).world.things;

    // The pack's files are gone: what belonged to it waits in the save, untouched.
    const gone = new Game(without, deserialize(saved, without), () => 0.5);
    expect(Object.keys(gone.world.things)).toEqual(Object.keys(things));
    expect(gone.places().map((s) => s.id)).not.toContain('fx_pond');
    for (let i = 0; i < 20; i++) gone.tick(1);
    const again = serialize(gone.world);

    const back = new Game(withIt, deserialize(again, withIt), () => 0.5);
    for (const [uid, was] of Object.entries<any>(things)) {
      const now = back.world.things[+uid]!;
      expect([now.def, now.at]).toEqual([was.def, was.at]);
    }
    expect(back.has('fx_third')).toBe(true);
    expect(back.places().map((s) => s.id)).toContain('fx_pond');
  });
});

describe('three thousand items', () => {
  it('cost the start only the index of what exists', () => {
    const sets = Array.from({ length: 30 }, (_, i) => `s${i}`);
    const index = {
      format: 1,
      sets: sets.map((id) => ({ id, data: `data/${id}.json`, sheets: [{ name: `${id}-0`, image: `${id}-0.webp`, data: `${id}-0.json` }] })),
      scenes: Array.from({ length: 50 }, (_, i) => ({ id: `sc${i}`, name: `Scene ${i}`, sets: [sets[i % 30]], data: `data/scene-sc${i}.json` })),
      packs: Array.from({ length: 30 }, (_, i) => ({ id: `p${i}`, name: `Pack ${i}`, sets: [sets[i]], scenes: [`sc${i + 10}`] })),
    };
    const setData = (id: string) => ({ items: Array.from({ length: 100 }, (_, i) => ({ id: `${id}_i${i}`, name: 'x', set: id, size: [90, 90], tags: ['toy'], parts: {}, states: ['base'] })) });
    const t0 = performance.now();
    const { content, art } = emptyContent();
    addData(content, art, index);
    const start = performance.now() - t0;
    expect(start).toBeLessThan(100);
    expect(JSON.stringify(index).length).toBeLessThan(30_000);
    expect(Object.keys(content.items)).toHaveLength(0);
    const game = new Game(content, newWorld(content));
    expect(game.places()).toHaveLength(50 - 30);

    const heap = process.memoryUsage().heapUsed;
    for (const id of sets) addData(content, art, setData(id), id);
    expect(Object.keys(content.items)).toHaveLength(3000);
    // All the data there could be is a few megabytes; pictures are only ever loaded for where the player is.
    expect((process.memoryUsage().heapUsed - heap) / 1048576).toBeLessThan(60);
  });
});
