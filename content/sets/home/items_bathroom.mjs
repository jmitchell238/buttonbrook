// The bathroom: bath, washing and washing up the clothes.
import { item, face, C } from './util.mjs';

/* ---------- the bath ---------- */
const shell = 'M-250-176h500q4 100-64 128q-20 8-44 8h-284q-24 0-44-8q-68-28-64-128z';
const bubbleSet = (f, list) => list.map(([x, y, r]) => f.oval(x, y, r, r, '#f4fbff', { edge: 1.4, edgeColor: '#b9d6e6' }) + f.dot(x - r * .35, y - r * .35, r * .22, '#fff')).join('');
const tubBack = (water, foam) => f => f.shade(0, -3, 250, 20) + [-170, 170].map(x => f.path(`M${x - 22} -44h44q6 26-6 40h-32q-12-14-6-40z`, C.honey)).join('') +
  f.tube('M236-168v-64q0-26-26-26t-24 24', C.honey, 16) + f.oval(236, -212, 14, 14, C.berry) + f.oval(0, -176, 250, 26, '#e4eef0') + f.oval(0, -174, 226, 17, water ? '#8fd0de' : '#c3d8da') +
  (water ? f.line('M-160-176q30-6 60 0M40-170q30-6 60 0', '#e2f6f9', 5) + f.line('M186-228v54', '#8fd0de', 14) : '') +
  (foam ? bubbleSet(f, [[-180, -188, 26], [-140, -198, 30], [-96, -186, 22], [96, -188, 24], [136, -200, 30], [178, -188, 22], [-20, -186, 18], [44, -184, 16], [-116, -226, 14], [156, -238, 16], [70, -214, 10]]) : '');
const tubFront = foam => f => f.path(shell, '#fdfaf4') + f.rect(-262, -188, 524, 26, 13, '#fdfaf4') + f.line('M-220-146q-4 60 46 84', '#ffffff', 12) + f.stitch('M-224-140q112 16 448 0', '#c9b79a') +
  f.path('M-250-148q250 40 500 0q-2 16-6 24q-244 42-488 0q-4-8-6-24z', C.blue, 0) + [-150, -50, 50, 150].map(x => f.heart(x, -82, 13, C.pink)).join('') +
  (foam ? bubbleSet(f, [[-216, -184, 20], [-186, -170, 14], [200, -180, 18], [222, -166, 11], [-30, -182, 15], [0, -172, 11], [26, -184, 13]]) : '');

const basin = water => f => f.shade(0, -3, 96, 13) + f.path('M-34-4q10-70-8-128h84q-18 58-8 128z', '#e4eef0') + f.rect(-56, -18, 112, 16, 8, '#e4eef0') + f.path('M-112-166h224q-6 62-70 62h-84q-64 0-70-62z', '#fdfaf4') +
  f.oval(0, -166, 112, 15, '#fdfaf4') + f.oval(0, -165, 86, 9, water ? '#8fd0de' : '#c3d8da') + f.tube('M0-170v-46q0-24 24-24t22 26', C.honey, 14) + f.oval(-44, -184, 13, 11, C.berry) + f.oval(62, -184, 13, 11, C.blue) +
  f.line('M-88-148q6 24 36 32', '#ffffff', 9) + (water ? f.line('M46-214v46', '#8fd0de', 13) : '');

const mirrorShut = f => f.rect(-100, -200, 200, 196, 24, C.wood) + f.rect(-84, -184, 168, 164, 16, '#cfe5e6') + f.line('M-62-130q20-32 50-42M-64-102q4-8 8-12', '#fff', 9) + f.line('M30-50q22-10 34-36', '#fff', 7, 'opacity=".7"') + f.oval(66, -100, 9, 9, C.honey);
const mirrorOpen = f => f.rect(-100, -200, 200, 196, 24, C.wood) + f.rect(-84, -184, 168, 164, 12, '#f1dfc2') + f.wood(-84, -106, 168, 12, 4, C.woodL) + f.path('M100-192l52 20v150l-52 18z', C.wood) + f.path('M108-176l34 14v126l-34 12z', '#cfe5e6') + f.oval(108, -100, 7, 7, C.honey);

