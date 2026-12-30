// Treats, toys, books and cozy things.
import { INK, RED, PINE, PINE2, GOLD, CREAM, WOOD, WOODD, face, bow, cane, cookieStar } from './art.mjs';

const item = (id, name, size, art, tags, parts = {}, more = {}) => ({ id, name, size, art: typeof art === 'function' ? { base: art } : art, tags: ['christmas', ...tags], parts, ...more });
const food = bites => ({ food: { bites }, weight: 'light' });
const BITE = '#00000000';

/* ---------- cookies and gingerbread ---------- */
const starCookie = f => cookieStar(f, 0, -34, 36);
const starBitten = f => f.path('M0-70l11 20 4 16 20 4-16 14 6 22-22-10-22 12 3-24-18-18 24-4z', '#d39a5b') + f.stitch('M-18-32l16-16 6 14 10 8', '#fdfaf4', 1);
const treeCookie = f => f.path('M0-80l26 32h-12l26 30h-28v18h-24v-18h-28l26-30h-12z', '#d39a5b') + f.line('M-12-48q12 8 24 0M-22-22q22 10 44 0', '#fdfaf4', 5) + [[-2, -62, RED], [-8, -34, GOLD], [12, -28, RED]].map(([x, y, c]) => f.dot(x, y, 5, c)).join('');
const treeBitten = f => f.path('M-4-52l-20 34 0 0h14v18h24v-18h28l-18-22-8 6-6-14-10 6z', '#d39a5b') + f.line('M-20-22q20 10 42 0', '#fdfaf4', 5) + f.dot(-6, -30, 5, GOLD);
const man = (f, head = true) => f.path('M-12-60q-24-4-24 6q0 10 22 10l-4 16-12 22q-2 8 10 8l20-20 20 20q12 0 10-8l-12-22-4-16q22 0 22-10q0-10-24-6z', '#c98a4e') +
  (head ? f.oval(0, -74, 22, 21, '#c98a4e') + face(f, 0, -75, 20) : '') + f.button(0, -46, 5, RED) + f.button(0, -32, 5, PINE) + f.line('M-32-52q3 6 8 0M24-52q5 6 8 0M-22-8q5 4 10-2M12-10q5 6 10 2', '#fdfaf4', 3.5);
const dough = f => f.path('M-48-6q-10-22 14-30q8-20 34-16q28-10 40 14q22 10 8 32q-6 6-18 6h-60q-14 0-18-6z', '#d9ae78') + f.star(0, -30, 13, '#c98a4e') + f.line('M-26-36q10-9 22-4', '#efd1a0', 4);
const plate = f => f.shade(0, -2, 92, 9) + f.oval(0, -16, 84, 16, '#fdfaf4') + f.line(f.d.oval(0, -17, 68, 10), RED, 4) + cookieStar(f, -38, -34, 24) + f.at(34, -16, treeCookie(f), { s: .62 }) + f.oval(0, -28, 24, 17, '#d39a5b') + [[-9, -32], [6, -34], [2, -22], [13, -25]].map(([x, y]) => f.dot(x, y, 4, '#6a4638')).join('');

