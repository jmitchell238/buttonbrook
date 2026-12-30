// The outdoor market: stalls, produce, flowers, honey and cheese, a puppet stand and music.
import { veg, bloom, leafShape, MOSS, LEAF, STEM, WOOD, DEEP, CREAM } from './art.mjs';

const item = (id, name, size, art, tags, parts = {}, more = {}) => ({ id, name, size, art: typeof art === 'function' ? { base: art } : art, tags: ['market', ...tags], parts, ...more });
const BERRY = '#c8506b', HONEY = '#e8ae4a', BLUE = '#6fa8b8', PLUM = '#a58cc0';
const produce = (id, name, size, draw, kind, bites = 2, rx) => item(id, name, size, f => f.shade(0, -2, rx ?? size[0] * .4, 6) + draw(f), ['food', kind, 'ripe'], { food: { bites }, weight: 'light' });

/* ---------- stalls and furniture ---------- */
const stall = (stripe, emblem) => f => {
  let s = f.shade(0, -5, 260, 20) + f.tube('M-214-10V-440M214-10V-440', DEEP, 18);
  // counter
  s += f.rect(-230, -188, 460, 182, 14, '#d3a173') + [-184, -92, 0, 92].map(x => f.wood(x + 2, -170, 88, 150, 8, '#c58c5f')).join('');
  s += f.rect(-248, -214, 496, 36, 14, WOOD, 1) + f.oval(0, -96, 46, 46, CREAM, 1) + emblem(f);
  // awning
  s += f.path('M-232-520h464l30 90h-524z', CREAM);
  for (let i = 0; i < 8; i += 2) s += f.path(`M${-232 + i * 58}-520h58L${-262 + (i + 1) * 65.5} -430h-65.5z`, stripe, 1.6);
  for (let i = 0; i < 8; i++) s += f.path(`M${-262 + i * 65.5}-430h65.5q-6 40-32.75 40t-32.75-40z`, i % 2 ? CREAM : stripe);
  return s + f.rect(-240, -534, 480, 22, 10, DEEP);
};
const fruitStall = stall('#c8506b', f => f.at(0, -62, veg.orange(f), { s: .85 }));
const vegStall = stall('#6f9a52', f => f.at(-4, -70, veg.broccoli(f), { s: .6 }));
const honeyStall = stall('#e8ae4a', f => f.path(f.d.star(0, -96, 30, 6, .8), '#e8ae4a') + f.oval(0, -96, 11, 11, '#c98c30'));

const flowerCart = f => f.shade(0, -4, 190, 16) + f.tube('M128-96l78-60', DEEP, 13) + f.at(-92, -150, f.tube('M0 0v-90M-28 0l-14-70M28 0l14-72', STEM, 7) + bloom.tulip(f, 0, -88, BERRY) + bloom.tulip(f, -44, -68, HONEY) + bloom.tulip(f, 44, -70, PLUM)) +
  f.at(8, -150, f.tube('M0 0v-112M-30 0l-8-82M30 0l12-84', STEM, 8) + bloom.sun(f, 0, -126, 34) + bloom.sun(f, -40, -88, 24) + bloom.sun(f, 44, -90, 24)) +
  f.at(104, -150, f.tube('M0 0v-76M-24 0l-10-58M22 0l12-56', STEM, 7) + bloom.daisy(f, 0, -86) + bloom.daisy(f, -36, -64) + bloom.daisy(f, 36, -62)) +
  [-92, 8, 104].map(x => f.path(`M${x - 38}-190h76l-8 70h-60z`, x === 8 ? BLUE : '#b9c0ca') + f.line(`M${x - 32}-172h64`, '#fff', 4, 'opacity=".5"')).join('') +
  f.rect(-160, -150, 300, 78, 14, '#7e9b5b', 1) + f.heart(-10, -112, 18, CREAM) + [-100, 80].map(x => f.oval(x, -44, 44, 44, DEEP) + f.oval(x, -44, 31, 31, '#e3b98e') + f.line(`M${x - 28}-44h56M${x}-72v56M${x - 20}-64l40 40M${x + 20}-64l-40 40`, DEEP, 6) + f.oval(x, -44, 9, 9, HONEY)).join('');

