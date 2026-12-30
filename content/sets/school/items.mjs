// Schoolroom furniture, the art corner and the class pets.
import { C, item, light, face, flower } from './art.mjs';

/* ---------- furniture ---------- */
const teacherDesk = f => f.shade(0, -3, 200, 16) + f.wood(-168, -206, 34, 202, 12, C.woodD) + f.wood(134, -206, 34, 202, 12, C.woodD) + f.rect(-160, -224, 320, 110, 14, C.wood, 1) + [-76, 76].map(x => f.rect(x - 58, -204, 116, 68, 10, C.woodL, 1) + f.oval(x, -170, 11, 11, C.honey)).join('') + f.wood(-188, -252, 376, 32, 13, C.woodL);
const deskArt = f => f.shade(0, -3, 110, 11) + f.tube('M-82-8V-156M82-8V-156', C.teal, 15) + f.tube('M-82-54H82', C.teal, 9) + f.rect(-92, -152, 184, 46, 10, C.woodL, 1) + f.oval(0, -130, 8, 8, C.honey) + f.wood(-112, -178, 224, 28, 12, C.wood);
const chairArt = f => f.shade(0, -3, 62, 9) + f.tube('M-42-6V-204M42-6V-96', C.teal, 13) + f.rect(-60, -224, 40, 78, 14, C.honey, 1) + f.tube('M-42-46H42', C.teal, 8) + f.rect(-60, -112, 120, 28, 12, C.honey);
const beanbag = f => f.shade(0, -3, 140, 16) + f.tube('M-4-158q-22-30 10-32q28 4 6 30', C.plum, 9) + f.path('M-134-24q-22-58 22-92q42-20 74-40q22-12 38-12t38 12q32 20 74 40q44 34 22 92q-10 22-46 22h-176q-36 0-46-22z', C.lilac) + f.line('M0-160q-12 30-58 48M0-160q12 30 58 48M0-160v30', f.dark(C.lilac, .8), 5, 'opacity=".6"') + f.stitch('M-118-32q118 26 236 0', C.lilac) + f.button(0, -160, 11, C.honey) + face(f, 0, -74, 1.2);
const cushion = c => f => f.shade(0, -3, 82, 9) + f.path('M-74-8q-12-26 0-48q74-20 148 0q12 22 0 48q-74 14-148 0z', c) + f.stitch('M-60-18q60 12 120 0M-60-48q60-12 120 0', c) + f.button(0, -34, 11, C.cream) + [-74, 74].map(x => f.oval(x, -8, 9, 9, C.honey) + f.oval(x, -56, 9, 9, C.honey)).join('');
const cubby = f => f.shade(0, -3, 164, 16) + f.wood(-148, -310, 296, 306, 16, C.wood) + [-134, 6].map(x => [-292, -148].map(y => f.rect(x, y, 128, 128, 16, '#8a5a44') + f.rect(x + 8, y + 108, 112, 16, 7, C.woodL)).join('')).join('') + f.wood(-158, -334, 316, 34, 14, C.woodL) + [[-70, -316, C.berry], [70, -316, C.blue]].map(([x, y, c]) => f.heart(x, y, 9, c)).join('');
const cubbyFront = f => [-134, 6].map(x => [-292, -148].map(y => f.rect(x + 8, y + 108, 112, 16, 7, C.woodL)).join('')).join('');
const bookShelf = f => f.shade(0, -3, 140, 14) + f.wood(-124, -286, 22, 282, 10, C.woodD) + f.wood(102, -286, 22, 282, 10, C.woodD) + f.rect(-108, -280, 216, 260, 8, '#f1dfc2') + [-168, -40].map(y => f.wood(-128, y, 256, 20, 8, C.wood)).join('') +
  [[-96, 24, 76, C.berry], [-70, 20, 90, C.blue], [-48, 28, 68, C.moss], [-16, 22, 84, C.honey], [10, 26, 62, C.lilac]].map(([x, w, h, c]) => f.rect(x, -40 - h, w, h, 5, c) + f.line(`M${x + 5} ${-28 - h}h${w - 10}`, C.cream, 4)).join('') + f.path('M46-40l22-80l24 6l-22 80z', C.teal) + f.wood(-136, -306, 272, 28, 12, C.woodL);

