// The bedroom: furniture, toys and dressing-up things.
import { item, face, C } from './util.mjs';

const wallShadow = (x, y, w, h, r) => `<rect x="${x + 12}" y="${y + 12}" width="${w}" height="${h}" rx="${r}" fill="#7a4a3a" opacity=".1"/>`;

/* ---------- beds ---------- */
const quilt = (f, x, y, w, h, c) => f.rect(x, y, w, h, 22, c) + [0, 1, 2, 3, 4].map(i => [0, 1].map(j => {
  const cw = (w - 20) / 5, ch = (h - 20) / 2;
  return f.rect(x + 10 + i * cw, y + 10 + j * ch, cw - 4, ch - 4, 8, [f.lite(c, .3), C.cream, C.honey, C.pink, C.blue][(i + j * 2) % 5], { edge: 1.4 });
}).join('')).join('') + f.stitch(f.d.rect(x + 5, y + 5, w - 10, h - 10, 18), c);

const bedBase = f => f.shade(-236, -3, 30, 8) + f.shade(236, -3, 30, 8) + f.wood(-258, -270, 36, 268, 16, C.wood) + f.oval(-240, -276, 22, 22, C.wood) +
  f.wood(222, -176, 34, 174, 14, C.wood) + f.oval(239, -180, 20, 18, C.wood) + f.wood(-236, -76, 470, 40, 12, C.woodD) + f.rect(-232, -130, 462, 66, 24, C.cream, 1) +
  f.rect(-222, -168, 122, 54, 26, '#fdfaf4', 1) + f.line('M-200-150q26-12 58-4', '#e3d3bc', 4);
const bedFront = f => quilt(f, -44, -188, 274, 134, C.berry) + f.rect(-58, -196, 40, 140, 18, C.cream, 1) + f.wood(-240, -66, 478, 30, 12, C.wood) + f.wood(222, -176, 34, 174, 14, C.wood) + f.oval(239, -180, 20, 18, C.wood);

const rail = (f, y) => f.wood(-232, y, 464, 26, 11, C.wood);
const bunkBase = f => {
  const mattress = y => f.rect(-228, y, 456, 46, 20, C.cream, 1) + f.rect(-218, y - 30, 108, 40, 19, '#fdfaf4', 1);
  return f.shade(-238, -3, 30, 8) + f.shade(238, -3, 30, 8) + [-256, 224].map(x => f.wood(x, -480, 32, 478, 14, C.woodD) + f.oval(x + 16, -486, 20, 20, C.woodD)).join('') +
    rail(f, -68) + mattress(-112) + rail(f, -302) + mattress(-346);
};
const bunkFront = f => quilt(f, -60, -162, 290, 102, C.blue) + quilt(f, -60, -396, 290, 102, C.moss) + rail(f, -68) + rail(f, -302) +
  [190, 232].map(x => f.wood(x - 8, -300, 16, 298, 7, C.wood)).join('') + [-245, -190, -135, -80, -25].map(y => f.wood(184, y, 54, 14, 6, C.wood)).join('');

/* ---------- storage ---------- */
const wardrobeShell = f => f.shade(0, -3, 156, 18) + f.rect(-118, -20, 34, 20, 8, C.woodD) + f.rect(84, -20, 34, 20, 8, C.woodD) + f.wood(-130, -460, 260, 448, 26, C.wood) +
  f.path('M-142-452q142-70 284 0q6 14-8 14h-268q-14 0-8-14z', C.woodD) + f.heart(0, -470, 14, C.honey);
