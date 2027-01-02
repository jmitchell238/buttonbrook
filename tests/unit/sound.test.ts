import { existsSync, readFileSync, statSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bedsFor } from '../../src/platform/ambience';
import { CLIPS, SOUNDS, pickTake, readSwitches } from '../../src/platform/audio';
import { createJukebox, createShuffle } from '../../src/platform/jukebox';
import { PLACES, SONGS, songFiles } from '../../src/platform/songs';

const at = (path: string): URL => new URL(`../../public/${path}`, import.meta.url);

describe('songs and recordings', () => {
  it('has every song file, credited, and playing at some time of day', () => {
    const placed = new Set(Object.values(PLACES).flatMap((p) => p.ids));
    const credits = readFileSync(new URL('../../CREDITS.md', import.meta.url), 'utf8');
    expect(SONGS).toHaveLength(8);
    for (const s of SONGS) {
      expect(existsSync(at(s.file)), s.file).toBe(true);
      expect(placed.has(s.id), s.id).toBe(true);
      expect(s.licenseUrl).toContain('creativecommons.org/licenses/by/4.0');
      expect(credits).toContain(`"${s.title}"`);
    }
    for (const id of placed) expect(SONGS.some((s) => s.id === id), id).toBe(true);
  });
  it('has a small recording for every sound the game can make', () => {
    for (const name of Object.keys(SOUNDS)) expect(CLIPS[name]?.files.length, name).toBeGreaterThan(0);
    for (const clip of Object.values(CLIPS)) for (const f of clip!.files) expect(statSync(at(f)).size, f).toBeLessThan(45_000);
  });
  it('has three or more takes of what is heard most', () => {
    for (const name of ['click', 'pick', 'drop', 'pop', 'cloth', 'rustle', 'wood', 'giggle', 'tweet']) expect(CLIPS[name]!.files.length, name).toBeGreaterThanOrEqual(3);
  });
  it('never plays the same take twice running', () => {
    expect(pickTake(['a', 'b'], 'a', 0)).toBe('b');
    expect(pickTake(['a'], 'a', 0.9)).toBe('a');
    expect(pickTake([], undefined, 0)).toBeNull();
  });
});

describe('the outdoor bed', () => {
  it('has birds by day, crickets at night, the brook by the brook and quiet indoors', () => {
    expect(bedsFor({ ambient: 'garden' }, 'day')).toEqual(['birds']);
    expect(bedsFor({ ambient: 'brook' }, 'night')).toEqual(['crickets', 'brook']);
    expect(bedsFor({ ambient: 'indoor' }, 'day')).toEqual([]);
    expect(bedsFor({ ambient: 'snow' }, 'dusk')).toEqual([]);
    expect(bedsFor(undefined, 'dusk')).toEqual(['birds']);
  });
});

describe('switches', () => {
  const from = (saved: Record<string, string>) => readSwitches((k) => saved[k] ?? null);
  it('turns both off for a save that was muted, and on otherwise', () => {
    expect(from({ 'buttonbrook:muted': '1' })).toEqual({ music: false, sounds: false });
    expect(from({})).toEqual({ music: true, sounds: true });
  });
  it('lets the new switches overrule the old mute', () => {
    expect(from({ 'buttonbrook:muted': '1', 'buttonbrook:sounds': '1' })).toEqual({ music: false, sounds: true });
    expect(from({ 'buttonbrook:music': '0' })).toEqual({ music: false, sounds: true });
  });
});

class FakeAudio {
  static all: FakeAudio[] = [];
  src = '';
  volume = 1;
  paused = true;
  currentTime = 0;
  private handlers: Record<string, () => void> = {};
  constructor() { FakeAudio.all.push(this); }
  addEventListener(type: string, fn: () => void): void { this.handlers[type] = fn; }
  play(): Promise<void> { this.paused = false; return Promise.resolve(); }
  pause(): void { this.paused = true; }
  end(): void { this.paused = true; this.handlers['ended']?.(); }
}

describe('music', () => {
  const cache = new Map<string, string>();
  let on = true;
  const make = () => createJukebox({ game: 'buttonbrook', files: songFiles('/g/'), places: PLACES, enabled: () => on, random: () => 0.1 });
  const settle = (ms = 2000) => vi.advanceTimersByTimeAsync(ms);
  const sounding = () => FakeAudio.all.filter((a) => !a.paused && a.src.startsWith('blob:song'));

  beforeEach(() => {
    vi.useFakeTimers();
    FakeAudio.all = [];
    cache.clear();
    on = true;
    vi.stubGlobal('Audio', FakeAudio);
    vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => undefined });
    vi.stubGlobal('caches', {
      open: async () => ({
        match: async (url: string) => (cache.has(url) ? { blob: async () => cache.get(url) } : undefined),
        put: async (url: string) => void cache.set(url, url),
        keys: async () => [...cache.keys()].map((url) => ({ url })),
        delete: async (r: { url: string }) => cache.delete(r.url),
      }),
    });
    vi.stubGlobal('fetch', async (url: string) => ({ ok: true, status: 200, clone: () => ({}), blob: async () => url }));
    vi.spyOn(URL, 'createObjectURL').mockImplementation((b) => (typeof b === 'string' ? `blob:song:${b}` : 'blob:silence'));
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('plays every song before any repeats, never the same twice running', () => {
    const ids = [...PLACES.day.ids];
    const shuffle = createShuffle(ids, null);
    const played: string[] = [];
    for (let i = 0; i < ids.length * 5; i++) {
      const id = shuffle.pick(ids, played.at(-1))!;
      shuffle.take(id);
      expect(id).not.toBe(played.at(-1));
      played.push(id);
    }
    for (let i = 0; i < played.length; i += ids.length) expect(new Set(played.slice(i, i + ids.length)).size).toBe(ids.length);
  });
  it('starts at the first tap, keeps all the songs, and rests 20 to 60 seconds between them', async () => {
    const box = make();
    expect(box.status().current).toBeNull();
    box.unlock();
    await settle();
    const first = box.status().current!;
    expect(PLACES.day.ids).toContain(first);
    expect(cache.size).toBe(8);
    (sounding()[0] as FakeAudio).end();
    await settle(19_000);
    expect(box.status().current).toBeNull();
    await settle(42_000);
    expect(box.status().current).not.toBeNull();
    expect(box.status().current).not.toBe(first);
  });
  it('stops for the Music switch', async () => {
    const box = make();
    box.unlock();
    await settle();
    on = false;
    box.refresh();
    expect(box.status().current).toBeNull();
    expect(sounding()).toHaveLength(0);
  });
});