const puppet = show => f => {
  let s = f.shade(0, -5, 170, 16) + f.rect(-150, -440, 300, 436, 20, BERRY, 1) + f.rect(-104, -360, 208, 180, 14, '#4a2f55');
  if (show) s += f.glow(0, -270, 110, '#ffd77a', .55) +
    f.at(-42, -186, f.path('M-34 0q-4-60 34-62q38 2 34 62z', '#e58b45') + f.path('M-32-78l-6-44l30 20zM32-78l6-44l-30 20z', '#e58b45') + f.oval(0, -74, 36, 32, '#e58b45') + f.path('M-26-70q26-14 52 0q-4 28-26 30q-22-2-26-30z', CREAM) + f.dot(-12, -84, 4.5, '#4a2f42') + f.dot(12, -84, 4.5, '#4a2f42') + f.oval(0, -62, 6, 5, '#4a2f42')) +
    f.at(50, -186, f.path('M-30 0q-4-52 30-54q34 2 30 54z', '#7e9b5b') + f.oval(0, -66, 36, 28, '#8fab6b') + f.oval(-18, -94, 14, 14, '#8fab6b') + f.oval(18, -94, 14, 14, '#8fab6b') + f.dot(-18, -95, 5.5, '#4a2f42') + f.dot(18, -95, 5.5, '#4a2f42') + f.line('M-18-62q18 16 36 0', '#4a2f42', 3.5));
  const curtain = (x, sx) => f.at(x, 0, show ? f.path('M0-360h46q-4 80-30 100q24 30 26 80h-42z', HONEY) + f.rect(-2, -268, 32, 14, 7, CREAM) : f.path('M0-360h106v180q-26 14-52 0q-28 14-54 0z', HONEY) + f.line('M26-348v166M62-348v168', f.dark(HONEY, .82), 8, 'opacity=".6"'), { sx });
  s += curtain(-104, 1) + curtain(104, -1) + f.rect(-124, -376, 248, 22, 10, DEEP) + f.rect(-166, -194, 332, 32, 14, WOOD, 1);
  s += f.path('M-170-430q170-110 340 0z', '#48578c') + [-136, -68, 0, 68, 136].map((x, i) => f.path(`M${x - 34}-432q4 38 34 38t34-38z`, i % 2 ? CREAM : '#48578c')).join('') + f.star(0, -458, 20, HONEY) +
    f.star(-70, -100, 22, HONEY) + f.heart(0, -92, 22, CREAM) + f.star(70, -100, 22, HONEY);
  return s;
};

const bench = f => f.shade(0, -4, 200, 14) + f.tube('M-164-6V-200M164-6V-200', '#4f7d5c', 15) + [-214, -178].map(y => f.wood(-190, y, 380, 28, 12, WOOD)).join('') + f.wood(-196, -108, 392, 34, 14, '#c58c5f') +
  f.tube('M-176-6v-90M176-6v-90', '#4f7d5c', 15) + f.tube('M-164-108q-40-6-26-42M164-108q40-6 26-42', '#4f7d5c', 11);
const fountain = f => f.shade(0, -5, 210, 18) + f.path('M-190-100h380l-24 82q-4 14-22 14h-288q-18 0-22-14z', '#b9b3b8') + [-120, -40, 40, 120].map(x => f.oval(x, -52, 22, 18, '#cfcad0', 1)).join('') + f.rect(-208, -128, 416, 34, 15, '#cfcad0', 1) +
  f.oval(0, -118, 184, 13, '#8fd0de') + f.path('M-32-120q10-60 4-130h56q-6 70 4 130z', '#b9b3b8') + f.path('M-94-276h188q-12 40-94 40t-94-40z', '#cfcad0') + f.oval(0, -278, 92, 11, '#8fd0de') + f.oval(0, -320, 22, 24, '#cfcad0') + f.tube('M0-288v-14', '#b9b3b8', 16) +
  f.line('M0-346q-4-30-24-22q-22 8-30 46M0-346q4-30 24-22q22 8 30 46M-80-268q-30 40-40 138M80-268q30 40 40 138', '#bfeaf2', 9) + f.line('M-84-262q-24 40-32 124M84-262q24 40 32 124', '#f2fdff', 4) + [[-62, -300], [64, -298], [-128, -130], [128, -132]].map(([x, y]) => f.dot(x, y, 6, '#bfeaf2')).join('');
const lamp = lit => f => f.shade(0, -3, 62, 10) + f.path('M-46-4q6-30 30-34h32q24 4 30 34z', '#5b3a52') + f.tube('M0-36V-430', '#6a4560', 16) + f.tube('M-30-384h60', '#6a4560', 10) + (lit ? f.glow(0, -486, 110, '#ffd77a', .85) : '') +
  f.path('M-34-430l-14-92h96l-14 92z', lit ? '#ffe08a' : '#cfe0e2') + f.line('M0-520v88', '#6a4560', 6) + f.path('M-62-520q62-58 124 0z', '#6a4560') + f.oval(0, -558, 11, 11, HONEY) + f.rect(-40, -438, 80, 18, 8, '#6a4560') + (lit ? '' : f.shine('M-28-508l8 56', 6));