const door = (f, x) => f.wood(x, -438, 112, 408, 16, C.woodL) + f.stitch(f.d.rect(x + 12, -424, 88, 178, 14), C.woodL) + f.stitch(f.d.rect(x + 12, -228, 88, 182, 14), C.woodL);
const wardrobeShut = f => wardrobeShell(f) + door(f, -115) + door(f, 3) + f.oval(-18, -236, 10, 10, C.honey) + f.oval(18, -236, 10, 10, C.honey) + f.heart(-59, -336, 24, C.berry) + f.heart(59, -336, 24, C.berry);
const wardrobeOpen = f => wardrobeShell(f) + f.rect(-115, -438, 230, 408, 14, '#6e4a48') + f.wood(-115, -238, 230, 16, 6, C.wood) + f.tube('M-105-412H105', C.honey, 8) +
  [-70, 0, 70].map(x => f.line(`M${x} -412q0-14 9-10`, '#cbd5da', 4) + f.line(`M${x - 28} -386l28-18l28 18z`, '#cbd5da', 5)).join('') +
  f.path('M-116-438l-48 22v396l48-10z', C.woodL) + f.path('M116-438l48 22v396l-48-10z', C.woodL) + f.oval(-154, -230, 7, 7, C.honey) + f.oval(154, -230, 7, 7, C.honey);

const chestShell = f => f.shade(0, -3, 118, 14) + f.rect(-100, -110, 200, 106, 18, C.blue, 1) + f.rect(-100, -34, 200, 14, 4, C.honey) + f.star(0, -64, 26, C.honey);
const chestShut = f => chestShell(f) + f.path('M-108-108q0-48 54-48h108q54 0 54 48q0 8-10 8h-196q-10 0-10-8z', C.berry) + f.stitch('M-88-116q4-28 36-28h104q32 0 36 28', C.berry) + f.rect(-16, -112, 32, 26, 9, C.honey);
const chestOpen = f => f.path('M-104-104l8-80q4-14 18-14h156q14 0 18 14l8 80z', '#a93f58') + f.stitch('M-86-118l6-60h160l6 60', C.berry) + chestShell(f) + f.oval(0, -108, 98, 13, '#4a6a86');
const chestFront = f => f.path('M-100-108q100 24 200 0v88q0 16-18 16h-164q-18 0-18-16z', C.blue) + f.rect(-100, -34, 200, 14, 4, C.honey) + f.star(0, -64, 26, C.honey) + f.stitch('M-86-90q86 16 172 0', C.blue);

const bookcase = f => {
  const spine = (x, y, w, h, c) => f.rect(x, y - h, w, h, 5, c) + f.line(`M${x + 5} ${y - h + 14}h${w - 10}`, C.cream, 4);
  return f.shade(0, -3, 148, 14) + f.wood(-132, -330, 264, 326, 14, C.woodD) + f.rect(-116, -314, 232, 292, 8, '#f1dfc2') +
    [-222, -122].map(y => f.wood(-118, y, 236, 16, 5, C.wood)).join('') + f.wood(-140, -344, 280, 24, 10, C.wood) +
    [[-106, 26, 66, C.berry], [-78, 22, 78, C.blue], [-54, 28, 60, C.moss], [-24, 20, 74, C.honey]].map(([x, w, h, c]) => spine(x, -222, w, h, c)).join('') + f.oval(58, -250, 30, 28, C.lilac) + f.line('M38-258q20 14 42 2', C.cream, 3) +
    [[20, 24, 70, C.lilac], [46, 26, 58, C.orange], [74, 22, 76, C.teal]].map(([x, w, h, c]) => spine(x, -122, w, h, c)).join('') + f.rect(-100, -160, 80, 38, 8, C.pink, 1) +
    [[-106, 30, 72, C.teal], [-74, 24, 64, C.honey], [-48, 26, 80, C.berry]].map(([x, w, h, c]) => spine(x, -22, w, h, c)).join('') + f.rect(10, -74, 92, 52, 10, C.woodL, 1) + f.heart(56, -48, 12, C.berry);
};

const bedsideTable = f => f.shade(0, -3, 82, 11) + f.tube('M-52-6v-40M52-6v-40', C.woodD, 14) + f.wood(-64, -130, 128, 92, 12, C.wood) + f.rect(-48, -112, 96, 52, 10, C.woodL, 1) + f.oval(0, -86, 10, 10, C.honey) + f.wood(-76, -152, 152, 24, 10, C.woodL);

