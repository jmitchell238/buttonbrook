// The party hall's furniture, the clock, the wish tree and everything on the buffet.
import { C, PARTY, twinkle, bits } from './art.mjs';

const item = (id, name, size, art, tags, parts = {}, more = {}) =>
  ({ id, name, size, art: typeof art === 'function' ? { base: art } : art, tags: ['new_year', 'party', ...tags], parts, ...more });
const eat = bites => ({ food: { bites }, weight: 'light' });
const furn = (id, name, size, art, parts, tags = [], more = {}) => item(id, name, size, art, ['furniture', ...tags], { fixed: true, ...parts }, more);

/* ---------- the countdown clock: each tap turns it on towards midnight ---------- */
const clock = (stage) => f => {
  const mid = stage === 2;
  const hand = (deg, len, w, c) => f.at(0, -186, f.tube(`M0 0V${-len}`, c, w), { r: deg });
  const bell = (x, tilt) => f.at(x, -318, f.metal('M-26-4q0-40 26-40t26 40q8 4 6 12h-64q-2-8 6-12z', C.gold) + f.dot(0, 14, 7, C.woodDark), { r: tilt });
  let dots = '';
  for (let i = 1; i < 12; i++) dots += f.dot(+(92 * Math.sin(i * .5236)).toFixed(1), +(-186 - 92 * Math.cos(i * .5236)).toFixed(1), i % 3 ? 5 : 9, i % 3 ? C.plum : C.berry);
  return (mid ? f.glow(0, -186, 230, '#ffe08a', .95) : '') + f.tube('M-60-78l-18 66M60-78l18 66', C.woodDark, 18) + f.tube('M0-300v-42', C.woodDark, 10) +
    bell(-86, mid ? -46 : -30) + bell(86, mid ? 46 : 30) + f.oval(0, -186, 142, 142, mid ? C.gold : C.berry, 1) + f.oval(0, -186, 116, 116, C.woodDark) + f.oval(0, -186, 108, 108, mid ? '#fff8d6' : C.cream) +
    dots + f.star(0, -278, 18, C.honey) + hand([-22, -10, 0][stage], 58, 15, C.plum) + hand([-90, -36, 0][stage], 82, 10, C.berry) + f.oval(0, -186, 14, 14, C.honey) +
    (mid ? twinkle(f, -160, -250, 26) + twinkle(f, 164, -220, 30) + twinkle(f, -154, -100, 18) + twinkle(f, 150, -96, 20) + twinkle(f, -40, -372, 16) + twinkle(f, 56, -366, 22) + bits(f, -180, -360, 360, 90, 22, 6, 15)
      : twinkle(f, -108, -270, 12) + twinkle(f, 112, -104, 10));
};
const clockItem = (id, stage, parts = {}) => furn(id, 'Countdown clock', [320, 370], clock(stage), parts, ['wall'], { pad: 140 });
const clocks = [clockItem('countdown_clock', 0), clockItem('countdown_clock_soon', 1), clockItem('countdown_clock_midnight', 2)];

/* ---------- furniture ---------- */
const buffet = f => {
  let scallop = 'M-260-216';
  for (let i = 0; i < 10; i++) scallop += 'q26 44 52 0';
  return f.shade(0, -4, 270, 16) + f.tube('M-226-8v-190M226-8v-190', C.woodDark, 20) + f.path('M-254-226h508l10 188q-66 22-132 0q-62 22-132 0q-64 22-128 0q-66 22-136 0z', C.navy) +
    [-170, -56, 62, 172].map((x, i) => f.star(x, -110 + (i % 2) * 34, 18, C.honey) + twinkle(f, x + 46, -160 + (i % 2) * 50, 10)).join('') + f.rect(-266, -242, 532, 30, 12, C.cream) + f.path(scallop + 'v-8h-520z', C.cream) + f.line('M-258-222h516', C.honey, 6);
};
const buffetTable = furn('buffet_table', 'Party table', [540, 244], buffet, { surface: [[-256, 256, -238]] });
const roundTable = furn('party_side_table', 'Little round table', [210, 190], f => f.shade(0, -4, 80, 10) + f.tube('M0-168v146', C.woodDark, 18) + f.tube('M0-30l-58 24M0-30l58 24', C.woodDark, 14) + f.oval(0, -174, 102, 16, C.plum) + f.path('M-100-174q100 26 200 0l-8 34q-24-12-46 2q-22-14-46 2q-22-14-46 0q-24-14-46-4z', C.lilac) + f.dot(-50, -152, 5, C.cream) + f.dot(0, -148, 5, C.cream) + f.dot(50, -152, 5, C.cream),
  { surface: [[-92, 92, -184]] });