const gingerHouse = on => f => {
  const c = '#c58250', win = x => f.rect(x, -96, 40, 40, 9, on ? '#ffe29a' : '#8a5a44') + f.line(`M${x + 20}-96v40M${x} -76h40`, '#fdfaf4', 4);
  return (on ? f.glow(0, -80, 140, '#ffd77a', .75) : '') + f.shade(0, -2, 130, 11) + f.rect(-102, -124, 204, 124, 12, c, 1) + f.path('M-102-120L0-204 102-120z', c) +
    f.rect(48, -200, 28, 52, 6, '#a96d40') + f.snow(44, -200, 38, 9) +
    f.tube('M-116-112L0-206 116-112', '#a8613c', 22) + f.line('M-118-108q10 16 20-2q12 18 22-18q10 14 22-18q10 14 22-19q10 16 22-18q10 12 20-12q10 20 22 12q10 20 22 18q10 20 22 17q10 20 22 18q8 14 20 2', '#fdfaf4', 9) +
    win(-84) + win(44) + f.path('M-28 0v-58q0-28 28-28t28 28V0z', '#8a5a44') + f.line('M-28-2v-56q0-28 28-28t28 28v56', '#fdfaf4', 6) + f.dot(14, -36, 5, GOLD) + f.line('M-100-6h58M42-6h58', '#fdfaf4', 8) + f.heart(0, -148, 15, RED);
};
const gumdrop = c => f => f.path('M-23-2q-4-42 23-42t23 42q-23 6-46 0z', c) + [[-10, -28], [6, -34], [11, -16], [-6, -12], [-14, -10]].map(([x, y]) => f.dot(x, y, 2.4, '#fff', 'opacity=".85"')).join('');
const peppermint = f => {
  let s = f.oval(0, -27, 27, 27, '#fdfaf4');
  for (let i = 0; i < 6; i++) { const a = i * 1.047, b = a + .5; s += f.flat(`M0-27L${25 * Math.cos(a)} ${-27 + 25 * Math.sin(a)}A25 25 0 0 1 ${25 * Math.cos(b)} ${-27 + 25 * Math.sin(b)}z`, RED); }
  return s + f.oval(0, -27, 8, 8, '#fdfaf4', { edge: 1 }) + f.line('M-17-36q4-8 12-10', '#fff', 4, 'opacity=".7"');
};

/* ---------- drinks ---------- */
const milk = f => f.shade(0, -2, 34, 6) + f.path('M-27-86h54l-6 78q-2 8-10 8h-22q-8 0-10-8z', '#d9ecef') + f.path('M-22-68q22 8 44 0l-5 60q-2 6-8 6h-18q-6 0-8-6z', '#fffaf0') + f.line('M-16-78l4 62', '#fff', 5, 'opacity=".8"') + f.line('M-27-86h54', '#9fc3c6', 4);
const cocoaPot = f => f.shade(0, -2, 62, 8) + f.tube('M36-88q36-4 32 26q-4 28-32 30', '#8d5c3b', 13) + f.path('M-38-82q-18-4-30-24l16-4q8 12 20 14z', RED) + f.path('M-40-96h80q10 56-2 82q-4 14-22 14h-32q-18 0-22-14q-12-26-2-82z', RED) +
  f.rect(-44, -110, 88, 18, 8, f.lite(RED, .12)) + f.oval(0, -118, 11, 10, GOLD) + f.line('M-36-30q36 10 72 0', CREAM, 8) + f.star(0, -62, 18, CREAM) + f.line('M-28-82q2-8 10-10', '#fff', 5, 'opacity=".6"');
const mug = fill => f => f.shade(0, -2, 44, 6) + f.tube('M30-56q30-2 24 20q-6 16-28 12', PINE, 10) + f.path('M-34-66h68v46q-2 20-22 20h-24q-20 0-22-20z', PINE2) + f.line('M-34-30q34 12 68 0', CREAM, 8) + f.star(0, -46, 12, CREAM) +
  f.oval(0, -66, 34, 8, '#a8c2a4') + f.oval(0, -66, 27, 5, fill ? '#7a4a34' : '#4a6a52', { edge: 0 }) +
  (fill === 'marsh' ? f.rect(-22, -80, 18, 15, 6, '#fffaf0') + f.rect(-1, -76, 18, 13, 5, '#ffe4ea') + f.rect(10, -82, 15, 14, 5, '#fffaf0') : '') +
  (fill ? f.line('M-8-86q-9-9 0-17M12-88q9-9 0-18', '#fdfaf4', 4, 'opacity=".75"') : '');
