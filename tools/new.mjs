// Starter files that pass every check at once.
// npm run new -- set library
// npm run new -- item library reading_lamp
// npm run new -- scene library            (uses set "library", making it if needed; or: scene attic home)
// npm run new -- pack halloween           (a set, a scene and the pack)
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { values, positionals } = parseArgs({ allowPositionals: true, options: { root: { type: 'string' } } });
const content = path.join(path.resolve(values.root ?? project), 'content');
const [kind, a, b] = positionals;

const stop = message => { console.log(`new: ${message}`); process.exit(1); };
const id = v => /^[a-z][a-z0-9_]*$/.test(v ?? '') ? v : stop(`"${v ?? ''}" is not an id: use lowercase letters, numbers and underscores`);
const title = v => v.replace(/_/g, ' ').replace(/^./, c => c.toUpperCase());
const write = (file, text) => {
  const full = path.join(content, file);
  if (fs.existsSync(full)) stop(`content/${file} is already there`);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, text);
  console.log(`new: content/${file}`);
};
const has = file => fs.existsSync(path.join(content, file));
const item = (name, label) => `  {
    id: '${name}',
    name: '${label}',
    size: [120, 100],
    art: { base: f => f.shade(0, -2, 66, 9) + f.rect(-60, -96, 120, 96, 16, f.PAL.wood, { stitch: true }) + f.heart(0, -52, 20, f.PAL.berry) },
    tags: ['container'],
    parts: { container: { slots: [[-28, -30], [28, -30]], accepts: null } },
  },
`;

const newSet = s => write(`sets/${s}/items.mjs`, `// The ${title(s)} set. See docs/ART_GUIDE.md.\nexport default [\n${item(`${s}_crate`, `${title(s)} crate`)}];\n`);
const newScene = (s, set, crate) => write(`scenes/${s}.mjs`, `// Replace the backdrop and patch with real art. See docs/ART_GUIDE.md.
const W = 2400, H = 1200;
const LIGHTS = [[1200, 420, 480, '#ffd27a']];

export default {
  id: '${s}',
  name: '${title(s)}',
  width: W,
  sets: ['${set}'],
  theme: 'day',
  ambient: 'indoor',
  lights: LIGHTS,
  backdrop: (f, time) => f.flat(f.d.rect(0, 0, W, 880), '#f6e3c5') + f.flat(f.d.rect(0, 866, W, H - 866), '#d3a173') +
    f.flat(f.d.rect(0, 838, W, 30), '#fbf1de') + f.paper(f.d.rect(980, 220, 440, 300, 24), '#fbf1de') +
    f.wash(W, H, time, LIGHTS) + f.flat(f.d.rect(1000, 240, 400, 260, 14), time === 'day' ? '#a9d8e6' : time === 'dusk' ? '#f0a878' : '#2c2f6e'),
  patch: f => f.rect(6, 6, 208, 208, 34, '#f6e3c5', { stitch: true }) + f.heart(110, 104, 52, f.PAL.berry),
  place: [${crate ? `{ item: '${crate}', x: 1200, y: 1040 }` : ''}],
  dolls: [],
};
`);

if (kind === 'set') newSet(id(a));
else if (kind === 'item') {
  const set = id(a), name = id(b);
  if (!has(`sets/${set}`)) stop(`there is no set "${set}" (make it first: npm run new -- set ${set})`);
  write(`sets/${set}/items_${name}.mjs`, `export default [\n${item(name, title(name))}];\n`);
} else if (kind === 'scene') {
  const scene = id(a), set = b ? id(b) : scene, fresh = !has(`sets/${set}`);
  if (has(`scenes/${scene}.mjs`)) stop(`content/scenes/${scene}.mjs is already there`);
  if (fresh) newSet(set);
  newScene(scene, set, fresh ? `${set}_crate` : null);
} else if (kind === 'pack') {
  const pack = id(a), room = `${pack}_room`, fresh = !has(`sets/${pack}`);
  if (has(`packs/${pack}.mjs`)) stop(`content/packs/${pack}.mjs is already there`);
  if (fresh) newSet(pack);
  if (!has(`scenes/${room}.mjs`)) newScene(room, pack, fresh ? `${pack}_crate` : null);
  write(`packs/${pack}.mjs`, `export default {
  id: '${pack}',
  name: '${title(pack)}',
  cover: f => f.rect(0, 0, 600, 400, 0, '#f6e3c5') + f.rect(20, 20, 560, 360, 30, '#8a6fa8', { stitch: true }) + f.heart(300, 200, 90, f.PAL.cream),
  sets: ['${pack}'],
  scenes: ['${room}'],
  dolls: {},
};
`);
} else stop('use: set <name> | item <set> <id> | scene <id> [set] | pack <name>');
console.log(`new: now run  npm run art -- --set ${kind === 'scene' ? b ?? a : a}`);