const sofa = furn('velvet_sofa', 'Velvet sofa', [420, 230], f => f.shade(0, -4, 214, 18) + f.tube('M-168-22v16M168-22v16', C.woodDark, 18) + f.path('M-180-90v-90q0-44 46-44q40-18 68 6q36-34 66-34t66 34q28-24 68-6q46 0 46 44v90z', C.teal) + [-90, 0, 90].map(x => f.button(x, -160, 11, C.honey)).join('') +
  f.rect(-184, -104, 368, 86, 26, C.teal, 1) + f.line('M0-100v44', f.dark(C.teal, .8), 4) + f.rect(-212, -146, 62, 128, 30, f.dark(C.teal, .92), 1) + f.rect(150, -146, 62, 128, 30, f.dark(C.teal, .92), 1),
  { seat: [{ x: -92, y: -100, pose: 'sit' }, { x: 92, y: -100, pose: 'sit' }], surface: [[-140, 140, -104]] });

const curtain = (f, x, s) => f.at(x, 0, f.path('M0-440h110q4 90-34 190q-10 22 8 44q34 70 20 190q-26 14-52 0q-26 14-52 0z', C.berry) + f.line('M26-430q6 110 20 180M62-430q0 100-22 180M30-190q18 70 8 160M62-180q22 70 8 160', f.dark(C.berry, .8), 7, 'opacity=".55"') + f.rect(2, -232, 82, 24, 11, C.honey), { sx: s });
const booth = furn('photo_booth', 'Photo corner', [480, 500], f => f.shade(0, -4, 244, 14) + f.rect(-200, -430, 400, 424, 14, C.navy) + [[-90, -360], [30, -300], [-40, -210], [96, -390], [100, -170], [-110, -130], [10, -110]].map(([x, y], i) => i % 2 ? f.star(x, y, 17, C.honey) : twinkle(f, x, y, 17)).join('') +
  curtain(f, -232, 1) + curtain(f, 232, -1) + f.tube('M-234-448H234', C.gold, 18) + f.oval(-238, -448, 15, 15, C.gold) + f.oval(238, -448, 15, 15, C.gold) + f.path('M-200-440q50 62 100 0q50 62 100 0q50 62 100 0q50 62 100 0z', C.plum) + f.heart(0, -448, 34, C.pink) + f.rect(-216, -22, 432, 20, 9, C.plum, 1),
  {}, ['decoration'], { pad: 100 });

const wishLeaves = f => [[-70, -218, 66, 56], [66, -224, 68, 58], [-4, -268, 78, 64], [-36, -176, 60, 44], [50, -172, 58, 42]].map(([x, y, rx, ry]) => f.lobe(x, y, rx, ry, '#8aa86a')).join('');
const trunk = f => f.shade(0, -4, 110, 14) + f.path('M-22-66q2-60-30-106l18-6q16 20 26 40q2-30 16-46l18 8q-18 36-14 110z', C.wood) + f.path('M-60-70h120l-14 62q-46 14-92 0z', C.orange) + f.rect(-68, -84, 136, 22, 9, C.orange, 1) + f.heart(0, -40, 17, C.cream);
const ribbon = (f, x, y, c) => f.tube(`M${x} ${y}q-12 22-4 46`, c, 8) + f.tube(`M${x} ${y}q14 18 8 38`, c, 8) + f.oval(x, y, 8, 8, c);
const RIBBONS = [[-106, -212], [-60, -178], [-18, -234], [32, -190], [84, -210], [6, -290], [-52, -260], [58, -262], [112, -244]];
const wishTree = furn('wish_tree', 'Wish tree', [280, 340], {
  base: f => trunk(f) + wishLeaves(f) + ribbon(f, -86, -206, C.berry) + ribbon(f, 70, -188, C.blue),
  tied: f => f.glow(0, -224, 190, '#ffe9a8', .8) + trunk(f) + wishLeaves(f) + RIBBONS.map(([x, y], i) => ribbon(f, x, y, PARTY[i % 6])).join('') + f.star(0, -326, 24, C.gold) + twinkle(f, -130, -282, 17) + twinkle(f, 130, -296, 21),
}, {}, ['plant', 'decoration']);