const marshJar = f => f.shade(0, -2, 46, 7) + f.path('M-38-78q-6 6-6 14v48q0 16 18 16h52q18 0 18-16v-48q0-8-6-14z', '#d6ecec', 0) + [[-20, -18], [6, -14], [24, -24], [-8, -36], [16, -44], [-24, -48], [2, -58]].map(([x, y], i) => f.rect(x - 11, y - 9, 22, 19, 8, i % 3 ? '#fffaf0' : '#ffe0e8')).join('') +
  f.glass('M-38-78q-6 6-6 14v48q0 16 18 16h52q18 0 18-16v-48q0-8-6-14z', { opacity: .18 }) + f.rect(-38, -98, 76, 22, 9, RED, 1) + bow(f, 0, -76, .5, GOLD);
const marshmallow = f => f.rect(-24, -40, 48, 40, 17, '#fffaf0') + f.oval(0, -36, 22, 7, '#ffeef1') + face(f, 0, -18, 17);

/* ---------- toys ---------- */
const wheel = (f, x, r = 20) => f.oval(x, -r, r, r, '#4a3f52') + f.oval(x, -r, r * .5, r * .5, GOLD);
const engine = f => f.shade(0, -2, 100, 8) + f.rect(-84, -52, 170, 26, 11, '#4a3f52') + f.rect(-76, -132, 70, 86, 12, RED, 1) + f.rect(-86, -144, 90, 20, 9, f.dark(RED, .85)) + f.rect(-60, -114, 40, 34, 10, '#cfe9ee') +
  f.rect(-10, -100, 80, 54, 26, PINE2, 1) + f.rect(38, -134, 22, 38, 7, '#4a3f52') + f.rect(32, -146, 34, 17, 7, GOLD) + f.oval(20, -102, 13, 11, GOLD) + f.oval(68, -73, 20, 26, '#fbf1de') + face(f, 68, -75, 19) +
  f.path('M76-42l22 24h-40z', GOLD) + wheel(f, -54, 26) + wheel(f, 4) + wheel(f, 50);
const cartBody = f => f.rect(-72, -86, 144, 56, 10, '#e8ae4a', 1) + f.line('M-36-82v48M0-82v48M36-82v48', '#c98f34', 4) + f.rect(-78, -92, 156, 16, 7, RED);
const carriage = {
  base: f => f.shade(0, -2, 88, 8) + f.rect(-70, -98, 140, 20, 6, '#8d5c3b') + f.tube('M-84-32h168', '#4a3f52', 9) + cartBody(f) + wheel(f, -44) + wheel(f, 44),
  front: f => cartBody(f) + wheel(f, -44) + wheel(f, 44),
};
const caboose = f => f.shade(0, -2, 84, 8) + f.tube('M-78-32h156', '#4a3f52', 9) + f.rect(-62, -106, 124, 78, 12, RED, 1) + f.rect(-74, -118, 148, 20, 9, f.dark(RED, .85)) + f.rect(-30, -140, 60, 28, 9, PINE) + f.oval(0, -126, 9, 9, '#ffe29a') +
  [-38, 14].map(x => f.rect(x, -88, 26, 30, 7, '#cfe9ee') + f.line(`M${x + 13}-88v30`, CREAM, 3)).join('') + f.line('M-58-44h116', GOLD, 6) + wheel(f, -40) + wheel(f, 40);