const washerShell = f => f.shade(0, -3, 130, 16) + f.rect(-116, -270, 232, 266, 26, '#fdfaf4', 1) + f.rect(-116, -270, 232, 62, 26, C.teal) + f.oval(-70, -239, 16, 16, C.cream) + f.line('M-70-239v-12', C.plum, 4) + f.oval(20, -239, 9, 9, C.berry) + f.oval(52, -239, 9, 9, C.honey) + f.oval(84, -239, 9, 9, C.moss);
const washerShut = f => washerShell(f) + f.oval(0, -108, 84, 84, '#cbd5da') + f.oval(0, -108, 64, 64, '#7fb7c8') + f.path('M-62-98q30-20 62 0t62 0q-6 52-62 52t-62-52z', '#a9d8e6', 0) + bubbleSet(f, [[-26, -96, 13], [6, -84, 9], [28, -104, 11]]) + f.line('M-44-134q14-20 36-24', '#fff', 7) + f.rect(70, -124, 20, 34, 8, C.teal);
const washerOpen = f => washerShell(f) + f.oval(0, -108, 84, 84, '#cbd5da') + f.oval(0, -108, 66, 66, '#5a7688') + f.oval(0, -108, 46, 46, '#48627a', { edge: 1 }) + f.oval(-118, -108, 30, 80, '#cbd5da') + f.oval(-118, -108, 19, 62, '#a9d8e6');

const basketBack = f => f.shade(0, -3, 100, 13) + f.oval(0, -142, 92, 16, '#8d5c3b') + f.path('M-70-146q10-34 44-20q26-26 56-2q30-8 42 22z', C.blue) + f.path('M14-150q6-34 40-28q22 14 18 28z', C.pink);
const basketWeave = f => f.path('M-94-142q94 26 188 0l-18 128q-2 12-14 12h-124q-12 0-14-12z', C.woodL) + [-112, -80, -48].map((y, i) => f.line(`M${-86 + i * 4} ${y}q${86 - i * 4} 20 ${172 - i * 8} 0`, C.wood, 9, 'stroke-dasharray="20 12"')).join('') + f.heart(0, -52, 14, C.berry) + f.rect(-100, -152, 200, 22, 11, C.wood, 1);

const towelRail = f => f.tube('M-116-14h232', C.honey, 12) + f.oval(-116, -14, 14, 14, C.woodD) + f.oval(116, -14, 14, 14, C.woodD);

const towelStack = f => f.shade(0, -3, 74, 9) + f.rect(-70, -40, 140, 38, 16, C.blue, 1) + f.rect(-64, -72, 128, 36, 16, C.pink, 1) + f.rect(-58, -100, 116, 32, 15, C.honey, 1) + [-36, 36].map(x => f.line(`M${x} -96v24M${x} -68v26M${x} -36v28`, C.cream, 6)).join('');

const duck = f => f.shade(0, -3, 46, 7) + f.path('M-46-44q18 8 30 2q10-30 40-12q26 16 18 34q-8 18-36 18q-44 2-52-42z', '#f4c84f') + f.oval(12, -70, 27, 26, '#f4c84f') + f.path('M32-72q22-6 30 4q-8 14-30 8z', C.orange) + f.dot(18, -78, 5, C.ink) + f.dot(19.5, -79.5, 1.6, '#fff') + f.blush(16, -62, 9, 6) + f.path('M-22-32q22-10 36 6q-20 16-36-6z', '#f9d870', 1.5) + f.line('M2-94q4-8 12-4', '#d9a532', 4);
const boat = f => f.shade(0, -3, 70, 8) + f.tube('M0-40v-82', C.woodD, 8) + f.path('M5-122q44 24 52 68h-52z', C.berry) + f.path('M-5-112q-34 22-40 58h40z', C.cream) + f.path('M0-122v-18l22 9z', C.honey, 1.5) + f.path('M-74-46h148q-10 40-40 42h-68q-30-2-40-42z', C.moss) + f.stitch('M-58-32h116', C.moss) + [-28, 0, 28].map(x => f.oval(x, -20, 7, 7, C.cream)).join('');
const bathFrog = f => f.shade(0, -3, 52, 8) + [-1, 1].map(s => f.oval(s * 34, -12, 22, 12, '#6d9a4e') + f.oval(s * 22, -76, 18, 18, '#8fbf62')).join('') + f.oval(0, -42, 44, 38, '#8fbf62') + f.oval(0, -28, 28, 22, '#e8efb8', 1) + [-1, 1].map(s => f.oval(s * 22, -78, 9, 10, '#fdfaf4', { edge: 1 }) + f.dot(s * 21, -77, 5, C.ink) + f.blush(s * 30, -50, 9, 6)).join('') + f.line('M-16-52q16 14 32 0', C.ink, 3.5);

