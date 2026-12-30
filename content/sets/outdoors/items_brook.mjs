// Things by the water.
import { C, face, leaf, flower, item, light } from './draw.mjs';

const ripple = (f, x, y, w) => f.line(`M${x - w} ${y}q${w / 2} 7 ${w} 0t${w} 0`, '#e2f6f9', 4, 'opacity=".85"');
const stones = f => [[-150, -20, 62], [-10, -14, 70], [142, -24, 60]].map(([x, y, r]) => f.oval(x, y + 12, r + 12, 16, C.water, { edge: 0, opacity: .75 }) + ripple(f, x, y + 24, r / 2) +
  f.path(`M${x - r} ${y}q4-28 ${r}-28t${r} 28q-${r} 24-${2 * r} 0z`, C.grey) + f.oval(x - 8, y - 14, r * .55, 8, f.lite(C.grey, .3), { edge: 0 }) + leaf(f, x + r * .5, y - 14, 60, C.moss, .35)).join('');
const bridge = f => f.shade(0, -4, 260, 16) + [-176, -88, 0, 88, 176].map(x => { const y = -34 - 50 * (1 - (x / 230) ** 2); return f.tube(`M${x} ${y}v-66`, C.woodD, 11); }).join('') +
  f.tube('M-214-112Q0-224 214-112', C.berry, 15) + f.path('M-250 0q20-52 70-66q180-52 360 0q50 14 70 66h-60q-10-34-40-40q-150-44-300 0q-30 6-40 40z', C.wood) +
  [-180, -135, -90, -45, 0, 45, 90, 135, 180].map(x => { const y = -34 - 50 * (1 - (x / 230) ** 2); return f.line(`M${x} ${y - 8}v24`, f.dark(C.wood, .72), 4); }).join('') +
  f.stitch('M-214-28q46-36 214-48q168 12 214 48', C.wood) + f.oval(-214, -112, 14, 14, C.honey) + f.oval(214, -112, 14, 14, C.honey) + f.tube('M-214-108v64M214-108v64', C.woodD, 12);
const pond = f => f.oval(0, -48, 232, 50, C.moss) + f.oval(0, -50, 206, 39, C.blue) + f.oval(-18, -54, 150, 24, C.water, { edge: 0 }) + ripple(f, -80, -58, 30) + ripple(f, 70, -36, 34) +
  [[-40, -38, C.orange], [62, -64, C.berry]].map(([x, y, c]) => f.flat(`M${x - 22} ${y}q16-16 34 0l14-9v18l-14-9q-18 16-34 0z`, c, 'opacity=".7"')).join('') +
  [[-216, -40, 24], [-184, -14, 30], [196, -18, 34], [224, -48, 20]].map(([x, y, r]) => f.oval(x, y, r, r * .62, C.grey)).join('') +
  [[-176, -76], [-156, -84], [166, -80]].map(([x, y]) => f.tube(`M${x} ${y + 40}q-4-36 2-74`, C.pine, 5) + f.rect(x - 6, y - 56, 16, 36, 8, C.brown)).join('') + flower(f, 138, -18, 14, C.pink) + flower(f, -130, -12, 12, C.cream);
const pad = f => f.oval(0, -3, 76, 9, C.water, { edge: 0, opacity: .6 }) + f.path('M0-20L58-40q22 8 20 20q-8 18-78 18t-78-18q-4-22 50-30q30-6 46 4z', C.moss) +
  f.line('M0-20l-46-4M0-20l-30 12M0-20l34 10M0-20l-2-24', f.lite(C.moss, .35), 3) +
  [-52, -26, 0, 26, 52].map((a, i) => f.at(28, -22, f.path('M0 0q-16-22 0-44q16 22 0 44z', i % 2 ? C.pink : C.white, 1.6), { r: a })).join('') + f.oval(28, -26, 11, 8, C.honey);