const musicBox = open => f => {
  const c = '#8a6fa8';
  let s = f.shade(0, -2, 72, 8);
  if (open) s += f.at(0, -72, f.path('M-56 0v-52q56-22 112 0V0z', f.lite(c, .2)) + f.oval(0, -28, 36, 24, '#dce9f2') + f.heart(0, -30, 10, RED)) + f.glow(0, -96, 66, '#ffe9a8', .7) +
    f.path('M0-138l20 30h-9l20 26h-62l20-26h-9z', PINE2) + f.rect(-6, -84, 12, 14, 3, WOODD) + f.star(0, -142, 11, GOLD) + [[-7, -108], [9, -96], [-12, -90]].map(([x, y]) => f.dot(x, y, 4, RED)).join('');
  s += f.rect(-56, -70, 112, 60, 10, c, 1) + f.rect(-62, -20, 124, 16, 7, GOLD) + f.heart(0, -42, 13, CREAM) + f.tube('M56-44h16v-12', GOLD, 7) + f.oval(72, -60, 7, 7, RED);
  if (!open) s += f.path('M-60-72q60-40 120 0z', f.lite(c, .14)) + f.rect(-62, -78, 124, 14, 7, GOLD) + f.star(0, -90, 12, CREAM);
  return s;
};
const tinyTree = (f, x, y, s) => f.at(x, y, f.path('M0-52l18 24h-8l18 24h-56l18-24h-8z', PINE2) + f.rect(-5, -4, 10, 10, 3, WOODD), { s });
const globe = (inside) => f => {
  const ball = f.d.oval(0, -90, 54, 54);
  let s = f.shade(0, -2, 62, 8) + f.oval(0, -90, 54, 54, '#cfe7f2') + f.clip(ball, f.flat(f.d.oval(0, -38, 66, 24), '#fdfaf4'));
  if (inside === 'reindeer') s += tinyTree(f, -30, -52, .7) + f.tube('M-2-68v16M10-68v16M22-68v16M30-68v16', '#8a5a44', 6) + f.oval(13, -72, 23, 13, '#b57c52') + f.oval(32, -92, 14, 14, '#b57c52') + f.line('M28-104q-6-14-14-14M26-110l0-10M38-104q6-14 12-12M42-112l2-9', '#8d5c3b', 4) + face(f, 32, -92, 13, { mouth: false }) + f.dot(40, -85, 5, RED) + f.line('M0-118q14 4 4 8', GOLD, 3);
  else s += tinyTree(f, 20, -52, .95) + f.oval(-16, -60, 17, 15, '#fdfaf4') + f.oval(-16, -84, 12, 12, '#fdfaf4') + face(f, -16, -84, 12) + f.path('M-28-92q12-22 24 0z', RED, 1.2) + f.dot(-16, -104, 4, '#fff');
  const flakes = inside === 'flurry' || inside === 'reindeer' ? [[-36, -108, 8], [-16, -128, 6], [12, -134, 8], [36, -112, 6], [44, -84, 5], [-44, -80, 5], [2, -112, 7], [-28, -92, 4], [20, -64, 5], [-4, -56, 4]] : [[-30, -116, 5], [26, -122, 4], [40, -84, 3.5]];
  return s + flakes.map(([x, y, r]) => f.flake(x, y, r)).join('') + f.glass(ball, { opacity: .14 }) + f.path('M-52-42h104l10 30q2 12-10 12h-104q-12 0-10-12z', RED) + f.line('M-52-22h104', GOLD, 7) + f.star(0, -12, 9, CREAM);
};
const nutcracker = mouthOpen => f => f.shade(0, -2, 48, 7) + f.tube('M-13-46v34M13-46v34', INK, 17) + f.rect(-28, -16, 26, 16, 6, '#3d2b38') + f.rect(2, -16, 26, 16, 6, '#3d2b38') + f.rect(-30, -106, 60, 66, 14, RED, 1) + f.rect(-30, -56, 60, 12, 5, GOLD) + [-92, -76].map(y => f.button(0, y, 6, GOLD)).join('') +
  f.tube('M-32-98l-10 40', RED, 14) + f.tube('M32-98l10 40', RED, 14) + f.oval(-43, -52, 9, 9, '#f8c59a') + f.oval(43, -52, 9, 9, '#f8c59a') + f.rect(-24, -146, 48, 42, 12, '#f8c59a') +
  (mouthOpen ? f.flat(f.d.rect(-12, -120, 24, 18, 6), '#8e3348') + f.rect(-10, -106, 20, 10, 4, '#fdfaf4') : f.rect(-12, -119, 24, 9, 4, '#fdfaf4') + f.line('M-7-115h14', INK, 1.6)) +
  face(f, 0, -134, 20, { mouth: false }) + f.path('M-22-122q11-8 22 0q11-8 22 0q-10 12-22 3q-12 9-22-3z', '#6a4638', 1.4) +
  f.rect(-28, -194, 56, 46, 10, '#3d4a78', 1) + f.rect(-32, -154, 64, 12, 5, GOLD) + f.star(0, -172, 11, GOLD) + f.lobe(0, -196, 12, 10, '#fdfaf4');