const cork = f => f.rect(-190, -250, 380, 248, 22, C.wood, 1) + f.rect(-170, -230, 340, 208, 12, '#d9b183') + bits(f, -160, -220, 320, 14, 14, 7, 9) + f.line('M-160-134q80 16 160 0t160 0M-160-30q80 14 160 0t160 0', C.berry, 3) + [-116, 0, 116].map(x => f.oval(x, -228, 8, 8, C.berry)).join('') + f.heart(0, -251, 16, C.berry);
const memoryWall = furn('memory_wall', 'Memory wall', [380, 260], cork, { container: { slots: [[-112, -126], [0, -122], [112, -126], [-112, -22], [0, -18], [112, -22]], accepts: ['photo'] } }, ['wall']);

const ribbonBasket = item('ribbon_basket', 'Ribbon basket', [128, 100], f => f.shade(0, -2, 62, 8) + f.tube('M-44-50q0-52 44-52t44 52', C.wood, 9) + [[-28, C.berry], [4, C.blue], [32, C.honey]].map(([x, c]) => f.oval(x, -58, 18, 18, c) + f.oval(x, -58, 6, 6, C.cream)).join('') + f.path('M-58-52h116l-12 44q-4 8-12 8h-68q-8 0-12-8z', C.wood) + f.rect(-62, -60, 124, 18, 9, f.dark(C.wood, .9), 1) + f.tube('M36-52q26 14 16 46', C.pink, 8),
  ['container'], { source: { gives: 'wish_ribbon', max: 6 }, weight: 'light' });
const wishRibbon = item('wish_ribbon', 'Wish ribbon', [90, 80], f => f.shade(0, -2, 34, 5) + f.tube('M-6-48q-6 24-30 42', C.lilac, 10) + f.tube('M6-48q6 24 30 42', C.lilac, 10) + f.path('M0-52q-22-28-40-12q-4 26 40 12zM0-52q22-28 40-12q4 26-40 12z', C.lilac) + f.oval(0, -52, 11, 11, C.plum) + twinkle(f, 24, -20, 9, C.honey),
  ['ribbon', 'fabric', 'decoration'], { wear: 'hand', weight: 'light', tap: { sound: 'sparkle', effect: 'sparkle' } });

const gift = f => f.rect(-58, -86, 116, 84, 12, C.moss, 1) + f.rect(-13, -86, 26, 84, 4, C.pink);
const giftBox = item('surprise_box', 'Surprise box', [140, 140], {
  base: f => f.shade(0, -2, 68, 9) + gift(f) + f.rect(-66, -102, 132, 28, 10, C.moss) + f.rect(-14, -102, 28, 28, 4, C.pink) + f.path('M0-102q-26-36-44-14q-2 22 44 14zM0-102q26-36 44-14q2 22-44 14z', C.pink) + f.oval(0, -103, 11, 10, C.berry),
  open: f => f.shade(0, -2, 68, 9) + f.oval(0, -86, 58, 14, f.dark(C.moss, .6)) + gift(f) + f.at(-70, -44, f.rect(-56, -12, 112, 26, 10, C.moss) + f.path('M0-12q-26-30-40-10q0 18 40 10zM0-12q26-30 40-10q0 18-40 10z', C.pink), { r: -68 }) + twinkle(f, 46, -116, 13) + twinkle(f, 10, -134, 9),
}, ['container', 'gift'], { container: { slots: [[0, -52]], accepts: null, opens: true }, weight: 'light' }, { layers: { front: { open: f => gift(f) } }, pad: 110 });