const balloon = (f, x, y, c, r = 36) => f.oval(x, y, r, r * 1.18, c) + f.path(`M${x - 8} ${y + r * 1.18 + 8}l8-12l8 12z`, c, 1.5) + f.shine(`M${x - r * .6} ${y - r * .2}q${r * .1} ${-r * .55} ${r * .5} ${-r * .7}`, 6, .65);
const balloonStand = f => f.shade(0, -3, 80, 11) + f.line('M0-92L-66-286M0-92L-4-348M0-92L66-280M0-92L-34-228M0-92L38-224', '#fbf1de', 4) + balloon(f, -68, -336, BERRY) + balloon(f, -4, -398, HONEY) + balloon(f, 68, -330, BLUE) + balloon(f, -34, -274, '#8fab6b', 32) + balloon(f, 40, -270, PLUM, 32) +
  f.path('M-46-92h92l-14 86q-2 4-8 4h-48q-6 0-8-4z', '#b9c0ca') + f.rect(-54, -102, 108, 20, 9, '#cbd5da') + f.star(0, -46, 20, HONEY);

const wagonBack = f => f.shade(0, -3, 140, 13) + f.tube('M106-86q50-4 60-70', '#6a4560', 10) + f.tube('M152-164l30 14', '#6a4560', 12) + f.rect(-118, -126, 236, 56, 12, '#8a3450');
const wagonFront = f => f.rect(-128, -100, 256, 54, 14, '#c4453f', 1) + f.line('M-112-73h224', f.lite('#c4453f', .35), 5) + [-84, 84].map(x => f.oval(x, -34, 34, 34, '#6a5a66') + f.oval(x, -34, 19, 19, HONEY) + f.oval(x, -34, 6, 6, CREAM)).join('');
const crateBack = f => f.shade(0, -2, 90, 10) + f.rect(-82, -92, 164, 46, 6, '#8d5c3b');
const crateFront = f => f.rect(-86, -64, 172, 28, 7, '#c99a66') + f.rect(-86, -32, 172, 28, 7, '#c99a66') + f.rect(-86, -70, 20, 68, 6, WOOD) + f.rect(66, -70, 20, 68, 6, WOOD) + [-76, 76].map(x => f.dot(x, -52, 4, DEEP) + f.dot(x, -18, 4, DEEP)).join('') + f.heart(0, -36, 13, BERRY);
const shopBack = f => f.shade(0, -2, 78, 9) + f.tube('M-52-72q2-70 52-70t52 70', '#8d5c3b', 10) + f.oval(0, -72, 68, 14, '#7a5236');
const shopFront = f => f.path('M-70-72q70 22 140 0l-14 62q-3 10-14 10h-84q-11 0-14-10z', '#d9b06c') + [-48, -30, -12].map(y => f.line(`M-60 ${y}q60 16 120 0`, '#b58a48', 5, 'stroke-dasharray="16 9"')).join('') + f.line('M-70-72q70 22 140 0', '#8d5c3b', 9) + f.path('M-18-38q18-20 36 0q-4 22-18 22t-18-22z', CREAM) + f.heart(0, -33, 9, BERRY);
const potatoes = f => f.shade(0, -2, 80, 11) + [[-34, -108, 24], [8, -116, 26], [40, -104, 22], [-6, -98, 24]].map(([x, y, r]) => f.oval(x, y, r, r * .75, '#c99a62') + f.dot(x - 6, y - 3, 2.5, '#8d5c3b') + f.dot(x + 8, y + 2, 2.5, '#8d5c3b')).join('') + f.path('M-62-98q-22 50-12 86q4 12 20 12h108q16 0 20-12q10-36-12-86q-62 20-124 0z', '#c8ab78') + f.tube('M-62-98q62 22 124 0', '#b89864', 14) + f.oval(0, -44, 28, 24, CREAM, 1) + f.oval(0, -44, 14, 10, '#c99a62');
const scales = f => f.shade(0, -2, 80, 9) + f.rect(-66, -42, 132, 40, 14, BLUE, 1) + f.path('M-44-40q4-84 44-84t44 84z', BLUE) + f.oval(0, -74, 34, 34, CREAM) + [-60, -30, 0, 30, 60].map(a => f.at(0, -74, f.line('M0-27v7', '#5b3a52', 3), { r: a * 1.3 })).join('') + f.line('M0-74l12-20', BERRY, 5) + f.dot(0, -74, 6, '#5b3a52') + f.tube('M0-122v-16', '#b9c0ca', 12) + f.path('M-84-164h168q-14 30-84 30t-84-30z', '#cbd5da') + f.oval(0, -164, 84, 9, '#e4eaee');