const rockingHorse = f => {
  const c = '#e9c08a';
  return f.shade(0, -2, 100, 9) + f.tube('M-104-36q104 52 208 0', RED, 14) + f.tube('M-52-70l-18 48M-28-68l-6 54M28-68l8 54M50-70l20 48', '#d9a86c', 13) +
    f.path('M-62-108q56-16 108 0q14 28-6 44h-90q-22-14-12-44z', c) + f.path('M22-100q4-48 26-60l30 18q-4 36-32 52z', c) + f.oval(74, -148, 30, 20, c) + f.path('M48-162l4-24 16 18z', c) + face(f, 68, -152, 20, { mouth: false }) + f.line('M84-138q8 4 12-3', INK, 2.6) +
    f.lobe(46, -160, 11, 15, '#8a5a44') + f.lobe(34, -142, 12, 15, '#8a5a44', 30) + f.lobe(26, -120, 11, 14, '#8a5a44', 60) + f.lobe(-70, -96, 13, 19, '#8a5a44') + f.lobe(-78, -74, 9, 14, '#8a5a44') +
    f.path('M-26-116q22-8 44 0l4 36q-26 10-52 0z', PINE) + f.line('M-28-90q26 8 50 0', GOLD, 5) + f.line('M62-134q-20 22-40 24', RED, 5);
};
const drum = f => {
  const body = 'M-52-70h104v54q-52 26-104 0z';
  return f.shade(0, -2, 66, 9) + f.path(body, PINE) + f.clip(body, f.line('M-52-64l18 56 18-56 16 60 16-60 18 56 18-56', GOLD, 5)) + f.line('M-52-16q52 26 104 0', RED, 10) + f.oval(0, -70, 54, 15, '#f6e7cf', 1) + f.line(f.d.oval(0, -70, 54, 15), RED, 8) +
    f.tube('M-44-104l52 34M44-106l-46 34', WOOD, 8) + f.oval(-46, -106, 9, 9, CREAM) + f.oval(46, -108, 9, 9, CREAM);
};

/* ---------- books and cozy ---------- */
const cover = (c, art) => f => f.shade(0, -2, 62, 6) + f.rect(-52, -92, 104, 92, 10, c, 1) + f.rect(-52, -92, 18, 92, 7, f.dark(c, .82)) + art(f);
const pages = (f, c, left, right) => f.shade(0, -2, 90, 6) + f.path('M-86-76q40-18 86 2q46-20 86-2v70q-46-14-86 6q-40-20-86-6z', c) + f.path('M-78-76q38-14 76 4v62q-38-16-76-6z', '#fbf6ea', 1.4) + f.path('M78-76q-38-14-76 4v62q38-16 76-6z', '#fbf6ea', 1.4) + left(f) + right(f);
const storyShut = cover('#48578c', f => f.star(10, -58, 18, GOLD, { points: 4, inner: .4 }) + f.path('M-18-22l28-18 28 18z', GOLD) + f.line('M-10-22v12M30-22v12', GOLD, 5));
const storyOpen = f => pages(f, '#48578c', g => g.flat(g.d.rect(-70, -70, 60, 52, 8), '#39356b') + g.star(-40, -54, 11, '#ffe9a8', { points: 4, inner: .4 }) + g.flat('M-70-28q30-16 60 0v10h-60z', '#7e9b5b'),
  g => g.path('M14-30l28-30 28 30z', WOOD) + g.rect(20, -30, 44, 18, 3, '#8d5c3b') + g.oval(42, -22, 13, 6, '#fdf6e8') + g.glow(42, -24, 18, '#ffe9a8', .8) + g.oval(34, -24, 5, 5, '#e6ae85'));
