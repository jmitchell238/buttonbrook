// The made-up world's content files. `writePack` also serves the "add a third pack" test.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';

const box = (w, h, c) => `f => f.rect(${-w / 2}, ${-h}, ${w}, ${h}, ${Math.min(18, h / 3)}, '${c}', true)`;
const ball = (w, h, c) => `f => f.oval(0, ${-h / 2}, ${w / 2}, ${h / 2}, '${c}', true)`;

export function item(id, name, size, color, more = {}) {
  const [w, h] = size;
  const shape = more.shape === 'oval' ? ball : box;
  const open = more.open ? `, open: f => f.rect(${-w / 2}, ${-h}, ${w}, ${h}, 14, '#fbf1de', true)` : '';
  const on = more.on ? `, on: f => f.glow(0, ${-h * 0.8}, ${w / 2}) + f.rect(${-w / 2}, ${-h}, ${w}, ${h}, 18, '#ffe08a', true)` : '';
  return `{ id: '${id}', name: '${name}', size: [${w}, ${h}], tags: ${JSON.stringify(more.tags ?? [])}, parts: ${JSON.stringify(more.parts ?? {})}, art: { base: ${shape(w, h, color)}${open}${on} } }`;
}

export function scene(id, name, sets, place, more = {}) {
  const width = more.width ?? 2200;
  return `export default { id: '${id}', name: '${name}', width: ${width}, sets: ${JSON.stringify(sets)}, theme: 'day', order: ${more.order ?? 100},
  backdrop: (f, time) => f.flat(f.d.rect(0, 0, ${width}, 880), '${more.wall ?? '#f6e3c5'}') + f.flat(f.d.rect(0, 860, ${width}, 340), '#cf9a6b') + f.flat(f.d.rect(200, 190, 360, 300, 16), '#a9d8e6') + f.wash(${width}, 1200, time),
  patch: f => f.rect(0, 0, 220, 220, 20, '${more.wall ?? '#f6e3c5'}') + f.oval(110, 130, 60, 40, '#c8506b', true),
  place: ${JSON.stringify(place)}, dolls: ${JSON.stringify(more.dolls ?? [])}, lights: [[380, 340, 420, '#ffd77a']], ambient: '${more.ambient ?? 'indoor'}' };\n`;
}

const items = (list) => `export default [\n${list.join(',\n')}\n];\n`;

/** One pack: a set, its items, a scene, the pack file and (optionally) rules and doll pieces. */
export function writePack(content, pack) {
  const set = pack.id;
  mkdirSync(`${content}/sets/${set}`, { recursive: true });
  writeFileSync(`${content}/sets/${set}/items.mjs`, items(pack.items));
  if (pack.dolls) writeFileSync(`${content}/sets/${set}/dolls.mjs`, pack.dolls);
  mkdirSync(`${content}/scenes`, { recursive: true });
  writeFileSync(`${content}/scenes/${pack.scene}.mjs`, scene(pack.scene, pack.sceneName, [set, ...(pack.also ?? [])], pack.place, pack.more));
  mkdirSync(`${content}/packs`, { recursive: true });
  writeFileSync(`${content}/packs/${set}.mjs`, `export default { id: '${set}', name: '${pack.name}', season: '${pack.season ?? ''}', sets: ['${set}'], scenes: ['${pack.scene}'], dolls: ${JSON.stringify(pack.pieces ?? {})},
  cover: f => f.rect(0, 0, 600, 400, 30, '${pack.color}') + f.star(300, 200, 120, '#e8ae4a') };\n`);
  if (pack.rules) {
    mkdirSync(`${content}/rules`, { recursive: true });
    writeFileSync(`${content}/rules/${set}.mjs`, `export default ${JSON.stringify(pack.rules)};\n`);
  }
}

export const PARTY = {
  id: 'fx_party', name: 'Party', season: 'winter', color: '#48578c', scene: 'fx_hall', sceneName: 'Party hall', also: ['fx_home'],
  items: [
    item('fx_drum', 'Drum', [130, 110], '#c4453f', { tags: ['music', 'party'], parts: { tap: { sound: 'drum', effect: 'notes' } } }),
    item('fx_popper', 'Popper', [80, 90], '#e8ae4a', { tags: ['party'], parts: { tap: { sound: 'confetti', effect: 'confetti' } } }),
    item('fx_rocket', 'Rocket', [70, 140], '#c8506b', { tags: ['party'], parts: { tap: { sound: 'fireworks', effect: 'fireworks' } } }),
    item('fx_crown', 'Crown', [100, 60], '#e9bd57', { tags: ['wearable'], parts: { wear: 'hat' } }),
  ],
  place: [{ item: 'fx_drum', x: 500, y: 1080 }, { item: 'fx_popper', x: 800, y: 1080 }, { item: 'fx_rocket', x: 1100, y: 1090 }, { item: 'fx_crown', x: 1400, y: 1090 }, { item: 'fx_table', x: 1800, y: 1000 }],
  more: { ambient: 'party', wall: '#8a6fa8', order: 30 },
};

