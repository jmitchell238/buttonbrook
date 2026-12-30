// Flower beds, garden tools and the little creatures that live there.
import { C, face, leaf, flower, tulip, canopy, item, light, food } from './draw.mjs';

/* ---------- flower beds: soil, then planted, then in bloom ---------- */
const bedBack = f => f.shade(0, -4, 140, 14) + f.path('M-126-56h252q10 0 10 10v14h-272v-14q0-10 10-10z', C.woodD) + f.oval(0, -38, 122, 16, C.soil);
const bedFront = f => f.wood(-136, -40, 272, 40, 10, C.wood) + f.button(-116, -20, 7, C.honey) + f.button(116, -20, 7, C.honey) +
  f.stitch('M-96-20h192', C.wood);
const bed = plants => f => bedBack(f) + plants(f) + bedFront(f);
const soil = bed(f => [-78, -26, 26, 78].map(x => f.oval(x, -46, 18, 6, '#62412f') + f.dot(x - 8, -48, 3, C.woodL)).join(''));
const sprouts = bed(f => [-84, -30, 30, 84].map((x, i) => f.tube(`M${x}-42v-${20 + i % 2 * 8}`, C.moss, 5) +
  leaf(f, x, -60 - i % 2 * 8, -52, C.leaf, .62) + leaf(f, x, -60 - i % 2 * 8, 52, C.leaf, .62)).join(''));
const tulips = bed(f => tulip(f, -90, -40, C.berry) + tulip(f, -45, -38, C.honey, 1.15) + tulip(f, 0, -40, C.lilac) + tulip(f, 46, -38, C.rose, 1.18) + tulip(f, 92, -40, C.orange));
const buds = bed(f => [-74, 0, 74].map((x, i) => f.tube(`M${x}-40v-${62 + (i % 2) * 24}`, C.moss, 9) + leaf(f, x, -60, -55, C.leaf) + leaf(f, x, -74, 55, C.moss) +
  f.oval(x, -110 - (i % 2) * 24, 17, 20, C.moss) + f.path(`M${x - 10}-${124 + (i % 2) * 24}q10-16 20 0z`, C.honey)).join(''));
const sunflowers = bed(f => [-78, 0, 78].map((x, i) => {
  const h = 128 + (i % 2) * 42;
  let p = '';
  for (let k = 0; k < 11; k++) p += f.at(x, -h, f.path('M-10-18q10-34 20 0z', k % 2 ? C.yellow : C.honey, 1.6), { r: k * 360 / 11 });
  return f.tube(`M${x}-40v-${h - 40}`, C.moss, 10) + leaf(f, x, -66, -60, C.leaf, 1.1) + leaf(f, x, -84, 60, C.moss, 1.1) + p + f.oval(x, -h, 25, 25, C.brown) + face(f, x, -h - 3, .75, { gap: 11 });
}).join(''));

const packet = (c, pic) => f => f.shade(0, -3, 34, 6) + f.path('M-30-84q8 6 15 0q8 6 15 0q8 6 15 0q8 6 15 0v80q0 4-4 4h-52q-4 0-4-4z', C.cream) +
  f.rect(-23, -66, 46, 46, 8, c, 1) + pic(f);

/* ---------- tools ---------- */
const barrow = f => f.shade(10, -4, 120, 13) + f.tube('M40-52L146-96', C.woodD, 12) + f.tube('M48-58L70-6', C.woodD, 11) +
  f.path('M-100-106h190l-30 66q-4 8-14 8h-92q-10 0-16-8z', C.moss) + f.rect(-108, -118, 208, 18, 9, f.lite(C.moss, .2)) +
  f.oval(-66, -32, 32, 32, C.plum) + f.oval(-66, -32, 15, 15, C.honey);
const barrowFront = f => f.path('M-100-104h190l-30 64q-4 8-14 8h-92q-10 0-16-8z', C.moss) + f.stitch('M-78-86h142l-18 38h-98z', C.moss) +
  f.rect(-108, -118, 208, 18, 9, f.lite(C.moss, .2)) + f.heart(-6, -68, 15, C.cream) + f.oval(-66, -32, 32, 32, C.plum) + f.oval(-66, -32, 15, 15, C.honey);