const carolShut = cover(RED, f => f.dot(2, -34, 11, CREAM) + f.line('M11-34v-34q14 2 16 14', CREAM, 6) + f.star(32, -24, 9, GOLD));
const carolOpen = f => {
  const notes = (g, x0) => [-60, -44, -28].map(y => g.line(`M${x0} ${y}h56`, '#c9b8a0', 2.4)).join('') + [[8, -46], [24, -56], [40, -36]].map(([x, y]) => g.dot(x0 + x, y, 6.5, INK) + g.line(`M${x0 + x + 5} ${y}v-17`, INK, 2.6)).join('');
  return pages(f, RED, g => notes(g, -68), g => notes(g, 12));
};
const quilt = f => {
  const cols = [RED, CREAM, PINE2, GOLD, '#6fa8b8'];
  const top = 'M-80-78q80-10 160 0q10 2 11 12l6 52q0 8-10 8q-18-10-36 0q-18-10-36 0q-18-10-36 0q-18-10-36 0q-18-10-36 0q-10 0-9-8l8-52q2-10 12-12z';
  let patches = '';
  for (let r = 0; r < 3; r++) for (let i = -4; i < 4; i++) patches += f.flat(f.d.rect(i * 32, -88 + r * 30, 32, 30, 0), cols[(i + 9 + r * 2) % 5]) + f.stitch(f.d.rect(i * 32 + 3, -85 + r * 30, 26, 24, 4), cols[(i + 9 + r * 2) % 5]);
  return f.shade(0, -2, 100, 9) + f.path(top, CREAM) + f.clip(top, patches) + f.line(top, PINE, 7) + f.path('M-84-80q84-14 168 0q8 4 4 16q-88-14-176 0q-4-12 4-16z', PINE2) + f.stitch('M-76-74q76-10 152 0', PINE2);
};
const cushion = f => f.shade(0, -2, 76, 9) + f.path('M-66-92q66 14 132 0q10-2 8 10q-12 34 0 66q4 14-10 12q-64-14-128 0q-14 2-10-12q12-32 0-66q-2-12 8-10z', RED) + f.stitch('M-56-78q56 10 112 0q-8 28 0 52q-56-10-112 0q8-24 0-52z', RED) +
  f.star(0, -48, 24, CREAM) + [[-66, -88], [66, -88], [-66, -10], [66, -10]].map(([x, y]) => f.lobe(x, y, 9, 9, GOLD)).join('');