/* ---------- art corner ---------- */
const easelFrame = f => f.shade(0, -3, 130, 13) + f.tube('M0-440L-116-10', C.wood, 16) + f.tube('M0-440L116-10', C.wood, 16) + f.tube('M0-430V-40', C.woodD, 12) + f.rect(-118, -392, 236, 226, 12, C.woodL) + f.rect(-102, -378, 204, 196, 6, C.white) + f.wood(-130, -178, 260, 26, 10, C.wood) + f.oval(0, -446, 15, 15, C.honey) + f.button(-88, -368, 9, C.berry) + f.button(88, -368, 9, C.blue);
const pic = art => f => easelFrame(f) + art(f);
const paintings = {
  base: easelFrame,
  apple: pic(f => f.path(f.d.rect(-90, -228, 180, 34, 8), C.leaf, 0) + f.tube('M0-216v-60', C.woodD, 16) + f.oval(0, -306, 62, 50, C.moss) + [[-28, -318], [24, -328], [8, -288], [36, -296], [-34, -288]].map(([x, y]) => f.oval(x, y, 10, 10, C.red)).join('')),
  boat: pic(f => f.path('M-96-226q24-22 48 0t48 0t48 0t48 0v34h-192z', C.blue, 0) + f.path('M-56-246h112l-22 30h-68z', C.woodD, 2) + f.line('M0-248v-106', C.woodD, 7) + f.path('M6-350l52 92h-52zM-8-336l-42 78h42z', C.pink, 2) + f.oval(64, -340, 20, 20, C.honey)),
  sun: pic(f => [0, 1, 2, 3, 4, 5, 6, 7].map(i => f.line(`M${(Math.cos(i * .785) * 52).toFixed(0)} ${(-286 + Math.sin(i * .785) * 52).toFixed(0)}l${(Math.cos(i * .785) * 28).toFixed(0)} ${(Math.sin(i * .785) * 28).toFixed(0)}`, C.orange, 10)).join('') + f.oval(0, -286, 42, 42, C.gold) + face(f, 0, -290, .9)),
  rainbow: pic(f => [[C.red, 82], [C.orange, 68], [C.gold, 54], [C.moss, 40], [C.blue, 26]].map(([c, r]) => f.line(`M${-r} -226a${r} ${r} 0 0 1 ${r * 2} 0`, c, 14)).join('') + [-72, 72].map(x => f.oval(x, -222, 26, 17, '#e6f0f5') + f.oval(x + 14, -232, 16, 14, '#e6f0f5')).join('') + f.heart(-60, -340, 13, C.pink) + f.star(58, -340, 15, C.honey)),
};
const pot = c => f => f.shade(0, -3, 34, 6) + f.path('M-28-58h56l-4 50q-2 8-10 8h-28q-8 0-10-8z', C.white) + f.rect(-24, -42, 48, 26, 6, c) + f.oval(0, -60, 30, 11, c) + f.path('M14-60q14 2 12 26q-10 6-10-6q0-10-10-14z', c, 1.4) + f.shine('M-18-50v26', 4, .5);
const brush = f => f.tube('M-52-12L20-24', C.blue, 13) + f.metal('M16-32l24-4l4 22l-24 4z', C.silver) + f.path('M38-37q28-6 36 8q-12 20-34 16q8-8-2-24z', C.woodD) + f.oval(68, -28, 12, 9, C.berry);
const palette = f => f.shade(0, -3, 66, 8) + f.path('M-66-40q4-36 66-36q66 2 66 34q-2 22-30 18q-18-2-14 14q2 12-24 10q-64-4-64-40z', C.woodL) + [[-42, -42, C.red], [-24, -62, C.gold], [6, -66, C.blue], [34, -56, C.moss], [-26, -24, C.lilac]].map(([x, y, c]) => f.oval(x, y, 11, 10, c)).join('') + f.oval(14, -32, 9, 8, '#8a5a44');
const glue = f => f.shade(0, -3, 34, 6) + f.rect(-28, -78, 56, 76, 14, C.white) + f.rect(-28, -58, 56, 32, 4, C.orange) + f.rect(-20, -92, 40, 18, 7, C.teal) + f.path('M-8-92l4-20h8l4 20z', C.teal, 1.6) + face(f, 0, -44, .65);
const paperStack = f => f.shade(0, -3, 74, 8) + [-12, -20, -28].map((y, i) => f.paper(f.d.rect(-66 + i * 4, y - 10, 128, 18, 4), [C.blue, C.pink, C.white][i])).join('') + f.path('M20-40l40 0l-10 12z', C.cream, 1.4);
const sheet = painted => f => f.shade(0, -3, 50, 6) + f.paper('M-44-108h88v104h-88z', C.white) + (painted ? f.oval(-12, -70, 22, 19, C.berry, { edge: 0 }) + f.oval(18, -46, 20, 17, C.blue, { edge: 0 }) + flower(f, 16, -82, 9, C.lilac) + f.line('M-30-24q28-18 58-4', C.moss, 8) : f.line('M-28-84h56M-28-62h56M-28-40h36', '#d8cbb8', 4));
const plane = f => f.shade(0, -3, 60, 7) + f.paper('M-72-50L72-72L-6-8l-14-26z', C.white) + f.paper('M-72-50L72-72L-20-34z', '#dceef2') + f.line('M-20-34L72-72', C.blue, 3) + f.heart(-34, -46, 7, C.berry);

