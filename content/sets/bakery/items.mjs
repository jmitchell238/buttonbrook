// The bakery: furniture, tools and things to bake, decorate and sell.
import { loaf, cake, cupcake, donut, starCookie, frosted, berry, mug, topping, CRUST, CRUST2, DOUGH, CREAM, CHOC, ICE } from './art.mjs';

const item = (id, name, size, art, tags, parts = {}, more = {}) => ({ id, name, size, art: typeof art === 'function' ? { base: art } : art, tags: ['bakery', ...tags], parts, ...more });
const food = bites => ({ food: { bites }, weight: 'light' });
const WOOD = '#b57c52', DEEP = '#8d5c3b', MINT = '#8fc0ae', BERRYC = '#c8506b', HONEY = '#e8ae4a', BLUE = '#6fa8b8';

/* ---------- furniture ---------- */
const caseBack = f => f.shade(0, -4, 250, 20) + f.rect(-230, -340, 460, 236, 26, '#f6e3c5') + f.rect(-214, -326, 428, 208, 16, '#e4f0f0') +
  f.rect(-214, -232, 428, 14, 6, WOOD) + f.rect(-214, -132, 428, 14, 6, WOOD) +
  f.rect(-240, -118, 480, 112, 22, MINT, 1) + [-168, -56, 56, 168].map(x => f.rect(x - 46, -96, 92, 68, 14, '#a9d2c2') + f.heart(x, -62, 16, CREAM)).join('') +
  f.rect(-222, -12, 40, 12, 5, DEEP) + f.rect(182, -12, 40, 12, 5, DEEP);
const caseFront = f => f.line('M-200-316l70 0M-200-300l34 0', '#fff', 6, 'opacity=".75"') + f.line('M-150-150l36-60M-126-146l20-34M170-260l26-44', '#fff', 8, 'opacity=".35"') +
  f.line('M-214-228h428M-214-128h428', '#a9714a', 4, 'opacity=".5"') + f.rect(-244, -356, 488, 30, 14, WOOD, 1) + f.rect(-234, -336, 14, 224, 6, DEEP) + f.rect(220, -336, 14, 224, 6, DEEP) + f.rect(-6, -336, 12, 224, 5, DEEP);

const oven = lit => f => {
  let bricks = '';
  const cols = ['#c9704f', '#d58060', '#bd6547'];
  for (let r = 0; r < 8; r++) for (let i = 0; i < 6; i++) {
    const x = -186 + i * 66 - (r % 2) * 33, y = -398 + r * 42;
    bricks += f.rect(x + 3, y + 3, 60, 36, 8, cols[(r * 5 + i) % 3]);
  }
  const dome = 'M-190-6v-270q4-150 190-156q186 6 190 156v270z';
  return f.shade(0, -5, 220, 18) + f.rect(46, -520, 74, 140, 10, '#bd6547', 1) + f.rect(34, -538, 98, 30, 9, DEEP) +
    f.path(dome, '#e7c9a0', 4) + f.clip(dome, bricks) + f.path('M-190-276q4-150 190-156q186 6 190 156q-24-118-190-128q-166 10-190 128z', '#e7c9a0') +
    f.path('M-122-110v-94q6-88 122-92q116 4 122 92v94z', '#e7c9a0', 3) + f.path('M-100-118v-84q6-70 100-74q94 4 100 74v84z', lit ? '#8a3a2a' : '#3f2a3a') +
    (lit ? f.flat(f.d.oval(0, -126, 92, 40), '#ff9a3d', 'opacity=".9"') + [[-54, 0], [-20, 1], [22, 0], [56, 1]].map(([x, i]) => f.path(`M${x - 22}-120q4-${34 + i * 20} 22-${58 + i * 24}q2 26 20 38q10 18-6 30q-18 10-36-10z`, '#ffb13d', 0) + f.path(`M${x - 8}-120q0-20 12-32q14 16 8 32z`, '#ffe08a', 0)).join('') :
      f.tube('M-48-128l70-16M-12-146l58 18', '#8a5a44', 16) + f.flat(f.d.oval(0, -124, 70, 10), '#ff9a3d', 'opacity=".25"')) +
    f.rect(-152, -122, 304, 28, 12, DEEP) + f.rect(-152, -88, 304, 82, 14, '#7a6272', 1) + f.rect(-60, -66, 120, 16, 8, HONEY) + f.rect(-200, -14, 400, 14, 7, DEEP);
};

const counter = f => f.shade(0, -4, 290, 20) + f.rect(-270, -200, 540, 196, 16, '#e3b98e') + [-202, -67, 68, 203].map((x, i) => f.rect(x - 60, -178, 120, 156, 14, i % 2 ? '#f6e3c5' : '#f2d8b4', 1)).join('') +
  f.heart(-202, -100, 28, BERRYC) + f.star(-67, -100, 32, HONEY) + f.oval(68, -100, 28, 28, MINT, 1) + f.heart(203, -100, 28, BLUE) +
  f.rect(-286, -230, 572, 40, 16, WOOD, 1) + f.line('M-272-214h544', f.lite(WOOD, .3), 5);