/* ---------- food and drink ---------- */
// Chunky children's tumblers: bright plastic, juice showing, a striped straw and a slice of fruit on the rim.
const JUICE = { pink: ['#4f9a95', '#f27d9d'], orange: ['#6fa8b8', '#f59a35'], purple: ['#e8ae4a', '#9a6cc4'] };
const slice = (f, x, y, c) => f.oval(x, y, 13, 13, c) + f.oval(x, y, 9, 9, '#fff3d6', { edge: 0 }) + f.line(`M${x - 8} ${y}h16M${x} ${y - 8}v16M${x - 6} ${y - 6}l12 12M${x - 6} ${y + 6}l12-12`, c, 2);
const tumbler = (f, x, y, flavour, s = 1) => {
  const [cup, juice] = JUICE[flavour];
  return f.at(x, y, f.tube('M4-40L14-70l12-6', '#fdfaf4', 7) + f.line('M6-46l3-3M9-56l3-3M12-65l3-3M19-73l3 3', '#c8506b', 5) +
    f.path('M-25-52h50l-6 46q-2 6-8 6h-22q-6 0-8-6z', cup) + f.oval(0, -52, 25, 7, juice) + f.path('M-18-34h36l-2 18q-16 6-32 0z', juice, 1.5) +
    f.line('M-18-44l4 34', '#fff', 4, 'opacity=".55"') + slice(f, -24, -52, flavour === 'purple' ? '#7e9b5b' : '#f59a35'), { s });
};
const tower = f => f.shade(0, -2, 104, 10) + f.rect(-100, -16, 200, 14, 7, C.lilac) +
  ['pink', 'orange', 'purple'].map((c, i) => tumbler(f, -62 + i * 62, -14, c, 1.1)).join('') +
  f.rect(-72, -82, 144, 10, 5, C.cream) + ['purple', 'pink'].map((c, i) => tumbler(f, -31 + i * 62, -80, c, 1.1)).join('') +
  f.rect(-42, -148, 84, 10, 5, C.cream) + tumbler(f, 0, -146, 'orange', 1.1) + twinkle(f, -66, -150, 13, C.honey) + twinkle(f, 64, -128, 10, C.honey);
const juiceTower = item('juice_tower', 'Juice cup tower', [210, 236], tower, ['drink', 'dish'], { source: { gives: 'juice_glass', max: 6 }, tap: { sound: 'clink', effect: 'sparkle' }, weight: 'heavy' });
const juiceGlass = item('juice_glass', 'Cup of juice', [70, 92], f => f.shade(0, -1, 28, 5) + tumbler(f, 0, 0, 'pink', 1.1), ['drink', 'cup', 'dish'], { drink: true, weight: 'light' });
const jug = f => f.shade(0, -2, 60, 8) + f.tube('M40-92q34 0 30 34t-34 30', '#6fa8b8', 13) +
  f.path('M-48-112q-14-4-22-14q20 0 34-4h70q-4 18 8 40q10 18 8 56q-2 32-50 32t-50-32q-2-40 8-56q6-10-6-22z', '#e4f4f6', { opacity: .95 }) +
  f.path('M-45-84h90q6 22 4 52q-4 26-49 26t-49-26q-2-30 4-52z', '#f7b23e', 1.5) + f.rect(-42, -138, 80, 18, 8, C.berry, 1) +
  f.oval(0, -48, 29, 29, C.cream) + f.path('M0-60q22-12 22 10q-4 22-14 20q-8-4-16 0q-10 2-14-20q0-22 22-10z', '#c4453f') + f.tube('M0-60q0-8 6-12', C.woodDark, 4) + f.path('M4-68q12-12 20-2q-10 10-20 2z', C.moss, 1.2) +
  f.line('M-38-104q-4 10-2 14M-36-60q-4 18 2 34', '#fff', 6, 'opacity=".6"');
const bottle = item('juice_bottle', 'Apple juice jug', [150, 142], jug,
  ['drink', 'pourable'], { drink: true, tap: { sound: 'pour', effect: 'bubbles' }, weight: 'light' });
const punchBowl = item('punch_bowl', 'Fruit punch bowl', [180, 130], f => f.shade(0, -2, 76, 9) + f.tube('M22-66l34-56', C.silver, 9) + f.oval(0, -10, 44, 9, C.silver) + f.path('M-84-78q4 68 84 68t84-68z', '#cfe9ee', { opacity: .9 }) + f.path('M-74-70q10 52 74 52t74-52z', '#e06a7e', 1) + f.oval(0, -78, 84, 14, '#dff3f6', { opacity: .85 }) + f.oval(0, -76, 70, 9, '#ea8696') +
  [[-36, -76, C.orange], [8, -74, C.honey], [42, -78, C.moss]].map(([x, y, c]) => f.oval(x, y, 13, 7, c) + f.dot(x, y, 3, C.cream)).join('') + f.line('M-64-60q8 26 30 36', '#fff', 6, 'opacity=".65"'),
  ['dish', 'drink', 'container'], { source: { gives: 'juice_glass', max: 6 }, tap: { sound: 'splash', effect: 'bubbles' }, weight: 'heavy' });