/* ---------- slate, chalk, eraser ---------- */
const slateBody = f => f.shade(0, -3, 76, 9) + f.tube('M-52-8l-10 6M52-8l10 6', C.woodD, 12) + f.rect(-84, -138, 168, 132, 14, C.woodL) + f.rect(-70, -124, 140, 104, 8, C.board);
const chalkArt = f => slateBody(f) + f.line('M-44-34v-38l28-24l28 24v38zM-24-34v-22h16v22', '#f6f4ec', 4.5) + f.line(f.d.oval(40, -94, 13, 13), '#ffe28a', 4.5) + f.line('M40-116v-4M62-94h5M56-110l4-4', '#ffe28a', 4) + f.line('M28-36v-22M28-58q-12-2-12-14q12 2 12 14q2-14 14-14q0 14-14 14', '#f6b9d0', 4);
const chalk = f => f.shade(0, -3, 50, 6) + f.rect(-44, -40, 88, 38, 8, C.honey, 1) + [[-26, C.white], [0, C.pink], [26, '#bfe3ea']].map(([x, c]) => f.rect(x - 9, -68, 18, 36, 6, c)).join('') + f.rect(-44, -36, 88, 32, 8, C.honey, 1) + f.heart(0, -20, 9, C.cream);
const eraser = f => f.shade(0, -3, 56, 6) + f.rect(-52, -26, 104, 22, 7, C.plum) + f.wood(-48, -52, 96, 30, 12, C.wood) + face(f, 0, -40, .65);

/* ---------- class pets ---------- */
const cageBack = f => f.shade(0, -3, 130, 13) + f.rect(-116, -190, 232, 170, 30, '#f6e6c8') + f.path('M-112-44q112 30 224 0v34h-224z', C.honey, 0) + [-70, 58].map(x => f.oval(x, -34, 22, 10, '#f0d18a')).join('');
const cageFront = f => [-84, -56, -28, 0, 28, 56, 84].map(x => f.line(`M${x} -186V-30`, '#b9c6cc', 5)).join('') + f.rect(-124, -40, 248, 38, 14, C.teal, 1) + f.line('M-116-188q116-56 232 0', C.silver, 9) + f.line('M-118-188H118', C.silver, 9) + f.oval(0, -224, 13, 13, C.berry);
const hamster = f => f.shade(0, -3, 50, 7) + f.oval(-24, -74, 15, 16, C.orange) + f.oval(24, -74, 15, 16, C.orange) + f.dot(-24, -74, 7, C.pink) + f.dot(24, -74, 7, C.pink) + f.oval(0, -42, 46, 40, C.orange) + f.oval(0, -30, 30, 27, C.cream) + face(f, 0, -54, .95) + f.oval(0, -48, 5, 4, C.berry) + f.oval(-16, -22, 9, 7, C.pink) + f.oval(16, -22, 9, 7, C.pink) + f.oval(-22, -4, 12, 6, C.pink) + f.oval(22, -4, 12, 6, C.pink);
const wheel = spin => f => f.shade(0, -3, 70, 8) + f.tube('M-52-4L0-86L52-4', C.woodD, 11) + f.tube(f.d.oval(0, -86, 66, 66), C.berry, 13) + [0, 1, 2, 3].map(i => { const a = i * .785 + (spin ? .4 : 0); return f.line(`M${(-58 * Math.cos(a)).toFixed(0)} ${(-86 - 58 * Math.sin(a)).toFixed(0)}L${(58 * Math.cos(a)).toFixed(0)} ${(-86 + 58 * Math.sin(a)).toFixed(0)}`, C.silver, 5); }).join('') + f.oval(0, -86, 14, 14, C.honey) +
  (spin ? f.line('M-84-124q-14 34-2 66M84-124q14 34 2 66M-98-108q-6 20 0 36M98-108q6 20 0 36', C.blue, 5) : '');
