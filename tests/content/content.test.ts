// The content checks and the art build. Pictures are really rendered, into throwaway folders.
import { execFile } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, describe, expect, it } from 'vitest';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tiny = path.join(project, 'tests/content/fixtures/tiny');
const made: string[] = [];
const TIME = 180_000;

function tool(name: string, ...args: string[]): Promise<{ code: number; out: string }> {
  return new Promise((resolve) => {
    execFile(process.execPath, [path.join(project, 'tools', name), ...args], { cwd: project, maxBuffer: 1 << 24 }, (error, stdout, stderr) =>
      resolve({ code: error ? Number(error.code ?? 1) : 0, out: stdout + stderr }));
  });
}
function temp(copy?: string): string {
  const dir = mkdtempSync(path.join(tmpdir(), 'bb-content-'));
  made.push(dir);
  if (copy) cpSync(copy, dir, { recursive: true });
  return dir;
}
const put = (root: string, file: string, text: string) => {
  mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  writeFileSync(path.join(root, file), text);
};
const read = (root: string, file: string) => JSON.parse(readFileSync(path.join(root, file), 'utf8'));

afterAll(() => made.forEach((d) => rmSync(d, { recursive: true, force: true })));

describe('the game content', () => {
  it('passes every check', async () => {
    const r = await tool('art.mjs', '--check');
    expect(r.out).not.toContain('ERROR');
    expect(r.code).toBe(0);
  }, TIME);
});

describe('the art build', () => {
  it('writes an index, one data file each, and every file the index names', async () => {
    const root = temp(tiny);
    const r = await tool('art.mjs', '--root', root);
    expect(r.code, r.out).toBe(0);
    const index = read(root, 'src/generated/index.json');
    expect(index.format).toBe(1);
    expect(index.scenes.map((s: any) => s.id)).toEqual(['tiny_room']);
    expect(index.packs.map((p: any) => p.id)).toEqual(['tiny']);
    expect(Object.keys(index.frames)).toEqual(['cover/tiny', 'patch/tiny_room']);
    for (const entry of [...index.sets, ...index.scenes, ...index.packs]) {
      for (const file of entry.files) expect(existsSync(path.join(root, 'public/art', file)), file).toBe(true);
    }
    const set = read(root, 'public/art/data/tiny.json');
    expect(set.items).toHaveLength(5);
    expect(set.rules).toHaveLength(1);
    expect(set.frames['item/tiny_chest/open/front']).toBeDefined();
    expect(set.frames['doll/outfit/tiny_tunic/torso'].y).toBeLessThan(-200); // doll space, feet at 0
    expect(read(root, 'public/art/data/scene-tiny_room.json').backdrops.tiny_room.night.length).toBeGreaterThan(1);
  }, TIME);

  it.each([
    ['a duplicate id', "{ id: 'tiny_drum', name: 'x', size: [50, 50], art: { base: f => f.rect(-20, -40, 40, 40, 4, '#c8506b') } }", /items_bad\.mjs: "tiny_drum": duplicate item id/],
    ['missing art', "{ id: 'bad', name: 'x', size: [50, 50] }", /items_bad\.mjs: "bad": missing art/],
    ['a blank picture', "{ id: 'bad', name: 'x', size: [50, 50], art: { base: f => '' } }", /items_bad\.mjs: "bad": item\/bad\/base is blank/],
    ['a clipped picture', "{ id: 'bad', name: 'x', size: [50, 50], art: { base: f => f.rect(-900, -40, 1800, 40, 4, '#c8506b') } }", /"bad": item\/bad\/base is clipped/],
    ['an unknown tag', "{ id: 'bad', name: 'x', size: [50, 50], tags: ['wat'], art: { base: f => f.rect(-20, -40, 40, 40, 4, '#c8506b') } }", /"bad": unknown tag "wat"/],
    ['an unknown part', "{ id: 'bad', name: 'x', size: [50, 50], parts: { fly: true }, art: { base: f => f.rect(-20, -40, 40, 40, 4, '#c8506b') } }", /"bad": unknown part "fly"/],
  ])('rejects %s, naming the file and id', async (_, item, message) => {
    const root = temp(tiny);
    put(root, 'content/sets/tiny/items_bad.mjs', `export default [${item}];\n`);
    const r = await tool('art.mjs', '--root', root);
    expect(r.code).not.toBe(0);
    expect(r.out).toMatch(message);
    expect(existsSync(path.join(root, 'src/generated/index.json'))).toBe(false);
  }, TIME);

  it('rejects unknown ids in scenes and rules', async () => {
    const root = temp(tiny);
    put(root, 'content/rules/tiny.bad.mjs', "export default [{ id: 'bad', when: { do: 'tap', item: { id: 'nothing' } }, then: [{ make: 'nobody' }] }];\n");
    const r = await tool('art.mjs', '--root', root, '--check');
    expect(r.out).toContain('unknown item id "nothing"');
    expect(r.out).toContain('unknown item id "nobody"');
  }, TIME);

  it('will not let a released id disappear until it is retired', async () => {
    const root = temp(tiny);
    expect((await tool('lock.mjs', '--root', root)).code).toBe(0);
    rmSync(path.join(root, 'content/rules/tiny.mjs'));
    const gone = await tool('art.mjs', '--root', root, '--check');
    expect(gone.out).toContain('rule "tiny_boom" was released and has gone');
    put(root, 'content/retired.json', JSON.stringify({ rule: { tiny_boom: 'tiny_bang' } }));
    put(root, 'content/rules/tiny.mjs', "export default [{ id: 'tiny_bang', when: { do: 'tap', item: { id: 'tiny_drum' } }, then: [{ sound: 'drum' }] }];\n");
    const retired = await tool('art.mjs', '--root', root, '--check');
    expect(retired.code, retired.out).toBe(0);
  }, TIME);

  it('builds sets one at a time, even at once', async () => {
    const root = temp(tiny);
    expect((await tool('new.mjs', '--root', root, 'pack', 'halloween')).code).toBe(0);
    expect((await tool('new.mjs', '--root', root, 'item', 'halloween', 'pumpkin_lamp')).code).toBe(0);
    const both = await Promise.all([tool('art.mjs', '--root', root, '--set', 'tiny'), tool('art.mjs', '--root', root, '--set', 'halloween')]);
    for (const r of both) expect(r.code, r.out).toBe(0);
    const again = await tool('art.mjs', '--root', root, '--set', 'halloween');
    expect(again.out).toContain('0 rendered');
    expect(read(root, 'src/generated/index.json').packs.map((p: any) => p.id)).toEqual(['halloween', 'tiny']);
  }, TIME);
});