const frog = f => f.shade(0, -3, 56, 8) + f.path('M-58-4q-6-30 24-32l10 30zM58-4q6-30-24-32l-10 30z', C.moss) + f.path('M-40-8q-8-58 40-60q48 2 40 60q-40 14-80 0z', C.leaf) +
  f.oval(0, -26, 24, 20, '#e4eeb4', { edge: 0 }) + f.oval(-24, -68, 18, 18, C.leaf) + f.oval(24, -68, 18, 18, C.leaf) + [-24, 24].map(x => f.oval(x, -69, 11, 11, C.white) + f.dot(x, -68, 6, C.ink) + f.dot(x - 2, -71, 2.4, '#fff')).join('') +
  f.line('M-18-46q18 14 36 0', C.ink, 3.2) + f.blush(-28, -45, 10, 7) + f.blush(28, -45, 10, 7) + f.path('M-30-3q4-12 10 0q6-12 10 0zM10-3q4-12 10 0q6-12 10 0z', C.moss, 1.6);
const duckShape = (f, c, k = 1, x = 0, y = 0) => f.at(x, y, f.path('M-50-50q14 16 40 6q50-16 68-30q10 70-46 74q-58 6-62-50z', c) + f.path('M-22-34q24-14 46 0q-10 28-46 0z', f.dark(c, .9)) +
  f.oval(-36, -72, 30, 29, c) + face(f, -40, -78, .8, { smile: false, gap: 11 }) + f.path('M-62-70q-20 2-20 10q14 10 30 0q0-10-10-10z', C.orange) +
  f.tube('M-34-102q0-10 10-12', c, 5), { s: k });
const duck = f => f.shade(0, -3, 66, 8) + f.tube('M-16-14v10M16-14v10', C.orange, 7) + duckShape(f, C.white, 1, 6, -6);
const duckling = f => f.shade(0, -2, 36, 6) + f.tube('M-8-9v6M10-9v6', C.orange, 5) + duckShape(f, '#f8d45c', .56, 3, -4);
const family = f => f.shade(0, -3, 150, 10) + duckShape(f, C.white, 1, -62, -6) + duckShape(f, '#f8d45c', .54, 38, -3) + duckShape(f, '#f8d45c', .5, 110, -3) +
  f.heart(30, -92, 13, C.berry);
const rod = f => f.shade(0, -3, 50, 7) + f.tube('M-34-6L40-196', C.wood, 9) + f.tube('M-34-6l12-30', C.berry, 16) + f.oval(-6, -50, 13, 13, C.silver) + f.dot(-6, -50, 4, C.plum) +
  f.line('M40-196q30 50 18 118', C.plum, 2.6) + f.path('M42-78q16-10 32 0v30h-12v-20h-8v20H42z', C.red) + f.rect(42, -52, 12, 10, 2, C.silver) + f.rect(62, -52, 12, 10, 2, C.silver);
const fish = (body, fin, deco) => f => f.shade(0, -3, 56, 6) + f.path('M28-34l40-28q-10 28 0 56z', fin) + f.path('M-64-34q10-38 50-36q38 4 52 36q-14 32-52 36q-40 2-50-36z', body) +
  f.path('M-12-66q12-20 30-14q-4 14-10 18z', fin) + deco(f) + face(f, -36, -40, .75, { gap: 9 }) + f.oval(-6, -12, 7, 7, C.silver) + f.dot(-6, -12, 2.4, C.plum);
const boot = f => f.shade(0, -3, 62, 8) + f.path('M-14-108h56l2 96q0 12-12 12h-82q-16-2-14-22q4-22 34-24q18-4 16-20z', C.brown) + f.rect(-20, -120, 68, 20, 9, C.woodL, 1) +
  f.line('M-60-6h100', f.dark(C.brown, .65), 8) + f.stitch('M-52-30q28-16 46-14', C.brown) + f.rect(12, -66, 24, 24, 5, C.honey, 1) + leaf(f, 26, -116, 34, C.moss, .7) + flower(f, 4, -122, 14, C.cream);
const boat = f => f.shade(0, -3, 82, 8) + f.line('M0-40v-116', C.woodD, 7) + f.path('M6-150q66 30 68 94H6z', C.cream) + f.path('M-6-138q-44 34-52 82h52z', C.berry) +
  f.path('M2-156l32 10-32 12z', C.honey) + f.path('M-86-46h172q-10 46-44 46h-84q-34 0-44-46z', C.blue) + f.rect(-90, -54, 180, 16, 8, C.woodL) + f.dot(-30, -22, 8, C.cream) + f.dot(0, -22, 8, C.cream) + f.dot(30, -22, 8, C.cream);
