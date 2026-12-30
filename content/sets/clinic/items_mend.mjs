// Things that mend, and the comforts that go with them.
import { item, face, C, plaster, wrap, bow } from './art.mjs';

const bandageRoll = f => f.shade(0, -3, 62, 8) + f.path('M-4-18q40 8 66-4l4 18q-34 12-72 4z', C.white) + f.oval(-16, -48, 44, 44, C.white, 1) + f.oval(-16, -48, 25, 25, '#efe3cc') + f.oval(-16, -48, 9, 9, C.woodL) +
  f.line('M-52-58q8-24 36-28', '#e2d3b8', 3) + f.line('M14-6q22 2 40-6', '#dfd0b8', 2.6);
const tin = f => f.shade(0, -3, 62, 8) + f.metal(f.d.rect(-54, -88, 108, 84, 16), C.blue) + f.rect(-60, -106, 120, 26, 10, C.silver) + f.oval(0, -46, 34, 30, C.cream) + plaster(f, 0, -46, -35, .9) + plaster(f, 0, -46, 35, .9);
const onePlaster = f => f.shade(0, -3, 42, 6) + plaster(f, 0, -22, -12, 1.5, C.pink) + f.star(0, -22, 9, C.honey);
const stuffBag = f => f.shade(0, -3, 62, 8) + [[-30, -108, 20], [2, -118, 24], [32, -106, 18]].map(([x, y, r]) => f.oval(x, y, r, r - 3, C.white)).join('') +
  f.path('M-46-102h92q18 40 10 86q-2 14-20 14h-72q-18 0-20-14q-8-46 10-86z', C.lilac) + f.stitch('M-40-90h80', C.lilac) + f.oval(0, -48, 26, 24, C.cream) + f.oval(-8, -48, 11, 10, C.white) + f.oval(9, -53, 12, 11, C.white) + f.oval(6, -40, 10, 9, C.white) + bow(f, 0, -92, C.honey, .8);
const stuffing = f => f.shade(0, -3, 46, 7) + [[-22, -24, 24], [20, -24, 25], [0, -42, 28], [2, -18, 24]].map(([x, y, r]) => f.oval(x, y, r, r * .82, C.white, { edge: 1.6 })).join('') + f.line('M-16-48q10-8 22-2M-30-24q6-6 14-4M12-20q10 4 18-4', '#ded4c6', 3);
const buttonJar = f => f.shade(0, -3, 52, 8) + [[-18, -22, C.berry], [14, -20, C.blue], [-2, -40, C.honey], [22, -46, C.moss], [-24, -52, C.lilac], [4, -66, C.orange]].map(([x, y, c]) => f.button(x, y, 15, c)).join('') +
  f.glass(f.d.rect(-44, -94, 88, 92, 22)) + f.rect(-36, -112, 72, 22, 8, C.wood);
const patches = f => f.shade(0, -3, 62, 8) + f.at(-18, -44, f.rect(-36, -34, 72, 68, 10, C.moss, 1) + f.heart(0, 0, 16, C.cream), { r: -12 }) + f.at(24, -36, f.rect(-32, -30, 64, 60, 10, C.honey, 1) + f.star(0, 0, 18, C.berry), { r: 14 });
const mendShell = f => f.shade(0, -3, 92, 10) + f.wood(-80, -70, 160, 68, 14, C.woodL) + f.heart(0, -36, 16, C.berry) + bow(f, -52, -38, C.blue, .6) + bow(f, 52, -38, C.moss, .6);
const mendBox = open => f => (open ? f.path('M-78-70l6-62q2-10 14-10h116q12 0 14 10l6 62z', C.wood) + f.rect(-60, -130, 120, 50, 10, C.cream) + plaster(f, -24, -104, -20) + f.button(28, -104, 15, C.berry) : '') +
  mendShell(f) + (open ? '' : f.path('M-86-68q0-40 34-40h104q34 0 34 40z', C.wood) + f.stitch('M-70-76q4-22 24-22h92q20 0 24 22', C.wood) + f.tube('M-24-108q24-22 48 0', C.woodD, 9)) + f.rect(-13, -80, 26, 22, 7, C.honey);
const stickerRoll = f => f.shade(0, -3, 56, 8) + f.path('M16-62q40 0 46 58h-44q-2-30-22-34z', C.white) + f.star(38, -30, 14, C.honey) + f.heart(46, -12, 9, C.berry) +
  f.oval(-12, -50, 46, 46, C.pink, 1) + f.oval(-12, -50, 18, 18, C.cream) + f.oval(-12, -50, 8, 8, C.woodL) + f.star(-40, -52, 10, C.cream) + f.star(-12, -80, 10, C.cream) + f.heart(14, -46, 8, C.cream);
const sticker = f => f.shade(0, -3, 34, 5) + f.star(0, -40, 42, C.honey, { inner: .62 }) + f.stitch(f.d.star(0, -40, 30, 5, .62), C.honey) + face(f, 0, -42, .6);