const honeyJar = f => f.shade(0, -2, 42, 7) + f.path('M-36-70q-14 14-12 34q2 34 24 34h48q22 0 24-34q2-20-12-34z', HONEY) + f.rect(-32, -88, 64, 20, 8, CREAM) + f.path('M-38-82q38-24 76 0l6 12q-12-4-20 0q-12-8-24 0q-12-8-24 0q-10-4-20 0z', '#c4453f') + f.oval(0, -38, 22, 20, CREAM, 1) + f.path(f.d.star(0, -38, 13, 6, .8), HONEY, 1.4) + f.shine('M-36-48q-4 20 6 32', 6, .6);
const honeycomb = f => f.shade(0, -2, 56, 6) + f.rect(-62, -16, 124, 14, 6, WOOD) + [[-30, -36], [10, -36], [50, -36], [-10, -68], [30, -68]].map(([x, y]) => f.path(f.d.star(x - 6, y, 23, 6, .866), '#f4bd3c') + f.path(f.d.star(x - 6, y, 11, 6, .866), '#d98f24', 1.2)).join('');
const redCheese = f => f.shade(0, -2, 70, 8) + f.path('M-66-60v32q0 24 66 24t66-24v-32z', '#c4453f') + f.oval(0, -60, 66, 22, '#d4554c') + f.stitch('M-58-34q58 24 116 0', '#c4453f') + f.path('M2-60l60-10q6 8 4 12l-36 18z', '#f8d872') + f.oval(34, -56, 6, 4, '#d9a532') + f.shine('M-48-64q12-10 32-12', 5, .5);
const holeCheese = f => f.shade(0, -2, 62, 7) + f.path('M-62-4v-46l124-30v76z', '#f4cc50') + f.path('M-62-50l124-30l-24-14l-100 30z', '#f8e07a') + [[-36, -26, 11], [2, -40, 14], [34, -18, 10], [40, -56, 7], [-8, -12, 7]].map(([x, y, r]) => f.oval(x, y, r, r, '#d9a532')).join('');

const bunch = (heads) => f => f.shade(0, -2, 46, 7) + f.tube('M0-20L-28-112M0-20V-124M0-20L28-112', STEM, 7) + leafShape(f, -12, -40, -48, LEAF, 1.2) + leafShape(f, 12, -40, 48, MOSS, 1.2) + heads(f) +
  f.path('M-36-72l26 68h20l26-68q-36 26-72 0z', CREAM) + f.tube('M-20-34q20 8 40 0', BERRY, 7) + f.path('M0-30l-18-10v20zM0-30l18-10v20z', BERRY, 1.5);
const tulips = bunch(f => bloom.tulip(f, -30, -114, BERRY) + bloom.tulip(f, 30, -114, PLUM) + bloom.tulip(f, 0, -128, HONEY));
const sunflower = f => f.shade(0, -2, 44, 7) + f.tube('M0-40v-120', STEM, 9) + leafShape(f, -2, -78, -62, LEAF, 1.2) + leafShape(f, 2, -96, 62, MOSS, 1.2) + bloom.sun(f, 0, -170, 48) + f.line('M-13-174q6-8 12 0M3-174q6-8 12 0M-11-160q11 12 22 0', '#fbf1de', 4) + f.path('M-30-48h60l-8 44q-2 4-8 4h-28q-6 0-8-4z', '#c9704f') + f.rect(-36, -58, 72, 16, 7, '#d58060', 1);
const daisies = bunch(f => bloom.daisy(f, -30, -118) + bloom.daisy(f, 30, -116) + bloom.daisy(f, 0, -138));
const seedPot = n => f => f.shade(0, -2, 46, 7) + (n ? f.tube('M0-46v-66M0-52l-30-34M0-58l30-34', STEM, 7) + leafShape(f, -4, -54, -66, LEAF) + leafShape(f, 4, -58, 66, MOSS) + bloom.tulip(f, -30, -86, BERRY) + bloom.tulip(f, 30, -92, PLUM) + bloom.daisy(f, 0, -126) : f.tube('M0-46v-20', STEM, 6) + leafShape(f, 0, -62, -44, LEAF, .7) + leafShape(f, 0, -62, 44, MOSS, .7)) + f.path('M-40-48h80l-10 44q-2 4-8 4h-44q-6 0-8-4z', BLUE) + f.rect(-46, -58, 92, 16, 7, f.lite(BLUE, .2), 1) + f.heart(0, -22, 10, CREAM);

const strawHat = f => f.shade(0, -2, 76, 7) + f.path('M-44-24q-4-64 44-64t44 64z', '#e8c77a') + f.oval(0, -20, 78, 18, '#f0d48e', 1) + f.path('M-44-30q44 14 88 0v-16q-44 12-88 0z', BERRY) + bloom.daisy(f, 30, -38) + f.line('M-24-72q24-12 48 0M-32-58q32-10 64 0', '#cfa95c', 3);
const pinwheel = spin => f => f.shade(0, -2, 22, 4) + f.tube('M0-2v-120', WOOD, 9) + f.at(0, -130, (spin ? f.oval(0, 0, 50, 50, '#fdfaf4', { opacity: .35, edge: 0 }) : '') + [BERRY, HONEY, BLUE, '#8fab6b'].map((c, i) => f.at(0, 0, f.path('M0 0L0-52Q42-44 26-12Z', c), { r: i * 90 + (spin ? 38 : 0) })).join('') + f.oval(0, 0, 9, 9, CREAM) + (spin ? f.line('M-58-14q6-30 30-42M58 14q-6 30-30 42', '#fff', 5) : ''));