const net = f => f.shade(0, -3, 36, 6) + f.tube('M-30-6L6-132', C.wood, 10) + f.path('M-28-168q2 76 46 84q34 0 38-70z', f.lite(C.lilac, .4), 0) +
  f.clip('M-28-168q2 76 46 84q34 0 38-70z', [-50, -30, -10, 10, 30, 50].map(d => f.line(`M${d - 30} -190l90 130M${d + 40} -190l-90 130`, C.lilac, 2.4)).join('')) + f.tube('M-30-166q40-26 86 12q-44 20-86-12z', C.berry, 8);
const tadjar = f => f.shade(0, -3, 40, 7) + f.path('M-34-86h68q8 8 8 24v50q0 12-12 12h-60q-12 0-12-12v-50q0-16 8-24z', C.water, 0) +
  [[-12, -44, -20], [14, -28, 30]].map(([x, y, r]) => f.at(x, y, f.path('M8 0q14-10 24 2q-12 8-24-2z', C.plum, 0) + f.oval(0, 0, 13, 11, C.plum) + f.dot(-4, -2, 3, '#fff') + f.dot(5, -2, 3, '#fff'), { r })).join('') +
  f.glass('M-34-90h68q10 8 10 26v52q0 12-12 12h-64q-12 0-12-12v-52q0-18 10-26z', { opacity: .18 }) + f.rect(-32, -104, 64, 18, 7, C.honey, 1) + leaf(f, 20, -10, 20, C.moss, .5);
const owlTree = out => f => f.shade(0, -5, 112, 15) + f.path('M-96 0q28-24 24-90v-150q10-22 34-10q14-26 40-6q26-18 40 8q28-6 30 20v140q0 60 28 88q-30-10-48 0q-24-14-48 0q-24-14-52 0q-24-12-48 0z', C.woodD) +
  f.line('M-44-30v-60M48-40v-70M-50-200v40M42-226v30', f.dark(C.woodD, .72), 6) + leaf(f, -62, -240, -40, C.moss) + leaf(f, -44, -250, 5, C.leaf) + f.oval(-2, -146, 50, 58, f.dark(C.woodD, .5)) +
  (out ? f.path('M-40-108q-8-72 16-86l10 14q14-6 28 0l10-14q24 14 16 86q-40 18-80 0z', C.woodL) + f.oval(0, -112, 24, 22, C.cream, { edge: 0 }) +
      [-17, 17].map(x => f.oval(x, -152, 16, 16, C.white) + f.dot(x, -151, 7.5, C.ink) + f.dot(x - 3, -155, 3, '#fff')).join('') + f.path('M-7-140h14l-7 13z', C.orange, 1.4) + f.blush(-28, -132, 9, 6) + f.blush(28, -132, 9, 6)
    : f.line('M-22-150q8 8 16 0M8-150q8 8 16 0', C.honey, 5)) +
  f.tube('M-52-92q50 22 100 0', C.wood, 10) + flower(f, 70, -10, 16, C.cream) + flower(f, -76, -8, 13, C.lilac);
const lamp = lit => f => f.shade(0, -4, 56, 11) + f.path('M-36 0q4-22 24-26h24q20 4 24 26z', C.plum) + f.tube('M0-20V-356', C.plum, 14) + f.tube('M0-300q-34-4-34-32', C.plum, 6) + f.tube('M0-300q34-4 34-32', C.plum, 6) +
  (lit ? f.glow(0, -400, 110, '#ffd77a', .95) : '') + f.path('M-34-430h68l-10 70h-48z', lit ? '#ffe9a0' : '#cfe3ea') + f.line('M-11-428l-3 66M11-428l3 66', C.plum, 5) +
  f.path('M-48-426q8-34 48-36q40 2 48 36z', C.berry) + f.oval(0, -468, 9, 9, C.honey) + f.rect(-32, -364, 64, 14, 6, C.berry);
const sign = f => f.shade(0, -3, 50, 8) + f.tube('M0-6V-150', C.woodD, 15) + f.path('M-74-196h116l32 30-32 30H-74z', C.woodL) + f.stitch('M-64-186h100l22 20-22 20H-64z', C.woodL) +
  [[-44, 1], [-6, 1]].map(([x]) => duckShape(f, C.white, .34, x, -146)).join('') + f.path('M20-176l24 10-24 10z', C.berry) + flower(f, 14, -10, 13, C.pink);