const petBed = f => f.shade(0, -3, 116, 13) + f.oval(0, -44, 108, 40, C.teal, 1) + f.oval(0, -48, 82, 26, C.cream);
const petBedFront = f => f.path('M-108-44q24 36 108 36t108-36q4 40-108 42q-112-2-108-42z', C.teal) + f.stitch('M-84-20q84 24 168 0', C.teal) + f.heart(0, -19, 11, C.cream);
const basketBack = f => f.shade(0, -3, 92, 10) + f.tube('M-66-74q0-72 66-72t66 72', C.woodD, 11) + f.oval(0, -74, 80, 20, C.woodD);
const basketFront = f => { const d = 'M-82-74q82 30 164 0l-14 58q-4 14-20 14h-96q-16 0-20-14z'; return f.path(d, C.woodL) + f.clip(d, f.line('M-90-52q90 24 180 0M-90-28q90 24 180 0', C.woodD, 5) + [-54, -18, 18, 54].map(x => f.line(`M${x} -80v80`, C.woodD, 3, 'opacity=".6"')).join('')) + f.path('M-82-74q82 30 164 0l-4 18q-78 30-156 0z', C.pink) + f.stitch('M-70-58q70 26 140 0', C.pink); };
const carrierShell = f => f.shade(0, -3, 102, 11) + f.tube('M-30-140q0-32 30-32t30 32', C.plum, 12) + f.rect(-92, -144, 184, 140, 44, C.orange, 1) + [-66, 66].map(x => f.oval(x, -116, 8, 8, C.cream)).join('');
const carrierShut = f => carrierShell(f) + f.rect(-56, -112, 112, 92, 28, '#6e4a48') + [-28, 0, 28].map(x => f.line(`M${x} -108v84`, C.silver, 8)).join('') + f.line('M-52-66h104', C.silver, 8) + f.oval(42, -66, 10, 10, C.honey);
const carrierOpen = f => carrierShell(f) + f.rect(-56, -112, 112, 92, 28, '#6e4a48') + f.path('M56-108l44 14v64l-44 18z', C.silver, { opacity: .9 }) + f.line('M70-100v74M86-96v62', '#8d9aa4', 5) + f.rect(-48, -40, 96, 18, 9, C.cream);
const carrierFront = f => f.rect(-92, -26, 184, 22, 11, C.orange) + f.stitch('M-70-15h140', C.orange);
const treatJar = f => f.shade(0, -3, 52, 8) + [[-20, -22], [14, -20], [-2, -44], [22, -52], [-22, -60]].map(([x, y], i) => f.at(x, y, f.path('M-18-7q-9-8-10 2q-9 3 0 9q1 10 10 4h36q9 6 10-4q9-6 0-9q-1-10-10-2z', '#d99a58'), { r: i * 37 - 40, s: .8 })).join('') +
  f.glass(f.d.rect(-44, -92, 88, 90, 24)) + f.rect(-38, -112, 76, 24, 10, C.berry) + f.oval(0, -116, 12, 10, C.honey) + f.heart(0, -36, 13, C.cream);
const treat = f => f.shade(0, -3, 44, 6) + f.path('M-28-30q-18-18-24 0q-18 8 0 18q4 20 24 8h56q20 12 24-8q18-10 0-18q-6-18-24 0z', '#d99a58') + f.stitch('M-24-20h48', '#d99a58') + f.dot(-10, -26, 3, C.woodD) + f.dot(12, -14, 3, C.woodD);
const waterBowl = f => f.shade(0, -3, 72, 8) + f.path('M-58-42h116l12 30q4 10-10 10h-120q-14 0-10-10z', C.berry) + f.oval(0, -42, 58, 13, C.silver) + f.oval(0, -41, 46, 8, '#8fd0de') + f.heart(0, -17, 10, C.cream) + f.line('M-22-42h18', '#e2f6f9', 3);
const lolly = f => f.shade(0, -3, 30, 5) + f.tube('M0-8v-48', C.woodL, 10) + f.oval(0, -82, 34, 34, C.berry) + f.line('M0-82q10-4 8-12q-12-8-20 4q-6 20 16 22q22 0 22-24', C.cream, 6) + bow(f, 0, -46, C.mint, .7);
const card = open => f => f.shade(0, -3, 58, 7) + (open ? f.paper('M-66-112l66 12v94l-66-10z', C.cream) + f.paper('M66-112l-66 12v94l66-10z', C.white) + f.heart(-33, -62, 18, C.berry) + face(f, 33, -66, .6) + f.star(33, -30, 9, C.honey)
  : f.paper(f.d.rect(-44, -108, 88, 104, 8), C.white) + f.oval(0, -60, 9, 9, C.honey) + [0, 1, 2, 3, 4].map(i => f.oval(Math.round(20 * Math.cos(i * 1.2566)), Math.round(-60 + 20 * Math.sin(i * 1.2566)), 12, 12, C.pink)).join('') + f.oval(0, -60, 10, 10, C.honey) + f.line('M-20-22h40', C.moss, 6));