const bucket = f => f.shade(0, -3, 46, 8) + f.tube('M-36-74q36-56 72 0', C.silver, 7) + f.path('M-44-76h88l-10 70q-2 6-10 6h-48q-8 0-10-6z', C.blue) +
  f.oval(0, -76, 44, 11, f.dark(C.blue, .82)) + f.oval(0, -75, 36, 7, C.water) + f.line('M-16-76q10-4 20 0', '#ffffff', 3) +
  f.path('M0-52q15 20 0 28q-15-8 0-28z', C.cream);

const barrel = f => f.shade(0, -4, 84, 14) + f.path('M-62-180h124q22 88 0 176h-124q-22-88 0-176z', C.wood) +
  [-36, -12, 12, 36].map(x => f.line(`M${x}-174q${x * .18} 82 0 164`, f.dark(C.wood, .78), 3)).join('') +
  f.tube('M-70-146h140', C.plum, 10) + f.tube('M-72-40h144', C.plum, 10) + f.oval(0, -180, 62, 15, C.woodD) + f.oval(0, -179, 52, 11, C.water) +
  f.line('M-24-180q14-6 28 0', '#ffffff', 3) + f.tube('M-8-94h-18v14', C.honey, 11) + f.path('M-26-70q11 16 0 22q-11-6 0-22z', C.water, 1.6) +
  f.heart(30, -94, 14, C.cream);

const trowel = f => f.shade(0, -3, 56, 6) + f.path('M-64-12q10-30 46-22l14 8v16l-14 6q-30 6-46-8z', C.silver) + f.line('M-50-16q14-8 30-6', '#ffffff', 4) +
  f.tube('M-6-18h22', C.grey, 8) + f.rect(14, -30, 52, 24, 12, C.berry, 1);
const rake = f => f.shade(0, -3, 40, 7) + f.tube('M0-30V-232', C.wood, 11) + f.rect(-9, -240, 18, 30, 9, C.berry) + f.rect(-46, -36, 92, 18, 8, C.moss) +
  [-36, -18, 0, 18, 36].map(x => f.tube(`M${x}-22v17`, C.silver, 7)).join('');
const gloves = f => { const g = (x, r, c) => f.at(x, -34, f.path('M-22 30v-38q0-8 7-8t7 8v-16q0-9 8-9t8 9v10q0-9 8-9t8 9v20q12-12 18-4q5 7-4 16l-20 22v0z', c) + f.rect(-24, 20, 46, 16, 6, C.cream, 1), { r });
  return f.shade(0, -3, 58, 7) + g(-24, -14, C.honey) + g(26, 10, C.honey) + f.heart(-24, -30, 9, C.berry) + f.heart(28, -30, 9, C.berry); };

/* ---------- fruit, hats and the pear tree ---------- */
const pear = f => f.shade(0, -3, 30, 6) + f.path('M0-72q14 0 16 18q2 10 12 20q10 34-28 34t-28-34q10-10 12-20q2-18 16-18z', '#bfcf5c') +
  f.line('M0-72q0-12 8-18', C.woodD, 5) + leaf(f, 6, -80, 62, C.moss, .6) + f.line('M-18-34q2-10 10-14', '#eef4b4', 6) + f.blush(12, -26, 12, 10, C.orange);
const tree = f => f.shade(0, -6, 150, 22) + f.path('M-44 0q22-36 18-130q0-60-44-120l26-8q24 30 34 50q-4-60 8-112h24q4 60 0 100q16-30 50-50l22 14q-50 46-58 106q-6 100 24 150q-30-12-44 0q-22-16-60 0z', C.woodD) +
  f.line('M-10-40q10-60 0-130M16-30q-6-40 2-80', f.dark(C.woodD, .75), 5) +
  canopy(f, [[-132, -330, 100], [138, -336, 98], [0, -300, 112], [-78, -440, 106], [82, -446, 104], [0, -520, 92]], C.moss) +
  [[-160, -310], [-58, -376], [46, -300], [150, -370], [-96, -470], [70, -478], [2, -540]].map(([x, y]) =>
    f.line(`M${x} ${y - 24}v8`, C.woodD, 4) + f.path(`M${x} ${y - 18}q9 0 10 11q2 6 7 12q6 22-17 22t-17-22q5-6 7-12q1-11 10-11z`, '#bfcf5c', 1.8) + f.line(`M${x - 10} ${y + 10}q1-6 6-9`, '#eef4b4', 4)).join('');

