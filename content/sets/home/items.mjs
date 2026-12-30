// The starter home set: the approved sample's kitchen furniture and objects.
import { kit } from './art.mjs';

// a ported object, by its name in art.mjs
const obj = (name, o = {}) => f => kit(f).ITEMS[name].art(o);
// furniture was drawn in room coordinates: move its bottom centre to 0,0
const at = (x, y, draw) => f => f.at(-x, -y, draw(kit(f), f));
const wallShadow = (x, y, w, h, r) => `<rect x="${x + 14}" y="${y + 14}" width="${w}" height="${h}" rx="${r}" fill="#7a4a3a" opacity=".07"/><rect x="${x + 8}" y="${y + 8}" width="${w}" height="${h}" rx="${r}" fill="#7a4a3a" opacity=".09"/>`;

const fridgeBody = (k, f) => f.shade(235, 868, 170, 26) + wallShadow(110, 310, 250, 554, 34) + f.rect(110, 310, 250, 554, 34, '#4f8595');
const fridgeShut = at(235, 864, (k, f) => fridgeBody(k, f) + f.rect(110, 310, 250, 554, 34, k.BLUE, 1) + f.line('M122 494h226', f.dark(k.BLUE, .8), 4) + f.rect(322, 400, 18, 76, 9, k.CREAM) + f.rect(322, 520, 18, 130, 9, k.CREAM) +
  f.path('M190 618q26-32 45 0q19-32 45 0q2 34-45 62q-47-28-45-62z', k.CREAM) + f.rect(160, 360, 70, 66, 8, '#f7d98c') + f.line('M172 408l14-20 12 12 14-24', k.BERRY, 4) + f.dot(195, 362, 8, k.MOSS));
const fridgeOpen = at(235, 864, (k, f) => fridgeBody(k, f) + f.rect(130, 332, 210, 512, 20, '#e4f2f2') + f.rect(134, 495, 202, 12, 4, '#a8c9cc') + f.rect(134, 665, 202, 12, 4, '#a8c9cc') +
  f.path('M110 320L30 356q-12 6-12 20v470q4 16 20 12l72-10z', '#5c93a3') + f.stitch('M104 334L36 364q-6 4-6 14v460', '#5c93a3') + f.rect(24, 452, 72, 16, 7, '#e4f2f2') + f.rect(24, 640, 72, 16, 7, '#e4f2f2'));

const sink = water => at(650, 864, (k, f) => f.shade(664, 870, 300, 28) + wallShadow(384, 574, 532, 290, 14) + f.rect(400, 596, 500, 268, 14, '#7e9b5b') +
  [424, 584, 744].map((x, i) => f.rect(x, 650, i === 2 ? 130 : 140, 190, 12, '#8fab6b')).join('') + f.oval(548, 745, 9, 9, k.HONEY) + f.oval(604, 745, 9, 9, k.HONEY) + f.oval(764, 745, 9, 9, k.HONEY) +
  f.rect(384, 570, 532, 40, 14, '#f3e4c6') + f.path('M448 586h204q-6 46-102 46t-102-46z', '#cfe0e2') + f.oval(550, 588, 102, 9, '#a9c6cb') +
  f.tube('M548 578V478q0-48 48-48t46 42v14', k.HONEY, 22) + f.rect(528, 560, 40, 22, 8, '#d99c3c') + f.rect(628, 478, 28, 20, 7, '#d99c3c') + f.line('M548 520h-28', f.dark(k.HONEY), 9) + f.oval(516, 520, 19, 19, k.BERRY, 1) +
  (water ? f.line('M642 500V588', '#8fd0de', 18) + f.line('M638 502V586', '#e2f6f9', 5) + f.flat(f.d.oval(642, 590, 26, 7), '#d4f0f5') : ''));

const stove = on => at(1065, 864, (k, f) => f.shade(1076, 870, 170, 26) + wallShadow(926, 574, 278, 290, 18) + f.rect(940, 596, 250, 268, 18, '#c8506b') + f.rect(926, 570, 278, 40, 14, '#6a4560') +
  f.oval(1002, 584, 48, 8, on ? '#ff9a3d' : '#8b6580') + f.oval(1128, 584, 48, 8, '#8b6580') + [975, 1035, 1095, 1155].map(x => f.oval(x, 632, 11, 11, k.CREAM)).join('') +
  f.rect(975, 660, 180, 164, 16, '#5b3a52') + f.rect(990, 676, 150, 132, 12, '#80566f', 1) + f.rect(1004, 706, 122, 88, 10, '#3f2a3a') +
  f.flat(f.d.rect(1004, 706, 122, 88, 10), '#ff9a3d', `opacity="${on ? .95 : .25}"`) + f.flat(f.d.oval(1065, 772, 54, 20), '#ffd873', `opacity="${on ? .95 : .2}"`) +
  f.line('M1014 716l26-4', k.CREAM, 4, 'opacity=".5"') + f.rect(1004, 686, 122, 13, 6, k.CREAM));