const flowers = f => f.shade(0, -3, 46, 7) + [[-28, -122, C.berry], [4, -142, C.honey], [32, -116, C.lilac]].map(([x, y, c]) => f.tube(`M0-60Q${x * .4} ${y + 40} ${x} ${y}`, C.moss, 6) + [0, 1, 2, 3, 4].map(i => f.oval(+(x + 13 * Math.cos(i * 1.2566)).toFixed(1), +(y + 13 * Math.sin(i * 1.2566)).toFixed(1), 10, 10, c)).join('') + f.oval(x, y, 9, 9, C.cream)).join('') +
  f.path('M-12-70q-34-8-30-30q20 4 30 30z', C.leaf) + f.path('M-30-68h60q14 34-6 66h-48q-20-32-6-66z', C.blue) + f.stitch('M-24-52q24 8 48 0', C.blue);

export default [
  item('clinic_bandage', 'Bandage roll', [136, 94], bandageRoll, ['medical', 'soft', 'fabric', 'clinic_mend'], { weight: 'light', tap: { sound: 'cloth' } }),
  item('clinic_plaster_tin', 'Plaster tin', [124, 108], tin, ['medical', 'container'], { source: { gives: 'clinic_plaster', max: 4 }, tap: { sound: 'pop' } }),
  item('clinic_plaster', 'Plaster', [92, 52], onePlaster, ['medical', 'clinic_mend'], { weight: 'light' }),
  item('clinic_stuffing_bag', 'Stuffing bag', [120, 144], stuffBag, ['fabric', 'soft', 'clinic_mend'], { source: { gives: 'clinic_stuffing', max: 3 }, tap: { sound: 'rustle' } }),
  item('clinic_stuffing', 'Puff of stuffing', [94, 72], stuffing, ['soft', 'clinic_mend'], { bounce: true, weight: 'light', tap: { sound: 'cloth' } }),
  item('clinic_button_jar', 'Button jar', [92, 116], buttonJar, ['clinic_mend', 'container'], { tap: { sound: 'clink', effect: 'sparkle' } }),
  item('clinic_patches', 'Patches', [130, 88], patches, ['fabric', 'clinic_mend'], { weight: 'light', tap: { sound: 'rustle' } }),
  item('clinic_mending_box', 'Mending box', [174, 112], { base: mendBox(false), open: mendBox(true) }, ['container', 'medical', 'clinic_mend'],
    { container: { slots: [[-44, -52], [0, -56], [44, -52]], accepts: ['clinic_mend', 'medical', 'fabric'], opens: true, hidden: true }, tap: { sound: 'open' } }, { pad: 80 }),
  item('clinic_sticker_roll', 'Sticker roll', [134, 100], stickerRoll, ['paper', 'gift'], { source: { gives: 'clinic_sticker', max: 4 }, tap: { sound: 'snip', effect: 'sparkle' } }),
  item('clinic_sticker', 'Brave star sticker', [86, 84], sticker, ['gift', 'paper', 'decoration'], { wear: 'neck', weight: 'light', tap: { sound: 'magic', effect: 'sparkle' } }),

  item('clinic_pet_bed', 'Pet bed', [220, 88], petBed, ['soft', 'furniture'], { surface: [[-66, 66, -40]], weight: 'heavy', tap: { sound: 'cloth' } }, { layers: { front: petBedFront } }),
  item('clinic_snug_basket', 'Snuggle basket', [168, 152], basketBack, ['container', 'soft'],
    { container: { slots: [[0, -44], [-42, -40], [42, -40]], accepts: ['animal', 'toy', 'soft', 'blanket'] }, emits: 'warm' }, { layers: { front: basketFront } }),
  item('clinic_carrier', 'Pet carrier', [200, 178], { base: carrierShut, open: carrierOpen }, ['container'],
    { container: { slots: [[0, -30]], accepts: ['animal', 'toy', 'soft'], opens: true }, tap: { sound: 'open' } }, { layers: { front: { open: carrierFront } }, pad: 60 }),
  item('clinic_treat_jar', 'Treat jar', [92, 128], treatJar, ['food', 'container'], { source: { gives: 'clinic_treat', max: 4 }, tap: { sound: 'clink' } }),
  item('clinic_treat', 'Bone biscuit', [112, 50], treat, ['food', 'baking'], { food: { bites: 2 }, weight: 'light' }),
  item('clinic_water_bowl', 'Water bowl', [142, 58], waterBowl, ['dish', 'water'], { source: { gives: 'wet' }, tap: { sound: 'splash', effect: 'drips' } }),
  item('clinic_lolly', 'Well-done lolly', [72, 118], lolly, ['food', 'sweet', 'gift'], { food: { bites: 3 }, wear: 'hand', weight: 'light' }),
  item('clinic_card', 'Get-well card', [134, 118], { base: card(false), open: card(true) }, ['paper', 'gift'], { toggle: { on: 'open' }, weight: 'light', tap: { sound: 'paper', effect: 'hearts' } }),
  item('clinic_flowers', 'Get-well flowers', [106, 158], flowers, ['flower', 'plant', 'gift', 'decoration'], { wear: 'hand', tap: { sound: 'rustle', effect: 'hearts' } }),
];