const brush = paste => f => f.shade(0, -3, 70, 6) + f.tube('M-64-14q40 10 66-2l58-6', C.teal, 13) + f.rect(34, -34, 40, 14, 6, C.teal) + [40, 50, 60, 70].map(x => f.line(`M${x - 2} -34v-20`, '#fdfaf4', 7)).join('') + (paste ? f.path('M36-56q2-16 16-12q8-14 18 0q14 0 6 14q-20 6-40-2z', '#8fd0de', 1.5) + f.line('M42-60q14-6 28-2', C.berry, 4) : '') + f.dot(-52, -14, 3.5, C.cream);
const toothpaste = f => f.shade(0, -3, 36, 6) + f.rect(-16, -20, 32, 18, 5, C.berry) + f.path('M-18-18q-14-60-14-96q32-12 64 0q0 36-14 96z', '#fdfaf4') + f.rect(-34, -122, 68, 14, 6, '#cbd5da') + f.path('M-26-90q26 14 52 0v34q-26 16-52 0z', C.teal) + f.path('M-12-72q-4-10 6-12q6 4 12 0q10 2 6 12q-4 14-8 8l-4-6l-4 6q-4 6-8-8z', '#fdfaf4', 1);
const tumbler = f => f.shade(0, -3, 34, 6) + f.tube('M-8-50l-18-72', C.berry, 8) + f.rect(-38, -138, 18, 24, 5, '#fdfaf4') + f.tube('M8-50l20-68', C.moss, 8) + f.rect(18, -134, 18, 24, 5, '#fdfaf4') + f.path('M-30-78h60l-6 70q-1 6-10 6h-28q-9 0-10-6z', C.blue) + f.stitch('M-22-60q22 8 44 0', C.blue) + f.heart(0, -34, 11, C.cream);

const sponge = f => f.shade(0, -3, 50, 7) + f.path('M-46-40q-6-20 14-20h64q20 0 14 20l-4 26q-2 12-14 12h-56q-12 0-14-12z', '#f2cf5b') + [[-24, -40, 7], [2, -26, 9], [24, -46, 6], [-6, -48, 4], [26, -18, 5], [-30, -16, 4]].map(([x, y, r]) => f.oval(x, y, r, r * .85, '#d9ad38', { edge: 1 })).join('');
const shampoo = f => f.shade(0, -3, 40, 7) + f.rect(-12, -130, 24, 20, 4, '#fdfaf4') + f.tube('M0-132h22v8', '#fdfaf4', 7) + f.path('M-32-90q0-22 20-24h24q20 2 20 24v78q0 10-10 10h-44q-10 0-10-10z', C.lilac) + f.oval(0, -54, 23, 26, C.cream) + face(f, 0, -58, .75) + f.line('M-22-92q4-10 12-12', '#e2d4f0', 7);
const comb = f => f.shade(0, -3, 62, 6) + [...Array(11).keys()].map(i => f.line(`M${-50 + i * 10} -36v30`, C.pink, 6)).join('') + f.rect(-60, -62, 120, 30, 13, C.pink, 1) + f.heart(0, -47, 9, C.berry);
const hairBrush = f => f.shade(0, -3, 66, 7) + f.tube('M2-24h62', C.berry, 18) + [...Array(7).keys()].map(i => f.line(`M${-58 + i * 11} -34v${-22 - (i > 0 && i < 6 ? 8 : 0)}`, C.plum, 4) + f.dot(-58 + i * 11, -57 - (i > 0 && i < 6 ? 8 : 0), 4, C.cream)).join('') + f.rect(-70, -44, 86, 38, 19, C.berry, 1) + f.rect(-62, -42, 70, 12, 6, C.cream);
const showerCap = f => f.path('M-72-18q-8-68 72-70q80 2 72 70z', C.pink) + f.dots('M-68-22q-4-60 68-62q72 2 68 62z', '#fdfaf4', { gap: 30, r: 5 }) + f.path('M-78-22q13-12 26 0q13-12 26 0q13-12 26 0q13-12 26 0q13-12 26 0q13-12 26 0q0 22-13 20q-13 10-26 0q-13 10-26 0q-13 10-26 0q-13 10-26 0q-13 10-26 0q-13 2-13-20z', C.cream);