const fishShape = (f, x, y, c, s = 1) => f.path(`M${x + 20 * s} ${y}l${18 * s} ${-13 * s}v${26 * s}z`, c, 1.6) + f.oval(x, y, 25 * s, 16 * s, c) + f.dot(x - 11 * s, y - 3 * s, 3.5 * s, C.ink) + f.line(`M${x - 18 * s} ${y + 6 * s}q${5 * s} ${4 * s} ${10 * s} 0`, C.ink, 2);
const tank = lit => f => (lit ? f.glow(0, -100, 150, '#bfeaff', .8) : '') + f.shade(0, -3, 120, 11) + f.rect(-106, -168, 212, 152, 18, lit ? '#a8dcea' : '#8fc3d2') + f.path('M-104-44q52-14 104 0t104 0v24h-208z', '#e6c98a', 0) + [-76, -58].map((x, i) => f.line(`M${x} -34q-${10 + i * 4}-30 4-48q12-20 0-36`, i ? C.leaf : C.moss, 8)).join('') +
  fishShape(f, 6, -114, C.orange) + fishShape(f, 40, -68, C.gold, .75) + f.oval(62, -116, 6, 6, '#e6f6fa') + f.oval(70, -136, 4, 4, '#e6f6fa') + f.rect(-114, -186, 228, 28, 11, C.teal) + f.rect(-114, -26, 228, 24, 10, C.teal) + f.shine('M-88-146v64', 8, .45);
const seedBag = f => f.shade(0, -3, 40, 7) + f.path('M-34-88h68q10 44 4 82q-2 6-10 6h-56q-8 0-10-6q-6-38 4-82z', C.moss) + f.path('M-36-88l4-16q32 10 64 0l4 16z', C.leaf) + f.oval(0, -46, 25, 25, C.cream) + [[-9, -50], [8, -54], [1, -37]].map(([x, y]) => f.oval(x, y, 6, 9, C.woodD)).join('');
const seed = f => f.shade(0, -2, 24, 4) + [[-13, -15, -25], [13, -15, 25], [0, -30, 0]].map(([x, y, a]) => f.at(x, y, f.oval(0, 0, 9, 14, '#8a5a44') + f.line('M-2-8v12', C.woodL, 3), { r: a })).join('');

const waterCup = f => f.shade(0, -3, 48, 7) + f.tube('M28-70q34 0 26 24q-6 18-30 16', C.blue, 10) + f.path('M-38-84h68l-6 76q-2 8-10 8h-36q-8 0-10-8z', C.blue) + f.oval(-4, -84, 34, 9, '#bfe6f0') + f.path('M-4-58q16 20 0 28q-16-8 0-28z', C.cream) + f.shine('M-28-68l4 46', 5, .5);