const table = at(1461, 1010, (k, f) => {
  let lace = 'M1288 778';
  for (let i = 0; i < 8; i++) lace += 'q21.5 36 43 0';
  return f.shade(1310, 1008, 44, 9) + f.shade(1610, 1008, 44, 9) + f.path('M1318 790h30l-8 220h-18z', '#9c6844') + f.path('M1574 790h30l-4 220h-18z', '#9c6844') +
    f.flat(f.d.rect(1300, 790, 320, 26), '#3d2236', 'opacity=".18"') + f.rect(1284, 756, 354, 28, 13, '#b57c52') + f.path(lace + 'v-12h-344z', k.CREAM, 2.2) +
    f.line('M1292 776h336', k.BERRY, 5, 'opacity=".75"') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => f.dot(1309.5 + i * 43, 788, 4, k.BLUE)).join('');
});

const chair = at(0, 1010, (k, f) => {
  const c = '#b57c52';
  return f.shade(0, 1008, 92, 13) + f.tube('M-54 1004V660', c, 16) + f.tube('M54 1004V660', c, 16) + f.rect(-66, 646, 132, 34, 16, c) + [700, 742, 784].map(y => f.rect(-50, y, 100, 20, 9, '#c58c5f')).join('') +
    f.tube('M-48 940H48', '#a9714a', 9) + f.rect(-64, 868, 18, 142, 9, '#a9714a') + f.rect(46, 868, 18, 142, 9, '#a9714a') + f.rect(-74, 836, 148, 38, 17, k.HONEY);
});

const lamp = lit => at(1871, 1012, (k, f) => f.shade(1871, 1008, 96, 15) + f.oval(1871, 1000, 58, 15, '#8d5c3b') + f.tube('M1871 1000V545', '#a9714a', 12) + f.oval(1871, 760, 13, 19, '#a9714a') +
  f.path('M1824 402q47-12 94 0q14 78 46 144q-93 28-186 0q32-66 46-144z', lit ? '#f7c765' : '#c9a46a') + f.line('M1844 414q-4 60-24 122M1871 412v134M1898 414q4 60 24 122', lit ? '#fbe0a0' : '#d9bd8c', 4) +
  f.stitch('M1800 536q71 20 142 0', lit ? '#f7c765' : '#c9a46a', 1) + (lit ? f.flat(f.d.oval(1871, 556, 66, 9), '#fff3cf') : '') + f.line('M1920 548v52', '#c9a87a', 3) + f.dot(1920, 606, 8, k.BERRY));

const sewing = at(2230, 1006, (k, f) => f.shade(2230, 1004, 180, 18) + f.tube('M2108 1006L2130 836', '#a9714a', 16) + f.tube('M2352 1006L2330 836', '#a9714a', 16) + f.rect(2112, 828, 236, 58, 14, '#b57c52', 1) + f.oval(2230, 857, 11, 11, k.HONEY) +
  f.path('M2088 800h284q6 0 6 10v14q0 10-6 10h-284q-6 0-6-10v-14q0-10 6-10z', '#c58c5f') + f.tube('M2142 800V700M2142 800h44', '#8d5c3b', 12) + f.oval(2150, 660, 64, 82, '#a9714a', 1) + f.oval(2150, 660, 46, 63, '#cfe5e6') +
  f.line('M2128 626q14-20 32-22M2124 650q2-8 6-13', '#fff', 6) + f.path('M2224 800v-22h112v22z', '#6a4560') + f.path('M2318 778v-68q0-24-28-24h-50q-22 0-22 22v32h22v-20q0-8 10-8h28q14 0 14 14v52z', k.BERRY) +
  f.line('M2229 740v34', '#d9d2e0', 4) + f.oval(2318, 724, 13, 13, k.CREAM) + f.oval(2264, 682, 12, 9, k.HONEY) + f.path('M2338 800l6-34h30l-4 34z', '#8fab6b') + f.oval(2359, 760, 18, 13, k.BERRY) + f.line('M2350 754l-6-14M2366 752l6-16', k.CREAM, 3) +
  f.oval(2180, 942, 30, 30, k.BLUE) + f.oval(2224, 950, 28, 28, k.HONEY) + f.oval(2204, 920, 25, 25, k.MOSS) + f.line('M2164 940q18-20 36 4M2210 960q14-24 34-6M2190 912q16-6 28 10', k.CREAM, 3) + f.path('M2146 952h112l-10 52h-92z', '#c39468') + f.rect(2140, 944, 124, 18, 9, '#a9714a', 1));