const rack = f => {
  const shelf = y => f.rect(-210, y, 420, 22, 9, WOOD) + f.stitch(`M-196 ${y + 11}h392`, WOOD);
  return f.shade(0, -3, 224, 14) + f.rect(-200, -440, 400, 432, 18, '#e3c49c') + [-150, -90, -30, 30, 90, 150].map(x => f.line(`M${x}-428v414`, '#cfa87c', 4)).join('') +
    f.rect(-222, -456, 444, 36, 16, DEEP) + [-160, -96, -32, 32, 96, 160].map((x, i) => f.path(`M${x - 32}-420q4 36 32 36t32-36z`, i % 2 ? CREAM : BERRYC)).join('') +
    shelf(-290) + shelf(-160) + shelf(-34) + f.rect(-214, -440, 30, 440, 10, DEEP) + f.rect(184, -440, 30, 440, 10, DEEP);
};

const cafeTable = f => f.shade(0, -4, 110, 13) + f.oval(0, -12, 76, 14, DEEP) + f.tube('M0-16v-170', '#a9714a', 20) + f.path('M-36-14q36-30 72 0z', DEEP) +
  f.path('M-124-190q0-22 124-22t124 22v10q-20 32-40 4q-20 30-42 4q-20 30-42 4q-20 30-42 2q-22 26-42-4q-20 24-40-6z', CREAM) + f.checks('M-124-190q0-22 124-22t124 22v6q-124 24-248 0z', BERRYC, { size: 16 }) + f.oval(0, -194, 116, 14, '#fbf1de', 1);
const cafeChair = f => f.shade(0, -3, 70, 10) + f.tube('M-46-4l6-120M46-4l-6-120', '#6fa8b8', 12) + f.tube('M-40-124v-118q0-52 40-52t40 52v118', '#6fa8b8', 12) +
  f.tube('M0-134c-42-26-42-74-18-78q14-2 18 18q4-20 18-18c24 4 24 52-18 78z', '#6fa8b8', 9) + f.rect(-58, -138, 116, 30, 14, BERRYC, 1) + f.tube('M-44-52h88', '#5c93a3', 8);

const cocoaMachine = f => f.shade(0, -3, 96, 12) + f.rect(-84, -218, 168, 214, 34, BERRYC, 1) + f.rect(-92, -20, 184, 20, 9, DEEP) + f.path('M-62-218q4-46 62-48q58 2 62 48z', HONEY) + f.oval(0, -272, 14, 12, DEEP) +
  f.oval(0, -176, 34, 34, CREAM) + f.heart(0, -176, 20, BERRYC) + f.rect(-56, -130, 112, 100, 16, '#8a3450') + f.rect(-24, -134, 48, 26, 8, '#cbd5da') + f.rect(-9, -110, 18, 18, 5, '#b9b3b8') + mug(f, 0, -28) + f.dot(56, -184, 9, '#8fc0ae') + f.dot(56, -156, 9, HONEY) + f.tube('M-84-180q-30 0-26 38', '#cbd5da', 9) + f.oval(-110, -134, 12, 10, DEEP);

const mixerArt = spin => f => f.shade(0, -3, 92, 12) + f.rect(-88, -34, 176, 34, 16, MINT) + f.path('M38-30q-6-80 4-124q6-44 40-28q22 28 2 152z', MINT) +
  f.path('M-84-204q0-34 40-34h90q40 4 40 38q-2 30-38 30h-96q-34 0-36-34z', MINT) + f.stitch('M-70-212q10-14 30-14h80', MINT) + f.dot(58, -200, 9, HONEY) + f.rect(-60, -176, 44, 18, 6, '#b9b3b8') +
  f.tube(spin ? 'M-38-160v32M-38-128c-30 8-26 46 0 50M-38-128c30 8 26 46 0 50' : 'M-38-160v32M-38-128c-24 8-20 44 0 48c20-4 24-40 0-48M-38-128v48', '#cbd5da', 6) +
  f.path('M-100-110h124q0 76-40 80h-44q-40-4-40-80z', '#cbd5da') + f.shine('M-88-98q4 40 22 52', 6) + f.oval(-38, -110, 62, 10, '#e4eaee') + (spin ? f.line('M-84-118q46-18 92 0M-74-104q36-10 72 0', '#f3deb0', 7) : '');