export function writeWorld(project, content) {
  cpSync(`${project}content/dolls`, `${content}/dolls`, { recursive: true });
  cpSync(`${project}content/lib`, `${content}/lib`, { recursive: true });
  mkdirSync(`${content}/sets/fx_home`, { recursive: true });
  mkdirSync(`${content}/scenes`, { recursive: true });
  writeFileSync(`${content}/sets/fx_home/items.mjs`, items([
    item('fx_table', 'Table', [380, 250], '#a9714a', { parts: { fixed: true, surface: [[-175, 175, -250]] } }),
    item('fx_chair', 'Chair', [150, 170], '#e8ae4a', { parts: { fixed: true, seat: [{ x: 0, y: -170, pose: 'sit' }] } }),
    item('fx_bed', 'Bed', [520, 190], '#6fa8b8', { parts: { fixed: true, seat: [{ x: 0, y: -150, pose: 'lie' }] } }),
    item('fx_fridge', 'Fridge', [250, 520], '#6fa8b8', { open: true, parts: { fixed: true, container: { slots: [[-50, -120], [50, -120], [-50, -300], [50, -300]], opens: true } } }),
    item('fx_sewing', 'Sewing table', [300, 220], '#8a6fa8', { tags: ['sewing'], parts: { fixed: true, surface: [[-140, 140, -220]] } }),
    item('fx_oven', 'Oven', [260, 270], '#c8506b', { open: true, parts: { fixed: true, cook: 'bake', container: { slots: [[0, -70]], opens: true } } }),
    item('fx_apple', 'Apple', [74, 78], '#c4453f', { shape: 'oval', tags: ['food', 'fruit'], parts: { food: { bites: 1 } } }),
    item('fx_dough', 'Dough', [96, 56], '#f1dcb6', { shape: 'oval', tags: ['baking'] }),
    item('fx_bread', 'Bread', [120, 72], '#cf8e4c', { tags: ['food'], parts: { food: { bites: 2 } } }),
    item('fx_teapot', 'Teapot', [130, 110], '#6fa8b8', { shape: 'oval', tags: ['kitchen', 'pourable'], parts: { tap: { sound: 'china', effect: 'steam' } } }),
    item('fx_towel', 'Towel', [120, 60], '#fbf1de', { tags: ['fabric'] }),
    item('fx_ball', 'Ball', [100, 100], '#7e9b5b', { shape: 'oval', tags: ['toy', 'round'], parts: { bounce: true } }),
    item('fx_hat', 'Hat', [120, 70], '#5b3a52', { tags: ['wearable'], parts: { wear: 'hat' } }),
    item('fx_lamp', 'Lamp', [120, 380], '#c9a46a', { on: true, tags: ['light'], parts: { toggle: { on: 'on', light: [0, -320, 360, '#ffd77a'] } } }),
    item('fx_box', 'Box', [170, 130], '#b57c52', { open: true, tags: ['container'], parts: { container: { slots: [[-35, -30], [35, -30]], opens: true } } }),
    item('fx_bowl', 'Fruit bowl', [150, 80], '#e7a3bd', { tags: ['dish'], parts: { source: { gives: 'fx_apple', max: 3 } } }),
  ]));
  writeFileSync(`${content}/scenes/fx_room.mjs`, scene('fx_room', 'Room', ['fx_home'], [
    { item: 'fx_fridge', x: 220, y: 880, has: ['fx_apple', 'fx_dough'] },
    { item: 'fx_table', x: 800, y: 1010 },
    { item: 'fx_teapot', x: 730, y: 760 },
    { item: 'fx_bowl', x: 900, y: 760 },
    { item: 'fx_chair', x: 1150, y: 1010 },
    { item: 'fx_oven', x: 1450, y: 890 },
    { item: 'fx_towel', x: 1250, y: 1100 },
    { item: 'fx_ball', x: 620, y: 1120 },
    { item: 'fx_hat', x: 1000, y: 1130 },
    { item: 'fx_lamp', x: 2100, y: 940 },
    { item: 'fx_sewing', x: 1850, y: 900 },
  ], { order: 1, dolls: ['marlo', 'wren', 'fig'] }));
  writeFileSync(`${content}/scenes/fx_nursery.mjs`, scene('fx_nursery', 'Nursery', ['fx_home'], [{ item: 'fx_bed', x: 700, y: 1050 }, { item: 'fx_box', x: 1500, y: 1080, has: ['fx_ball'] }], { order: 2, wall: '#d6e6ea', dolls: ['nana_tansy'] }));
  mkdirSync(`${content}/rules`, { recursive: true });
  writeFileSync(`${content}/rules/fx_home.mjs`, `export default ${JSON.stringify([
    { id: 'fx_bake', when: { do: 'cook', item: { id: 'fx_dough' }, on: { tag: 'furniture' } }, then: [{ make: 'fx_bread' }, { consume: 'item' }] },
    { id: 'fx_dry', when: { do: 'drop', item: { tag: 'fabric' }, on: { quality: 'wet' } }, then: [{ set: 'on', quality: 'wet', to: 0 }, { sound: 'cloth' }] },
  ]).replace('"tag":"furniture"', '"id":"fx_oven"')};\n`);
  writePack(content, PARTY);
}
