// Reads every content file. A file that fails to load is reported, not thrown.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { readJson } from './fsx.mjs';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const list = dir => fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.mjs')).sort() : [];
const dirs = dir => fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name).sort() : [];
/** Names of the engine's plug-in files: each is a part or cooking style content may use. */
const registry = folder => {
  const dir = path.join(project, 'src/sim/registry', folder);
  return fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.ts') && !/\.(test|d)\.ts$|^index\./.test(f)).map(f => f.slice(0, -3)) : [];
};

export async function load(root) {
  const content = path.join(root, 'content');
  const out = { sets: [], items: [], scenes: [], packs: [], rules: [], pieces: [], cast: [], ui: [], extraTags: [], failed: [],
    parts: registry('parts'), cooking: registry('cooking'),
    lock: readJson(path.join(content, 'ids.lock.json')), retired: readJson(path.join(content, 'retired.json')) || {} };
  const rel = p => path.relative(root, p).replaceAll('\\', '/');

  const read = async (file, array) => {
    try {
      const value = (await import(pathToFileURL(file).href)).default;
      if (value === undefined) throw new Error('there is no "export default"');
      if (array && !Array.isArray(value)) throw new Error('the default export must be an array');
      return value;
    } catch (e) {
      out.failed.push({ file: rel(file), message: e.message, source: fs.readFileSync(file, 'utf8') });
      return null;
    }
  };
  const add = (bucket, values, file, owner) => {
    for (const v of values || []) {
      if (!v || typeof v !== 'object') { out.failed.push({ file: rel(file), message: 'contains an entry that is not an object', source: '' }); continue; }
      bucket.push({ def: v, file: rel(file), owner: typeof owner === 'function' ? owner(v) : owner });
    }
  };
  const addPieces = (value, file, owner) => {
    if (!value) return;
    add(out.cast, value.filter(v => v?.type === 'cast'), file, owner);
    add(out.pieces, value.filter(v => v?.type !== 'cast'), file, owner);
  };

  for (const set of dirs(path.join(content, 'sets'))) {
    out.sets.push(set);
    const dir = path.join(content, 'sets', set);
    for (const f of list(dir)) {
      const file = path.join(dir, f);
      if (f === 'dolls.mjs') addPieces(await read(file, true), file, set);
      else if (f === 'tags.mjs') out.extraTags.push(...(await read(file, true)) || []);
      else if (f.startsWith('items')) add(out.items, await read(file, true), file, set);
      // any other file in the folder is a helper that items.mjs imports
    }
  }
  for (const f of list(path.join(content, 'dolls'))) {
    if (f === 'rig.mjs') continue;
    const file = path.join(content, 'dolls', f);
    addPieces(await read(file, true), file, 'dolls');
  }
  for (const [bucket, folder] of [['scenes', 'scenes'], ['packs', 'packs']]) {
    for (const f of list(path.join(content, folder))) {
      const file = path.join(content, folder, f), value = await read(file, false);
      if (value) add(out[bucket], [value], file, v => v.sets?.[0] ?? 'unknown');
    }
  }
  for (const f of list(path.join(content, 'rules'))) {
    const file = path.join(content, 'rules', f);
    add(out.rules, await read(file, true), file, f.slice(0, -4).split('.')[0]);
  }
  for (const f of list(path.join(content, 'ui'))) {
    const file = path.join(content, 'ui', f);
    add(out.ui, await read(file, true), file, 'ui');
  }
  return out;
}

/** Every permanent id in the content, by kind: id -> owning set. */
export function ids(c) {
  const of = (entries, key = e => e.def.id) => Object.fromEntries(entries.map(e => [key(e), e.owner]).sort());
  return {
    set: Object.fromEntries(c.sets.map(s => [s, s])), item: of(c.items), scene: of(c.scenes), pack: of(c.packs), rule: of(c.rules),
    piece: of(c.pieces, e => `${e.def.type}/${e.def.id}`), cast: of(c.cast),
  };
}