/* ---------- lights and sounds ---------- */
const moonLight = on => f => (on ? f.glow(0, -70, 130, '#ffe08a', .9) : '') + f.shade(0, -3, 42, 7) + f.rect(-34, -18, 68, 16, 7, C.woodD) +
  f.path('M14-132q-58 6-60 58t58 58q22 0 36-10q-46-6-46-48q0-40 40-52q-12-8-28-6z', on ? '#ffe58a' : '#d9d2ee') + f.dot(-20, -66, 4.5, C.ink) + f.line('M-28-52q6 6 14 2', C.ink, 3) + f.blush(-30, -58, 9, 6) + f.star(34, -100, 13, on ? '#fff3b8' : C.honey);

const musicBox = open => f => f.shade(0, -3, 66, 9) + (open ? f.path('M-52-62l8-58q2-10 12-10h64q10 0 12 10l8 58z', '#b06a86') + f.oval(0, -96, 22, 22, '#cfe5e6') : '') +
  f.rect(-56, -64, 112, 60, 14, C.lilac, 1) + f.heart(0, -34, 14, C.cream) + f.tube('M58-36h12v-10', C.honey, 7) +
  (open ? f.tube('M0-66v-14', '#f3d0b8', 6) + f.path('M-22-76q22-30 44 0z', C.pink) + f.oval(0, -106, 11, 11, '#f3c9a5') + f.path('M-11-110q11-16 22 0z', C.woodD, 1.5) + f.line('M-9-92l-16-10M9-92l16-10', '#f3c9a5', 5) +
    f.line('M34-104v-22l12 6', C.berry, 4) + f.oval(29, -103, 6, 5, C.berry) : f.path('M-60-64q0-28 30-28h60q30 0 30 28q0 6-8 6h-104q-8 0-8-6z', '#8f70a8') + f.star(0, -78, 11, C.honey));

const alarmClock = f => f.shade(0, -3, 48, 8) + f.tube('M-28-16l-12 12M28-16l12 12', C.honey, 9) + f.oval(-32, -96, 20, 15, C.honey) + f.oval(32, -96, 20, 15, C.honey) + f.tube('M0-100v-12', C.plum, 6) + f.oval(0, -56, 46, 46, C.berry) + f.oval(0, -56, 34, 34, C.cream) +
  f.line('M0-56v-22M0-56l17 9', C.plum, 5) + [0, 1, 2, 3].map(i => f.dot(26 * Math.round(Math.sin(i * Math.PI / 2)), -56 - 26 * Math.round(Math.cos(i * Math.PI / 2)), 3, C.plum)).join('');

const drum = f => f.shade(0, -3, 66, 10) + f.path('M-58-76h116v60q-58 26-116 0z', C.berry) + f.line('M-56-70l18 54l20-48l18 54l20-54l18 48l18-54', C.cream, 4) + f.oval(0, -76, 60, 16, C.cream) + f.oval(0, -76, 46, 10, '#f3e4c6') +
  f.path('M-58-20q58 26 116 0v8q-58 28-116 0z', C.honey) + f.tube('M-40-112l36 30', C.woodL, 7) + f.oval(-44, -116, 9, 9, C.woodL) + f.tube('M40-112l-36 30', C.woodL, 7) + f.oval(44, -116, 9, 9, C.woodL);

const xylophone = f => f.shade(0, -3, 92, 9) + f.tube('M-84-22L84-40M-84-8L84-4', C.woodD, 10) + [[C.berry, 66], [C.orange, 60], [C.honey, 54], [C.moss, 48], [C.blue, 42], [C.lilac, 36]].map(([c, h], i) =>
  f.rect(-78 + i * 27, -14 - h, 22, h + 6, 9, c) + f.dot(-67 + i * 27, -h - 4, 3, C.cream) + f.dot(-67 + i * 27, -18, 3, C.cream)).join('') + f.tube('M36-96l40-18', C.woodL, 6) + f.oval(32, -94, 11, 11, C.teal);