export default [
  item('sch_water_cup', 'Water jug', [106, 96], waterCup, ['water', 'pourable'], light({ wear: 'hand', tap: { sound: 'drip', effect: 'drips' } })),
  item('sch_teacher_desk', 'Teacher desk', [380, 254], teacherDesk, ['furniture'], { fixed: true, surface: [[-178, 178, -250]] }),
  item('sch_desk', 'Little desk', [224, 178], deskArt, ['furniture'], { fixed: true, surface: [[-104, 104, -176]] }),
  item('sch_chair', 'Little chair', [122, 226], chairArt, ['furniture'], { seat: [{ x: 4, y: -110, pose: 'sit' }], weight: 'heavy' }),
  item('sch_beanbag', 'Beanbag', [278, 176], beanbag, ['furniture', 'soft'], { fixed: true, seat: [{ x: 0, y: -126, pose: 'sit' }], tap: { sound: 'boing' } }),
  item('sch_cushion', 'Red floor cushion', [170, 68], cushion(C.berry), ['furniture', 'soft'], { seat: [{ x: 0, y: -48, pose: 'sit' }], weight: 'light' }),
  item('sch_cushion_green', 'Green floor cushion', [170, 68], cushion(C.moss), ['furniture', 'soft'], { seat: [{ x: 0, y: -48, pose: 'sit' }], weight: 'light' }),
  item('sch_cubby', 'Cubby shelves', [318, 336], cubby, ['furniture', 'container'],
    { fixed: true, container: { slots: [[-70, -188], [70, -188], [-70, -44], [70, -44]], accepts: null }, surface: [[-150, 150, -332]] }, { layers: { front: cubbyFront } }),
  item('sch_bookshelf', 'Bookshelf', [274, 308], bookShelf, ['furniture'], { fixed: true, surface: [[-126, 126, -304], [-10, 100, -168]] }),

  item('sch_easel', 'Painting easel', [264, 462], paintings, ['furniture'], { fixed: true, tap: { sound: 'paper' } }),
  item('sch_paint_red', 'Red paint', [62, 72], pot(C.red), ['sch_paint'], light({ tap: { sound: 'drip', effect: 'drips' } })),
  item('sch_paint_blue', 'Blue paint', [62, 72], pot(C.blue), ['sch_paint'], light({ tap: { sound: 'drip', effect: 'drips' } })),
  item('sch_paint_yellow', 'Yellow paint', [62, 72], pot(C.gold), ['sch_paint'], light({ tap: { sound: 'drip', effect: 'drips' } })),
  item('sch_brush', 'Paintbrush', [136, 42], brush, ['tool'], light({ wear: 'hand' })),
  item('sch_palette', 'Paint palette', [136, 78], palette, ['tool'], light({ wear: 'hand' })),
  item('sch_glue', 'Glue pot', [60, 112], glue, ['tool'], light({ tap: { sound: 'squeak' } })),
  item('sch_paper_stack', 'Paper stack', [134, 48], paperStack, ['paper'], { source: { gives: 'sch_sheet', max: 5 }, tap: { sound: 'paper' } }),
  item('sch_sheet', 'Drawing paper', [90, 108], { base: sheet(false), painted: sheet(true) }, ['paper'], light({ wear: 'hand', tap: { sound: 'paper' } })),
  item('sch_plane', 'Paper plane', [146, 74], plane, ['paper', 'toy'], light({ wear: 'hand', tap: { sound: 'whoosh', effect: 'sparkle' } })),

  item('sch_slate', 'Chalk slate', [172, 140], { base: slateBody, drawn: chalkArt }, ['paper'], { tap: { sound: 'wood' } }),
  item('sch_chalk', 'Chalk box', [92, 70], chalk, ['tool', 'wall'], light({ tap: { sound: 'wood', effect: 'sparkle' } })),
  item('sch_eraser', 'Board eraser', [108, 54], eraser, ['tool', 'wall', 'soft'], light({ tap: { sound: 'cloth', effect: 'sparkle' } })),

  item('sch_cage', 'Hamster house', [250, 240], cageBack, ['container'],
    { container: { slots: [[-44, -34], [46, -34]], accepts: ['animal', 'food'] }, tap: { sound: 'metal' }, weight: 'heavy' }, { layers: { front: cageFront } }),
  item('sch_hamster', 'Class hamster', [96, 92], hamster, ['animal', 'soft'], light({ wear: 'hand', tap: { sound: 'squeak', effect: 'hearts' } })),
  item('sch_wheel', 'Hamster wheel', [146, 160], { base: wheel(false), on: wheel(true) }, ['toy'], { toggle: { on: 'on' }, tap: { sound: 'whoosh' } }),
  item('sch_tank', 'Fish tank', [228, 188], { base: tank(false), on: tank(true) }, ['animal', 'water', 'light'], { toggle: { on: 'on', light: [0, -100, 220, '#9fe0ff'] }, tap: { sound: 'bubble', effect: 'bubbles' }, weight: 'heavy' }),
  item('sch_seed_bag', 'Hamster food', [80, 106], seedBag, ['container'], { source: { gives: 'sch_seeds', max: 5 }, tap: { sound: 'rustle' } }),
  item('sch_seeds', 'Seeds', [52, 46], seed, ['food'], light({ food: { bites: 1 } })),
];
