// Stall treats, the warm brazier, carolers' things, wreaths and greenery.
import { INK, RED, BERRY, PINE, PINE2, PINE3, GOLD, CREAM, WOOD, WOODD, WOODL, BLUE, NAVY, ORANGE, COAL, SNOW, item, light, food, face, bow, holly, berries, fir } from './art.mjs';

const urn = f => f.shade(0, -2, 68, 8) + f.tube('M-48-96q-34 8-26 40M48-96q34 8 26 40', COAL, 10) + f.path('M-52-128h104q8 68-6 110q-4 14-18 14h-56q-14 0-18-14q-14-42-6-110z', '#c98050') +
  f.line('M-52-100q52 12 104 0M-48-28q48 10 96 0', GOLD, 8) + f.rect(-58, -144, 116, 20, 9, GOLD) + f.oval(0, -152, 13, 11, COAL) + f.heart(0, -66, 20, CREAM) +
  f.tube('M0-42v12q0 8 14 8', GOLD, 11) + f.rect(-6, -56, 12, 14, 4, GOLD) + f.tube('M-12-56h24', RED, 8) + f.rect(-24, -10, 48, 10, 4, COAL) + f.line('M-36-116q-4 38 2 68', '#fff', 6, 'opacity=".45"');
const paperCup = f => f.shade(0, -2, 34, 5) + f.path('M-27-70h54l-9 66q-18 6-36 0z', RED) + f.path('M-24-46h48l-3 24h-42z', CREAM, 1.4) + f.flake(0, -34, 10, BLUE) + f.rect(-31, -78, 62, 13, 6, CREAM) + f.line('M-8-90q-8-8 0-16M10-90q-8-8 0-16', '#fdfaf4', 4, 'opacity=".85"');
const bellShape = '#d39a5b';
const bellCookie = f => f.path('M0-70q22 2 22 30q0 18 16 28q4 8-6 8h-64q-10 0-6-8q16-10 16-28q0-28 22-30z', bellShape) + f.oval(0, -5, 9, 7, bellShape) + f.line('M-26-18q26 10 52 0', '#fdfaf4', 5) + [[0, -50, RED], [-10, -34, PINE], [11, -32, GOLD]].map(([x, y, c]) => f.dot(x, y, 5, c)).join('');
const bellBitten = f => f.path('M0-70l8 14-12 6 10 14-16 8 6 16-30 2q-4 0-4-4q16-12 16-28q0-26 22-28z', bellShape) + f.line('M-26-16q14 6 22 4', '#fdfaf4', 5) + f.dot(-10, -34, 5, PINE);
const tray = f => f.shade(0, -2, 92, 8) + f.rect(-88, -30, 176, 28, 9, WOOD, 1) + [-56, -14, 28].map((x, i) => f.at(x, -22, bellCookie(f), { s: .66, r: i * 7 - 7 })).join('') + f.at(62, -22, bellCookie(f), { s: .62, r: 12 });
const pretzel = bitten => f => {
  const d = bitten ? 'M-6-22c-30-30-44 0-22 14q24 8 44-22' : 'M-22-6c34-22 66-34 58-54q-12-22-36 6q-24-28-36-6q-8 20 58 54';
  return f.tube(d, '#b5713c', 17) + (bitten ? [[-26, -16], [-6, -6], [14, -14]] : [[-30, -52], [28, -54], [0, -22], [-12, -40], [16, -34]]).map(([x, y]) => f.rect(x - 3, y - 3, 6, 6, 2, '#fff')).join('');
};
const chestnuts = f => f.shade(0, -2, 42, 6) + f.oval(-18, -66, 17, 16, '#8a4f3a') + f.oval(14, -70, 18, 17, '#9a5a40') + f.oval(-2, -80, 17, 16, '#7a4432') + f.line('M-24-74q8-6 14 0M6-78q8-6 14 0M-10-90q8-5 14 0', '#e6c7a0', 3) +
  f.path('M-36-66q36 14 72 0l-28 62q-8 6-16 0z', CREAM) + f.line('M-27-48q27 12 54 0M-17-28q17 8 34 0', RED, 6);
