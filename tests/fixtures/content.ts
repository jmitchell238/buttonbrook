/** A small world for the unit tests, independent of the real content. */
import { readContent } from '../../src/sim/content';

const item = (id: string, size: [number, number], parts = {}, tags: string[] = [], set = 'home') => ({ id, name: id, set, size, parts, tags, states: ['base'] });

export const RAW = {
  items: [
    item('table', [360, 240], { fixed: true, surface: [[-170, 170, -240]] }),
    item('fridge', [250, 550], { fixed: true, container: { slots: [[-50, -100], [50, -100], [-50, -300], [50, -300]], opens: true } }),
    item('chair', [140, 300], { fixed: true, seat: [{ x: 0, y: -160, pose: 'sit' }] }),
    item('bed', [500, 200], { fixed: true, seat: [{ x: -100, y: -120, pose: 'lie' }, { x: 100, y: -120, pose: 'lie' }] }),
    item('oven', [250, 260], { fixed: true, cook: 'bake', container: { slots: [[0, -60]], opens: true } }),
    item('tap', [160, 200], { fixed: true, source: { gives: 'wet', max: 1 } }),
    item('basket_of_apples', [140, 120], { source: { gives: 'apple', max: 3 } }),
    item('apple', [70, 74], { food: { bites: 1 } }, ['food']),
    item('cake', [110, 90], { food: { bites: 3 } }, ['food']),
    item('cup', [70, 66], { drink: true }),
    item('dough', [90, 50], {}, ['dough']),
    item('bread', [110, 62], { food: { bites: 2 } }, ['food']),
    item('teapot', [120, 104], { toggle: undefined }),
    item('tray', [200, 40], { surface: [[-90, 90, -36]] }),
    item('box', [150, 120], { container: { slots: [[-30, -20], [30, -20]], hidden: true } }),
    item('jar', [200, 200], { container: { slots: [[0, -20]], opens: true } }),
    item('hat', [90, 60], { wear: 'hat' }),
    item('glasses', [80, 30], { wear: 'face' }),
    item('towel', [104, 44], {}, ['towel']),
    item('lamp', [120, 420], { toggle: { on: 'on' }, emits: 'warm' }),
    item('sewing_table', [300, 220], { fixed: true, surface: [[-140, 140, -220]] }, ['sewing']),
    item('tree', [240, 500], { fixed: true }, [], 'christmas'),
    item('bauble', [60, 66], {}, [], 'christmas'),
  ],
  rules: [
    { id: 'dry', when: { do: 'drop', item: { tag: 'towel' }, on: { quality: 'wet' } }, then: [{ set: 'on', quality: 'wet', to: 0 }, { set: 'item', quality: 'wet', to: 1 }] },
    { id: 'bake_bread', when: { do: 'cook', item: { id: 'dough' }, on: { tag: 'bake' } }, then: [{ make: 'bread' }, { consume: 'item' }] },
  ],
  scenes: [
    { id: 'kitchen', width: 2400, sets: ['home'], dolls: ['marlo'], place: [
      { item: 'table', x: 800, y: 1000 }, { item: 'fridge', x: 250, y: 870, has: ['apple', 'cup'] }, { item: 'chair', x: 1200, y: 1010 },
      { item: 'oven', x: 1500, y: 870 }, { item: 'tap', x: 1800, y: 900 }, { item: 'teapot', x: 800, y: 760 }, { item: 'dough', x: 1650, y: 1060 },
      { item: 'towel', x: 1900, y: 1080 }, { item: 'tray', x: 2050, y: 1090, has: ['cake'] }, { item: 'box', x: 2200, y: 1000, has: ['hat'] },
      { item: 'basket_of_apples', x: 1000, y: 1120 }, { item: 'glasses', x: 600, y: 1120 }, { item: 'lamp', x: 2300, y: 940 },
    ] },
    { id: 'bedroom', width: 2000, sets: ['home'], dolls: ['wren'], place: [{ item: 'bed', x: 800, y: 1000 }, { item: 'jar', x: 1500, y: 1050 }, { item: 'sewing_table', x: 1750, y: 960 }] },
    { id: 'parlor', width: 2000, sets: ['christmas'], dolls: ['noel'], place: [{ item: 'tree', x: 600, y: 900 }, { item: 'bauble', x: 900, y: 1050 }] },
  ],
  packs: [{ id: 'christmas', name: 'Christmas', sets: ['christmas'], scenes: ['parlor'], dolls: { people: ['noel'], hats: ['santa'] } }],
  dolls: {
    pieces: [
      { type: 'skin', id: 'body', layers: ['leg', 'body', 'arm'] }, { type: 'head', id: 'person_round', layers: ['base'] },
      { type: 'hair', id: 'short', layers: ['back', 'front'] }, { type: 'face', id: 'happy', layers: ['open', 'closed', 'mouth'] },
      { type: 'outfit', id: 'dress', layers: ['torso'] }, { type: 'hat', id: 'santa', layers: ['main'] },
    ],
    people: [{ id: 'marlo', name: 'Marlo', size: 1 }, { id: 'wren', name: 'Wren' }, { id: 'noel', name: 'Noel' }],
  },
};

export const fixture = () => readContent(RAW).content;