const stool = f => f.shade(0, -3, 76, 12) + f.tube('M-38-10L-22-144', '#9c6844', 13) + f.tube('M38-10L22-144', '#9c6844', 13) + f.tube('M-28-74H28', '#9c6844', 8) + f.rect(-66, -158, 132, 24, 11, '#b57c52');
const shelf = f => wallShadow(-270, -54, 540, 28, 10) + f.path('M-220-28v54q34-10 42-54z', '#8d5c3b') + f.path('M220-28v54q-34-10-42-54z', '#8d5c3b') + f.rect(-270, -54, 540, 28, 10, '#b57c52');

const bowlBody = f => { const k = kit(f); return f.path('M-62-48q62 20 124 0q-4 48-44 48h-36q-40 0-44-48z', k.BERRY) + f.stitch('M-48-26q48 16 96 0', k.BERRY) + f.dot(-24, -18, 4, k.CREAM) + f.dot(0, -14, 4, k.CREAM) + f.dot(24, -18, 4, k.CREAM); };
const boxFront = f => { const k = kit(f); return f.rect(-60, -68, 120, 68, 8, '#d3a871', 1) + f.line('M0-66v24', f.dark('#d3a871', .82), 4) + f.path('M-12-34q6-10 12 0q6-10 12 0q0 10-12 18q-12-8-12-18z', k.BERRY, 1.5); };

const item = (id, name, size, art, tags, parts = {}, more = {}) => ({ id, name, size, art: typeof art === 'function' ? { base: art } : art, tags: ['kitchen', ...tags], parts, ...more });
const food = bites => ({ food: { bites }, weight: 'light' });