/* ---------- puppets, animals, music ---------- */
const foxPuppet = f => f.shade(0, -2, 40, 6) + f.path('M-28-4q-12-40 4-58h48q16 18 4 58q-28 10-56 0z', '#e58b45') + f.path('M-18-8q-4-30 18-40q22 10 18 40q-18 6-36 0z', CREAM) + f.oval(-36, -36, 11, 9, '#e58b45') + f.oval(36, -36, 11, 9, '#e58b45') +
  f.path('M-38-106l-4-38l30 18zM38-106l4-38l-30 18z', '#e58b45') + f.oval(0, -90, 42, 36, '#e58b45') + f.path('M-34-86q34-10 68 0q-10 30-34 32q-24-2-34-32z', CREAM) + f.dot(-15, -98, 5, '#4a2f42') + f.dot(15, -98, 5, '#4a2f42') + f.dot(-13, -100, 1.6, '#fff') + f.dot(17, -100, 1.6, '#fff') + f.oval(0, -74, 8, 6, '#4a2f42') + f.line('M-8-64q8 6 16 0', '#4a2f42', 3);
const frogPuppet = f => f.shade(0, -2, 40, 6) + f.path('M-28-4q-12-36 4-52h48q16 16 4 52q-28 10-56 0z', '#7e9b5b') + f.oval(0, -22, 16, 18, '#d9e6b0', 1) + f.oval(0, -78, 46, 32, '#8fab6b') + f.oval(-24, -108, 18, 18, '#8fab6b') + f.oval(24, -108, 18, 18, '#8fab6b') + f.oval(-24, -109, 10, 10, '#fdfaf4', 0) + f.oval(24, -109, 10, 10, '#fdfaf4', 0) + f.dot(-23, -108, 5.5, '#4a2f42') + f.dot(23, -108, 5.5, '#4a2f42') + f.line('M-26-74q26 24 52 0', '#4a2f42', 4) + f.oval(-32, -76, 7, 5, '#e7a3bd', 0) + f.oval(32, -76, 7, 5, '#e7a3bd', 0);
const cat = curl => f => {
  if (curl) return f.shade(0, -3, 76, 9) + f.oval(6, -32, 64, 30, '#8f8794') + f.tube('M62-22q-30 24-90 12', '#8f8794', 15) + f.path('M-64-52l0-28l22 16zM-22-64l16-18l4 26z', '#8f8794') + f.oval(-36, -40, 32, 28, '#a49ca8') + f.line('M-52-42q7 7 14 0M-30-42q7 7 14 0', '#4a2f42', 3.5) + f.oval(-34, -30, 4, 3, BERRY, 0) + f.line('M14-58q10 6 8 18M34-52q8 8 4 18', '#6a5a66', 5);
  return f.shade(0, -3, 56, 8) + f.tube('M34-14q42 0 32-52', '#8f8794', 15) + f.path('M-40-4q-10-60 20-76h40q30 16 20 76q-40 8-80 0z', '#8f8794') + f.oval(0, -34, 20, 26, '#dcd6dc') + f.oval(-18, -7, 15, 8, '#dcd6dc') + f.oval(18, -7, 15, 8, '#dcd6dc') +
    f.path('M-38-106l-4-36l28 18zM38-106l4-36l-28 18z', '#8f8794') + f.oval(0, -94, 40, 34, '#a49ca8') + f.dot(-15, -98, 5.5, '#4a2f42') + f.dot(15, -98, 5.5, '#4a2f42') + f.dot(-13, -100, 1.8, '#fff') + f.dot(17, -100, 1.8, '#fff') + f.oval(0, -84, 5, 4, BERRY, 0) + f.line('M-8-76q4 5 8 0q4 5 8 0', '#4a2f42', 3) + f.line('M-22-84l-26-4M-22-78l-24 6M22-84l26-4M22-78l24 6', '#fdfaf4', 2.5) + f.tube('M-18-64q18 10 36 0', BERRY, 8) + f.oval(0, -56, 8, 8, HONEY);
};
const pigeon = f => f.shade(0, -2, 40, 6) + f.line('M-10-16v12l-8 4M10-16v12l8 4', '#d9788f', 6) + f.path('M14-44l50 10l-6 14l-42 0z', '#6a7390') + f.oval(0, -36, 38, 26, '#9aa4bc') + f.path('M-8-48q36-6 38 14q-20 18-38-14z', '#7b86a4') + f.line('M6-40l18 12M16-44l12 8', '#525c7c', 4) + f.oval(-24, -68, 22, 22, '#aab3c8') + f.path('M-40-52q16 14 34 2q-6 16-20 14z', '#7e9b9a') + f.dot(-30, -72, 4.5, '#4a2f42') + f.dot(-29, -73.5, 1.4, '#fff') + f.path('M-44-68l-16 6l16 6z', HONEY, 1.4);

