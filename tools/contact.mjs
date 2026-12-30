// Contact sheets for a person to look at, in art/contact/.
// npm run contact -- --set home                    every picture and state, on a light and a dark ground
// npm run contact -- --scene kitchen --time night  a full scene with its starting things (no --time: all three)
// npm run contact -- --dolls                       every piece on every size, plus poses
// Options: --no-build  --root <dir>  --out <dir>
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { build } from './lib/build.mjs';
import { readJson, writeAtomic, listFiles } from './lib/fsx.mjs';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { values, positionals } = parseArgs({ allowPositionals: true, options: { set: { type: 'string', multiple: true }, scene: { type: 'string' }, time: { type: 'string' }, dolls: { type: 'boolean' }, 'no-build': { type: 'boolean' }, root: { type: 'string' }, out: { type: 'string' } } });
const root = path.resolve(values.root ?? project), out = path.resolve(values.out ?? root);
const artDir = path.join(out, 'public', 'art'), dataDir = path.join(artDir, 'data'), target = path.join(out, 'art', 'contact');
// A root script without "--" loses flag names to npm and passes only their values; work out what each word is.
const sets = [...(values.set ?? [])];
for (const word of positionals) {
  if (['day', 'dusk', 'night'].includes(word)) values.time = word;
  else if (fs.existsSync(path.join(root, 'content', 'scenes', `${word}.mjs`))) values.scene = word;
  else sets.push(word);
}
values.dolls ||= process.env.npm_config_dolls === 'true';
sets.splice(0, sets.length, ...sets.flatMap(s => s.split(',')).filter(Boolean));
if (!sets.length && !values.scene && !values.dolls) { console.log('contact: give --set <name>, --scene <id> or --dolls'); process.exit(1); }

if (!values['no-build']) {
  const sceneSets = values.scene ? readJson(path.join(dataDir, `scene-${values.scene}.json`))?.scenes[0].sets : [];
  const only = sceneSets ? [...new Set([...sets, ...sceneSets, ...(values.dolls || values.scene ? ['dolls'] : [])])] : undefined;
  const result = await build({ root, out, sets: only?.length ? only : undefined, log: m => { if (/ERROR|^art:/.test(m)) console.log(m); } });
  if (!result.ok) process.exit(1);
}

const data = listFiles(dataDir).filter(f => f.endsWith('.json')).map(f => readJson(path.join(dataDir, f)));
const index = readJson(path.join(out, 'src', 'generated', 'index.json'));
const rig = index.rig;
const all = key => data.flatMap(d => d[key] || []);
const frames = Object.assign({}, ...data.map(d => d.frames));
const items = new Map(all('items').map(i => [i.id, i])), pieces = new Map(all('pieces').map(p => [`${p.type}/${p.id}`, p])), cast = new Map(all('cast').map(c => [c.id, c]));

const atlases = new Map(), uris = new Map();
async function uri(name) {
  if (uris.has(name)) return uris.get(name);
  const f = frames[name];
  if (!atlases.has(f.sheet)) atlases.set(f.sheet, { json: readJson(path.join(artDir, `${f.sheet}.json`)), image: fs.readFileSync(path.join(artDir, `${f.sheet}.webp`)) });
  const a = atlases.get(f.sheet), r = a.json.frames[name].frame;
  const png = await sharp(a.image).extract({ left: r.x, top: r.y, width: r.w, height: r.h }).png().toBuffer();
  const value = 'data:image/png;base64,' + png.toString('base64');
  uris.set(name, value);
  return value;
}