/* ---------- tools and shop things ---------- */
const rollingPin = f => f.shade(0, -2, 84, 6) + f.tube('M-86-22h24M62-22h24', '#c8506b', 15) + f.rect(-64, -40, 128, 36, 17, '#d9a86e', 1) + f.shine('M-48-31h70', 5, .5);
const whisk = f => f.shade(0, -2, 62, 5) + f.tube('M20-22h54', BLUE, 15) + f.rect(8, -32, 16, 20, 5, '#b9b3b8') + f.line('M10-22C-30-60-78-50-72-22C-78 6-30 14 10-22M10-22C-24-40-60-36-70-22M10-22C-24-6-60-8-70-22M10-22h-80', '#9aa7b0', 4.5);
const mitt = f => f.shade(0, -2, 44, 6) + f.path('M-30-28v-46q2-38 30-38q28 2 28 38q18-14 26 2q4 18-22 32l-6 12z', BERRYC) + f.dots('M-30-28v-46q2-38 30-38q28 2 28 38v34l-4 12z', CREAM, { gap: 24, r: 4 }) + f.rect(-34, -34, 66, 32, 10, CREAM, 1) + f.line('M-12-4q0 10 14 8', BERRYC, 5);
const piping = f => f.shade(0, -2, 40, 5) + f.path('M-6-14q-40-38-36-72q22-22 58-8q14 40-8 80z', '#fdfaf4') + f.path('M-38-86q-2-22 20-24q-2-14 16-12q22 2 16 22q14 4 10 22q-30-14-62-8z', ICE) + f.line('M-30-64q20 4 40 0', BERRYC, 6) + f.path('M-8-18l18 2l-8 16q-6 2-8 0z', '#cbd5da') + f.line('M-24-48q6 18 16 28', '#e2dfde', 4);
const shaker = f => f.shade(0, -2, 34, 6) + f.rect(-30, -82, 60, 80, 18, '#dceef0') + [['#c8506b', -16, -20], ['#6fa8b8', 2, -14], ['#e8ae4a', 16, -24], ['#7e9b5b', -8, -34], ['#a58cc0', 12, -40], ['#c8506b', -18, -48], ['#e8ae4a', 0, -52], ['#6fa8b8', 16, -56], ['#7e9b5b', -10, -62], ['#c8506b', 8, -28]].map(([c, x, y]) => f.line(`M${x - 4} ${y}l8 4`, c, 6)).join('') + f.shine('M-20-72v46', 6) + f.rect(-34, -108, 68, 30, 10, BERRYC) + f.dot(-14, -99, 4, CREAM) + f.dot(0, -103, 4, CREAM) + f.dot(14, -99, 4, CREAM);
const chocPot = f => f.shade(0, -2, 52, 7) + f.tube('M36-58q34-2 24 26q-8 18-32 14', HONEY, 11) + f.path('M-42-70h82q6 50-10 66q-4 4-12 4h-38q-8 0-12-4q-16-16-10-66z', HONEY) + f.path('M-40-66q-18-10-28-8q-4 12 24 30z', HONEY) + f.oval(-1, -70, 41, 11, '#d99c3c') +
  f.path('M-36-72q6-14 36-12q34-2 36 12q-4 8-14 4q-2 22-12 20q-8-4-4-18q-14 8-24 2q-10 4-18-8z', CHOC, 1.8) + f.heart(0, -26, 13, CREAM);
const cutter = f => f.shade(0, -2, 40, 6) + f.tube('M0-78L12-48L44-46L20-28L28-2L0-18L-28-2L-20-28L-44-46L-12-48Z', '#b9c6cc', 9) + f.tube('M-10-66q10-18 20 0', BERRYC, 7);
const tray = f => f.shade(0, -2, 100, 7) + f.rect(-100, -20, 200, 18, 8, '#8b8f9c') + f.path('M-92-20l10-14h164l10 14z', '#b9c0ca') + f.line('M-78-27h150', '#6d7280', 4) + f.rect(-112, -22, 18, 14, 6, BERRYC) + f.rect(94, -22, 18, 14, 6, BERRYC);
const chefHat = f => f.shade(0, -2, 46, 6) + f.path('M-38-38q-34-2-30-34q6-24 30-18q4-30 38-30t38 30q24-6 30 18q4 32-30 34z', '#fdfaf4') + f.line('M-18-44q-4-24 4-36M18-44q4-24-4-36', '#d9d6dd', 4) + f.rect(-40, -42, 80, 40, 9, '#fdfaf4', 1) + f.heart(0, -22, 9, BERRYC);
const cakeStand = f => f.shade(0, -2, 56, 8) + f.oval(0, -10, 40, 10, '#c98fae') + f.path('M-12-12q8-20 0-34h24q-8 14 0 34z', ICE) + f.path('M-92-58q92-18 184 0q-4 12-20 10q-10 14-22 2q-14 12-28 2q-14 12-28 0q-14 12-28-2q-14 8-24-6q-18 2-34-6z', ICE) + f.oval(0, -60, 88, 9, '#f8c6d6');

const till = open => f => f.shade(0, -3, 92, 10) + (open ? f.rect(-92, -38, 184, 34, 8, '#d3a871') + f.rect(-80, -52, 46, 24, 4, '#8fc07a', 1) + f.rect(-26, -52, 46, 24, 4, '#a9d8e6', 1) + [34, 52, 70].map(x => f.oval(x, -40, 11, 11, HONEY)).join('') : '') +
  f.rect(-80, open ? -100 : -68, 160, open ? 62 : 66, 14, BLUE, 1) + f.path(`M-68 ${open ? -100 : -68}l14-54h108l14 54z`, '#5c93a3') + [-36, -12, 12, 36].map((x, i) => f.oval(x, open ? -116 : -84, 10, 9, [CREAM, BERRYC, HONEY, CREAM][i])).join('') +
  [-24, 0, 24].map(x => f.oval(x, open ? -138 : -106, 10, 8, CREAM)).join('') + f.rect(-44, open ? -190 : -158, 88, 38, 9, '#5c93a3') + f.rect(-34, open ? -182 : -150, 68, 22, 5, CREAM) + f.heart(0, open ? -171 : -139, 8, BERRYC) + (open ? '' : f.dot(0, -34, 9, HONEY));