const scales = f => f.shade(0, -3, 84, 9) + f.rect(-78, -40, 156, 38, 16, C.teal, 1) + f.rect(-66, -50, 132, 16, 8, '#cbd5da') + f.oval(0, -22, 26, 14, C.cream) + f.line('M0-20l12-8', C.berry, 4);
const mat = f => f.oval(0, -30, 130, 30, C.teal) + f.oval(0, -31, 104, 21, '#8cc6c0') + f.stitch(f.d.oval(0, -31, 90, 16), C.teal) + [-50, 0, 50].map(x => f.oval(x, -31, 13, 8, C.cream)).join('');
const stoolFrog = f => f.shade(0, -3, 86, 10) + f.rect(-66, -54, 34, 52, 12, '#6d9a4e') + f.rect(32, -54, 34, 52, 12, '#6d9a4e') + f.rect(-80, -96, 160, 54, 24, '#8fbf62', 1) + [-44, 44].map(x => f.oval(x, -98, 20, 18, '#8fbf62') + f.oval(x, -99, 11, 11, '#fdfaf4', { edge: 1 }) + f.dot(x, -98, 6, C.ink)).join('') + f.line('M-22-66q22 16 44 0', C.ink, 4) + f.blush(-48, -66, 13, 8) + f.blush(48, -66, 13, 8);
const bubbleWand = f => f.shade(0, -3, 40, 7) + f.path('M-28-58h56v48q0 8-10 8h-36q-10 0-10-8z', C.orange) + f.rect(-24, -72, 48, 16, 6, C.teal) + f.star(0, -32, 14, C.cream) + f.tube('M10-70l18-52', C.lilac, 7) + f.line(f.d.oval(34, -140, 18, 20), C.lilac, 8) + bubbleSet(f, [[-18, -112, 14], [-36, -144, 10], [-6, -150, 8]]);
const bucket = f => f.shade(0, -3, 58, 9) + f.tube('M-52-84q52-66 104 0', '#cbd5da', 7) + f.path('M-54-84h108l-14 76q-2 6-10 6h-60q-8 0-10-6z', C.honey) + f.oval(0, -84, 54, 12, '#f6cf68') + f.oval(0, -83, 44, 7, '#8fd0de') + f.star(0, -42, 20, C.cream);