const tints = new Set();
const tint = colour => {
  if (!colour || colour.toLowerCase() === '#ffffff') return '';
  tints.add(colour.toLowerCase());
  return ` filter="url(#t${colour.slice(1).toLowerCase()})"`;
};
const defs = () => [...tints].map(c => {
  const [r, g, b] = [1, 3, 5].map(i => (parseInt(c.slice(i, i + 2), 16) / 255).toFixed(4));
  return `<filter id="t${c.slice(1)}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${r} 0 0 0 0 0 ${g} 0 0 0 0 0 ${b} 0 0 0 0 0 1 0"/></filter>`;
}).join('');
const times = (a, b) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * parseInt(b.slice(i, i + 2), 16) / 255).toString(16).padStart(2, '0')).join('');
const image = async (name, x, y, colour) => {
  const f = frames[name];
  return `<image x="${x + f.x}" y="${y + f.y}" width="${f.w}" height="${f.h}" preserveAspectRatio="none" xlink:href="${await uri(name)}"${tint(colour)}/>`;
};
const save = async (file, width, height, body, ground, zoom = 1) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs>${defs()}</defs>${ground ? `<rect width="${width}" height="${height}" fill="${ground}"/>` : ''}${body}</svg>`;
  writeAtomic(path.join(target, file), new Resvg(svg, { fitTo: { mode: 'zoom', value: zoom }, font: { loadSystemFonts: true, defaultFontFamily: 'Arial' } }).render().asPng());
  console.log(`contact: art/contact/${file}`);
};
const label = (x, y, text, colour, size = 15) => `<text x="${x}" y="${y}" font-family="Arial" font-size="${size}" fill="${colour}" text-anchor="middle">${text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;

/* ---------- dolls ---------- */
// The same composition the game does: layers by draw order, each at its joint, pairs mirrored on the right.
async function doll(look, { pose = 'stand', light = '#ffffff' } = {}) {
  const d = { head: 'person_round', face: 'happy', outfit: 'dress', shoes: 'boots', skin: '#ffd9b8', hairColor: '#5c3a34', extras: [], ...look };
  const outfit = pieces.get(`outfit/${d.outfit}`), layers = [];
  const use = (type, id, colour, only) => {
    const p = pieces.get(`${type}/${id}`);
    if (!p) return;
    for (const name of p.layers) {
      if (only && !only.includes(name)) continue;
      const l = { ...rig.layers[type][name], ...p.at?.[name] };
      layers.push({ ...l, name, frame: `doll/${type}/${id}/${name}`, colour: l.tint ? colour : '#ffffff' });
    }
  };
  if (d.fig) use('fig', 'fig', '#ffffff', ['tail', 'body', 'head', 'open', 'mouth']);
  else {
    use('skin', 'body', d.skin);
    use('head', d.head, d.skin);
    use('face', d.face, '#ffffff', ['open', 'mouth']);
    if (d.hair) use('hair', d.hair, d.hairColor);
    use('outfit', d.outfit, d.outfitColor ?? outfit?.color);
    if (d.shoes) use('shoes', d.shoes);
    if (d.hat) use('hat', d.hat);
    for (const e of d.extras) use('extra', e);
  }
  layers.sort((a, b) => a.z - b.z);
  const turn = { stand: {}, sit: { legL: 68 }, dance: { armL: 75, legL: 14 }, hold: { armL: -28 }, carried: { armL: 128, legL: 10 }, eat: { armL: -55 }, lie: {} }[pose] || {};
  let body = '';
  for (const l of layers) {
    const j = rig.joints[l.joint], side = l.joint.replace(/[LR]$/, ''), angle = turn[side + 'L'];
    let one = await image(l.frame, 0, 0, light === '#ffffff' ? l.colour : times(l.colour, light));
    if (angle) one = `<g transform="rotate(${angle} ${j[0]} ${j[1]})">${one}</g>`;
    body += one + (l.pair ? `<g transform="scale(-1 1)">${one}</g>` : '');
  }
  if (pose === 'sit') body = `<g transform="translate(0 34)">${body}</g>`;
  if (pose === 'lie') body = `<g transform="translate(200 -90) rotate(-90)">${body}</g>`;
  return body;
}
const sizeOf = look => typeof look.size === 'string' ? rig.sizes[look.size] : look.size ?? 1;
async function figure(look, x, y, scale, options) {
  const fig = look.fig;
  return `<g transform="translate(${x} ${y}) scale(${scale * (fig ? 1 : 1)})">${fig ? `<g transform="translate(20 0)">${await doll(look, options)}</g>` : await doll(look, options)}</g>`;
}

async function dollSheets() {
  const ids = type => [...pieces.values()].filter(p => p.type === type).map(p => p.id);
  const base = { hair: 'bun', outfit: 'dress', shoes: 'boots' };
  const groups = [
    ['outfits', ids('outfit').map(o => [o, { ...base, outfit: o }])],
    ['hair', ids('hair').map((h, i) => [h, { ...base, hair: h, hairColor: rig.yarn[i % rig.yarn.length], outfit: 'tee_shorts', outfitColor: rig.cloth[i % rig.cloth.length] }])],
    ['hats', ids('hat').map((h, i) => [h, { ...base, hair: ['bob', 'braids', 'short'][i % 3], hat: h, outfit: 'jumper_skirt' }])],
    ['faces', ids('face').map(f => [f, { ...base, face: f, hair: 'swoop', outfit: 'pajamas' }])],
    ['extras', ids('extra').map(e => [e, { ...base, hair: 'short', extras: [e], outfit: 'overalls' }])],
    ['shoes', ids('shoes').map(s => [s, { ...base, shoes: s, hair: 'pigtails', outfit: 'tee_shorts' }])],
    ['heads_and_skin', [...ids('head').map(h => [h, { ...base, head: h, hair: h.startsWith('person') ? 'puffs' : '', skin: pieces.get(`head/${h}`).color ?? '#d2976e', outfit: 'overalls' }]),
      ...rig.skin.map((s, i) => [`skin ${i + 1}`, { ...base, skin: s, hair: 'crop', outfit: 'tee_shorts', outfitColor: rig.cloth[i % rig.cloth.length] }]),
      ...[...cast.values()].map(c => [c.name, c])]],
  ];
  const sizes = Object.entries(rig.sizes), cw = 270, ch = 500;
  for (const [name, list] of groups) {
    const cols = Math.min(8, list.length), rows = Math.ceil(list.length / cols), sized = name === 'heads_and_skin' ? [['grownup', 1]] : sizes;
    let body = '', y = 0;
    for (const [sizeName, s] of sized) {
      const h = Math.round(ch * (s * .8 + .2));
      for (let i = 0; i < list.length; i++) {
        const [text, look] = list[i], x = (i % cols) * cw + cw / 2, foot = y + Math.floor(i / cols) * h + h - 34;
        body += await figure(look, x, foot, look.size && name === 'heads_and_skin' ? sizeOf(look) : s);
        body += label(x, foot + 26, sized.length > 1 ? `${text} (${sizeName})` : text, '#5b3a52', 18);
      }
      y += rows * h;
    }
    await save(`dolls-${name}.png`, cols * cw, y, body, '#f1e2c8', .75);
  }
  const poses = ['stand', 'sit', 'lie', 'hold', 'eat', 'dance', 'carried'];
  let body = '', row = 0;
  for (const [text, look] of [['dress', { ...base }], ['overalls', { ...base, outfit: 'overalls', extras: ['mittens'] }], ['coat cape', { ...base, outfit: 'coat', hair: 'long', extras: ['cape'], hat: 'bobble_hat' }]]) {
    for (let i = 0; i < poses.length; i++) {
      const x = i * 480 + 240, foot = row * 520 + 480;
      body += await figure(look, x, foot, 1, { pose: poses[i] }) + label(x, foot + 30, `${poses[i]} - ${text}`, '#5b3a52', 20);
    }
    row++;
  }
  await save('dolls-poses.png', poses.length * 480, row * 520 + 20, body, '#f1e2c8', .5);
}

/* ---------- a set ---------- */
async function setSheets(set) {
  const names = data.filter(d => d.set === set && !d.scenes && !d.packs).flatMap(d => Object.keys(d.frames)).sort();
  const covers = data.filter(d => d.set === set && (d.scenes || d.packs)).flatMap(d => Object.keys(d.frames));
  names.push(...covers);
  if (!names.length) { console.log(`contact: nothing built for set "${set}"`); return; }
  const cw = 250, ch = 250, cols = 8, perPage = 64;
  for (let page = 0; page * perPage < names.length; page++) {
    const list = names.slice(page * perPage, (page + 1) * perPage);
    for (const [ground, bg, ink] of [['light', '#f6e8cf', '#4a2f42'], ['dark', '#3a2d4f', '#f6e8cf']]) {
      let body = '';
      for (let i = 0; i < list.length; i++) {
        const name = list[i], f = frames[name], cx = (i % cols) * cw + cw / 2, top = Math.floor(i / cols) * ch;
        const k = Math.min(1.5, (cw - 20) / f.w, (ch - 50) / f.h);
        const item = items.get(name.split('/')[1]);
        const front = frames[`${name}/front`] ? await image(`${name}/front`, 0, 0) : '';
        body += `<g transform="translate(${cx - (f.x + f.w / 2) * k} ${top + (ch - 30) / 2 + 4 - (f.y + f.h / 2) * k}) scale(${k})">${await image(name, 0, 0)}${front}</g>`;
        body += label(cx, top + ch - 12, name.replace(/^item\//, '') + (item && name.endsWith('/base') ? `  ${item.size.join('x')}` : ''), ink, 14);
      }
      await save(`${set}-${ground}${page ? page + 1 : ''}.png`, cols * cw, Math.ceil(list.length / cols) * ch, body, bg);
    }
  }
}

/* ---------- a scene ---------- */
async function scenePreview(id, time) {
  const d = data.find(x => x.scenes?.[0].id === id);
  if (!d) { console.log(`contact: no built scene "${id}"`); process.exit(1); }
  const scene = d.scenes[0], light = rig.light[time];
  let body = '';
  for (const t of d.backdrops[id][time]) body += `<image x="${t.x}" y="0" width="${t.w}" height="${t.h}" xlink:href="data:image/png;base64,${(await sharp(path.join(artDir, t.file)).png().toBuffer()).toString('base64')}"/>`;
  const placed = (scene.place || []).map((p, i) => ({ ...p, it: items.get(p.item), z: p.y + i / 1000 }));
  for (const p of placed) {
    const host = placed.find(h => h !== p && (h.it.parts.surface || []).some(([x1, x2, y]) => p.x >= h.x + x1 - 10 && p.x <= h.x + x2 + 10 && Math.abs(p.y - (h.y + y)) <= 16));
    if (host) p.z = host.z + .5;
  }
  const state = (p, s) => frames[`item/${p.item}/${s}`] ? s : 'base';
  const thing = async p => {
    const s = state(p, p.state ?? 'base'), name = `item/${p.item}/${s}`, box = p.it.parts.container;
    // Something switched on and giving light is barely tinted, as in the game.
    const lit = p.it.parts.toggle?.light && s === p.it.parts.toggle.on;
    const own = lit ? '#' + [1, 3, 5].map(i => Math.round(parseInt(light.things.slice(i, i + 2), 16) * .25 + 255 * .75).toString(16).padStart(2, '0')).join('') : light.things;
    let art = await image(name, p.x, p.y, own);
    for (let i = 0; i < (p.has || []).length; i++) if (!box.hidden && (!box.opens || s === 'open')) art += await image(`item/${p.has[i]}/base`, p.x + box.slots[i][0], p.y + box.slots[i][1], light.things);
    if (frames[`${name}/front`]) art += await image(`${name}/front`, p.x, p.y, own);
    return art;
  };
  const list = [];
  for (const p of placed) list.push([p.z, await thing(p)]);
  const dolls = scene.dolls || [];
  for (let i = 0; i < dolls.length; i++) {
    // The same places the game uses (src/sim/geometry.ts, dollStart), unless the scene file gives one.
    const e = dolls[i], look = cast.get(e.id ?? e), x = e.x ?? Math.min(scene.width - 100, 420 + i * 260), y = e.y ?? 1050 + (i % 2) * 60;
    list.push([y, `<ellipse cx="${x}" cy="${y}" rx="${90 * sizeOf(look)}" ry="14" fill="#3d2236" opacity=".18"/>` + await figure(look, x, y, sizeOf(look), { light: light.dolls })]);
  }
  body += list.sort((a, b) => a[0] - b[0]).map(x => x[1]).join('');
  // switched-on lamps glow after dark
  if (time !== 'day') for (const p of placed) {
    const glow = p.it.parts.toggle?.light;
    if (glow && p.state === p.it.parts.toggle.on) body += `<circle cx="${p.x + glow[0]}" cy="${p.y + glow[1]}" r="${glow[2]}" fill="url(#glow)" style="mix-blend-mode:screen"/>`;
  }
  body = `<radialGradient id="glow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".6"/><stop offset=".5" stop-color="#ffb860" stop-opacity=".22"/><stop offset="1" stop-color="#ffb860" stop-opacity="0"/></radialGradient>` + body;
  await save(`scene-${id}-${time}.png`, scene.width, 1200, body, null, .75);
}

for (const set of sets) {
  if (set === 'dolls') await dollSheets(); else await setSheets(set);
}
if (values.dolls && !sets.includes('dolls')) await dollSheets();
if (values.scene) for (const time of values.time ? [values.time] : ['day', 'dusk', 'night']) await scenePreview(values.scene, time);