const note = f => f.shade(0, -2, 58, 5) + f.paper(f.d.rect(-60, -62, 120, 58, 8), '#a8d39a') + f.line('M-50-52h100v38h-100z', '#6f9a62', 3, 'stroke-dasharray="6 5"') + f.oval(0, -33, 18, 18, '#f6e3c5') + f.heart(0, -33, 10, BERRYC) + f.star(-36, -33, 8, HONEY) + f.star(36, -33, 8, HONEY);
const coin = f => f.shade(0, -1, 30, 4) + f.oval(0, -30, 29, 29, '#e9bd57') + f.stitch(f.d.oval(0, -30, 21, 21), '#e9bd57') + f.path(f.d.star(0, -30, 14), '#f8d878');
const bag = f => f.shade(0, -2, 52, 7);
const bagBack = f => f.shade(0, -2, 52, 7) + f.path('M-44-92l12-12l12 12l12-12l12 12l12-12l12 12l12-12v24h-84z', '#c2935f');
const bagFront = f => f.path('M-46-82h92l4 74q0 8-10 8h-80q-10 0-10-8z', '#d3a871') + f.line('M-44-74h88', f.dark('#d3a871', .84), 3) + f.heart(0, -38, 18, CREAM) + f.stitch(f.d.heart(0, -38, 24), '#d3a871');
const boxShut = f => f.shade(0, -2, 80, 9) + f.rect(-72, -76, 144, 74, 10, '#f2b8c8') + f.stripes(f.d.rect(-72, -76, 144, 74, 10), CREAM, { gap: 30, w: 10, opacity: .7 }) + f.rect(-10, -76, 20, 74, 3, BERRYC) + f.rect(-78, -92, 156, 26, 9, '#f2b8c8', 1) + f.rect(-10, -92, 20, 26, 3, BERRYC) +
  f.path('M-2-94q-34-34-38-8q4 14 38 8zM2-94q34-34 38-8q-4 14-38 8z', BERRYC) + f.oval(0, -95, 11, 9, BERRYC);
const boxBack = f => f.shade(0, -2, 80, 9) + f.path('M-72-76l8-64h128l8 64z', '#f2b8c8') + f.rect(-50, -130, 100, 44, 8, CREAM, 1) + f.heart(0, -108, 13, BERRYC) + f.oval(0, -74, 72, 12, '#c98a9c');
const boxFront = f => f.path('M-72-74q72 18 144 0v64q0 10-10 10h-124q-10 0-10-10z', '#f2b8c8') + f.stripes('M-72-66q72 18 144 0v56q0 10-10 10h-124q-10 0-10-10z', CREAM, { gap: 30, w: 10, opacity: .7 }) + f.rect(-10, -68, 20, 68, 3, BERRYC);
const basketBack = f => f.shade(0, -2, 90, 10) + f.tube('M-66-62q4-78 66-78t66 78', '#a9714a', 11) + f.oval(0, -62, 80, 18, '#8d5c3b') +
  f.at(-30, -44, loaf.baguette(f), { r: -56, s: .7 }) + f.at(26, -40, loaf.roll(f), { s: .8, r: 14 }) + f.at(-12, -42, loaf.roll(f), { s: .75 });
const basketFront = f => f.path('M-82-62q82 24 164 0l-14 52q-4 10-16 10h-104q-12 0-16-10z', '#d3a071') + [-38, -18].map(y => f.line(`M-74 ${y}q74 18 148 0`, '#a9714a', 6)).join('') + [-48, -16, 16, 48].map(x => f.line(`M${x}-48v40`, '#e8c39a', 8)).join('') +
  f.path('M-60-54q10 30 26 26q8 18 24 2q12 4 8-22z', CREAM) + f.checks('M-60-54q10 30 26 26q8 18 24 2q12 4 8-22z', BERRYC, { size: 9 });
const punnet = f => f.shade(0, -2, 62, 8) + berry(f, -30, -42, 22) + berry(f, 30, -42, 22) + berry(f, 0, -48, 24) + berry(f, -14, -32, 20) + berry(f, 18, -32, 20) +
  f.path('M-60-46h120l-14 40q-2 6-10 6h-72q-8 0-10-6z', MINT) + f.line('M-52-32h104M-48-18h96', f.lite(MINT, .4), 6) + f.line('M-28-44l5 40M0-44v40M28-44l-5 40', f.dark(MINT, .82), 4);
const candle = lit => f => f.shade(0, -2, 26, 4) + f.oval(0, -8, 26, 8, HONEY) + f.rect(-12, -78, 24, 70, 8, '#a9d8e6') + f.line('M-12-62l24-12M-12-38l24-12M-12-16l24-12', BERRYC, 7) + f.line('M0-78v-12', '#5b3a52', 4) +
  (lit ? f.glow(0, -102, 40, '#ffd77a', .9) + f.path('M0-122q18 22 8 32q-8 7-16 0q-10-10 8-32z', '#ffb13d', 1.4) + f.path('M0-106q8 10 3 15q-3 3-6 0q-5-5 3-15z', '#fff0a0', 0) : '');
