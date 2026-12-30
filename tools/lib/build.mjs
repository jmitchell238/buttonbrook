// The art build. `art.mjs` is the command line around it.
//
// public/art/data/<set>.json       items, rules, doll pieces and their picture boxes
// public/art/data/scene-<id>.json  one scene, its backdrop tiles and map patch
// public/art/data/pack-<id>.json   one pack and its cover
// src/generated/index.json         what exists and which files each set, scene and pack needs
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { createFelt } from '../../content/lib/felt.mjs';
import rig from '../../content/dolls/rig.mjs';
import coreFaces from '../../content/dolls/faces.mjs';
import { TIMES } from '../../content/lib/vocab.mjs';
import { load } from './load.mjs';
import { validate } from './validate.mjs';
import { createRenderer, hash } from './render.mjs';
import { packRects } from './pack.mjs';
import { writeAtomic, readJson, remove, withLock, listFiles } from './fsx.mjs';

export const SCALE = 1.5;
export const FORMAT = 1;
const MAX_SHEETS = 4, TILE = 1536;
const DOLL_CANVAS = { x: -220, y: -540, w: 440, h: 600 };

/** Turns one art function into a whole SVG document. */
export function svgFor(draw, box) {
  const f = createFelt();
  const body = draw(f);
  if (typeof body !== 'string') throw new Error('the art function did not return a string');
  const bad = body.match(/NaN|undefined|\[object|Infinity|=>/);
  if (bad) throw new Error(`the SVG contains "${bad[0]}" near: ${body.slice(Math.max(0, bad.index - 60), bad.index + 30)}`);
  if (/<text[\s>]/.test(body)) throw new Error('<text> is not allowed; draw letters and numbers as paths');
  if (/<image[\s>]|url\(\s*['"]?(https?|data):/.test(body)) throw new Error('outside pictures are not allowed');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${box.w}" height="${box.h}" viewBox="${box.x} ${box.y} ${box.w} ${box.h}"><defs>${f.defs()}</defs>${body}</svg>`;
}
const units = (v, scale = SCALE) => Math.round(v / scale * 1000) / 1000;
const pick = (o, keys) => Object.fromEntries(keys.filter(k => o[k] !== undefined).map(k => [k, o[k]]));
const json = o => JSON.stringify(o, null, 1) + '\n';

export async function build({ root, out, sets: only, check = false, log = console.log }) {
  const started = Date.now();
  const content = await load(root);
  const faces = new Set(coreFaces.map(f => f.id).concat(content.pieces.filter(p => p.def.type === 'face').map(p => p.def.id)));
  const errors = validate(content, rig, faces), warnings = [];
  const fail = (owner, message) => errors.push({ owner, message });
  const wanted = owner => !only || only.includes(owner);

  // A file that will not load belongs to the run if it is plainly part of a wanted set.
  for (const f of content.failed) {
    const mine = !only || only.some(s => f.file.startsWith(`content/sets/${s}/`) || f.file === `content/rules/${s}.mjs` ||
      new RegExp(`sets\\s*:\\s*\\[\\s*['"\`]${s}['"\`]`).test(f.source) || (s === 'dolls' && f.file.startsWith('content/dolls/')));
    (mine ? errors : warnings).push({ owner: mine ? only?.[0] : null, message: `${f.file}: could not be loaded: ${f.message}` });
  }

  const owners = [...new Set([...content.sets, ...content.scenes.map(s => s.owner), ...content.packs.map(s => s.owner),
    ...(content.pieces.some(p => p.owner === 'dolls') ? ['dolls'] : []), ...(content.ui.length ? ['ui'] : [])])].sort();
  for (const s of only || []) if (!owners.includes(s)) fail(s, `--set ${s}: there is no such set (found: ${owners.join(', ')})`);

  const cacheDir = path.join(out, 'art', '.cache'), artDir = path.join(out, 'public', 'art'), dataDir = path.join(artDir, 'data');
  const renderer = createRenderer(cacheDir);
  try {
    await Promise.all(owners.filter(wanted).map(buildOwner));
  } finally {
    await renderer.close();
  }

  const mine = errors.filter(e => !only || only.includes(e.owner));
  for (const e of errors) if (!mine.includes(e)) warnings.push(e);
  for (const w of warnings) log(`warning: ${w.message}`);
  if (mine.length) {
    for (const e of mine) log(`ERROR: ${e.message}`);
    log(`art: ${mine.length} error(s), index.json was not written`);
    return { ok: false, errors: mine, warnings };
  }
  if (!check) assemble();
  log(`art: ${renderer.stats.rendered} rendered, ${renderer.stats.cached} from cache, ${((Date.now() - started) / 1000).toFixed(1)}s${check ? ' (check only)' : ''}`);
  return { ok: true, errors: [], warnings, stats: renderer.stats };

  async function buildOwner(owner) {
    const stateFile = path.join(cacheDir, `state-${owner}.json`);
    const previous = readJson(stateFile) || { atlas: {}, backdrops: {} };
    const state = { atlas: {}, backdrops: {} };
    const groups = new Map(); // atlas name -> [{name, key, png, w, h, pivot, frame}]
    const jobs = [];
    const set = { format: FORMAT, set: owner, items: [], rules: [], pieces: [], cast: [], ui: [], frames: {}, sheets: {} };
    const scenes = [], packs = [];

    // Queue one picture. Its box in world units goes into `frames[name]`.
    const picture = (entry, label, group, name, draw, box, trim, frames, opts = {}) => {
      jobs.push((async () => {
        try {
          const scale = opts.scale || SCALE; // pixels per unit; only the very wide screen art asks for less
          const r = await renderer.render(svgFor(draw, box), scale, trim);
          const m = r.meta;
          if (m.empty) { fail(entry.owner, `${entry.file}: "${label}": ${name} is blank`); return; }
          if (trim && m.clipped) { fail(entry.owner, `${entry.file}: "${label}": ${name} is clipped: it draws far outside its size (give the item a bigger size or pad)`); return; }
          const x = trim ? box.x + units(m.x, scale) : box.x, y = trim ? box.y + units(m.y, scale) : box.y;
          const [px, py] = opts.pivot || [0, 0];
          const frame = { x: +x.toFixed(3), y: +y.toFixed(3), w: units(m.w, scale), h: units(m.h, scale) };
          frames[name] = frame;
          if (!groups.has(group)) groups.set(group, []);
          groups.get(group).push({ name, key: r.key, png: r.png, w: m.w, h: m.h, pivot: { x: (px - x) / units(m.w, scale), y: (py - y) / units(m.h, scale) }, frame });
          if (opts.size && (frame.w > opts.size[0] * 1.6 + 20 || frame.w < opts.size[0] * .5 || frame.h > opts.size[1] * 1.6 + 20 || frame.h < opts.size[1] * .5)) {
            warnings.push({ message: `${entry.file}: "${label}": drawn ${Math.round(frame.w)}x${Math.round(frame.h)} but size says ${opts.size.join('x')}` });
          }
        } catch (e) {
          fail(entry.owner, `${entry.file}: "${label}": ${name}: ${e.message}`);
        }
      })());
    };

    for (const entry of content.items.filter(e => e.owner === owner)) {
      const it = entry.def;
      if (!it.art || !Array.isArray(it.size)) continue;
      const [w, h] = it.size, pad = it.pad ?? Math.round(Math.max(90, Math.max(w, h) * .7));
      const box = { x: -Math.ceil(w / 2) - pad, y: -h - pad, w: Math.ceil(w) + pad * 2, h: h + pad * 2 };
      const states = Object.keys(it.art).filter(s => typeof it.art[s] === 'function');
      set.items.push({ id: it.id, name: it.name, set: owner, size: it.size, tags: it.tags || [], parts: it.parts || {}, states });
      for (const s of states) {
        picture(entry, it.id, owner, `item/${it.id}/${s}`, it.art[s], box, true, set.frames, { size: s === 'base' && !it.parts?.toggle ? it.size : null });
        const front = it.layers?.front, draw = typeof front === 'function' ? front : front?.[s];
        if (!draw) continue;
        let empty = false;
        try { empty = !draw(createFelt(), s); } catch { /* reported by the render below */ }
        if (!empty) picture(entry, it.id, owner, `item/${it.id}/${s}/front`, f => draw(f, s), box, true, set.frames);
      }
    }

    for (const entry of content.pieces.filter(e => e.owner === owner)) {
      const p = entry.def, slots = rig.layers[p.type];
      if (!slots || !p.layers) continue;
      const data = { ...pick(p, ['type', 'id', 'name', 'color', 'wear', 'kind', 'size', 'hitSize']), set: owner, layers: [] };
      set.pieces.push(data);
      for (const [layer, draw] of Object.entries(p.layers)) {
        if (!slots[layer] || typeof draw !== 'function') continue;
        const over = { ...p.at?.[layer], ...(p.tint === false ? { tint: false } : {}) };
        if (Object.keys(over).length) (data.at ||= {})[layer] = over;
        data.layers.push(layer);
        const joint = over.joint ?? slots[layer].joint;
        picture(entry, `${p.type}/${p.id}`, owner === 'dolls' ? 'dolls' : `dolls_${owner}`, `doll/${p.type}/${p.id}/${layer}`, draw, DOLL_CANVAS, true, set.frames, { pivot: rig.joints[joint] });
      }
    }

    for (const entry of content.scenes.filter(e => e.owner === owner)) {
      const s = entry.def;
      if (typeof s.backdrop !== 'function' || typeof s.patch !== 'function') continue;
      const data = { format: FORMAT, set: owner, scenes: [{ ...pick(s, ['id', 'name', 'width', 'sets', 'theme', 'place', 'dolls', 'lights', 'ambient', 'order', 'board']), height: 1200 }], backdrops: { [s.id]: {} }, frames: {}, sheets: {} };
      scenes.push(data);
      picture(entry, s.id, `map_${owner}`, `patch/${s.id}`, s.patch, { x: 0, y: 0, w: 220, h: 220 }, false, data.frames);
      for (const time of TIMES) jobs.push(backdrop(entry, time, data.backdrops[s.id], previous, state));
    }
    for (const entry of content.packs.filter(e => e.owner === owner)) {
      const p = entry.def;
      const data = { format: FORMAT, set: owner, packs: [pick(p, ['id', 'name', 'season', 'sets', 'scenes', 'dolls'])], frames: {}, sheets: {} };
      packs.push(data);
      if (typeof p.cover === 'function') picture(entry, p.id, `map_${owner}`, `cover/${p.id}`, p.cover, { x: 0, y: 0, w: 600, h: 400 }, false, data.frames);
    }
    for (const entry of content.ui.filter(e => e.owner === owner)) {
      const u = entry.def, name = u.name || u.id, [w, h] = u.size || [100, 100], pad = u.pad ?? 40;
      set.ui.push({ name, size: [w, h] });
      picture(entry, name, u.sheet ? `ui_${u.sheet}` : 'ui', `ui/${name}`, u.art, { x: -Math.ceil(w / 2) - pad, y: -h - pad, w: w + pad * 2, h: h + pad * 2 }, true, set.frames, { scale: u.scale });
    }
    set.rules = content.rules.filter(e => e.owner === owner).map(e => ({ priority: 0, ...e.def }));
    set.cast = content.cast.filter(e => e.owner === owner).map(e => { const { type, ...rest } = e.def; return rest; });

    await Promise.all(jobs);
    if (check || errors.some(e => e.owner === owner)) return;

    const sheetsOf = new Map();
    for (const [group, list] of [...groups].sort()) sheetsOf.set(group, await atlas(owner, group, list, previous, state));
    // sheets this owner no longer makes
    const own = owner === 'ui' ? [...new Set([...listFiles(artDir).map(f => /^(ui_[a-z]+)-\d+\./.exec(f)?.[1]).filter(Boolean), ...sheetsOf.keys()])] : [];
    for (const group of [...new Set([owner, `dolls_${owner}`, `map_${owner}`, ...own])]) {
      const keep = new Set((sheetsOf.get(group) || []).flatMap(s => [s.image, s.data]));
      const pattern = new RegExp(`^${group}-\\d+\\.(webp|json)$`);
      for (const f of listFiles(artDir)) if (pattern.test(f) && !keep.has(f)) remove(path.join(artDir, f));
    }
    const sorted = frames => Object.fromEntries(Object.entries(frames).sort());
    for (const s of scenes) {
      const id = s.scenes[0].id, keep = new Set(Object.values(s.backdrops[id]).flat().map(t => t.file));
      for (const f of listFiles(artDir)) if (new RegExp(`^scene-${id}-(${TIMES.join('|')})-\\d+\\.webp$`).test(f) && !keep.has(f)) remove(path.join(artDir, f));
      s.backdrops[id] = Object.fromEntries(TIMES.map(t => [t, s.backdrops[id][t]]));
      s.sheets[`map_${owner}`] = sheetsOf.get(`map_${owner}`) || [];
      writeAtomic(path.join(dataDir, `scene-${id}.json`), json(s));
    }
    for (const p of packs) {
      p.sheets[`map_${owner}`] = sheetsOf.get(`map_${owner}`) || [];
      writeAtomic(path.join(dataDir, `pack-${p.packs[0].id}.json`), json(p));
    }
    if (content.sets.includes(owner) || owner === 'dolls' || owner === 'ui') {
      set.sheets[owner] = [...(sheetsOf.get(owner) || []), ...(sheetsOf.get(`dolls_${owner}`) || [])];
      // screen art with its own sheets (ui entries with `sheet`), loaded only on that screen
      if (owner === 'ui') for (const [group, list] of sheetsOf) if (group.startsWith('ui_')) set.sheets[group] = list;
      set.frames = sorted(set.frames);
      for (const key of ['items', 'pieces', 'cast', 'rules']) set[key].sort((a, b) => `${a.type ?? ''}/${a.id}` < `${b.type ?? ''}/${b.id}` ? -1 : 1);
      writeAtomic(path.join(dataDir, `${owner}.json`), json(set));
    }
    writeAtomic(stateFile, JSON.stringify(state));
  }

  async function backdrop(entry, time, into, previous, state) {
    const s = entry.def;
    try {
      const svg = svgFor(f => s.backdrop(f, time), { x: 0, y: 0, w: s.width, h: 1200 });
      const key = hash('b1', svg), name = `${s.id}/${time}`;
      const before = previous.backdrops[name];
      if (!check && before?.key === key && before.tiles.every(t => fs.existsSync(path.join(artDir, t.file)))) {
        into[time] = before.tiles; state.backdrops[name] = before; return;
      }
      const r = await renderer.render(svg, SCALE, false);
      if (r.meta.empty) throw new Error('is blank');
      if (!r.meta.opaque) throw new Error('has see-through gaps: a backdrop must fill 0,0 to width,1200');
      if (check) return;
      const count = Math.ceil(r.meta.w / TILE), each = Math.ceil(r.meta.w / count), tiles = [];
      for (let i = 0; i < count; i++) {
        const left = i * each, w = Math.min(each, r.meta.w - left), file = `scene-${s.id}-${time}-${i}.webp`;
        const buf = await sharp(r.png).extract({ left, top: 0, width: w, height: r.meta.h }).removeAlpha().webp({ quality: 84, effort: 4 }).toBuffer();
        writeAtomic(path.join(artDir, file), buf);
        tiles.push({ file, x: units(left), w: units(w), h: units(r.meta.h) });
      }
      into[time] = tiles;
      state.backdrops[name] = { key, tiles };
    } catch (e) {
      fail(entry.owner, `${entry.file}: "${s.id}": backdrop (${time}) ${e.message}`);
    }
  }

  async function atlas(owner, group, list, previous, state) {
    list.sort((a, b) => a.name < b.name ? -1 : 1);
    const unique = [...new Map(list.map(f => [f.key, f])).values()];
    const stamp = hash('a1', JSON.stringify(list.map(f => [f.name, f.key, f.pivot])));
    const old = previous.atlas[group];
    if (old?.stamp === stamp && old.sheets.every(s => fs.existsSync(path.join(artDir, s.image)) && fs.existsSync(path.join(artDir, s.data)))) {
      for (const f of list) f.frame.sheet = old.where[f.name];
      state.atlas[group] = old;
      return old.sheets;
    }
    const bins = packRects(unique);
    if (bins.length > MAX_SHEETS) { fail(owner, `set "${owner}": ${group} needs ${bins.length} sheets, more than ${MAX_SHEETS}. Make pictures smaller or fewer.`); return []; }
    const sheets = [], where = {};
    for (let i = 0; i < bins.length; i++) {
      const bin = bins[i], name = `${group}-${i}`, frames = {};
      const at = new Map(bin.placed.map(p => [p.key, p]));
      for (const f of list) {
        const p = at.get(f.key);
        if (!p) continue;
        f.frame.sheet = where[f.name] = name;
        frames[f.name] = { frame: { x: p.x, y: p.y, w: p.w, h: p.h }, rotated: false, trimmed: false, spriteSourceSize: { x: 0, y: 0, w: p.w, h: p.h }, sourceSize: { w: p.w, h: p.h }, pivot: { x: +f.pivot.x.toFixed(5), y: +f.pivot.y.toFixed(5) } };
      }
      const image = await sharp({ create: { width: bin.w, height: bin.h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } }, limitInputPixels: false })
        .composite(bin.placed.map(p => ({ input: unique.find(u => u.key === p.key).png, left: p.x, top: p.y })))
        .webp({ quality: 90, alphaQuality: 95, effort: 4 }).toBuffer();
      writeAtomic(path.join(artDir, `${name}.webp`), image);
      writeAtomic(path.join(artDir, `${name}.json`), JSON.stringify({ frames, meta: { image: `${name}.webp`, size: { w: bin.w, h: bin.h }, scale: String(SCALE) } }));
      sheets.push({ name, image: `${name}.webp`, data: `${name}.json`, w: bin.w, h: bin.h });
    }
    state.atlas[group] = { stamp, sheets, where };
    return sheets;
  }

  // index.json is put together from the data files, under a lock.
  function assemble() {
    withLock(path.join(cacheDir, 'index.lock'), () => {
      const exists = { set: new Set([...content.sets, 'dolls', 'ui']), scene: new Set(content.scenes.map(s => s.def.id)), pack: new Set(content.packs.map(s => s.def.id)) };
      const data = [];
      for (const file of listFiles(dataDir).filter(f => f.endsWith('.json'))) {
        const name = file.slice(0, -5), m = name.match(/^(scene|pack)-(.+)$/);
        const d = readJson(path.join(dataDir, file));
        if (!d) continue;
        // deleted content takes its files with it (only when everything loaded, so nothing is removed by mistake)
        if (!content.failed.length && !(m ? exists[m[1]].has(m[2]) : exists.set.has(name))) {
          remove(path.join(dataDir, file));
          for (const s of Object.values(d.sheets).flat()) if (!m) { remove(path.join(artDir, s.image)); remove(path.join(artDir, s.data)); }
          for (const t of Object.values(d.backdrops || {}).flatMap(b => Object.values(b)).flat()) remove(path.join(artDir, t.file));
          continue;
        }
        data.push({ name, kind: m?.[1] ?? 'set', id: m?.[2] ?? name, d });
      }
      const bytes = files => files.reduce((n, f) => n + (fs.existsSync(path.join(artDir, f)) ? fs.statSync(path.join(artDir, f)).size : 0), 0);
      const withFiles = (entry, files) => ({ ...entry, files, bytes: bytes(files) });
      const sheetFiles = d => Object.values(d.sheets).flat().flatMap(s => [s.image, s.data]);
      const of = kind => data.filter(x => x.kind === kind);
      const sets = of('set').map(x => withFiles({ id: x.id, data: `data/${x.name}.json`, ...(['dolls', 'ui'].includes(x.id) ? { always: true } : {}), sheets: x.d.sheets[x.id] || [] },
        [`data/${x.name}.json`, ...sheetFiles(x.d)]));
      const frames = {}, mapSheets = {};
      const scenes = of('scene').map(x => {
        const s = x.d.scenes[0];
        Object.assign(frames, x.d.frames); Object.assign(mapSheets, x.d.sheets);
        return withFiles({ ...pick(s, ['id', 'name', 'width', 'theme', 'ambient', 'sets', 'order']), set: x.d.set, data: `data/${x.name}.json` },
          [`data/${x.name}.json`, ...Object.values(x.d.backdrops[s.id]).flat().map(t => t.file)]);
      }).sort((a, b) => (a.order ?? 100) - (b.order ?? 100) || (a.id < b.id ? -1 : 1));
      const packs = of('pack').map(x => {
        const p = x.d.packs[0];
        Object.assign(frames, x.d.frames); Object.assign(mapSheets, x.d.sheets);
        const need = [...(p.sets || []).flatMap(id => sets.find(s => s.id === id)?.files || []), ...(p.scenes || []).flatMap(id => scenes.find(s => s.id === id)?.files || [])];
        return withFiles({ ...p, set: x.d.set, data: `data/${x.name}.json` }, [...new Set([`data/${x.name}.json`, ...sheetFiles(x.d), ...need])]);
      });
      for (const s of content.sets) if (!sets.some(x => x.id === s) && !only) log(`warning: set "${s}" has no data file`);
      for (const s of content.sets) if (!sets.some(x => x.id === s) && only) log(`note: set "${s}" has not been built yet, so it is not in index.json`);
      writeAtomic(path.join(out, 'src', 'generated', 'index.json'), json({
        format: FORMAT, version: FORMAT, scale: SCALE,
        rig: { ...pick(rig, ['space', 'joints', 'sizes', 'layers', 'skin', 'yarn', 'cloth', 'light']), frameOrigin: 'origin' },
        sets, scenes, packs, order: scenes.map(s => s.id), frames: Object.fromEntries(Object.entries(frames).sort()), sheets: mapSheets,
        retired: content.retired.item || {},
      }));
    });
  }
}