const candyApple = bitten => f => f.shade(0, -2, 36, 5) + f.tube('M0-70V-108', WOODL, 9) + f.path(bitten ? 'M0-72q30-16 34 10q-16-2-14 14q-16 6-2 18q-4 26-18 24q-8-4-16 0q-24 4-22-34q4-48 38-32z' : 'M0-72q38-18 38 26q-4 46-22 42q-8-4-16 0q-8-4-16 0q-18 4-22-42q0-44 38-26z', RED) +
  f.line('M-24-54q2-12 14-14', '#fff', 7, 'opacity=".7"') + f.line('M-28-18q28 14 56 0', '#fff1c9', 7);
const gingerHeart = f => f.line('M-30-76q30-46 60 0', RED, 5) + f.heart(0, -46, 46, '#c98a4e') + f.line(f.d.heart(0, -46, 34), '#fdfaf4', 5, 'stroke-dasharray="3 9"') + face(f, 0, -48, 24);
const brazier = on => f => (on ? f.glow(0, -112, 130, '#ff9a3d', .85) : '') + f.shade(0, -2, 80, 10) + f.tube('M-40-52l-20 48M40-52l20 48M0-48v44', COAL, 12) +
  f.path('M-68-106h136q-6 60-68 60t-68-60z', '#5e6f8c') + [-36, 0, 36].map(x => f.oval(x, -76, 9, 9, on ? '#ffb04d' : '#3f2a3a', { edge: 0 })).join('') +
  (on ? f.path('M-40-108q-6-30 16-42q0 18 10 16q0-30 22-42q2 28 20 40q14-4 14-18q20 22 8 46z', '#f08a3c') + f.path('M-18-108q-2-18 12-28q2 14 10 12q2-14 10-20q8 22 14 36z', '#ffd45c', 1.4) : f.oval(-22, -106, 18, 12, COAL) + f.oval(12, -109, 20, 13, COAL) + f.dot(-8, -104, 5, '#e58b45')) +
  f.rect(-76, -116, 152, 16, 7, COAL);

/* ---------- carolers ---------- */
const songStand = f => f.shade(0, -2, 66, 8) + f.tube('M0-120V-20M0-22l-44 18M0-22l44 18', WOODD, 11) + f.path('M-72-196q36-14 72 2q36-16 72-2v76q-36-10-72 4q-36-14-72-4z', RED) +
  [-64, 8].map(x => f.path(`M${x}-188q28-8 56 2v56q-28-8-56 0z`, CREAM, 1.4) + [-174, -160, -146].map(y => f.line(`M${x + 8} ${y}h40`, '#cbb592', 2.4)).join('') + [[14, -162], [28, -172], [42, -150]].map(([a, y]) => f.dot(x + a, y, 5.5, INK) + f.line(`M${x + a + 4} ${y}v-15`, INK, 2.4)).join('')).join('') + holly(f, 0, -198, -8, PINE, .8) + berries(f, -4, -202);
const songbook = open => f => open
  ? f.shade(0, -2, 76, 6) + f.path('M-72-66q36-16 72 2q36-18 72-2v60q-36-12-72 6q-36-18-72-6z', PINE) + f.path('M-64-66q32-12 64 4v52q-32-14-64-6zM64-66q-32-12-64 4v52q32-14 64-6z', CREAM, 1.4) +
    [[-46, -36], [-28, -48], [18, -44], [36, -30], [50, -46]].map(([x, y]) => f.dot(x, y, 6, INK) + f.line(`M${x + 5} ${y}v-15`, INK, 2.4)).join('') + f.heart(-12, -24, 7, RED)
  : f.shade(0, -2, 52, 6) + f.rect(-44, -76, 88, 74, 9, PINE, 1) + f.rect(-44, -76, 16, 74, 6, PINE3) + f.path('M10-60q14 2 14 22q0 8 10 12h-48q10-4 10-12q0-20 14-22z', GOLD) + f.oval(10, -22, 6, 5, GOLD);