/* ---------- toys ---------- */
const rockingHorse = f => f.shade(0, -3, 118, 12) + f.tube('M-112-34q112 56 224 0', C.berry, 15) + f.tube('M-58-18l12-70M58-18l-12-70', C.woodD, 17) +
  f.path('M-76-128q4-32 40-30h62l22-66q10-26 34-20l28 18q12 10 4 22q-8 10-24 4l-10-2l-10 62q-4 40-46 44h-66q-36-2-34-32z', '#d9a066') +
  f.tube('M62-222q-30 10-34 58', C.woodD, 16) + f.tube('M-72-132q-36 4-34 46', C.woodD, 15) + f.path('M70-230l2-28l18 22z', '#d9a066') + f.dot(92, -208, 5, C.ink) + f.blush(98, -192, 9, 6) + f.line('M80-184q18 8 36-2', C.berry, 5) +
  f.path('M-42-160h58l8 40q-36 18-74 0z', C.blue) + f.stitch('M-40-132q34 14 58 0', C.blue) + f.tube('M50-184h24', C.honey, 8);

const spinningTop = f => f.shade(0, -3, 34, 6) + f.tube('M0-10v-4', C.woodD, 9) + f.path('M0-8l-46-52q0-22 46-22t46 22z', C.teal) + f.path('M-44-52q44 14 88 0l-12 14q-32 10-64 0z', C.honey, 0) + f.line('M-42-64q42 14 84 0', C.cream, 6) + f.rect(-9, -106, 18, 28, 7, C.berry) + f.oval(0, -106, 14, 7, C.berry);

const toyTrain = f => f.shade(0, -3, 104, 9) + f.rect(-92, -62, 66, 42, 8, C.moss, 1) + [-76, -58, -40].map((x, i) => f.rect(x - 8, -80 + (i % 2) * 4, 16, 20, 4, [C.berry, C.honey, C.blue][i])).join('') +
  f.line('M-26-34h14', C.plum, 8) + f.rect(-12, -92, 46, 72, 9, C.berry) + f.rect(-2, -82, 26, 24, 6, '#cfe5e6') + f.rect(-18, -102, 58, 14, 7, C.honey) + f.rect(28, -66, 62, 46, 20, C.blue, 1) + f.rect(58, -88, 18, 26, 4, C.plum) + f.rect(52, -96, 30, 12, 6, C.plum) +
  f.oval(100, -116, 14, 11, '#fdfaf4') + f.oval(118, -132, 10, 8, '#fdfaf4') + [-72, -40, 6, 44, 74].map(x => f.oval(x, -18, 15, 15, C.plum) + f.dot(x, -18, 5, C.honey)).join('');

const block = f => f.shade(0, -3, 52, 8) + f.rect(-44, -90, 88, 88, 14, C.honey, 1) + f.rect(-30, -76, 60, 60, 9, C.cream) + f.path('M0-68l24 40h-48z', C.berry) + f.dot(0, -38, 6, C.cream);
const ringStack = f => f.shade(0, -3, 60, 9) + f.tube('M0-20v-110', C.woodL, 12) + [[58, C.blue, -22], [48, C.moss, -48], [38, C.honey, -72], [29, C.berry, -94]].map(([r, c, y]) => f.rect(-r, y - 13, r * 2, 26, 13, c, 1)).join('') + f.oval(0, -130, 16, 16, C.lilac) + face(f, 0, -133, .5);