export default [
  item('od_stepping_stones', 'Stepping stones', [424, 58], stones, ['water', 'fishing'], { fixed: true, surface: [[-190, -110, -46], [-55, 40, -42], [105, 180, -50]] }),
  item('od_bridge', 'Little bridge', [500, 176], bridge, ['furniture'], { fixed: true, surface: [[-70, 70, -84]], seat: [{ x: -100, y: -72, pose: 'sit' }, { x: 100, y: -72, pose: 'sit' }] }),
  item('od_pond', 'Duck pond', [470, 144], pond, ['water', 'fishing', 'wash'], { fixed: true, surface: [[-150, 150, -50]], tap: { sound: 'splash', effect: 'drips' } }),
  item('od_lily_pad', 'Lily pad', [158, 68], pad, ['water', 'plant', 'flower'], { surface: [[-50, 30, -20]], weight: 'light', tap: { sound: 'drip', effect: 'drips' } }),
  item('od_frog', 'Frog', [122, 88], frog, ['animal', 'critter'], { bounce: true, weight: 'light', tap: { sound: 'boing', effect: 'hearts' } }),
  item('od_duck', 'Duck', [150, 120], duck, ['animal', 'duck', 'toy'], { weight: 'light', tap: { sound: 'quack' } }),
  item('od_duckling', 'Duckling', [84, 68], duckling, ['animal', 'duck', 'soft'], { weight: 'light', tap: { sound: 'quack', effect: 'hearts' } }),
  item('od_duck_family', 'Duck family', [300, 122], family, ['animal', 'duck'], { tap: { sound: 'quack', effect: 'hearts' } }),
  item('od_fishing_rod', 'Magnet fishing rod', [110, 204], rod, ['toy', 'tool', 'sport'], { wear: 'hand', tap: { sound: 'whoosh' } }),
  item('od_fish_orange', 'Orange fish', [134, 84], fish(C.orange, C.honey, f => f.tube('M2-60q14 26 0 52', C.cream, 10)), ['fish', 'toy', 'soft'], { weight: 'light', tap: { sound: 'bubble', effect: 'bubbles' } }),
  item('od_fish_spotty', 'Spotty fish', [134, 84], fish(C.lilac, C.pink, f => f.dot(2, -48, 7, C.cream) + f.dot(18, -30, 8, C.cream) + f.dot(0, -18, 5, C.cream)), ['fish', 'toy', 'soft'], { weight: 'light', tap: { sound: 'bubble', effect: 'bubbles' } }),
  item('od_boot', 'Old boot', [112, 140], boot, ['clothing', 'container'], { tap: { sound: 'squeak' }, container: { slots: [[14, -106]], accepts: ['animal', 'flower', 'fish'] } }),
  item('od_toy_boat', 'Toy sailboat', [182, 158], boat, ['toy', 'vehicle'], { bounce: true, weight: 'light', tap: { sound: 'splash', effect: 'drips' } }),
  item('od_net', 'Pond net', [96, 180], net, ['toy', 'tool'], { wear: 'hand', weight: 'light', tap: { sound: 'whoosh' } }),
  item('od_tadpole_jar', 'Tadpole jar', [86, 106], tadjar, ['animal', 'container', 'water'], { tap: { sound: 'bubble', effect: 'bubbles' } }),
  item('od_owl_tree', 'Hollow tree', [220, 268], owlTree(false), ['plant', 'decoration'], { fixed: true }),
  item('od_owl_tree_owl', 'Owl in the hollow tree', [220, 268], owlTree(true), ['plant', 'animal'], { fixed: true }),
  item('od_park_lamp', 'Park lamp', [116, 478], { base: lamp(false), on: lamp(true) }, ['light', 'furniture'], { fixed: true, toggle: { on: 'on', light: [0, -395, 330, '#ffd27a'] } }),
  item('od_duck_sign', 'Duck sign', [150, 198], sign, ['decoration'], { fixed: true, tap: { sound: 'wood' } }),
];
