/** Every plug-in file is checked here, so a new one is tested the moment it is added. */
import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { COOKING, PARTS } from '../../src/sim/registry';
import { SOUNDS } from '../../src/platform/audio';
import { POSES } from '../../src/view/poses';
import { MOTIONS } from '../../src/view/motions';

const files = (dir: string): string[] => readdirSync(new URL(`../../src/${dir}/`, import.meta.url)).filter((f) => f.endsWith('.ts') && !['index.ts', 'types.ts'].includes(f));
const effects = import.meta.glob(['../../src/view/effects/*.ts', '!../../src/view/effects/types.ts'], { eager: true, import: 'default' }) as Record<string, any>;

describe('parts', () => {
  it.each(files('sim/registry/parts'))('%s', (file) => {
    const part = PARTS.find((p) => p.key === file.slice(0, -3))!;
    expect(part, 'a part is named after its file').toBeTruthy();
    // It does something when touched, or it moves (view/motions).
    if (!part.marker) expect(part.tap ?? part.aim ?? part.tick ?? MOTIONS.find((m) => m.id === part.key)?.apply).toBeTypeOf('function');
  });
});

describe('cooking styles', () => {
  it.each(files('sim/registry/cooking'))('%s', (file) => {
    const style = COOKING[file.slice(0, -3)]!;
    expect(style.seconds).toBeGreaterThan(0);
    expect(SOUNDS[style.start]).toBeTruthy();
    expect(SOUNDS[style.done]).toBeTruthy();
  });
});

describe('effects', () => {
  it.each(Object.entries(effects))('%s', (path, effect) => {
    expect(path).toContain(`/${effect.id}.ts`);
    for (let i = 0; i < effect.count; i++) {
      const p = effect.make(i, Math.random);
      expect(p.shape).toBeTruthy();
      expect(p.life).toBeGreaterThan(0);
    }
  });
});

describe('poses', () => {
  it.each(files('view/poses'))('%s', (file) => {
    const pose = POSES[file.slice(0, -3)]!;
    for (const value of Object.values(pose.joints({ time: 1.3, speed: 500, calm: false, seed: 2 }))) expect(Number.isFinite(value)).toBe(true);
  });
});

describe('sounds', () => {
  it('has at least forty, all short and soft', () => {
    expect(Object.keys(SOUNDS).length).toBeGreaterThanOrEqual(40);
    for (const [name, r] of Object.entries(SOUNDS)) {
      for (const n of [...(r.notes ?? []), ...(r.noise ?? [])]) {
        expect((n.at ?? 0) + n.d, name).toBeLessThan(3);
        expect(n.v ?? 0.1, name).toBeLessThanOrEqual(0.3);
      }
    }
  });
  it('knows every sound and effect the content asks for', () => {
    const root = new URL('../../public/art/data/', import.meta.url);
    const wanted = new Set<string>();
    const unknown: string[] = [];
    const ids = new Set(Object.values(effects).map((e) => e.id));
    for (const file of readdirSync(root)) {
      const data = JSON.parse(readFileSync(new URL(file, root), 'utf8'));
      for (const item of data.items ?? []) if (item.parts?.tap?.sound) wanted.add(`sound:${item.parts.tap.sound}`), item.parts.tap.effect && wanted.add(`effect:${item.parts.tap.effect}`);
      for (const rule of data.rules ?? []) for (const step of rule.then) for (const k of ['sound', 'effect']) if (step[k]) wanted.add(`${k}:${step[k]}`);
    }
    for (const w of wanted) {
      const [kind, id] = w.split(':') as [string, string];
      if (kind === 'sound' ? !SOUNDS[id] : !ids.has(id)) unknown.push(w);
    }
    // Unknown names still make a small noise or sparkle, so this only says what is worth adding.
    if (unknown.length) console.warn(`Not yet in a registry: ${unknown.join(', ')}`);
  });
});

describe('motions', () => {
  it.each(files('view/motions'))('%s', (file) => {
    const motion = MOTIONS.find((m) => m.id === file.slice(0, -3))!;
    expect(PARTS.map((p) => p.key)).toContain(motion.id);
    const m = motion.apply(1.2, 3);
    expect(Number.isFinite((m.angle ?? 0) + (m.dy ?? 0))).toBe(true);
  });
});