const bunny = f => f.shade(0, -3, 46, 8) + [-1, 1].map(s => f.path(`M${s * 8}-100q${s * -4}-52 ${s * 20}-50q${s * 22} 4 ${s * 4} 54z`, C.lilac) + f.line(`M${s * 20}-108q${s * 2}-22 ${s * 7}-28`, C.pink, 8) +
  f.oval(s * 22, -10, 18, 11, C.lilac)).join('') + f.path('M-28-10q-10-46 28-50q38 4 28 50q-28 10-56 0z', C.lilac) + f.oval(0, -30, 16, 18, '#e6dcf0', 1) + f.oval(0, -80, 36, 30, C.lilac) + face(f, 0, -84, .9);

const paintbox = drawn => f => f.shade(0, -3, 70, 8) + f.rect(-66, -96, 132, 92, 8, '#fdfaf4') + (drawn ? f.path('M-40-30v-30l26-22l26 22v30z', C.berry, 1.5) + f.rect(-22, -50, 16, 20, 3, C.cream, { edge: 1 }) + f.oval(36, -72, 14, 14, C.honey, { edge: 1 }) + f.line('M36-92v-0M56-72h-2M50-86l2-2', C.honey, 4) + f.line('M-56-24q56-12 112 0', C.moss, 8) + f.heart(34, -40, 9, C.pink) :
  f.line('M-46-74h60M-46-56h90M-46-38h74', '#e3d9c8', 5)) + f.stitch(f.d.rect(-60, -90, 120, 80, 4), '#c9b79a');

const crayons = f => f.shade(0, -3, 50, 8) + [C.berry, C.orange, C.honey, C.moss, C.blue].map((c, i) => f.rect(-36 + i * 15, -88 + (i % 2) * 8, 13, 50, 4, c) + f.path(`M${-36 + i * 15} ${-86 + (i % 2) * 8}l6.5-16l6.5 16z`, c, 1.5)).join('') +
  f.rect(-44, -56, 88, 54, 10, C.cream, 1) + f.path('M-24-40q24-16 48 0v18q-24 14-48 0z', C.lilac) + f.dot(0, -31, 6, C.honey);

const robot = f => f.shade(0, -3, 50, 8) + [-22, 22].map(x => f.rect(x - 14, -28, 28, 26, 8, C.plum)).join('') + f.tube('M-36-72q-24 8-18 34M36-72q24-8 22-38', '#cbd5da', 10) + f.rect(-36, -92, 72, 68, 14, C.teal, 1) + f.oval(-14, -52, 8, 8, C.berry) + f.oval(14, -52, 8, 8, C.honey) +
  f.tube('M0-140v-14', '#cbd5da', 5) + f.oval(0, -158, 9, 9, C.berry) + f.rect(-32, -142, 64, 48, 16, '#cbd5da') + face(f, 0, -124, .9);

/* ---------- things to wear and to keep ---------- */
const sock = f => f.shade(0, -3, 40, 7) + f.path('M-18-92h36v50q0 8 10 14q22 10 12 22q-8 10-30 2q-28-12-28-34z', C.cream) + f.clip('M-18-92h36v50q0 8 10 14q22 10 12 22q-8 10-30 2q-28-12-28-34z', [-72, -54, -36].map(y => f.rect(-30, y, 70, 9, 0, C.berry, { edge: 0 })).join('')) +
  f.rect(-22, -102, 44, 18, 8, C.blue) + f.line('M-12-96v8M0-96v8M12-96v8', '#a8d0da', 3);
const sockPuppet = f => f.shade(0, -3, 40, 7) + f.path('M-28-4v-70q-4-48 32-48t36 34q2 18-18 22l-22 4q18 6 22 18q4 16-20 16l-6 24z', C.moss) + f.path('M-4-60l34-8q-4 20-34 8z', C.berry, 1.5) + f.oval(-6, -96, 11, 12, '#fdfaf4') + f.oval(18, -96, 11, 12, '#fdfaf4') + f.dot(-4, -95, 5, C.ink) + f.dot(20, -95, 5, C.ink) +
  f.line('M-10-116q-6-18-20-16M4-120q0-18 10-22', C.berry, 6) + f.rect(-32, -22, 36, 20, 8, C.honey, 1);