const sack = f => f.shade(0, -2, 90, 12) + f.path('M-70-120q-24 60-14 108q4 12 20 12h128q16 0 20-12q10-48-14-108z', '#e4cfa0') + f.path('M-70-120l-16-32q30 12 46-4q20 18 40 2q20 18 40-2q18 18 46 4l-16 32z', '#d8bd88') + f.line('M-68-118h136', BERRYC, 9) +
  f.oval(0, -60, 36, 36, CREAM, 1) + f.line('M0-34v-48M0-66q-18-2-20-18q18 0 20 18q2-18 20-18q-2 16-20 18M0-46q-18-2-20-18q18 0 20 18q2-18 20-18q-2 16-20 18', '#c9a15c', 5) + f.dot(-56, -24, 9, '#fdfaf4', 'opacity=".8"') + f.dot(52, -36, 6, '#fdfaf4', 'opacity=".8"');
const jarBack = f => f.shade(0, -2, 58, 8) + f.rect(-50, -122, 100, 118, 26, '#d6ecec') + [[-22, -16], [20, -18], [-2, -34], [-26, -50], [22, -52], [2, -70], [-20, -86], [20, -90]].map(([x, y], i) => f.oval(x, y - 6, 20, 17, i % 2 ? '#d99c56' : '#cf8e4c') + f.dot(x - 6, y - 10, 3.5, CHOC) + f.dot(x + 5, y - 3, 3.5, CHOC)).join('') +
  f.glass(f.d.rect(-50, -122, 100, 118, 26), { opacity: .2 }) + f.rect(-44, -146, 88, 28, 11, BERRYC, 1) + f.oval(0, -150, 15, 11, HONEY);
const menuBoard = f => f.rect(-120, -220, 240, 216, 18, WOOD) + f.rect(-102, -202, 204, 180, 10, '#4a5b58') + f.line('M-30-186q30-12 60 0', CREAM, 5) +
  [[-58, -150], [-58, -100], [-58, -52]].map(([x, y], i) => (i === 0 ? f.path(`M${x - 24} ${y + 10}q-2-28 24-28t24 28z`, '#fbf1de', 0) : i === 1 ? f.line(`M${x - 18} ${y - 14}h36l-6 28h-24zM${x + 18} ${y - 8}q16 0 6 14l-10 2`, '#fbf1de', 5) : f.line(f.d.heart(x, y, 18), ICE, 5)) +
    f.line(`M-10 ${y}h30M36 ${y}h10M62 ${y}h24`, '#cfd8d4', 5, 'stroke-dasharray="14 8"')).join('');
const sign = f => f.line('M-52-190L0-226L52-190', '#8d5c3b', 6) + f.dot(0, -226, 9, DEEP) + f.path('M-106-182q106-30 212 0v130q-20 48-106 50q-86-2-106-50z', '#f6e3c5') + f.stitch('M-90-170q90-24 180 0v114q-18 36-90 40q-72-4-90-40z', '#c39468') +
  f.at(0, -46, loaf.pretzel(f), { s: 1.5 });
const mouseHouse = out => f => f.shade(0, -2, 66, 7) + f.path('M-62-2v-56q4-60 62-62q58 2 62 62v56z', '#d3a871') + f.stitch('M-50-6v-52q4-48 50-50q46 2 50 50v52', '#d3a871') + f.path('M-36-2v-48q2-34 36-36q34 2 36 36v48z', '#4a2f42') +
  (out ? f.oval(-22, -62, 17, 17, '#b9b3b8') + f.oval(22, -62, 17, 17, '#b9b3b8') + f.dot(-22, -62, 9, ICE) + f.dot(22, -62, 9, ICE) + f.oval(0, -30, 30, 30, '#c9c4ca') + f.dot(-11, -36, 4.5, '#4a2f42') + f.dot(11, -36, 4.5, '#4a2f42') + f.dot(-9.5, -37.5, 1.5, '#fff') + f.dot(12.5, -37.5, 1.5, '#fff') + f.oval(0, -22, 6, 5, BERRYC) + f.line('M-12-20l-26-4M-12-15l-24 6M12-20l26-4M12-15l24 6', CREAM, 2) + f.path('M-14-6q14 10 28 0q-2 8-14 8t-14-8z', '#c9c4ca') + f.path('M22-4l26-20q10 10 6 22z', '#f4c64f') + f.dot(42, -10, 4, '#d9a532')
    : f.dot(-10, -34, 5, '#fdf3d6') + f.dot(10, -34, 5, '#fdf3d6') + f.path('M14-2l22-16q8 8 4 16z', '#f4c64f', 1.4));