const cake = f => f.shade(0, -2, 90, 9) + f.oval(0, -12, 90, 14, C.silver) + f.path('M-68-84v62q68 22 136 0v-62z', C.navy) + f.oval(0, -84, 68, 17, C.cream) + f.path('M-68-84q6 26 18 8q12 30 30 6q14 28 32 2q14 24 30 0q12 22 26-6q-14 14-68 14t-68-24z', C.cream, 1.5) + [-42, -8, 30].map((x, i) => f.star(x, -42 + (i % 2) * 8, 11, C.honey)).join('') +
  f.path('M-42-130v42q42 14 84 0v-42z', C.lilac) + f.oval(0, -130, 42, 11, C.cream) + f.oval(0, -162, 30, 30, C.gold) + f.oval(0, -162, 22, 22, C.cream) + f.line('M0-162v-16M0-162h-11', C.plum, 5) + f.dot(-26, -106, 4, C.cream) + f.dot(0, -102, 4, C.cream) + f.dot(26, -106, 4, C.cream) + twinkle(f, 52, -164, 13, C.honey) + twinkle(f, -54, -146, 9, C.honey);
const newCake = item('midnight_cake', 'Midnight cake', [186, 196], cake, ['food', 'sweet', 'baking'], { food: { bites: 3 }, tap: { sound: 'chime', effect: 'sparkle' } });
const cupcakeArt = (f, c = C.pink) => f.path('M-26-34h52l-8 32h-36z', C.blue) + f.line('M-16-30l4 24M0-30v24M16-30l-4 24', f.lite(C.blue, .4), 3) + f.path('M-32-34q-6-20 14-22q2-20 20-16q20-2 18 16q18 2 12 22q-32 12-64 0z', c) + f.star(2, -68, 10, C.honey) + f.dot(-16, -44, 3, C.berry) + f.dot(14, -46, 3, C.moss) + f.dot(0, -52, 3, C.cream);
const cupcake = item('party_cupcake', 'Cupcake', [70, 80], f => f.shade(0, -1, 30, 5) + cupcakeArt(f), ['food', 'sweet', 'baking', 'snack'], eat(2));
const cupcakeStand = item('cupcake_stand', 'Cupcake stand', [180, 200], f => f.shade(0, -2, 76, 9) + f.tube('M0-10v-140', C.silver, 9) + f.oval(0, -12, 84, 12, C.cream) + [-54, 0, 54].map((x, i) => f.at(x, -16, cupcakeArt(f, [C.pink, C.cream, C.lilac][i]), { s: .72 })).join('') + f.oval(0, -84, 62, 10, C.cream) + [-30, 30].map((x, i) => f.at(x, -88, cupcakeArt(f, [C.lilac, C.pink][i]), { s: .72 })).join('') + f.oval(0, -146, 38, 8, C.cream) + f.at(0, -148, cupcakeArt(f), { s: .72 }),
  ['dish', 'food', 'sweet'], { source: { gives: 'party_cupcake', max: 6 }, weight: 'heavy' });

const knotArt = f => f.tube('M-20-10q-18-12-14-28q8-20 24-6q14 14 26 30M20-10q18-12 14-28q-8-20-24-6q-14 14-26 30', '#c98a48', 11) + [[-28, -32], [28, -32], [0, -26]].map(([x, y]) => f.dot(x, y, 2.4, '#fff')).join('');
const pretzel = item('ny_pretzel', 'Pretzel', [86, 62], f => f.shade(0, -2, 36, 5) + knotArt(f), ['food', 'snack', 'baking'], eat(2));
const pretzelBowl = item('ny_pretzel_bowl', 'Pretzel bowl', [150, 108], f => f.shade(0, -2, 66, 8) + f.at(-30, -44, knotArt(f), { r: -20 }) + f.at(30, -46, knotArt(f), { r: 24 }) + f.at(0, -54, knotArt(f)) + f.path('M-72-54h144q-6 50-48 52h-48q-42-2-48-52z', C.teal) + f.stitch('M-56-30q56 18 112 0', C.teal) + f.rect(-76, -62, 152, 14, 7, f.lite(C.teal, .2)),
  ['dish', 'food', 'container'], { source: { gives: 'ny_pretzel', max: 6 }, weight: 'light' });