const slippers = f => f.shade(0, -3, 70, 8) + [-36, 30].map(x => f.oval(x, -24, 34, 22, C.pink) + f.oval(x + 8, -30, 17, 11, '#a85b78') + [-1, 1].map(s => f.path(`M${x - 14 + s * 7} -40q${s * 4}-26 ${s * 13}-22q${s * 8} 8 ${-s * 4} 24z`, C.pink)).join('') + f.dot(x - 22, -24, 3.5, C.ink) + f.dot(x - 8, -24, 3.5, C.ink) + f.line(`M${x - 18} -16q4 4 8 0`, C.ink, 2.5)).join('');

const nightcap = f => f.path('M-60-20q4-66 56-70q52-2 66 34q8 22 14 34q-20 6-26-10q-4-20-14-20q10 24 6 32z', C.blue) + f.dots('M-56-24q4-60 52-62q40-2 56 24l-12 4q10 24 6 32z', '#fdfaf4', { gap: 26, r: 4 }) + f.rect(-66, -28, 114, 28, 13, C.cream, 1) + f.oval(78, -22, 17, 17, C.cream) + f.line('M70-28q8-6 16 0', '#e3d3bc', 3);

const starGlasses = f => [-36, 36].map(x => f.star(x, -34, 34, C.honey, { inner: .6 }) + f.oval(x, -34, 14, 14, '#bfe3ea')).join('') + f.tube('M-10-38q10-10 20 0', C.honey, 7) + f.line('M-42-40l8-6M30-40l8-6', '#fff', 4);

const crown = f => f.shade(0, -3, 56, 7) + f.path('M-52-6l-6-72l30 30l28-46l28 46l30-30l-6 72q-52 12-104 0z', C.honey) + f.rect(-52, -30, 104, 22, 8, '#f6cf68', 1) + f.oval(0, -19, 9, 9, C.berry) + f.oval(-30, -19, 7, 7, C.blue) + f.oval(30, -19, 7, 7, C.moss) + [[-58, -80], [0, -96], [58, -80]].map(([x, y]) => f.oval(x, y, 8, 8, C.cream)).join('');

const pillow = f => f.shade(0, -3, 70, 8) + f.path('M-66-10q-6-6 2-30q-8-22-2-28q8-6 30 0q36-8 72 0q22-6 30 0q6 6-2 28q8 24 2 30q-8 6-30 0q-36 8-72 0q-22 6-30 0z', C.pink) + f.stitch('M-50-22q50 8 100 0M-50-52q50-8 100 0', C.pink) + f.star(0, -37, 16, C.cream);

const mobile = f => f.line('M0-200v34', C.woodD, 4) + f.tube('M-78-156q78-24 156 0', C.wood, 9) + [[-72, -92, 'moon'], [-26, -60, 'star'], [26, -104, 'cloud'], [72, -74, 'heart']].map(([x, y, k]) => f.line(`M${x} -160V${y}`, '#c9a87a', 2.5) +
  (k === 'star' ? f.star(x, y, 22, C.honey) : k === 'heart' ? f.heart(x, y, 18, C.berry) : k === 'cloud' ? f.path(`M${x - 26} ${y + 12}q-6-18 14-18q8-18 24-6q20-2 14 24z`, '#fdfaf4') : f.path(`M${x + 6} ${y - 22}q-28 4-28 26t30 22q-18-8-18-24t16-24z`, C.lilac))).join('');