const handBell = f => f.shade(0, -2, 40, 6) + f.tube('M0-78V-112', WOODD, 15) + f.oval(0, -116, 12, 9, GOLD) + f.path('M0-84q26 0 26 32q0 26 16 36q8 10-8 10h-68q-16 0-8-10q16-10 16-36q0-32 26-32z', GOLD) + f.line('M-28-28h56', f.dark(GOLD, .8), 6) + f.line('M-14-60q2-12 10-14', '#fff', 6, 'opacity=".7"') + f.oval(0, -6, 9, 8, f.dark(GOLD, .7));
const carolLantern = on => f => (on ? f.glow(12, -112, 100, '#ffd77a', .9) : '') + f.shade(-20, -2, 34, 5) + f.tube('M-30-4V-160q0-36 34-30q16 4 12 24', WOODD, 11) +
  f.path('M-12-142l28-26 28 26z', RED) + f.rect(-8, -144, 48, 62, 8, on ? '#ffe29a' : '#cfe0e2') + f.line('M16-144v62', RED, 4) + (on ? f.path('M16-124q9 12 5 18q-5 6-10 0q-4-6 5-18z', '#f08a3c', 1) : '') + f.rect(-14, -88, 60, 14, 6, RED) + bow(f, -30, -120, .6, PINE);
const squeezebox = f => {
  let folds = '';
  for (let i = 0; i < 6; i++) folds += f.path(`M${-42 + i * 14} -82l7-8 7 8v70l-7 8-7-8z`, i % 2 ? CREAM : '#e0cfae', 1.6);
  return f.shade(0, -2, 80, 7) + folds + [-72, 42].map(x => f.rect(x, -92, 32, 90, 10, RED, 1) + [-70, -46, -22].map(y => f.dot(x + 16, y, 6, GOLD)).join('')).join('');
};
const jingles = f => f.shade(0, -2, 76, 6) + f.tube('M-66-30q66-44 132 0', RED, 18) + [[-52, -30], [-26, -42], [0, -46], [26, -42], [52, -30]].map(([x, y]) => f.oval(x, y + 6, 14, 14, GOLD) + f.line(`M${x - 8} ${y + 10}h16`, '#8d5c3b', 2.6) + f.dot(x, y + 14, 3, '#8d5c3b')).join('');

/* ---------- greenery ---------- */
const coneArt = (f, x, y, k = 1) => f.at(x, y, f.path('M0-56q12 6 20 20q12 20 2 30q-22 14-44 0q-10-10 2-30q8-14 20-20z', '#8a5a44') +
  [[-5, -43], [8, -40], [-12, -31], [2, -29], [15, -28], [-17, -18], [-4, -16], [10, -15], [-10, -5], [6, -4]].map(([a, b]) => f.line(`M${a - 6} ${b}q6 8 12 0`, '#d3a57a', 3.2)).join(''), { s: k });
const ring = (f, cy, r, c1, c2) => {
  let s = f.line(`M${-r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`, PINE3, 26);
  for (let i = 0; i < 20; i++) { const a = i * .314; s += f.oval(r * Math.cos(a) + (i % 2 ? 5 : -5) * Math.cos(a), cy + (r + (i % 2 ? 5 : -5)) * Math.sin(a), 15, 15, i % 2 ? c1 : c2, { edge: 1.6 }); }
  return s;
};
const coneWreath = f => ring(f, -82, 62, PINE, PINE2) + [[-44, -114], [56, -84], [-30, -30], [22, -124]].map(([x, y]) => coneArt(f, x, y + 18, .6)).join('') + bow(f, 24, -28, .9, BLUE);
const starWreath = f => {
  const d = f.d.star(0, -82, 82, 5, .55);
  return f.line(d, PINE3, 32) + f.line(d, PINE2, 20, 'stroke-dasharray="14 8"') + [[0, -148], [62, -104], [42, -38], [-42, -38], [-62, -104]].map(([x, y]) => berries(f, x, y)).join('') + bow(f, 0, -40, .9, GOLD);
};
const hollyBunch = f => f.shade(0, -2, 52, 5) + holly(f, -26, -20, 16, PINE, 1.25) + holly(f, 26, -20, 164, PINE2, 1.25) + holly(f, 0, -44, 90, PINE3, 1.1) + berries(f, -8, -24) + bow(f, 2, -10, .45, RED);
const pinecone = f => f.shade(0, -2, 30, 5) + coneArt(f, 0, -2, 1.15) + f.path('M-18-52q18-14 36 0q-18 6-36 0z', SNOW, 1.4);
const logs = f => f.shade(0, -2, 90, 8) + [[-40, -24], [36, -24], [-2, -62]].map(([x, y]) => f.wood(x - 56, y - 22, 92, 44, 16, WOODD, { vertical: false }) + f.oval(x + 36, y, 19, 22, WOODL) + f.line(f.d.oval(x + 36, y, 9, 11), WOODD, 3)).join('') + f.snow(-54, -84, 88, 9);