const drum = f => f.shade(0, -2, 62, 8) + f.path('M-54-70v54q0 16 54 16t54-16v-54z', '#c4453f') + f.line('M-52-62L-30-8L-4-58L22-8L48-60', CREAM, 5) + f.rect(-58, -18, 116, 14, 7, HONEY) + f.oval(0, -72, 58, 16, HONEY) + f.oval(0, -74, 48, 11, CREAM) + f.tube('M-20-86l-38-20M20-86l38-20', WOOD, 8) + f.oval(-60, -108, 9, 9, BERRY) + f.oval(60, -108, 9, 9, BERRY);
const guitar = f => f.shade(0, -2, 44, 7) + f.path('M-22-2q-38-8-30-44q4-16 18-24q-14-14-4-32q16-24 38-8q22-16 38 8q10 18-4 32q14 8 18 24q8 36-30 44q-22 8-44 0z', '#d99c56') + f.oval(0, -66, 19, 19, '#6b4432') + f.rect(-22, -38, 44, 12, 5, DEEP) + f.rect(-9, -186, 18, 100, 5, DEEP) + f.path('M-18-222h36l-6 40h-24z', WOOD) + [-214, -200].map(y => f.oval(-20, y, 6, 5, '#cbd5da') + f.oval(20, y, 6, 5, '#cbd5da')).join('') + f.line('M-4-196v160M4-196v160', CREAM, 2) + f.stitch('M-34-24q34 20 68 0', '#d99c56');
const tambourine = f => f.shade(0, -2, 56, 7) + f.oval(0, -58, 58, 56, WOOD) + f.oval(0, -58, 42, 40, CREAM, 1) + f.star(0, -58, 18, BERRY) + [0, 60, 120, 180, 240, 300].map(a => f.at(0, -58, f.oval(0, -49, 10, 10, '#e9bd57') + f.dot(0, -49, 2.5, DEEP), { r: a + 30 })).join('');
const flute = f => f.shade(0, -2, 80, 4) + f.tube('M-78-20h150', '#c58c5f', 18) + f.rect(-90, -32, 20, 24, 7, BERRY) + f.rect(62, -32, 22, 24, 7, BERRY) + [-42, -18, 6, 30, 50].map(x => f.dot(x, -20, 4.5, '#5b3a52')).join('');
const xylophone = f => f.shade(0, -2, 92, 8) + f.tube('M-86-14l172-12M-86-62l172 22', DEEP, 10) + [['#c8506b', 84], ['#e58b45', 76], ['#e8ae4a', 68], ['#8fab6b', 60], ['#6fa8b8', 52], ['#a58cc0', 46]].map(([c, h], i) => { const x = -82 + i * 28; return f.rect(x, -40 - h / 2, 24, h, 8, c) + f.dot(x + 12, -40 - h / 2 + 9, 3, CREAM) + f.dot(x + 12, -40 + h / 2 - 9, 3, CREAM); }).join('') + f.tube('M30-84l46-30', WOOD, 7) + f.oval(78, -116, 10, 10, BERRY);
const maraca = f => f.shade(0, -2, 48, 6) + f.at(-18, -4, f.tube('M0 0v-48', WOOD, 13) + f.oval(0, -72, 25, 32, '#4f9a95') + f.line('M-22-78q22 12 44 0', HONEY, 7) + f.dot(0, -94, 4, CREAM) + f.dot(0, -56, 4, CREAM), { r: -20 }) + f.at(18, -4, f.tube('M0 0v-48', WOOD, 13) + f.oval(0, -72, 25, 32, BERRY) + f.line('M-22-78q22 12 44 0', CREAM, 7) + f.dot(0, -94, 4, HONEY) + f.dot(0, -56, 4, HONEY), { r: 20 });
const bee = f => f.shade(0, -2, 26, 4, .6) + f.oval(-8, -64, 17, 22, '#eaf6fb') + f.oval(16, -62, 14, 19, '#eaf6fb') + f.oval(0, -34, 36, 26, '#f4c64f') + f.line('M-2-58q-10 24 0 48M16-56q10 22-2 44', '#5b3a52', 9) + f.dot(-20, -40, 4.5, '#4a2f42') + f.dot(-19, -41.5, 1.5, '#fff') + f.line('M-28-28q7 7 14 0', '#4a2f42', 3) + f.path('M34-40l16 6l-16 8z', '#5b3a52', 1.2) + f.line('M-22-58q-12-14-20-10', '#5b3a52', 3.5) + f.dot(-43, -68, 5, '#5b3a52');

