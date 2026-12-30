// npm run lock - run at release. Records every id in the game as permanent. Ids are only ever added here.
import path from 'node:path';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';
import { load, ids } from './lib/load.mjs';
import { build } from './lib/build.mjs';
import { writeAtomic } from './lib/fsx.mjs';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { values } = parseArgs({ options: { root: { type: 'string' }, out: { type: 'string' } } });
const root = path.resolve(values.root ?? project);
const result = await build({ root, out: path.resolve(values.out ?? root), check: true });
if (!result.ok) { console.log('lock: fix the errors first; nothing was locked'); process.exit(1); }

const content = await load(root), lock = { format: 1, ...content.lock };
let added = 0;
for (const [kind, now] of Object.entries(ids(content))) {
  const all = { ...lock[kind] };
  for (const [id, owner] of Object.entries(now)) if (all[id] === undefined) { all[id] = owner; added++; }
  lock[kind] = Object.fromEntries(Object.entries(all).sort());
}
writeAtomic(path.join(root, 'content', 'ids.lock.json'), JSON.stringify(lock, null, 1) + '\n');
console.log(`lock: ${added} new id(s) locked in content/ids.lock.json`);