const sunhat = f => f.shade(0, -3, 66, 7) + f.oval(0, -22, 72, 20, C.sand) + f.path('M-40-26q0-48 40-48t40 48q-40 14-80 0z', C.sand) +
  f.path('M-39-34q39 14 78 0l1 12q-40 16-80 0z', C.berry, 2) + f.stitch('M-62-20q62 28 124 0', C.sand) + flower(f, 26, -30, 15, C.cream);
const crown = f => f.shade(0, -3, 50, 6) + f.tube('M-52-20q52 24 104 0', C.moss, 9) + [[-46, -26, C.berry], [-22, -17, C.cream], [4, -14, C.lilac], [28, -18, C.honey], [48, -28, C.pink]]
  .map(([x, y, c]) => flower(f, x, y, 16, c)).join('');

/* ---------- birds and small creatures ---------- */
const house = peek => f => f.shade(0, -4, 60, 11) + f.tube('M0-6V-150', C.woodD, 16) + f.path('M-44 0q10-14 44-14t44 14z', C.moss) +
  f.rect(-58, -256, 116, 112, 12, C.blue, 1) + f.path('M-82-246L0-318l82 72q-6 16-18 8L0-290l-64 52q-12 8-18-8z', C.berry) + f.path('M-64-240L0-294l64 54z', C.blue, 0) +
  f.oval(0, -206, 29, 29, C.plum) + f.tube('M0-164v2M-16-166h32', C.wood, 8) + f.heart(0, -256, 11, C.cream) +
  (peek ? f.oval(0, -204, 24, 23, C.honey) + f.tube('M-3-228q0-10 8-12', C.honey, 6) + face(f, 0, -210, .85, { smile: false, gap: 10 }) +
    f.path('M-8-198h16l-8 11z', C.orange, 1.4) + f.path('M-26-180q8-14 16-2q-8 8-16 2zM26-180q-8-14-16-2q8 8 16 2z', C.honey, 1.4) : '');
const bluebird = f => f.shade(0, -3, 34, 6) + f.tube('M-8-14v12M10-14v12', C.orange, 4) + f.path('M24-40q24-20 34-14q-6 22-30 26z', C.navy) +
  f.path('M-36-42q0-34 32-36q34 0 36 32q4 34-34 36q-32 0-34-32z', C.blue) + f.oval(-8, -30, 20, 17, C.cream, { edge: 0 }) + f.path('M4-48q28-4 26 18q-20 10-26-18z', C.navy) +
  face(f, -12, -58, .75, { smile: false, gap: 11 }) + f.path('M-18-50h13l-7 10z', C.orange, 1.4) + f.tube('M-4-78q0-10 8-12', C.blue, 5);
const birdbath = f => f.shade(0, -4, 78, 13) + f.path('M-44 0q4-18 26-22l6-80h24l6 80q22 4 26 22z', C.grey) + f.path('M-92-138q92 26 184 0q-10 40-92 42t-92-42z', C.grey) +
  f.oval(0, -138, 92, 17, f.lite(C.grey, .25)) + f.oval(0, -137, 76, 11, C.water) + f.line('M-36-138q20-6 40 0M20-134h20', '#ffffff', 3) +
  f.stitch('M-70-116q70 20 140 0', C.grey);
