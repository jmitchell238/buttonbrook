// npm run art                      build everything
// npm run art -- --set christmas   build one set (items, its dolls.mjs, its scenes, packs and rules)
// npm run art -- --check           run every check, write nothing but the render cache
// --root <dir>  folder holding content/   --out <dir>  folder that receives public/art and src/generated
import path from 'node:path';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';
import { build } from './lib/build.mjs';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { values, positionals } = parseArgs({ allowPositionals: true, options: { set: { type: 'string', multiple: true }, check: { type: 'boolean' }, root: { type: 'string' }, out: { type: 'string' } } });
const root = path.resolve(values.root ?? project);
const sets = [...(values.set ?? []), ...positionals].flatMap(s => s.split(',')).filter(Boolean);
const result = await build({ root, out: path.resolve(values.out ?? root), sets: sets.length ? sets : undefined, check: values.check || process.env.npm_config_check === 'true' });
process.exitCode = result.ok ? 0 : 1;