export default [
  item('cookie_plate', 'Cookie plate', [176, 76], plate, ['food', 'sweet', 'dish'], { source: { gives: 'xmas_star_cookie', max: 6 }, tap: { sound: 'clink' } }),
  item('xmas_star_cookie', 'Star cookie', [76, 72], { base: starCookie, bitten: starBitten }, ['food', 'sweet', 'baking', 'cookie'], food(2)),
  item('tree_cookie', 'Tree cookie', [84, 82], { base: treeCookie, bitten: treeBitten }, ['food', 'sweet', 'baking', 'cookie'], food(2)),
  item('gingerbread_man', 'Gingerbread person', [78, 96], { base: f => man(f), bitten: f => man(f, false) }, ['food', 'sweet', 'baking', 'cookie'], food(2)),
  item('gingerbread_dough', 'Gingerbread dough', [100, 56], dough, ['food', 'baking', 'soft'], food(1)),
  item('gingerbread_house', 'Gingerbread house', [252, 214], { base: gingerHouse(false), on: gingerHouse(true) }, ['decoration', 'baking', 'sweet', 'container'],
    { container: { slots: [[-48, -132], [48, -132], [-86, -108], [86, -108], [0, -184], [-60, -6], [60, -6]], accepts: ['topping'] }, toggle: { on: 'on', light: [0, -80, 200, '#ffd27a'] }, tap: { sound: 'chime' } }),
  item('gumdrop', 'Gumdrop', [50, 46], gumdrop('#7e9b5b'), ['food', 'sweet', 'topping'], food(1)),
  item('gumdrop_red', 'Red gumdrop', [50, 46], gumdrop('#c8506b'), ['food', 'sweet', 'topping'], food(1)),
  item('peppermint', 'Peppermint', [58, 58], peppermint, ['food', 'sweet', 'topping', 'round'], food(1)),
  item('candy_cane', 'Candy cane', [56, 98], f => f.at(6, 2, cane(f)), ['food', 'sweet', 'topping'], { ...food(3), wear: 'hand' }),

  item('christmas_milk', 'Glass of milk', [56, 90], milk, ['drink', 'dish'], { drink: true, weight: 'light' }),
  item('cocoa_pot', 'Cocoa pot', [140, 130], cocoaPot, ['cocoa', 'pourable', 'dish', 'hot'], { emits: 'warm', tap: { sound: 'pour', effect: 'steam' } }),
  item('xmas_mug', 'Christmas mug', [96, 74], { base: mug(''), cocoa: mug('cocoa'), marsh: mug('marsh') }, ['cup', 'dish', 'drink'], { drink: true, weight: 'light' }, { pad: 120 }),
  item('marshmallow_jar', 'Marshmallow jar', [92, 100], marshJar, ['food', 'sweet', 'container'], { source: { gives: 'christmas_marshmallow', max: 8 }, tap: { sound: 'clink' } }),
  item('christmas_marshmallow', 'Marshmallow', [50, 42], marshmallow, ['food', 'sweet', 'soft', 'marshmallow'], food(1)),

  item('toy_engine', 'Toy engine', [190, 148], engine, ['toy', 'vehicle'], { tap: { sound: 'toot', effect: 'steam' } }),
  item('toy_carriage', 'Toy wagon', [176, 100], carriage.base, ['toy', 'vehicle', 'container'],
    { container: { slots: [[-36, -66], [34, -66]], accepts: ['toy', 'food', 'sweet', 'gift', 'ornament'] }, surface: [[-60, 60, -90]], tap: { sound: 'click' } }, { layers: { front: carriage.front } }),
  item('toy_caboose', 'Toy caboose', [160, 140], caboose, ['toy', 'vehicle'], { tap: { sound: 'whistle', effect: 'notes' } }),
  item('christmas_music_box', 'Music box', [150, 108], { base: musicBox(false), open: musicBox(true) }, ['toy', 'music', 'container'],
    { container: { slots: [[0, -60]], accepts: ['ornament'], opens: true }, tap: { sound: 'music_box', effect: 'notes' } }, { pad: 130 }),
  item('snow_globe', 'Snow globe', [126, 146], { base: globe(''), on: globe('flurry'), reindeer: globe('reindeer') }, ['toy', 'decoration', 'round'],
    { toggle: { on: 'on' }, wear: 'hand', tap: { sound: 'chime', effect: 'sparkle' } }),
  item('nutcracker', 'Nutcracker', [104, 204], { base: nutcracker(false), open: nutcracker(true) }, ['toy', 'decoration'], { toggle: { on: 'open' }, tap: { sound: 'crunch' }, wear: 'hand' }),
  item('christmas_rocking_horse', 'Rocking horse', [216, 188], rockingHorse, ['toy'], { seat: [{ x: -6, y: -112, pose: 'sit' }], tap: { sound: 'wood' } }),
  item('christmas_drum', 'Toy drum', [116, 116], drum, ['toy', 'music', 'round'], { tap: { sound: 'drum', effect: 'notes' }, wear: 'hand' }),

  item('christmas_story_book', 'Christmas story', [176, 94], { base: storyShut, open: storyOpen }, ['book', 'paper'], { toggle: { on: 'open' }, tap: { sound: 'paper' } }),
  item('carol_book', 'Carol book', [176, 94], { base: carolShut, open: carolOpen }, ['book', 'paper', 'music'], { toggle: { on: 'open' }, tap: { sound: 'carol', effect: 'notes' } }),

  item('christmas_quilt', 'Patchwork quilt', [188, 90], quilt, ['fabric', 'blanket', 'soft'], { wear: 'back', emits: 'warm' }),
  item('christmas_cushion', 'Star cushion', [152, 100], cushion, ['fabric', 'soft'], { seat: [{ x: 0, y: -50, pose: 'sit' }], tap: { sound: 'cloth' } }),
];