/* ---------- food ---------- */
const doughBall = f => f.shade(0, -2, 40, 6) + f.path('M-38-6q-10-34 22-46q34-16 50 14q16 26-6 36q-6 3-16 3h-34q-12-1-16-7z', DOUGH) + f.line('M-20-34q12-12 26-6M-2-18q12-8 24 0', '#d9bd8e', 4) + f.dot(18, -36, 3, '#fdfaf4');
const sheet = f => f.shade(0, -2, 80, 6) + f.path('M-82-4q-8-22 18-28q30-14 70-8q44-8 66 10q24 14 4 24q-30 8-82 6q-58 2-76-4z', DOUGH) + f.stitch('M-64-10q64 6 130-2', DOUGH) + f.dot(-30, -26, 3, '#d9bd8e') + f.dot(24, -30, 3, '#d9bd8e') + f.dot(4, -16, 3, '#d9bd8e');
const rawCookies = f => f.shade(0, -2, 90, 7) + f.rect(-90, -20, 180, 18, 8, '#8b8f9c') + f.path('M-84-20l8-30h152l8 30z', '#b9c0ca') + [-48, 0, 48].map(x => f.path(f.d.star(x, -40, 24, 5, .56), DOUGH, { edge: 3 }) + f.dot(x, -40, 3, CHOC)).join('');
const tin = (c, fill, more) => f => f.shade(0, -2, 76, 9) + f.path('M-72-58h144l-10 52q-2 6-10 6h-104q-8 0-10-6z', c) + f.line('M-60-40h120', f.lite(c, .45), 5) + f.oval(0, -58, 74, 16, f.dark(c, .86)) + f.oval(0, -60, 62, 11, fill) + more(f);
const batter = tin('#b9c0ca', '#f7dc8a', f => f.line('M-34-60q16-9 34 0q18 8 34-2', '#e8c45c', 5) + f.dot(-14, -64, 4, '#fff3c4'));
const rawPie = tin('#c8506b', '#b03a57', f => [[-34, -62], [-10, -66], [16, -60], [38, -63], [0, -56]].map(([x, y]) => f.oval(x, y, 9, 8, '#7a4a8a')).join('') + f.line('M-48-66l60 14M-16-70l64 14M48-66l-60 14M16-70l-64 14', DOUGH, 7));
const pie = f => f.shade(0, -2, 82, 9) + f.path('M-78-48h156l-18 42q-3 6-11 6h-98q-8 0-11-6z', '#c8506b') + f.line('M-62-24h124', f.lite('#c8506b', .4), 5) + f.path('M-80-48q4-46 80-48q76 2 80 48q-20 12-40 0q-20 12-40 0q-20 12-40 0q-20 12-40 0z', CRUST2) +
  f.line('M-48-78l64 30M-14-90l66 36M48-78l-64 30M14-90l-66 36', '#f0c070', 9) + f.heart(0, -76, 14, '#f0c070') + f.shine('M-58-66q10-16 30-20', 4, .5);
const muffinTin = f => f.shade(0, -2, 90, 7) + f.rect(-92, -28, 184, 26, 10, '#8b8f9c') + [-58, 0, 58].map(x => f.path(`M${x - 26}-28l5-18h42l5 18z`, '#6fa8b8') + f.oval(x, -46, 22, 8, '#f7dc8a') + f.dot(x - 4, -49, 3, '#fff3c4')).join('');
const muffin = f => f.shade(0, -2, 42, 6) + f.path('M-34-44h68l-10 40q-2 4-8 4h-32q-6 0-8-4z', '#a97048') + f.line('M-20-42l5 40M0-42v40M20-42l-5 40', '#8d5c3b', 3) + f.path('M-44-42q-10-28 16-32q4-22 30-18q28-2 30 20q24 6 12 30q-44 12-88 0z', '#d99c56') + [[-20, -60], [2, -74], [20, -58], [-2, -52], [30, -48]].map(([x, y]) => f.oval(x, y, 7, 6, '#5f6fae')).join('');
const macarons = f => f.shade(0, -2, 44, 6) + [['#f2a7c0', -2], ['#a8d39a', -36], ['#c9b0e0', -70]].map(([c, y], i) => f.path(`M${-36 + i * 4} ${y - 18}q2-18 ${36 - i * 4} -18t${36 - i * 4} 18z`, c) + f.rect(-32 + i * 4, y - 20, 64 - i * 8, 10, 5, CREAM) + f.path(`M${-36 + i * 4} ${y - 10}h${72 - i * 8}q-2 10-${36 - i * 4} 10t-${36 - i * 4}-10z`, c)).join('');
const cocoaMug = f => f.shade(0, -2, 38, 6) + mug(f);
const shake = f => f.shade(0, -2, 34, 6) + f.tube('M8-96l22-42', '#6fa8b8', 9) + f.path('M-32-92h64l-10 86q-2 6-8 6h-28q-6 0-8-6z', '#f4a9bd') + f.glass('M-32-92h64l-10 86q-2 6-8 6h-28q-6 0-8-6z', { opacity: .18 }) + f.path('M-34-92q-4-20 18-18q4-18 26-12q20-2 16 14q14 4 8 16z', '#fdfaf4') + berry(f, 4, -110, 13) + f.heart(0, -46, 13, CREAM);
const birthday = lit => f => cake('iced')(f) + [-44, -15, 15, 44].map((x, i) => f.rect(x - 5, -142 + (i % 3 ? 0 : 6), 10, 46, 4, ['#a9d8e6', '#e8ae4a', '#a8d39a', '#c9b0e0'][i]) + (lit ? f.glow(x, -154 + (i % 3 ? 0 : 6), 24, '#ffd77a', .9) + f.path(`M${x} ${-166 + (i % 3 ? 0 : 6)}q11 14 5 20q-5 4-10 0q-6-6 5-20z`, '#ffb13d', 1.2) : f.line(`M${x} ${-142 + (i % 3 ? 0 : 6)}v-7`, '#5b3a52', 3))).join('');

