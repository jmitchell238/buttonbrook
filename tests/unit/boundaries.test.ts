import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('src/sim', () => {
  it('never reaches for Phaser, the browser or the view', () => {
    const dir = new URL('../../src/sim/', import.meta.url);
    for (const file of readdirSync(dir, { recursive: true }).map(String).filter((f) => f.endsWith('.ts'))) {
      const text = readFileSync(new URL(file.replace(/\\/g, '/'), dir), 'utf8');
      const imports = [...text.matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)].map((m) => m[1]!);
      for (const path of imports) expect(path, file).toMatch(/^\.\.?\//);
      for (const path of imports) expect(path, file).not.toMatch(/view|platform|phaser/);
      expect(text, file).not.toMatch(/\b(document|window|localStorage|indexedDB|navigator|requestAnimationFrame)\b\s*[.(]/);
    }
  });
});