export default [
  item('fruit_stall', 'Fruit stall', [524, 536], fruitStall, ['furniture', 'shop'], { fixed: true, surface: [[-190, 190, -212]] }),
  item('veg_stall', 'Vegetable stall', [524, 536], vegStall, ['furniture', 'shop'], { fixed: true, surface: [[-190, 190, -212]] }),
  item('honey_stall', 'Honey stall', [524, 536], honeyStall, ['furniture', 'shop'], { fixed: true, surface: [[-190, 190, -212]] }),
  item('flower_cart', 'Flower cart', [420, 320], flowerCart, ['furniture', 'flower', 'vehicle'], { fixed: true, tap: { sound: 'chime', effect: 'sparkle' } }, { pad: 30 }),
  item('puppet_stand', 'Puppet theatre', [344, 486], { base: puppet(false), open: puppet(true) }, ['furniture', 'toy'], { fixed: true, toggle: { on: 'open' }, tap: { sound: 'music', effect: 'notes' } }),
  item('market_bench', 'Bench', [420, 216], bench, ['furniture'], { fixed: true, seat: [{ x: -100, y: -92, pose: 'sit' }, { x: 100, y: -92, pose: 'sit' }] }),
  item('fountain', 'Fountain', [416, 372], fountain, ['furniture', 'water', 'wishing_well'], { fixed: true, source: { gives: 'wet' }, tap: { sound: 'splash' } }),
  item('street_lamp', 'Street lamp', [126, 572], { base: lamp(false), on: lamp(true) }, ['furniture', 'light'], { fixed: true, toggle: { on: 'on', light: [0, -486, 380, '#ffd27a'] } }, { pad: 70 }),
  item('balloon_stand', 'Balloon bucket', [210, 442], balloonStand, ['furniture', 'toy', 'party'], { fixed: true, source: { gives: 'balloon', max: 6 }, tap: { sound: 'squeak' } }),

  item('wagon', 'Red wagon', [320, 176], wagonBack, ['container', 'vehicle', 'toy'], { container: { slots: [[-76, -82], [-26, -88], [26, -86], [76, -82]], accepts: null }, weight: 'heavy', tap: { sound: 'wood' } }, { layers: { front: wagonFront }, pad: 60 }),
  item('crate', 'Crate', [176, 96], crateBack, ['container'], { container: { slots: [[-44, -52], [0, -58], [44, -52]], accepts: null }, tap: { sound: 'wood' } }, { layers: { front: crateFront } }),
  item('market_basket', 'Shopping basket', [144, 146], shopBack, ['container', 'shop'], { container: { slots: [[-24, -56], [24, -56]], accepts: ['food', 'flower', 'drink'] }, wear: 'hand', weight: 'light', tap: { sound: 'rustle' } }, { layers: { front: shopFront } }),
  item('potato_sack', 'Potato sack', [156, 140], potatoes, ['vegetable', 'fabric'], { weight: 'heavy', tap: { sound: 'thud' } }),
  item('market_scales', 'Scales', [170, 176], scales, ['machine', 'tool', 'shop'], { surface: [[-56, 56, -164]], weight: 'heavy', tap: { sound: 'metal' } }),

  produce('pear', 'Pear', [90, 108], veg.pear, 'fruit', 3),
  produce('plum', 'Plum', [72, 80], veg.plum, 'fruit', 2),
  produce('orange', 'Orange', [84, 90], veg.orange, 'fruit', 3),
  produce('banana', 'Banana', [136, 66], veg.banana, 'fruit', 3),
  item('watermelon', 'Watermelon', [156, 136], f => f.shade(0, -2, 66, 9) + veg.melon(f), ['food', 'fruit', 'ripe', 'round'], { weight: 'heavy', tap: { sound: 'thud' } }),
  produce('melon_slice', 'Melon slice', [136, 62], veg.slice, 'fruit', 3),
  produce('grapes', 'Grapes', [84, 102], veg.grapes, 'fruit', 3),
  produce('cherries', 'Cherries', [92, 112], veg.cherries, 'fruit', 2),
  produce('pineapple', 'Pineapple', [100, 156], veg.pineapple, 'fruit', 3),
  produce('tomato', 'Tomato', [80, 72], veg.tomato, 'vegetable', 2),
  produce('pumpkin', 'Pumpkin', [156, 126], veg.pumpkin, 'vegetable', 3),
  produce('cabbage', 'Cabbage', [116, 98], veg.cabbage, 'vegetable', 3),
  produce('broccoli', 'Broccoli', [110, 110], veg.broccoli, 'vegetable', 2),
  produce('sweetcorn', 'Sweetcorn', [84, 116], veg.corn, 'vegetable', 3),
  produce('aubergine', 'Aubergine', [144, 74], veg.aubergine, 'vegetable', 2),
  produce('bell_pepper', 'Pepper', [96, 86], veg.pepper, 'vegetable', 2),
  produce('mushroom', 'Mushroom', [100, 90], veg.mushroom, 'vegetable', 1),
  produce('onion', 'Onion', [86, 92], veg.onion, 'vegetable', 2),
  produce('pea_pod', 'Pea pod', [134, 56], veg.peas, 'vegetable', 3),

  item('honey_jar', 'Honey', [100, 100], honeyJar, ['food', 'sweet'], { emits: 'messy', weight: 'light', tap: { sound: 'glass' } }),
  item('honeycomb', 'Honeycomb', [126, 94], honeycomb, ['food', 'sweet'], { food: { bites: 3 }, weight: 'light' }),
  item('round_cheese', 'Round cheese', [136, 86], redCheese, ['food'], { food: { bites: 3 }, weight: 'light' }),
  item('holey_cheese', 'Cheese wedge', [128, 96], holeCheese, ['food'], { food: { bites: 3 }, weight: 'light' }),

  item('tulip_bunch', 'Tulips', [104, 170], tulips, ['flower', 'plant', 'gift', 'market_bloom'], { wear: 'hand', weight: 'light' }, { pad: 30 }),
  item('daisy_bunch', 'Daisies', [112, 166], daisies, ['flower', 'plant', 'gift', 'market_bloom'], { wear: 'hand', weight: 'light' }, { pad: 30 }),
  item('potted_sunflower', 'Sunflower', [104, 220], sunflower, ['flower', 'plant', 'market_bloom'], { tap: { sound: 'chime', effect: 'sparkle' } }, { pad: 30 }),
  item('seed_pot', 'Seed pot', [100, 76], { base: seedPot(false), bloom: seedPot(true) }, ['plant', 'garden'], {}, { pad: 100 }),
  item('balloon', 'Balloon', [80, 180], f => f.line('M0-4q-16-30 0-60q14-20 0-24', '#fbf1de', 4) + balloon(f, 0, -134, BERRY, 38) + f.oval(0, -6, 9, 6, HONEY), ['toy', 'party', 'bouncy'], { wear: 'hand', weight: 'light', bounce: true, tap: { sound: 'squeak' } }),
  item('pinwheel', 'Pinwheel', [128, 192], { base: pinwheel(false), on: pinwheel(true) }, ['toy'], { wear: 'hand', weight: 'light', toggle: { on: 'on' }, tap: { sound: 'whoosh' } }, { pad: 30 }),
  item('straw_hat', 'Straw hat', [160, 92], strawHat, ['clothing', 'wearable'], { wear: 'hat', weight: 'light' }),

  item('fox_puppet', 'Fox puppet', [98, 146], foxPuppet, ['toy', 'soft', 'fabric'], { wear: 'hand', weight: 'light', tap: { sound: 'giggle' } }),
  item('frog_puppet', 'Frog puppet', [98, 130], frogPuppet, ['toy', 'soft', 'fabric'], { wear: 'hand', weight: 'light', tap: { sound: 'boing' } }),
  item('market_cat', 'Market cat', [150, 146], { base: cat(false), sleep: cat(true) }, ['animal', 'soft'], { tap: { sound: 'meow' } }),
  item('pigeon', 'Pigeon', [132, 94], pigeon, ['animal'], { tap: { sound: 'tweet' }, weight: 'light' }),
  item('busy_bee', 'Bee', [100, 90], bee, ['animal', 'toy'], { tap: { sound: 'whistle', effect: 'sparkle' }, weight: 'light' }, { pad: 20 }),

  item('toy_drum', 'Drum', [144, 118], drum, ['music', 'toy'], { tap: { sound: 'drum', effect: 'notes' } }),
  item('guitar', 'Guitar', [106, 226], guitar, ['music', 'toy'], { wear: 'hand', tap: { sound: 'music', effect: 'notes' } }),
  item('market_tambourine', 'Tambourine', [118, 116], tambourine, ['music', 'toy'], { wear: 'hand', weight: 'light', tap: { sound: 'sleigh_bells', effect: 'notes' } }),
  item('pipe_flute', 'Flute', [184, 34], flute, ['music', 'toy'], { wear: 'hand', weight: 'light', tap: { sound: 'whistle', effect: 'notes' } }),
  item('market_xylophone', 'Xylophone', [190, 128], xylophone, ['music', 'toy'], { tap: { sound: 'xylophone', effect: 'notes' } }),
  item('maracas', 'Maracas', [124, 112], maraca, ['music', 'toy'], { wear: 'hand', weight: 'light', tap: { sound: 'rustle', effect: 'notes' } }),
  item('market_coin', 'Market coin', [62, 62], f => f.shade(0, -1, 30, 4) + f.oval(0, -30, 29, 29, '#cbd5da') + f.stitch(f.d.oval(0, -30, 21, 21), '#cbd5da') + f.heart(0, -30, 11, BERRY), ['money', 'round', 'coin'], { wear: 'hand', weight: 'light', tap: { sound: 'ting', effect: 'sparkle' } }),
];