export default [
  item('home_bathtub', 'Bathtub', [524, 262], { base: tubBack(false, false), on: tubBack(true, false), bubbles: tubBack(true, true) }, ['bathroom', 'furniture', 'water', 'wash'],
    { fixed: true, toggle: { on: 'on' }, seat: [{ x: -95, y: -110, pose: 'sit' }, { x: 95, y: -110, pose: 'sit' }], surface: [[-225, 225, -172]], tap: { sound: 'water', effect: 'bubbles' } },
    { layers: { front: { base: tubFront(false), on: tubFront(false), bubbles: tubFront(true) } } }),
  item('home_washbasin', 'Washbasin', [228, 250], { base: basin(false), on: basin(true) }, ['bathroom', 'furniture', 'water', 'wash'],
    { fixed: true, toggle: { on: 'on' }, source: { gives: 'wet' }, surface: [[-100, -60, -176], [60, 104, -176]], tap: { sound: 'water', effect: 'drips' } }),
  item('home_mirror_cupboard', 'Mirror cupboard', [202, 200], { base: mirrorShut, open: mirrorOpen }, ['bathroom', 'furniture', 'wall', 'container'],
    { fixed: true, container: { slots: [[-44, -106], [36, -106], [-44, -22], [36, -22]], accepts: ['wash', 'soap', 'bathroom', 'tool'], opens: true } }),
  item('home_washing_machine', 'Washing machine', [240, 272], { base: washerShut, open: washerOpen }, ['bathroom', 'furniture', 'machine', 'container'],
    { fixed: true, cook: 'mix', container: { slots: [[-24, -82], [24, -82], [0, -60]], accepts: ['fabric', 'clothing', 'toy', 'soft', 'towel'], opens: true }, surface: [[-108, 108, -268]] }, { pad: 120 }),
  item('home_laundry_basket', 'Laundry basket', [204, 188], basketBack, ['bathroom', 'furniture', 'container'],
    { fixed: true, container: { slots: [[-44, -60], [0, -70], [44, -60]], accepts: ['fabric', 'clothing', 'soft', 'towel', 'toy'], hidden: true } }, { layers: { front: basketWeave } }),
  item('home_towel_rail', 'Towel rail', [260, 30], towelRail, ['bathroom', 'furniture', 'wall'], { fixed: true, surface: [[-108, 108, -18]] }),
  item('home_towel_stack', 'Towels', [142, 100], towelStack, ['bathroom', 'fabric', 'towel', 'soft'], { wear: 'back', weight: 'light' }),
  item('home_rubber_duck', 'Rubber duck', [112, 100], duck, ['bathroom', 'toy'], { tap: { sound: 'squeak' }, bounce: true, weight: 'light' }),
  item('home_toy_boat', 'Toy boat', [150, 142], boat, ['bathroom', 'toy', 'vehicle'], { tap: { sound: 'horn', effect: 'drips' }, weight: 'light' }),
  item('home_bath_frog', 'Squeaky frog', [112, 96], bathFrog, ['bathroom', 'toy'], { tap: { sound: 'croak' }, bounce: true, weight: 'light' }),
  item('home_toothbrush', 'Toothbrush', [144, 66], { base: brush(false), paste: brush(true) }, ['bathroom', 'tool', 'wash'], { wear: 'hand', weight: 'light' }),
  item('home_toothpaste', 'Toothpaste', [72, 124], toothpaste, ['bathroom', 'wash'], { tap: { sound: 'pop' }, weight: 'light' }),
  item('home_tooth_mug', 'Toothbrush mug', [76, 140], tumbler, ['bathroom', 'dish'], { tap: { sound: 'china' }, weight: 'light' }),
  item('home_sponge', 'Sponge', [98, 62], sponge, ['bathroom', 'wash', 'soft'], { wear: 'hand', emits: 'soapy', tap: { sound: 'squeak', effect: 'bubbles' }, weight: 'light' }),
  item('home_shampoo', 'Shampoo', [68, 142], shampoo, ['bathroom', 'wash', 'soap'], { tap: { sound: 'bubble', effect: 'bubbles' }, weight: 'light' }),
  item('home_comb', 'Comb', [122, 62], comb, ['bathroom', 'tool'], { wear: 'hand', tap: { sound: 'ting' }, weight: 'light' }),
  item('home_hair_brush', 'Hair brush', [142, 68], hairBrush, ['bathroom', 'tool'], { wear: 'hand', tap: { sound: 'rustle' }, weight: 'light' }),
  item('home_shower_cap', 'Shower cap', [158, 90], showerCap, ['bathroom', 'clothing', 'wearable'], { wear: 'hat', weight: 'light' }),
  item('home_scales', 'Bathroom scales', [160, 52], scales, ['bathroom', 'machine'], { surface: [[-60, 60, -46]], tap: { sound: 'bell' } }),
  item('home_bath_mat', 'Bath mat', [262, 62], mat, ['bathroom', 'fabric', 'soft'], { flat: true, tap: { sound: 'cloth' } }),
  item('home_frog_stool', 'Frog step', [162, 118], stoolFrog, ['bathroom', 'furniture'], { surface: [[-60, 60, -96]], tap: { sound: 'boing' }, weight: 'heavy' }),
  item('home_bubble_pot', 'Bubble wand', [92, 164], bubbleWand, ['bathroom', 'toy'], { wear: 'hand', tap: { sound: 'bubble', effect: 'bubbles' }, weight: 'light' }),
  item('home_bucket', 'Bucket', [112, 118], bucket, ['bathroom', 'tool', 'water'], { source: { gives: 'wet' }, wear: 'hand', tap: { sound: 'splash' } }),
];