const butterfly = f => f.path('M-6-40q-40-46-52-16q-4 24 40 24q-34 8-28 28q16 24 42-20z', C.lilac) + f.path('M6-40q40-46 52-16q4 24-40 24q34 8 28 28q-16 24-42-20z', C.lilac) +
  f.oval(-34, -50, 11, 11, C.honey) + f.oval(34, -50, 11, 11, C.honey) + f.dot(-24, -12, 6, C.cream) + f.dot(24, -12, 6, C.cream) +
  f.tube('M0-46v36', C.plum, 11) + f.oval(0, -58, 13, 13, C.plum) + f.line('M-5-68q-4-14-14-14M5-68q4-14 14-14', C.plum, 3) +
  f.dot(-19, -82, 3.6, C.plum) + f.dot(19, -82, 3.6, C.plum) + f.dot(-4, -59, 3, '#fff') + f.dot(5, -59, 3, '#fff') + f.line('M-4-52q4 4 8 0', '#fff', 2);
const ladybug = f => f.shade(0, -2, 36, 5) + f.line('M-22-10l-10 9M0-8v8M22-10l10 9', C.ink, 4) + f.path('M-34-10q0-38 36-38t34 38q-34 10-70 0z', C.red) +
  f.line('M4-48v42', C.ink, 3) + f.dot(-6, -34, 6, C.ink) + f.dot(20, -30, 6, C.ink) + f.dot(14, -15, 4.5, C.ink) + f.oval(-32, -22, 17, 16, C.plum) +
  f.dot(-37, -25, 3.4, '#fff') + f.dot(-27, -25, 3.4, '#fff') + f.line('M-37-16q5 4 10 0', '#fff', 2) + f.line('M-38-36q-4-10-12-10M-28-37q2-9 8-12', C.ink, 3);
const snail = f => f.shade(0, -3, 52, 6) + f.path('M-50-4q-8-8 2-18q2-30 16-34q14 2 10 34h54q18 2 20 18z', '#c9d68f') + f.line('M-40-54l-6-14M-26-54l4-15', '#9fb065', 4) +
  f.dot(-46, -70, 5, '#c9d68f') + f.dot(-22, -71, 5, '#c9d68f') + face(f, -33, -38, .65, { gap: 9 }) + f.oval(14, -42, 36, 34, C.orange, 1) +
  f.line('M14-42q10-2 9 9q-3 12-16 7q-14-8-6-23q10-15 28-7', f.lite(C.orange, .5), 6);
const hog = (f, x, y) => f.path(`M${x - 50} ${y}q-8-58 50-60q58 2 50 60z`, C.brown) +
  [-34, -18, -2, 14, 30].map((d, i) => f.line(`M${x + d} ${y - 36 - (i % 2) * 10}l-4-14M${x + d + 8} ${y - 26}l2-12`, f.lite(C.brown, .3), 4)).join('') +
  f.oval(x - 4, y - 18, 30, 24, C.woodL) + face(f, x - 4, y - 24, .75) + f.dot(x - 4, y - 17, 4.5, C.ink);
const hedgehog = f => f.shade(0, -3, 58, 8) + f.oval(-28, -5, 13, 6, C.woodL) + f.oval(30, -5, 13, 6, C.woodL) + hog(f, 0, -4);
const pileLeaves = (f, list) => list.map(([x, y, a, c, k]) => leaf(f, x, y, a, c, k)).join('');
const pileBack = f => f.shade(0, -4, 110, 13) + f.path('M-104-2q4-50 46-52q14-36 60-30q44-8 56 30q40 6 46 52z', C.orange);
const pileFront = f => pileLeaves(f, [[-76, -4, -50, C.honey, 1.1], [-40, -2, -16, C.red, .9], [-8, -6, 30, C.honey, 1], [34, -2, -26, C.orange, 1.1], [68, -6, 48, C.red, 1], [86, -2, 76, C.honey, .9], [-90, -6, -80, C.red, .8]]);
const pile = f => pileBack(f) + pileLeaves(f, [[-52, -36, -30, C.red, 1], [-10, -48, 8, C.honey, 1.1], [30, -40, 36, C.red, 1], [56, -24, 60, C.honey, .9], [8, -22, -44, C.red, .9]]) + pileFront(f);
const pileHog = f => pileBack(f) + pileLeaves(f, [[-66, -40, -44, C.red, 1], [62, -36, 44, C.honey, 1]]) + hog(f, 0, -28) + pileFront(f) + leaf(f, 16, -82, 68, C.honey, .8);

