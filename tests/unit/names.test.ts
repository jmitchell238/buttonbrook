/** The engine finds content by reading it. No pack, scene, set or item is named anywhere in src/. */
import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ICONS } from '../../src/view/dom';
import { PARTS } from '../../src/sim/registry';
import { SOUNDS } from '../../src/platform/audio';
// @ts-expect-error plain JavaScript shared with the art tools
import * as vocab from '../../content/lib/vocab.mjs';

const art = new URL('../../public/art/data/', import.meta.url);
const root = new URL('../../src/', import.meta.url);

describe('src/', () => {
  it('names no content', () => {
    const places = new Set<string>();
    const items = new Set<string>();
    for (const file of readdirSync(art)) {
      const data = JSON.parse(readFileSync(new URL(file, art), 'utf8'));
      for (const s of data.scenes ?? []) places.add(s.id);
      for (const p of data.packs ?? []) places.add(p.id);
      if (data.set && !['dolls', 'ui'].includes(data.set)) places.add(data.set);
      for (const i of data.items ?? []) items.add(i.id);
    }
    // Words the engine owns may also be the name of a thing.
    const engine = new Set<string>([...Object.keys(ICONS), ...Object.keys(SOUNDS), ...PARTS.map((p) => p.key), ...Object.values(vocab).flat().map(String), 'doll', 'play', 'start', 'sparkle']);
    const wanted = [...places].filter((w) => !Object.keys(ICONS).includes(w) && !vocab.AMBIENT.includes(w)).concat([...items].filter((w) => !engine.has(w)));
    const found: string[] = [];
    const files = readdirSync(root, { recursive: true }).map((f) => String(f).replace(/\\/g, '/')).filter((f) => /\.(ts|css)$/.test(f) && !/^(generated|platform\/sounds|view\/effects)\//.test(f));
    for (const file of files) {
      const text = readFileSync(new URL(file, root), 'utf8');
      for (const word of wanted) if (["'", '"', '`'].some((q) => text.includes(`${q}${word}${q}`))) found.push(`${file}: ${word}`);
    }
    expect(found).toEqual([]);
  });
});
