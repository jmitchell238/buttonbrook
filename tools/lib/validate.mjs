// Checks on the plain data. Picture checks (blank, clipped) happen while rendering.
import { TAGS, QUALITIES, PARTS, WEAR, COOK, POSES, WEIGHTS, ACTIONS, AMBIENT } from '../../content/lib/vocab.mjs';
import { ids } from './load.mjs';

const ID = /^[a-z][a-z0-9_]*$/;
const isNum = v => typeof v === 'number' && Number.isFinite(v);
const nums = (v, n) => Array.isArray(v) && v.length === n && v.every(isNum);
const isFn = v => typeof v === 'function';

export function validate(c, rig, faces) {
  const errors = [];
  const err = (entry, id, message) => errors.push({ owner: entry.owner, message: `${entry.file}: ${id ? `"${id}": ` : ''}${message}` });
  const tags = new Set([...TAGS, ...c.extraTags]);
  const partNames = [...new Set([...PARTS, ...c.parts])], cooking = [...new Set([...COOK, ...c.cooking])];

  const index = (entries, kind, key = e => e.def.id) => {
    const map = new Map();
    for (const e of entries) {
      const id = key(e);
      if (typeof e.def.id !== 'string' || !ID.test(e.def.id)) { err(e, String(e.def.id), `${kind} id must be lowercase letters, numbers and underscores`); continue; }
      const first = map.get(id);
      if (first) {
        err(e, e.def.id, `duplicate ${kind} id, also in ${first.file}`);
        if (first.owner !== e.owner) err(first, e.def.id, `duplicate ${kind} id, also in ${e.file}`);
      } else map.set(id, e);
    }
    return map;
  };
  const items = index(c.items, 'item');
  const scenes = index(c.scenes, 'scene');
  index(c.packs, 'pack');
  index(c.rules, 'rule');
  const cast = index(c.cast, 'cast');
  const pieces = index(c.pieces, 'doll piece', e => `${e.def.type}/${e.def.id}`);
  const sets = new Set(c.sets);
  const unknownKeys = (e, id, obj, allowed, what) => Object.keys(obj).filter(k => !allowed.includes(k)).forEach(k => err(e, id, `unknown ${what} "${k}" (known: ${allowed.join(', ')})`));

  for (const s of c.sets) if (!ID.test(s) || ['dolls', 'ui'].includes(s) || /^(scene|pack|map|dolls)[-_]/.test(s)) errors.push({ owner: s, message: `content/sets/${s}: not a usable set name (lowercase; not "dolls", "ui", or starting scene_, pack_, map_ or dolls_)` });

  for (const e of c.items) {
    const it = e.def, id = it.id, bad = m => err(e, id, m);
    unknownKeys(e, id, it, ['id', 'name', 'size', 'art', 'layers', 'tags', 'parts', 'pad'], 'item field');
    if (typeof it.name !== 'string' || !it.name) bad('needs a name');
    if (!nums(it.size, 2) || it.size[0] <= 0 || it.size[1] <= 0) bad('size must be [width, height]');
    if (!it.art || !isFn(it.art.base)) bad('missing art: art.base must be a function f => svg');
    for (const [state, fn] of Object.entries(it.art || {})) if (!isFn(fn) || !ID.test(state)) bad(`art.${state} must be a function, and the state name lowercase`);
    if (it.layers) {
      unknownKeys(e, id, it.layers, ['front'], 'layer');
      const front = it.layers.front;
      if (front && !isFn(front)) for (const [state, fn] of Object.entries(front)) if (!it.art?.[state] || !isFn(fn)) bad(`layers.front.${state} must be a function for a state that exists in art`);
    }
    for (const t of it.tags || []) if (!tags.has(t)) bad(`unknown tag "${t}" (add new tags in content/sets/<set>/tags.mjs)`);
    const p = it.parts || {};
    unknownKeys(e, id, p, partNames, 'part');
    const oneOf = (v, list, what) => { if (!list.includes(v)) bad(`${what} "${v}" is not one of ${list.join(', ')}`); };
    if (p.surface && !(Array.isArray(p.surface) && p.surface.every(s => nums(s, 3) && s[0] < s[1]))) bad('parts.surface must be [[x1, x2, y], ...]');
    if (p.container) {
      const k = p.container;
      unknownKeys(e, id, k, ['slots', 'accepts', 'opens', 'hidden'], 'container field');
      if (!Array.isArray(k.slots) || !k.slots.length || !k.slots.every(s => nums(s, 2))) bad('parts.container.slots must be [[x, y], ...]');
      for (const t of k.accepts || []) if (!tags.has(t)) bad(`parts.container.accepts has unknown tag "${t}"`);
      if (k.opens && !it.art?.open) bad('missing art: a container that opens needs art.open');
    }
    if (p.seat && !(Array.isArray(p.seat) && p.seat.every(s => isNum(s.x) && isNum(s.y) && POSES.includes(s.pose)))) bad('parts.seat must be [{x, y, pose: "sit" or "lie"}, ...]');
    if (p.wear !== undefined) oneOf(p.wear, WEAR, 'parts.wear');
    if (p.cook !== undefined) oneOf(p.cook, cooking, 'parts.cook');
    if (p.emits !== undefined) oneOf(p.emits, QUALITIES, 'parts.emits');
    if (p.weight !== undefined) oneOf(p.weight, WEIGHTS, 'parts.weight');
    if (p.cycle && !(Array.isArray(p.cycle) && p.cycle.length > 1 && p.cycle.every(s => it.art?.[s]))) bad('parts.cycle must list two or more art states the item has');
    if (p.dress) {
      unknownKeys(e, id, p.dress, ['kind', 'piece', 'color'], 'dress field');
      if (!['outfit', 'shoes', 'hat', 'extra'].includes(p.dress.kind)) bad('parts.dress.kind must be outfit, shoes, hat or extra');
      else if (!pieces.has(`${p.dress.kind}/${p.dress.piece}`)) bad(`parts.dress.piece: there is no ${p.dress.kind} "${p.dress.piece}"`);
      if (p.dress.color !== undefined && !(Number.isInteger(p.dress.color) && p.dress.color >= 0)) bad('parts.dress.color must be a color number, 0 or more');
    }
    if (p.toggle) {
      if (!it.art?.[p.toggle.on]) bad(`missing art: parts.toggle.on names state "${p.toggle.on}" but art has no such state`);
      const l = p.toggle.light;
      if (l && !(Array.isArray(l) && l.length === 4 && l.slice(0, 3).every(isNum) && typeof l[3] === 'string')) bad('parts.toggle.light must be [x, y, radius, "#color"]');
    }
    if (p.source) {
      if (!items.has(p.source.gives) && !QUALITIES.includes(p.source.gives)) bad(`parts.source.gives unknown item or quality "${p.source.gives}"`);
      if (p.source.max !== undefined && !(p.source.max >= 1)) bad('parts.source.max must be 1 or more');
    }
    if (p.food && ![1, 2, 3].includes(p.food.bites)) bad('parts.food.bites must be 1, 2 or 3');
    if (p.tap) unknownKeys(e, id, p.tap, ['sound', 'effect', 'anim'], 'tap field');
  }

  for (const e of c.scenes) {
    const s = e.def, id = s.id, bad = m => err(e, id, m);
    unknownKeys(e, id, s, ['id', 'name', 'width', 'sets', 'theme', 'backdrop', 'patch', 'place', 'dolls', 'lights', 'ambient', 'order', 'board'], 'scene field');
    if (s.board && !(Array.isArray(s.board) && s.board.every(b => nums(b, 4) && b[0] < b[2] && b[1] < b[3]))) bad('board must be [[x1, y1, x2, y2], ...]');
    if (!s.name) bad('needs a name');
    if (!(s.width >= 2000 && s.width <= 2800)) bad('width must be 2000 to 2800');
    if (!Array.isArray(s.sets) || !s.sets.length) bad('sets must list at least one set, its own first');
    for (const set of s.sets || []) if (!sets.has(set)) bad(`unknown set "${set}"`);
    if (!isFn(s.backdrop)) bad('missing art: backdrop must be a function (f, time) => svg');
    if (!isFn(s.patch)) bad('missing art: patch must be a function f => svg');
    if (s.ambient && !AMBIENT.includes(s.ambient)) bad(`ambient "${s.ambient}" is not one of ${AMBIENT.join(', ')}`);
    for (const l of s.lights || []) if (!(Array.isArray(l) && l.length === 4 && l.slice(0, 3).every(isNum))) bad('lights must be [[x, y, radius, "#color"], ...]');
    for (const d of s.dolls || []) {
      // a cast id, or {id, x, y} to say where it starts
      const who = d && typeof d === 'object' ? d.id : d;
      if (!cast.has(who)) bad(`unknown doll "${who}" (cast: ${[...cast.keys()].join(', ')})`);
      if (who !== d && !(isNum(d.x) && isNum(d.y))) bad(`doll "${who}" needs both x and y`);
    }
    const known = (itemId, where) => {
      const found = items.get(itemId);
      if (!found) bad(`unknown item id "${itemId}" in ${where}`);
      else if (!(s.sets || []).includes(found.owner)) bad(`item "${itemId}" is in set "${found.owner}", which is not in this scene's sets`);
      return found?.def;
    };
    for (const p of s.place || []) {
      const it = known(p.item, 'place');
      if (!isNum(p.x) || !isNum(p.y) || p.x < 0 || p.x > s.width || p.y < 0 || p.y > 1200) bad(`"${p.item}" is placed outside the scene (x 0..${s.width}, y 0..1200)`);
      if (p.state && it && !it.art?.[p.state]) bad(`"${p.item}" has no state "${p.state}"`);
      if (p.has) {
        const box = it?.parts?.container;
        if (it && !box) bad(`"${p.item}" has "has" but is not a container`);
        if (box && p.has.length > box.slots.length) bad(`"${p.item}" has ${p.has.length} things for ${box.slots.length} slots`);
        for (const inner of p.has) {
          const child = known(inner, `has of "${p.item}"`);
          if (child && box?.accepts && !box.accepts.some(t => child.tags?.includes(t))) bad(`"${p.item}" does not accept "${inner}" (it accepts ${box.accepts.join(', ')})`);
        }
      }
    }
  }

  for (const e of c.packs) {
    const p = e.def, id = p.id, bad = m => err(e, id, m);
    unknownKeys(e, id, p, ['id', 'name', 'season', 'cover', 'sets', 'scenes', 'dolls'], 'pack field');
    if (!p.name) bad('needs a name');
    if (!isFn(p.cover)) bad('missing art: cover must be a function f => svg (600 x 400)');
    if (!p.sets?.length) bad('sets must list at least one set');
    for (const set of p.sets || []) if (!sets.has(set)) bad(`unknown set "${set}"`);
    for (const s of p.scenes || []) if (!scenes.has(s)) bad(`unknown scene id "${s}"`);
    const kinds = { hats: 'hat', outfits: 'outfit', hair: 'hair', shoes: 'shoes', extras: 'extra', faces: 'face', heads: 'head', people: 'cast' };
    unknownKeys(e, id, p.dolls || {}, Object.keys(kinds), 'pack dolls group');
    for (const [group, list] of Object.entries(p.dolls || {})) for (const d of list) {
      if (group === 'people' ? !cast.has(d) : !pieces.has(`${kinds[group]}/${d}`)) bad(`unknown ${kinds[group] || group} "${d}"`);
    }
  }

  for (const e of c.rules) {
    const r = e.def, id = r.id, bad = m => err(e, id, m);
    if (!sets.has(e.owner)) bad(`a rules file is named after a set (content/rules/<set>.mjs); there is no set "${e.owner}"`);
    unknownKeys(e, id, r, ['id', 'when', 'then', 'priority'], 'rule field');
    const w = r.when || {};
    if (!ACTIONS.includes(w.do)) bad(`when.do must be one of ${ACTIONS.join(', ')}`);
    const match = (m, where, allowDoll) => {
      if (!m || typeof m !== 'object') { bad(`${where} must be {id}, {tag} or {quality}`); return; }
      unknownKeys(e, id, m, allowDoll ? ['id', 'tag', 'quality', 'doll'] : ['id', 'tag', 'quality'], `${where} field`);
      if (m.id !== undefined && !items.has(m.id)) bad(`${where} unknown item id "${m.id}"`);
      if (m.tag !== undefined && !tags.has(m.tag)) bad(`${where} unknown tag "${m.tag}"`);
      if (m.quality !== undefined && !QUALITIES.includes(m.quality)) bad(`${where} unknown quality "${m.quality}"`);
    };
    match(w.item, 'when.item', false);
    if (w.on !== undefined) match(w.on, 'when.on', true);
    else if (w.do === 'drop' || w.do === 'near') bad(`a "${w.do}" rule needs when.on`);
    if (!Array.isArray(r.then) || !r.then.length) bad('then must be a list of at least one step');
    for (const step of r.then || []) {
      const verb = ['make', 'set', 'state', 'consume', 'react', 'sound', 'effect'].find(v => step[v] !== undefined);
      if (!verb) { bad(`unknown step ${JSON.stringify(step)}`); continue; }
      if (verb === 'make' && !items.has(step.make)) bad(`then.make unknown item id "${step.make}"`);
      if (['set', 'state', 'consume'].includes(verb) && !['item', 'on'].includes(step[verb])) bad(`then.${verb} must be "item" or "on"`);
      if (verb === 'set' && !QUALITIES.includes(step.quality)) bad(`then.set unknown quality "${step.quality}"`);
      if (verb === 'state') {
        const art = items.get(step.state === 'item' ? w.item?.id : w.on?.id)?.def.art;
        if (art && !art[step.to]) bad(`then.state: there is no state "${step.to}"`);
      }
      if (verb === 'react' && !faces.has(step.react)) bad(`then.react unknown face "${step.react}" (${[...faces].join(', ')})`);
    }
  }

  for (const e of c.pieces) {
    const p = e.def, id = `${p.type}/${p.id}`, bad = m => err(e, id, m);
    const slots = rig.layers[p.type];
    if (!slots) { bad(`unknown doll piece type "${p.type}" (${Object.keys(rig.layers).join(', ')})`); continue; }
    if (!p.layers || !Object.keys(p.layers).length) bad('missing art: needs layers');
    for (const [name, fn] of Object.entries(p.layers || {})) {
      if (!slots[name]) bad(`unknown ${p.type} layer "${name}" (${Object.keys(slots).join(', ')})`);
      if (!isFn(fn)) bad(`layer "${name}" must be a function`);
    }
  }
  for (const e of c.cast) {
    const d = e.def;
    if (d.fig) continue;
    for (const [type, value] of [['head', d.head], ['hair', d.hair], ['face', d.face], ['outfit', d.outfit], ['shoes', d.shoes], ['hat', d.hat], ...(d.extras || []).map(x => ['extra', x])]) {
      if (value && !pieces.has(`${type}/${value}`)) err(e, d.id, `unknown ${type} "${value}"`);
    }
  }

  // Released ids are permanent.
  if (c.lock) {
    const now = ids(c);
    for (const [kind, locked] of Object.entries(c.lock)) {
      if (kind === 'format') continue;
      const retired = c.retired[kind] || {};
      for (const [id, owner] of Object.entries(locked)) {
        if (retired[id] !== undefined && now[kind]?.[id] !== undefined) errors.push({ owner, message: `content/retired.json: ${kind} "${id}" is retired, so it can never be used again` });
        let at = id;
        for (let i = 0; now[kind]?.[at] === undefined && retired[at] !== undefined && i < 50; i++) at = retired[at];
        if (now[kind]?.[at] === undefined) errors.push({ owner, message: `content/ids.lock.json: ${kind} "${id}" was released and has gone. Put it back, or add it to content/retired.json as {"${kind}": {"${id}": "<id that replaces it>"}}` });
      }
    }
  }
  return errors;
}