const picture = f => wallShadow(-72, -124, 144, 116, 12) + f.line('M-42-122L0-150L42-122', C.wood, 3) + f.dot(0, -150, 6, C.woodD) + f.rect(-72, -124, 144, 116, 12, C.wood) + f.rect(-58, -110, 116, 88, 6, '#cfe8ee') +
  f.path('M-58-46q30-28 58-8t58-12v44h-116z', C.moss, 1) + f.oval(30, -86, 14, 14, C.honey) + f.oval(-22, -44, 17, 15, '#fdfaf4') + f.oval(-10, -58, 10, 10, '#fdfaf4') + f.line('M-14-68l2-12M-6-66l8-10', '#fdfaf4', 5) + f.dot(-8, -60, 2.5, C.ink);

const stars = on => f => f.shade(0, -3, 50, 8) + (on ? f.glow(0, -76, 130, '#b9a8ff', .85) : '') + f.path('M-44-4l10-34h68l10 34q-44 8-88 0z', C.plum) + f.oval(0, -66, 42, 40, on ? '#7f6fd0' : '#57508a') +
  [[-18, -78, 10], [14, -88, 7], [18, -58, 9], [-12, -48, 6]].map(([x, y, r]) => f.star(x, y, r, on ? '#fff3b8' : '#cfc6ee')).join('') + (on ? [[-66, -122], [58, -138], [78, -80], [-80, -70], [2, -148]].map(([x, y]) => f.star(x, y, 11, '#ffe9a8')).join('') : '');