const toadstools = f => f.shade(0, -3, 62, 9) + f.path('M-30-4q6-26 2-46h26q-4 24 2 46z', C.cream) + f.path('M-66-48q4-48 50-50t50 50q-50 14-100 0z', C.red) +
  f.dot(-40, -68, 7, C.cream) + f.dot(-12, -82, 8, C.cream) + f.dot(10, -64, 6, C.cream) + face(f, -15, -30, .6, { gap: 8 }) +
  f.path('M30-4q3-14 1-26h18q-2 14 1 26z', C.cream) + f.path('M12-28q2-32 28-32t30 32q-28 8-58 0z', C.berry) + f.dot(30, -44, 4.5, C.cream) + f.dot(50, -38, 4, C.cream);

const gnome = f => f.shade(0, -3, 46, 8) + f.oval(-18, -9, 18, 10, C.plum) + f.oval(18, -9, 18, 10, C.plum) + f.path('M-34-14q0-52 34-52t34 52q-34 10-68 0z', C.blue) +
  f.rect(-32, -34, 64, 12, 5, C.woodD) + f.rect(-9, -37, 18, 18, 4, C.honey) + f.oval(0, -74, 30, 27, '#f1c4a0') + face(f, 0, -78, .8, { smile: false, gap: 11 }) +
  f.path('M-32-72q8 6 20 2q12 8 24 0q12 4 20-2q0 40-32 46q-32-6-32-46z', C.white) + f.oval(0, -70, 8, 7, '#e8a58d') +
  f.path('M-36-90q22-8 30-62q4-14 14-6q-4 6 0 14q22 28 28 54q-36-14-72 0z', C.red);

const gate = f => f.wood(-64, -130, 20, 130, 6, C.woodD) + f.oval(-54, -134, 13, 11, C.honey) + f.wood(44, -130, 20, 130, 6, C.woodD) + f.oval(54, -134, 13, 11, C.honey);
const lights = lit => f => f.line('M-236-118q118 92 236 34q118 58 236-34', C.woodD, 5) + [[-196, -88], [-134, -59], [-68, -61], [0, -85], [68, -61], [134, -59], [196, -88]]
  .map(([x, y], i) => { const c = [C.berry, C.honey, C.blue, C.leaf][i % 4];
    return (lit ? f.glow(x, y + 24, 34, f.lite(c, .3), .9) : '') + f.rect(x - 8, y, 16, 11, 4, C.plum) + f.path(`M${x} ${y + 9}q20 20 0 36q-20-16 0-36z`, lit ? f.lite(c, .35) : c); }).join('');