export default [
  item('xv_cocoa_urn', 'Cocoa urn', [150, 164], urn, ['cocoa', 'pourable', 'dish', 'hot', 'container'], { source: { gives: 'xv_cocoa_cup', max: 6 }, emits: 'warm', tap: { sound: 'pour', effect: 'steam' } }),
  item('xv_cocoa_cup', 'Cup of cocoa', [64, 106], paperCup, ['drink', 'dish', 'hot'], { drink: true, weight: 'light' }),
  item('xv_cookie_tray', 'Cookie tray', [180, 74], tray, ['food', 'sweet', 'dish'], { source: { gives: 'xv_bell_cookie', max: 6 }, tap: { sound: 'clink' } }),
  item('xv_bell_cookie', 'Bell cookie', [78, 72], { base: bellCookie, bitten: bellBitten }, ['food', 'sweet', 'baking', 'cookie'], food(2)),
  item('xv_pretzel', 'Warm pretzel', [92, 74], { base: pretzel(false), bitten: pretzel(true) }, ['food', 'baking'], food(2)),
  item('xv_chestnuts', 'Chestnut cone', [76, 98], chestnuts, ['food', 'chestnut'], food(3)),
  item('xv_candy_apple', 'Toffee apple', [80, 112], { base: candyApple(false), bitten: candyApple(true) }, ['food', 'sweet', 'fruit'], { ...food(2), wear: 'hand' }),
  item('xv_ginger_heart', 'Gingerbread heart', [96, 108], gingerHeart, ['food', 'sweet', 'baking', 'cookie', 'wearable'], { ...food(3), wear: 'neck' }),
  item('xv_brazier', 'Warm fire basket', [160, 186], { base: brazier(false), on: brazier(true) }, ['hot', 'light', 'cooking'],
    { toggle: { on: 'on', light: [0, -120, 280, '#ff9a3d'] }, surface: [[-50, 50, -116]], cook: 'bake', emits: 'warm', weight: 'heavy', tap: { sound: 'crackle' } }, { pad: 60 }),
  item('xv_logs', 'Log pile', [190, 100], logs, ['outdoor'], { surface: [[-40, 40, -84]], weight: 'heavy', tap: { sound: 'wood' } }),
  item('xv_song_stand', 'Carol stand', [152, 208], songStand, ['music', 'furniture', 'carol'], { weight: 'heavy', tap: { sound: 'carol', effect: 'notes' } }),
  item('xv_songbook', 'Carol songbook', [148, 82], { base: songbook(false), open: songbook(true) }, ['book', 'paper', 'music', 'carol'], { toggle: { on: 'open' }, wear: 'hand', tap: { sound: 'carol', effect: 'notes' } }),
  item('xv_hand_bell', 'Hand bell', [88, 126], handBell, ['music', 'carol'], { wear: 'hand', ...light, tap: { sound: 'ting', effect: 'notes' } }),
  item('xv_carol_lantern', 'Lantern on a crook', [90, 196], { base: carolLantern(false), on: carolLantern(true) }, ['light', 'carol'], { toggle: { on: 'on', light: [16, -112, 180, '#ffd27a'] }, wear: 'hand' }),
  item('xv_squeezebox', 'Squeezebox', [148, 94], squeezebox, ['music', 'toy'], { wear: 'hand', tap: { sound: 'music', effect: 'notes' } }),
  item('xv_jingle_strap', 'Sleigh bells', [156, 60], jingles, ['music', 'wearable'], { wear: 'hand', ...light, tap: { sound: 'sleigh_bells', effect: 'notes' } }),
  item('xv_cone_wreath', 'Pinecone wreath', [172, 164], coneWreath, ['decoration', 'wall', 'plant', 'wreath'], { tap: { sound: 'rustle' } }),
  item('xv_star_wreath', 'Star wreath', [180, 168], starWreath, ['decoration', 'wall', 'plant', 'wreath'], { tap: { sound: 'rustle', effect: 'sparkle' } }),
  item('xv_holly', 'Holly sprig', [110, 74], hollyBunch, ['decoration', 'plant', 'ornament'], { ...light, wear: 'hand', tap: { sound: 'rustle' } }),
  item('xv_pinecone', 'Pinecone', [60, 68], pinecone, ['decoration', 'plant', 'ornament'], { ...light, wear: 'hand', tap: { sound: 'wood' } }),
];