const F = ['food', 'sweet', 'baking', 'frostable'];
export default [
  item('bakery_case', 'Cake case', [488, 356], caseBack, ['furniture', 'container'], { fixed: true, container: { slots: [[-160, -232], [-58, -232], [58, -232], [160, -232], [-160, -132], [-58, -132], [58, -132], [160, -132]], accepts: ['food', 'drink', 'dish'] }, surface: [[-210, 210, -354]] }, { layers: { front: caseFront } }),
  item('bakery_oven', 'Brick oven', [400, 540], { base: oven(false), on: oven(true) }, ['furniture', 'cooking', 'hot'], { fixed: true, cook: 'bake', surface: [[-90, 90, -122]], toggle: { on: 'on', light: [0, -180, 300, '#ff9a3d'] }, emits: 'warm' }),
  item('bakery_counter', 'Shop counter', [576, 232], counter, ['furniture', 'shop'], { fixed: true, surface: [[-270, 270, -228]] }),
  item('bread_rack', 'Bread shelves', [448, 458], rack, ['furniture'], { fixed: true, surface: [[-180, 180, -290], [-180, 180, -160], [-180, 180, -34]] }),
  item('cafe_table', 'Cafe table', [252, 214], cafeTable, ['furniture'], { fixed: true, surface: [[-106, 106, -200]] }),
  item('cafe_chair', 'Cafe chair', [120, 298], cafeChair, ['furniture'], { fixed: true, seat: [{ x: 0, y: -132, pose: 'sit' }] }),
  item('cocoa_machine', 'Cocoa machine', [236, 288], cocoaMachine, ['furniture', 'machine', 'hot'], { fixed: true, source: { gives: 'cocoa_mug', max: 6 }, tap: { sound: 'pour', effect: 'steam' } }),
  item('stand_mixer', 'Mixer', [196, 244], { base: mixerArt(false), on: mixerArt(true) }, ['machine', 'cooking'], { cook: 'mix', container: { slots: [[-62, -92], [-20, -92]], accepts: ['food', 'baking', 'drink'] }, toggle: { on: 'on' }, weight: 'heavy', tap: { sound: 'whisk' } }),
  item('menu_board', 'Menu board', [244, 224], menuBoard, ['decoration', 'wall'], { fixed: true, tap: { sound: 'wood', effect: 'sparkle' } }),
  item('pretzel_sign', 'Pretzel sign', [220, 238], sign, ['decoration', 'hanging'], { fixed: true, tap: { sound: 'chime', effect: 'sparkle' } }),
  item('mouse_house', 'Mouse door', [130, 124], { base: mouseHouse(false), out: mouseHouse(true) }, ['decoration', 'animal'], { fixed: true, toggle: { on: 'out' }, tap: { sound: 'squeak' } }),

  item('rolling_pin', 'Rolling pin', [184, 44], rollingPin, ['tool', 'baking'], { wear: 'hand', weight: 'light', tap: { sound: 'wood' } }),
  item('whisk', 'Whisk', [164, 58], whisk, ['tool', 'baking', 'spoon'], { wear: 'hand', weight: 'light', tap: { sound: 'whisk' } }),
  item('oven_mitt', 'Oven mitt', [96, 124], mitt, ['tool', 'fabric', 'soft'], { wear: 'hand', weight: 'light' }),
  item('piping_bag', 'Icing bag', [92, 126], piping, ['tool', 'baking', 'sweet'], { wear: 'hand', weight: 'light', tap: { sound: 'pop' } }),
  item('sprinkle_shaker', 'Sprinkles', [72, 112], shaker, ['tool', 'baking', 'sweet'], { wear: 'hand', weight: 'light', tap: { sound: 'rustle', effect: 'confetti' } }),
  item('chocolate_pot', 'Chocolate pot', [144, 96], chocPot, ['dish', 'pourable', 'sweet'], { wear: 'hand', tap: { sound: 'pour' } }),
  item('cookie_cutter', 'Star cutter', [100, 90], cutter, ['tool', 'baking'], { wear: 'hand', weight: 'light', tap: { sound: 'ting' } }),
  item('baking_tray', 'Baking tray', [228, 40], tray, ['tool', 'baking', 'dish'], { surface: [[-80, 80, -28]], tap: { sound: 'metal' } }),
  item('chef_hat', 'Baker hat', [140, 122], chefHat, ['clothing', 'wearable', 'fabric'], { wear: 'hat', weight: 'light' }),
  item('cake_stand', 'Cake stand', [190, 72], cakeStand, ['dish'], { surface: [[-60, 60, -62]], tap: { sound: 'china' } }),
  item('bakery_till', 'Till', [190, 194], { base: till(false), open: till(true) }, ['machine', 'shop', 'money_till'], { toggle: { on: 'open' }, weight: 'heavy', tap: { sound: 'bell' } }),
  item('play_note', 'Play money', [124, 66], note, ['money', 'paper'], { wear: 'hand', weight: 'light', tap: { sound: 'paper' } }),
  item('play_coin', 'Toy coin', [62, 62], coin, ['money', 'round'], { wear: 'hand', weight: 'light', tap: { sound: 'ting', effect: 'sparkle' } }),
  item('paper_bag', 'Paper bag', [104, 108], bagBack, ['container', 'paper', 'shop'], { container: { slots: [[-20, -58], [20, -58]], accepts: ['food'] }, wear: 'hand', weight: 'light', tap: { sound: 'rustle' } }, { layers: { front: bagFront } }),
  item('cake_box', 'Cake box', [160, 150], { base: boxShut, open: boxBack }, ['container', 'gift'], { container: { slots: [[0, -52]], accepts: ['food'], opens: true } }, { layers: { front: { open: boxFront } } }),
  item('bread_basket', 'Bread basket', [172, 150], basketBack, ['container'], { source: { gives: 'bread_roll', max: 6 }, wear: 'hand', tap: { sound: 'rustle' } }, { layers: { front: basketFront } }),
  item('strawberry_punnet', 'Strawberry box', [126, 100], punnet, ['container', 'fruit'], { source: { gives: 'strawberry', max: 6 } }),
  item('party_candle', 'Candle', [80, 126], { base: candle(false), lit: candle(true) }, ['light', 'party', 'candle'], { toggle: { on: 'lit', light: [0, -100, 150, '#ffd27a'] }, wear: 'hand', weight: 'light' }, { pad: 40 }),
  item('flour_sack', 'Flour sack', [180, 160], sack, ['baking', 'soft'], { source: { gives: 'dough_ball', max: 5 }, weight: 'heavy', tap: { sound: 'cloth', effect: 'snow' } }),
  item('cookie_jar', 'Cookie jar', [108, 164], jarBack, ['container', 'sweet'], { source: { gives: 'star_cookie', max: 5 }, tap: { sound: 'glass' } }),

  item('dough_ball', 'Dough ball', [82, 62], doughBall, ['food', 'baking', 'soft', 'dough_ball'], food(1)),
  item('dough_sheet', 'Rolled dough', [172, 46], sheet, ['baking', 'soft'], { weight: 'light' }),
  item('cookie_tray', 'Cookies to bake', [188, 66], rawCookies, ['baking', 'dish'], { weight: 'light' }),
  item('cake_batter', 'Cake tin', [150, 78], batter, ['baking'], { weight: 'light' }),
  item('raw_pie', 'Pie to bake', [150, 80], rawPie, ['baking'], { weight: 'light' }),
  item('berry_pie', 'Berry pie', [164, 100], pie, ['food', 'baking', 'sweet'], food(3)),
  item('muffin_tin', 'Muffin tin', [186, 58], muffinTin, ['baking'], { weight: 'light' }),
  item('berry_muffin', 'Muffin', [96, 96], muffin, ['food', 'baking', 'sweet'], food(2)),
  item('sponge_cake', 'Sponge cake', [176, 132], frosted(cake), F, food(3), { pad: 40 }),
  item('cupcake', 'Cupcake', [86, 104], frosted(cupcake), F, food(2), { pad: 30 }),
  item('donut', 'Donut', [100, 66], frosted(donut), F, food(2), { pad: 30 }),
  item('star_cookie', 'Star cookie', [90, 84], frosted(starCookie), F, food(2)),
  item('birthday_cake', 'Birthday cake', [176, 172], { base: birthday(false), lit: birthday(true) }, ['food', 'sweet', 'party'], { toggle: { on: 'lit', light: [0, -150, 180, '#ffd27a'] } }, { pad: 40 }),
  item('bread_roll', 'Bread roll', [94, 56], loaf.roll, ['food', 'baking'], food(2)),
  item('baguette', 'Long loaf', [200, 56], loaf.baguette, ['food', 'baking'], { food: { bites: 3 }, wear: 'hand' }),
  item('braided_loaf', 'Plaited loaf', [162, 66], loaf.braid, ['food', 'baking'], food(3)),
  item('bakery_pretzel', 'Pretzel', [116, 94], loaf.pretzel, ['food', 'baking'], food(3)),
  item('croissant', 'Croissant', [136, 68], loaf.croissant, ['food', 'baking'], food(3)),
  item('cinnamon_bun', 'Cinnamon bun', [100, 60], loaf.cinnamon, ['food', 'baking', 'sweet'], food(2)),
  item('eclair', 'Eclair', [126, 50], loaf.eclair, ['food', 'baking', 'sweet'], food(3)),
  item('macarons', 'Macarons', [78, 110], macarons, ['food', 'sweet'], food(3)),
  item('strawberry', 'Strawberry', [60, 66], f => f.shade(0, -2, 24, 5) + berry(f, 0, -2, 28), ['food', 'fruit', 'sweet'], food(1)),
  item('cocoa_mug', 'Cocoa', [96, 76], cocoaMug, ['drink', 'cup', 'dish', 'hot'], { drink: true, weight: 'light' }),
  item('pink_shake', 'Strawberry shake', [80, 144], shake, ['drink', 'sweet', 'cup'], { drink: true, weight: 'light' }),
];