const popcorn = item('popcorn_tub', 'Popcorn', [110, 140], f => f.shade(0, -2, 48, 7) + [[-34, -96], [-12, -108], [14, -112], [36, -96], [-22, -88], [4, -92], [24, -86], [0, -124]].map(([x, y]) => f.lobe(x, y, 17, 15, '#fbeec4')).join('') + f.path('M-44-84h88l-12 82h-64z', C.cream) + f.stripes('M-44-84h88l-12 82h-64z', C.berry, { gap: 28, w: 14 }) + f.rect(-48, -90, 96, 16, 7, C.berry) + f.star(0, -42, 21, C.honey),
  ['food', 'snack'], eat(3));
const skewer = item('fruit_skewer', 'Fruit stick', [160, 56], f => f.shade(0, -2, 66, 5) + f.tube('M-76-24H76', C.woodLight || '#d3a173', 5) + f.oval(-42, -26, 19, 19, C.berry) + f.oval(-6, -26, 19, 19, '#f2bd4f') + f.oval(30, -26, 19, 19, C.moss) + f.path('M50-42q28 2 20 30q-24 0-20-30z', C.orange) + f.dot(-48, -32, 4, '#fff') + f.dot(-6, -26, 5, C.cream),
  ['food', 'fruit', 'sweet', 'snack'], eat(3));
const sandwich = item('star_sandwich', 'Star sandwich', [100, 92], f => f.shade(0, -2, 42, 6) + f.path(f.d.star(0, -40, 46, 5, .62), '#c98a48') + f.path(f.d.star(0, -46, 44, 5, .62), '#f3d39a') + f.oval(0, -46, 13, 13, C.moss) + f.dot(0, -46, 6, C.berry),
  ['food', 'snack'], eat(2));
const pizza = item('pizza_slice', 'Pizza slice', [128, 70], f => f.shade(0, -2, 56, 6) + f.path('M-60-12L56-62q14 26 2 52q-60 14-118-2z', '#f2c14e') + f.tube('M54-60q16 26 3 50', '#c98a48', 15) + f.oval(12, -28, 13, 9, C.berry) + f.oval(34, -36, 11, 9, C.berry) + f.oval(-18, -18, 10, 6, C.berry) + f.dot(30, -18, 5, C.moss) + f.dot(-2, -22, 4, C.moss),
  ['food', 'snack'], eat(3));
const sundae = item('sundae', 'Ice cream sundae', [96, 150], f => f.shade(0, -2, 38, 6) + f.oval(0, -8, 30, 7, C.silver) + f.tube('M0-12v-30', C.silver, 8) + f.oval(-18, -88, 25, 23, '#fbf1de') + f.oval(20, -90, 25, 23, C.pink) + f.oval(0, -114, 26, 24, '#8a5a44') + f.path('M-22-118q10-24 26-14q18 2 18 18q-8-6-12 2q-6-12-14-4q-8-8-18-2z', C.berry, 1.5) + f.oval(2, -142, 9, 9, C.berry) + f.path('M-46-84h92q-4 44-46 46q-42-2-46-46z', '#bfe3ea', { opacity: .85 }) + f.line('M-34-72q4 18 18 24', '#fff', 5),
  ['food', 'sweet', 'frozen'], { food: { bites: 3 }, emits: 'cold', weight: 'light' });
const grapes = item('party_grapes', 'Bunch of grapes', [100, 110], f => f.shade(0, -2, 36, 6) + f.tube('M0-86q2-16 16-20', C.woodDark, 7) + f.path('M4-90q24-24 40-6q-18 18-40 6z', C.moss) + [[-26, -72], [2, -76], [30, -68], [-12, -54], [16, -52], [-22, -34], [4, -32], [28, -38], [-6, -14]].map(([x, y]) => f.oval(x, y, 16, 16, '#8f70b5') + f.dot(x - 5, y - 5, 3.5, '#e6d8f4')).join(''),
  ['food', 'fruit', 'snack'], eat(3));

export default [
  ...clocks, buffetTable, roundTable, sofa, booth, wishTree, memoryWall, ribbonBasket, wishRibbon, giftBox,
  juiceTower, juiceGlass, bottle, punchBowl, newCake, cupcake, cupcakeStand, pretzel, pretzelBowl, popcorn, skewer, sandwich, pizza, sundae, grapes,
];