export default [
  item('home_bed', 'Bed', [520, 298], bedBase, ['bedroom', 'furniture'],
    { fixed: true, seat: [{ x: -15, y: -106, pose: 'lie' }], surface: [[-215, -110, -166]] }, { layers: { front: bedFront } }),
  item('home_bunk_bed', 'Bunk bed', [520, 506], bunkBase, ['bedroom', 'furniture'],
    { fixed: true, seat: [{ x: -20, y: -102, pose: 'lie' }, { x: -20, y: -336, pose: 'lie' }] }, { layers: { front: bunkFront } }),
  item('home_wardrobe', 'Wardrobe', [286, 490], { base: wardrobeShut, open: wardrobeOpen }, ['bedroom', 'furniture', 'container'],
    { fixed: true, container: { slots: [[-70, -280], [0, -280], [70, -280], [-65, -48], [0, -48], [65, -48]], accepts: null, opens: true }, tap: { sound: 'door' } }, { pad: 120 }),
  item('home_toy_chest', 'Toy chest', [220, 160], { base: chestShut, open: chestOpen }, ['bedroom', 'furniture', 'container'],
    { fixed: true, container: { slots: [[-55, -70], [0, -80], [55, -70], [-28, -60], [30, -60]], accepts: ['toy', 'soft'], opens: true }, tap: { sound: 'open' } }, { layers: { front: { open: chestFront } }, pad: 120 }),
  item('home_bookcase', 'Bookcase', [284, 356], bookcase, ['bedroom', 'furniture'], { fixed: true, surface: [[-130, 130, -342]] }),
  item('home_bedside_table', 'Bedside table', [154, 154], bedsideTable, ['bedroom', 'furniture'], { fixed: true, surface: [[-68, 68, -150]] }),
  item('home_night_light', 'Moon night light', [108, 138], { base: moonLight(false), on: moonLight(true) }, ['bedroom', 'light'],
    { toggle: { on: 'on', light: [0, -70, 260, '#ffe08a'] }, weight: 'light' }, { pad: 160 }),
  item('home_star_lamp', 'Star lamp', [100, 108], { base: stars(false), on: stars(true) }, ['bedroom', 'light', 'toy'],
    { toggle: { on: 'on', light: [0, -70, 300, '#b9a8ff'] }, tap: { sound: 'magic', effect: 'sparkle' }, weight: 'light' }, { pad: 160 }),
  item('home_music_box', 'Music box', [134, 132], { base: musicBox(false), open: musicBox(true) }, ['bedroom', 'music', 'toy'],
    { toggle: { on: 'open' }, tap: { sound: 'music_box', effect: 'notes' }, weight: 'light' }),
  item('home_alarm_clock', 'Alarm clock', [106, 114], alarmClock, ['bedroom', 'toy'], { tap: { sound: 'bell', effect: 'notes' }, weight: 'light' }),
  item('home_drum', 'Drum', [124, 126], drum, ['bedroom', 'toy', 'music'], { tap: { sound: 'drum', effect: 'notes' } }),
  item('home_xylophone', 'Xylophone', [180, 106], xylophone, ['bedroom', 'toy', 'music'], { tap: { sound: 'xylophone', effect: 'notes' } }),
  item('home_rocking_horse', 'Rocking horse', [250, 260], rockingHorse, ['bedroom', 'toy'], { seat: [{ x: -12, y: -150, pose: 'sit' }], tap: { sound: 'wood' }, weight: 'heavy' }),
  item('home_spinning_top', 'Spinning top', [96, 114], spinningTop, ['bedroom', 'toy', 'round'], { tap: { sound: 'whoosh', effect: 'sparkle' }, weight: 'light' }),
  item('home_toy_train', 'Toy train', [224, 138], toyTrain, ['bedroom', 'toy', 'vehicle'], { tap: { sound: 'toot', effect: 'steam' } }),
  item('home_block', 'Building block', [92, 92], block, ['bedroom', 'toy'], { surface: [[-30, 30, -88]], tap: { sound: 'wood' }, weight: 'light' }),
  item('home_ring_stack', 'Ring stacker', [120, 148], ringStack, ['bedroom', 'toy', 'round'], { tap: { sound: 'xylophone' } }),
  item('home_bunny', 'Toy bunny', [88, 150], bunny, ['bedroom', 'toy', 'soft'], { tap: { sound: 'squeak', effect: 'hearts' }, weight: 'light' }),
  item('home_robot', 'Toy robot', [118, 168], robot, ['bedroom', 'toy'], { tap: { sound: 'click', effect: 'sparkle' } }),
  item('home_drawing', 'Drawing paper', [134, 98], { base: paintbox(false), drawn: paintbox(true) }, ['bedroom', 'paper'], { weight: 'light' }),
  item('home_crayons', 'Crayons', [96, 104], crayons, ['bedroom', 'tool', 'toy'], { wear: 'hand', tap: { sound: 'rustle' }, weight: 'light' }),
  item('home_pillow', 'Pillow', [140, 72], pillow, ['bedroom', 'soft', 'fabric'], { bounce: true, tap: { sound: 'cloth' }, weight: 'light' }),
  item('home_sock', 'Stripy sock', [80, 104], sock, ['bedroom', 'clothing', 'fabric', 'soft'], { wear: 'hand', weight: 'light' }),
  item('home_sock_puppet', 'Sock puppet', [80, 144], sockPuppet, ['bedroom', 'toy', 'fabric', 'soft'], { wear: 'hand', tap: { sound: 'giggle' }, weight: 'light' }),
  item('home_slippers', 'Bunny slippers', [140, 68], slippers, ['bedroom', 'clothing', 'soft'], { wear: 'hand', tap: { sound: 'squeak' }, weight: 'light' }),
  item('home_nightcap', 'Nightcap', [162, 92], nightcap, ['bedroom', 'clothing', 'wearable', 'fabric'], { wear: 'hat', weight: 'light' }),
  item('home_star_glasses', 'Star glasses', [144, 68], starGlasses, ['bedroom', 'clothing', 'wearable', 'toy'], { wear: 'face', weight: 'light' }),
  item('home_toy_crown', 'Toy crown', [134, 106], crown, ['bedroom', 'clothing', 'wearable', 'toy'], { wear: 'hat', weight: 'light' }),
  item('home_mobile', 'Star mobile', [196, 204], mobile, ['bedroom', 'hanging', 'decoration'], { tap: { sound: 'chime', effect: 'sparkle' } }),
  item('home_picture', 'Duck picture', [146, 156], picture, ['bedroom', 'wall', 'decoration'], { tap: { sound: 'paper' } }),
];