export default [
  item('od_bed_soil', 'Empty flower bed', [276, 62], soil, ['garden', 'flowerpatch'], { fixed: true }),
  item('od_bed_sprouts', 'Sprouting flower bed', [276, 118], sprouts, ['garden', 'plant', 'flowerpatch'], { fixed: true, tap: { sound: 'rustle' } }),
  item('od_bed_tulips', 'Tulip bed', [276, 128], tulips, ['garden', 'plant', 'flower', 'flowerpatch'], { fixed: true, tap: { sound: 'chime', effect: 'sparkle' } }),
  item('od_bed_buds', 'Sunflower buds', [276, 172], buds, ['garden', 'plant', 'flowerpatch'], { fixed: true, tap: { sound: 'rustle' } }),
  item('od_bed_sunflowers', 'Sunflower bed', [276, 206], sunflowers, ['garden', 'plant', 'flower', 'flowerpatch'], { fixed: true }),
  item('od_tulip_seeds', 'Tulip seeds', [62, 90], packet(C.blue, f => tulip(f, 0, -24, C.berry, .44)), ['garden', 'seed', 'paper'], light),
  item('od_sun_seeds', 'Sunflower seeds', [62, 90], packet(C.leaf, f => flower(f, 0, -43, 20, C.yellow, C.brown, 8)), ['garden', 'seed', 'paper'], light),
  item('od_wheelbarrow', 'Wheelbarrow', [264, 118], barrow, ['garden', 'container', 'vehicle'],
    { container: { slots: [[-52, -92], [-4, -96], [44, -92]], accepts: null }, weight: 'heavy' }, { layers: { front: barrowFront } }),
  item('od_bucket', 'Water bucket', [90, 112], bucket, ['garden', 'water', 'pourable', 'container', 'tool'], { wear: 'hand', tap: { sound: 'splash', effect: 'drips' } }),
  item('od_rain_barrel', 'Rain barrel', [146, 196], barrel, ['garden', 'water', 'wash'], { fixed: true, source: { gives: 'wet' }, tap: { sound: 'splash', effect: 'drips' } }),
  item('od_trowel', 'Trowel', [132, 40], trowel, ['garden', 'tool'], { wear: 'hand', weight: 'light', tap: { sound: 'metal' } }),
  item('od_rake', 'Rake', [96, 242], rake, ['garden', 'tool'], { wear: 'hand', tap: { sound: 'wood' } }),
  item('od_gloves', 'Garden gloves', [116, 74], gloves, ['garden', 'fabric', 'wearable'], { wear: 'hand', weight: 'light' }),
  item('od_pear', 'Pear', [62, 92], pear, ['food', 'fruit', 'sweet'], food(3)),
  item('od_pear_tree', 'Pear tree', [480, 610], tree, ['garden', 'plant'], { fixed: true, source: { gives: 'od_pear', max: 5 }, tap: { sound: 'rustle' } }),
  item('od_sun_hat', 'Straw hat', [146, 76], sunhat, ['garden', 'clothing', 'wearable'], { wear: 'hat', weight: 'light' }),
  item('od_flower_crown', 'Flower crown', [128, 46], crown, ['garden', 'flower', 'wearable'], { wear: 'hat', weight: 'light', tap: { sound: 'chime', effect: 'sparkle' } }),
  item('od_birdhouse', 'Birdhouse', [166, 320], house(false), ['garden', 'decoration'], { fixed: true }),
  item('od_birdhouse_bird', 'Birdhouse with a chick', [166, 320], house(true), ['garden', 'decoration', 'animal'], { fixed: true }),
  item('od_bluebird', 'Bluebird', [100, 92], bluebird, ['animal', 'critter', 'toy'], { weight: 'light', tap: { sound: 'tweet', effect: 'notes' } }),
  item('od_bird_bath', 'Bird bath', [186, 156], birdbath, ['garden', 'water', 'wash'], { fixed: true, surface: [[-60, 60, -138]], source: { gives: 'wet' }, tap: { sound: 'splash', effect: 'drips' } }),
  item('od_butterfly', 'Butterfly', [116, 90], butterfly, ['animal', 'hanging'], { weight: 'light', wear: 'hat', tap: { sound: 'chime', effect: 'sparkle' } }),
  item('od_ladybug', 'Ladybug', [82, 52], ladybug, ['animal', 'critter', 'garden'], { weight: 'light', tap: { sound: 'squeak', effect: 'hearts' } }),
  item('od_snail', 'Snail', [104, 76], snail, ['animal', 'critter', 'garden'], { weight: 'light', tap: { sound: 'squeak' } }),
  item('od_hedgehog', 'Hedgehog', [106, 72], hedgehog, ['animal', 'critter', 'soft'], { weight: 'light', tap: { sound: 'squeak', effect: 'hearts' } }),
  item('od_leaf_pile', 'Leaf pile', [214, 94], pile, ['garden', 'plant', 'soft'], {}),
  item('od_leaf_pile_hog', 'Leaf pile with a hedgehog', [214, 108], pileHog, ['garden', 'soft', 'animal'], {}),
  item('od_toadstools', 'Toadstools', [138, 100], toadstools, ['garden', 'plant'], { tap: { sound: 'boing', effect: 'sparkle' } }),
  item('od_gnome', 'Garden gnome', [76, 164], gnome, ['garden', 'decoration', 'toy'], { tap: { sound: 'giggle' } }),
  item('od_string_lights', 'Party lights', [480, 130], { base: lights(false), on: lights(true) }, ['decoration', 'light', 'hanging'],
    { toggle: { on: 'on', light: [0, -40, 260, '#ffd27a'] } }),
];
