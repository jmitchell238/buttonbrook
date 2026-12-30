import { describe, expect, it } from 'vitest';
import { SaveStore, type KV } from '../../src/platform/storage';
import { cameFromHub } from '../../src/platform/hub';

function memory() {
  const data = new Map<string, unknown>();
  const state = { failing: false, writes: 0 };
  const kv: KV = {
    get: async (k) => {
      if (state.failing) throw new Error('nope');
      return data.get(k);
    },
    set: async (k, v) => {
      state.writes++;
      data.set(k, structuredClone(v));
    },
    delete: async (k) => void data.delete(k),
  };
  return { kv, data, state };
}

describe('save places', () => {
  it('writes two copies in turn and loads the newest', async () => {
    const m = memory();
    const s = new SaveStore(m.kv);
    expect(await s.load(1)).toEqual({ status: 'empty' });
    for (const t of ['one', 'two', 'three']) await s.save(1, t);
    expect([...m.data.keys()].sort()).toEqual(['slot1-a', 'slot1-b']);
    expect(await s.load(1)).toEqual({ status: 'ok', text: 'three' });
  });
  it('falls back to the other copy when the newest is damaged, and writes over the damaged one', async () => {
    const m = memory();
    const s = new SaveStore(m.kv);
    await s.load(1);
    await s.save(1, 'one');
    await s.save(1, 'two');
    const newest = [...m.data.entries()].find(([, v]) => (v as { text: string }).text === 'two')!;
    m.data.set(newest[0], { ...(newest[1] as object), text: 'tw' });
    expect(await s.load(1)).toEqual({ status: 'ok', text: 'one' });
    await s.save(1, 'three');
    expect((m.data.get(newest[0]) as { text: string }).text).toBe('three');
  });
  it('never writes over a place that could not be read', async () => {
    const m = memory();
    const s = new SaveStore(m.kv);
    m.state.failing = true;
    await expect(s.load(2)).rejects.toThrow();
    m.state.failing = false;
    await expect(s.save(2, 'x')).rejects.toThrow();
    m.data.set('slot3-a', { seq: 1, sum: 'bad', text: 'torn' });
    expect(await s.load(3)).toEqual({ status: 'broken' });
    await expect(s.save(3, 'x')).rejects.toThrow();
    expect(m.state.writes).toBe(0);
    await s.erase(3);
    await s.save(3, 'fresh');
    expect(await s.load(3)).toEqual({ status: 'ok', text: 'fresh' });
  });
});

describe('the arcade hub', () => {
  it('is linked only for players who came from it', () => {
    expect(cameFromHub('', '?from=hub', null)).toBe(true);
    expect(cameFromHub('https://x.github.io/arcade-hub/', '', null)).toBe(true);
    expect(cameFromHub('', '', null)).toBe(false);
  });
});