export default [
  item('fridge', 'Fridge', [250, 554], { base: fridgeShut, open: fridgeOpen }, ['furniture', 'container'],
    { fixed: true, container: { slots: [[-50, -369], [50, -369], [-50, -199], [50, -199], [-50, -22], [50, -22]], accepts: ['food', 'drink'], opens: true }, emits: 'cold', tap: { sound: 'door' } }),
  item('sink', 'Sink', [532, 450], { base: sink(false), on: sink(true) }, ['furniture', 'water', 'wash'],
    { fixed: true, surface: [[-262, -184, -288], [20, 262, -288]], toggle: { on: 'on' }, source: { gives: 'wet' }, tap: { sound: 'water', effect: 'drips' } }),
  item('stove', 'Stove', [278, 294], { base: stove(false), on: stove(true) }, ['furniture', 'cooking', 'hot'],
    { fixed: true, surface: [[-130, 130, -288]], cook: 'bake', toggle: { on: 'on', light: [0, -120, 240, '#ff9a3d'] }, emits: 'warm' }),
  item('kitchen_table', 'Kitchen table', [354, 254], table, ['furniture'], { fixed: true, surface: [[-171, 171, -252]] }),
  item('kitchen_chair', 'Chair', [148, 364], chair, ['furniture'], { fixed: true, seat: [{ x: 0, y: -168, pose: 'sit' }] }),
  item('floor_lamp', 'Floor lamp', [190, 612], { base: lamp(false), on: lamp(true) }, ['furniture', 'light'],
    { fixed: true, toggle: { on: 'on', light: [0, -490, 460, '#ffd27a'] } }),
  item('sewing_table', 'Sewing table', [300, 424], sewing, ['furniture', 'sewing'], { fixed: true, tap: { sound: 'chime' } }),
  item('stool', 'Stool', [132, 158], stool, ['furniture'], { surface: [[-60, 60, -156]], weight: 'heavy' }),
  item('wall_shelf', 'Shelf', [540, 80], shelf, ['furniture', 'wall'], { fixed: true, surface: [[-266, 266, -52]] }),

  item('apple', 'Apple', [92, 92], obj('apple'), ['food', 'fruit', 'round'], food(3)),
  item('carrot', 'Carrot', [124, 66], obj('carrot'), ['food', 'vegetable'], food(2)),
  item('dough', 'Dough', [100, 60], obj('dough'), ['food', 'baking', 'soft'], food(1)),
  item('bread', 'Bread', [120, 68], obj('bread'), ['food', 'baking'], food(3)),
  item('cheese', 'Cheese', [108, 70], obj('cheese'), ['food'], food(3)),
  item('jam_toast', 'Jam toast', [104, 62], obj('jamtoast'), ['food', 'sweet', 'baking'], food(3)),
  item('egg', 'Egg', [56, 56], obj('egg'), ['food', 'round'], food(1)),
  item('fried_egg', 'Fried egg', [104, 36], obj('friedegg'), ['food'], food(2)),
  item('flour', 'Flour', [84, 90], obj('flour'), ['baking', 'soft'], { source: { gives: 'dough', max: 4 } }),
  item('jam_jar', 'Jam', [72, 84], obj('jam'), ['food', 'sweet'], { emits: 'messy' }),
  item('milk', 'Milk', [68, 110], obj('milk'), ['drink', 'pourable'], { drink: true }),
  item('cup', 'Cup', [88, 66], { base: obj('cup'), tea: obj('cup', { fill: 'tea' }), milky: obj('cup', { fill: 'milk' }), cocoa: obj('cup', { fill: 'cocoa' }) }, ['dish', 'cup', 'drink'], { drink: true, weight: 'light' }),
  item('teapot', 'Teapot', [168, 112], obj('teapot'), ['dish', 'pourable'], { cook: 'boil', tap: { sound: 'clink', effect: 'steam' } }),
  item('mixing_bowl', 'Mixing bowl', [128, 62], obj('bowl'), ['dish', 'container', 'cooking'],
    { container: { slots: [[-30, -34], [4, -40], [30, -32]], accepts: ['food', 'baking', 'drink'] }, cook: 'mix', wear: 'hat' }, { layers: { front: bowlBody } }),
  item('frying_pan', 'Frying pan', [180, 40], obj('pan'), ['tool', 'cooking'], { cook: 'fry', surface: [[-44, 44, -24]] }),
  item('spoon', 'Spoon', [104, 30], obj('spoon'), ['tool', 'spoon'], { wear: 'hand', weight: 'light', tap: { sound: 'ting' } }),
  item('plate', 'Plate', [136, 24], obj('plate'), ['dish'], { surface: [[-44, 44, -12]] }),
  item('towel', 'Towel', [108, 48], obj('towel'), ['fabric', 'towel', 'soft'], {}),
  item('soap', 'Soap', [80, 48], obj('soap'), ['wash', 'soap'], { emits: 'soapy', weight: 'light' }),
  item('blanket', 'Blanket', [136, 64], obj('blanket'), ['fabric', 'blanket', 'soft'], { wear: 'back', emits: 'warm' }),
  item('firefly_jar', 'Firefly jar', [76, 100], obj('jar'), ['light', 'toy'], { emits: 'glowing', tap: { sound: 'chime', effect: 'sparkle' } }),
  item('thread_spool', 'Thread', [68, 66], f => kit(f).spoolArt('#c8506b'), ['fabric', 'round'], { weight: 'light' }),
  item('watering_can', 'Watering can', [170, 100], obj('wcan'), ['tool', 'garden', 'water', 'pourable'], { source: { gives: 'wet' }, wear: 'hand' }),
  item('flower_pot', 'Flower pot', [104, 80], { base: obj('pot', { n: 0 }), sprout: obj('pot', { n: 1 }), leaves: obj('pot', { n: 2 }), bloom: obj('pot', { n: 3 }) }, ['plant', 'garden'], {}, { pad: 200 }),
  item('umbrella', 'Umbrella', [80, 204], { base: obj('umbrella'), open: obj('umbrella', { on: { doll: true } }) }, ['toy', 'outdoor'], { wear: 'hand' }, { pad: 220 }),
  item('cardboard_box', 'Box', [168, 90], { base: obj('box') }, ['container', 'toy'], { container: { slots: [[-30, -56], [6, -60], [30, -54]], accepts: null } }, { layers: { front: boxFront } }),
  item('teddy', 'Teddy bear', [104, 118], obj('teddy'), ['toy', 'soft'], { tap: { sound: 'squeak' } }),
  item('ball', 'Ball', [84, 86], obj('ball'), ['toy', 'round', 'bouncy'], { bounce: true, weight: 'light' }),
  item('story_book', 'Story book', [124, 74], { base: obj('book'), open: obj('book', { page: 1 }), boat: obj('book', { page: 2 }), bear: obj('book', { page: 3 }) }, ['book', 'paper'], { toggle: { on: 'open' } }),
];
