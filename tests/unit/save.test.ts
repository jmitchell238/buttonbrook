import { describe, expect, it } from 'vitest';
import { Game, newWorld } from '../../src/sim/game';
import { DamagedSaveError, NewerSaveError, SCHEMA, checksum, deserialize, serialize } from '../../src/sim/save';
import { fixture } from '../fixtures/content';

const content = fixture();
const world = () => {
  const g = new Game(content, newWorld(content));
  g.ensureScene('kitchen');
  return g.world;
};

describe('saving', () => {
  it('comes back the same', () => {
    const w = world();
    expect(deserialize(serialize(w), content)).toEqual(JSON.parse(JSON.stringify(w)));
  });
  it('upgrades an older version one step at a time', () => {
    const text = serialize(world()).replace(`"schema":${SCHEMA}`, '"schema":1');
    const out = deserialize(text, content, { 1: (d) => ({ ...d, world: { ...d.world, time: 'dusk' } }), 2: (d) => ({ ...d, world: { ...d.world, scene: 'bedroom' } }) }, 3);
    expect(out.time).toBe('dusk');
    expect(out.scene).toBe('bedroom');
  });
  it('cheers Pip up once in games from version 1, and leaves a chilly face chosen later', () => {
    const w = world();
    const doll = Object.values(w.things).find((i) => i.look)!;
    Object.assign(doll.look!, { name: 'Pip', face: 'brr' });
    const now = serialize(w);
    expect(deserialize(now.replace(`"schema":${SCHEMA}`, '"schema":1'), content).things[doll.uid]!.look!.face).toBe('happy');
    expect(deserialize(now, content).things[doll.uid]!.look!.face).toBe('brr');
  });
  it('refuses a newer or damaged save', () => {
    const text = serialize(world());
    expect(() => deserialize(text.replace(`"schema":${SCHEMA}`, '"schema":99'), content)).toThrow(NewerSaveError);
    expect(() => deserialize(text.slice(0, 100), content)).toThrow(DamagedSaveError);
    expect(() => deserialize('{}', content)).toThrow(DamagedSaveError);
  });
  it('keeps things it does not know exactly where they are', () => {
    const w = world();
    const teapot = Object.values(w.things).find((i) => i.def === 'teapot')!;
    teapot.def = 'item_from_an_unloaded_pack';
    const out = deserialize(serialize(w), content);
    expect(out.things[teapot.uid]).toEqual(JSON.parse(JSON.stringify(teapot)));
  });
  it('replaces retired ids', () => {
    const w = world();
    const teapot = Object.values(w.things).find((i) => i.def === 'teapot')!;
    teapot.def = 'old_pot';
    const out = deserialize(serialize(w), { ...content, retired: { old_pot: 'teapot' } });
    expect(out.things[teapot.uid]!.def).toBe('teapot');
  });
  it('puts a thing with nowhere to be in the mending box', () => {
    const w = world();
    const teapot = Object.values(w.things).find((i) => i.def === 'teapot')!;
    teapot.at = { k: 'slot', of: 99999, slot: 0 };
    expect(deserialize(serialize(w), content).things[teapot.uid]!.at).toEqual({ k: 'box' });
  });
  it('has a checksum that notices a change', () => {
    expect(checksum('abc')).not.toBe(checksum('abd'));
  });
});
