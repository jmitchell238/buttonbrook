// The nativity: gentle, quiet felt figures. No food, bouncing or wearing tags, and only the baby lies in the manger.
import { INK, RED, GOLD, CREAM, WOOD, WOODD, STRAW, face } from './art.mjs';

const item = (id, name, size, art, parts = {}, more = {}) => ({ id, name, size, art: { base: art }, tags: ['christmas', 'nativity', 'decoration', 'quiet', ...(more.tags || [])], parts: { tap: { sound: 'chime', effect: 'sparkle' }, ...parts }, ...(more.layers ? { layers: more.layers } : {}), ...(more.pad ? { pad: more.pad } : {}) });
const SKIN = ['#e6ae85', '#d2976e', '#b98059', '#8b593c', '#f8c59a'];

const hand = (f, x, y, skin) => f.oval(x, y, 9, 9, skin, { edge: 1.6 });
/** A long robe from the shoulders (at -top) to the floor. */
const robe = (f, top, w, c) => f.path(`M-22 ${-top}q22-10 44 0q14 6 16 24L${w / 2} -10q2 10-10 10H${-w / 2 + 10}q-12 0-10-10L-38 ${-top + 24}q2-18 16-24z`, c) +
  f.stitch(`M${-w / 2 + 10}-12h${w - 20}`, c);
const head = (f, y, skin, o) => f.oval(0, y, 25, 25, skin) + face(f, 0, y + 2, 25, o);
const beard = (f, y, c) => f.path(`M-22 ${y + 4}q4 34 22 36q18-2 22-36q-10 12-22 8q-12 4-22-8z`, c) + f.line(`M-7 ${y + 14}q7 5 14 0`, f.dark(c, .6), 2.6);
const veil = (f, y, c, len) => f.path(`M0 ${y - 34}q34 0 36 34q2 ${len} 14 ${len + 12}q-18 8-30-4q10-32 4-52q-8-14-24-14t-24 14q-6 20 4 52q-12 12-30 4q12-12 14-${len + 12}q2-34 36-34z`, c);

const mary = f => {
  const c = '#6fa8d0';
  return f.shade(0, -2, 58, 8) + f.path('M-28-78q28-12 56 0q20 24 22 64q4 14-18 14h-72q-20 0-12-16q4-40 24-62z', '#8fb8dc') +
    f.path('M-14-78q14 8 28 0l10 74h-48z', CREAM) + head(f, -92, SKIN[0], { shut: true }) + veil(f, -92, c, 30) +
    f.line('M-25-106q25-16 50 0', '#fbf1de', 6) + f.tube('M-30-64q4 22 26 20M30-64q-4 22-26 20', '#8fb8dc', 14) + hand(f, -5, -43, SKIN[0]) + hand(f, 6, -45, SKIN[0]);
};
const joseph = f => {
  const c = '#a9714a';
  return f.shade(0, -2, 58, 8) + f.tube('M42-4V-150q0-18-18-14', '#8d5c3b', 8) + robe(f, 104, 80, c) + f.path('M-20-104q-14 40-12 102h-12q-4-60 8-90zM20-104q14 40 12 102h12q4-60-8-90z', '#7e9b5b') +
    f.line('M-30-58q30 10 60 0', '#e9d8b4', 8) + head(f, -128, SKIN[1], { mouth: false }) + beard(f, -126, '#6a4638') +
    f.path('M-27-130q-4-34 27-34t27 34q-10-18-27-18t-27 18z', '#6a4638') + f.tube('M-30-86q-2 26 16 28M28-86q4 14 14 10', c, 14) + hand(f, -12, -57, SKIN[1]) + hand(f, 43, -78, SKIN[1]);
};
const angel = f => {
  const wing = s => `<g transform="scale(${s} 1)">${f.path('M18-112q44-52 62-26q10 18-4 34q14 4 8 20q-6 14-22 8q6 18-12 22q-24 4-38-30z', '#fdfaf4') + f.line('M34-104q18-20 34-22M38-92q20-8 36-6M40-80q14 2 24 8', '#d8cfe0', 4)}</g>`;
  return f.glow(0, -100, 92, '#ffe9a8', .65) + wing(1) + wing(-1) + robe(f, 104, 92, '#fdf3e0') + f.line('M-22-106q22 24 44 0', GOLD, 6) + f.line('M-32-56q32 10 64 0', GOLD, 7) +
    head(f, -128, SKIN[4], { shut: true }) + f.path('M-28-124q-8-36 28-36t28 36q-2 14-8 16q6-24-6-32q-12 8-28 6q-10 4-8 26q-6-2-6-16z', '#d08a4a') +
    f.line(f.d.oval(0, -168, 24, 7), GOLD, 6) + f.tube('M-30-86q6 24 26 20M30-86q-6 24-26 20', '#fdf3e0', 14) + hand(f, -4, -66, SKIN[4]) + hand(f, 6, -68, SKIN[4]);
};
const shepherd = f => f.shade(0, -2, 58, 8) + f.tube('M-44-4V-142q2-26 24-20q10 6 4 18', '#b57c52', 9) + robe(f, 100, 78, '#8a9a62') + f.line('M-30-52q30 10 60 0', '#8d5c3b', 8) +
  f.path('M18-100q22 30 16 90l-14 4q4-50-14-90z', '#c9a46a') + head(f, -124, SKIN[3], { mouth: false }) + beard(f, -122, '#4f3630') +
  veil(f, -122, '#d9c39a', 22) + f.line('M-28-140q28-14 56 0', RED, 7) + f.tube('M-28-82q-6 16-16 12M28-82q6 24-8 30', '#8a9a62', 14) + hand(f, -43, -70, SKIN[3]) + hand(f, 20, -52, SKIN[3]);
const lambBody = (f, x, y, s) => f.at(x, y, f.lobe(0, 0, 25, 17, '#f6f0e4') + f.lobe(-10, -5, 14, 12, '#f6f0e4', 40) + f.oval(20, -10, 13, 12, '#e9d8c4') + f.oval(9, -16, 8, 5, '#c9a892') + face(f, 21, -9, 12, { shut: true, mouth: false }), { s });
const shepherdChild = f => f.shade(0, -2, 46, 7) + robe(f, 74, 62, '#c98a5a') + f.line('M-24-34q24 8 48 0', '#e9d8b4', 6) + f.at(0, -94, f.oval(0, 0, 22, 22, SKIN[2]) + face(f, 0, 2, 22)) +
  f.path('M-23-98q-4-30 23-30t23 30q-8-12-13-10q-8 6-16-2q-10 6-17 12z', '#4f3630') + lambBody(f, -2, -50, .95) + f.tube('M-26-62q-2 26 22 28M26-62q2 20-14 26', '#a86c45', 12) + hand(f, -3, -34, SKIN[2]) + hand(f, 12, -35, SKIN[2]);

const kingGold = f => f.shade(0, -2, 66, 8) + f.path('M-30-84q30-12 60 0q26 30 34 72q2 12-16 12h-96q-16 0-10-16q10-44 28-68z', '#8a4a6a') + f.path('M-12-86q12 8 24 0l12 84h-48z', GOLD) +
  head(f, -102, SKIN[2], { mouth: false }) + beard(f, -100, '#e9e4dc') + f.path('M-24-118l-6-30 18 14 12-22 12 22 18-14-6 30q-24-8-48 0z', GOLD) + f.dot(0, -128, 5, RED) +
  f.tube('M-30-70q-2 26 16 26M30-70q2 26-16 26', '#a45a7e', 15) + f.rect(-24, -66, 48, 30, 7, GOLD, 1) + f.rect(-26, -72, 52, 12, 5, f.lite(GOLD, .2)) + f.heart(0, -50, 7, RED) + hand(f, -22, -42, SKIN[2]) + hand(f, 22, -42, SKIN[2]);
const kingIncense = f => f.shade(0, -2, 60, 8) + robe(f, 108, 84, '#4f7d5c') + f.path('M-38-104q-14 56-8 104h-14q-6-66 12-92zM38-104q14 56 8 104h14q6-66-12-92z', RED) + f.line('M0-100v96', GOLD, 9) +
  head(f, -132, SKIN[3]) + f.path('M-29-136q-6-32 29-34q35 2 29 34q-28-14-58 0z', '#48578c') + f.line('M-26-146q26-12 52 0', GOLD, 6) + f.oval(0, -156, 7, 9, RED) + f.path('M6-168q10-18 22-12q-8 4-10 16z', '#fdfaf4', 1.4) +
  f.tube('M-32-88q0 28 18 26M32-88q0 28-18 26', '#4f7d5c', 15) + f.path('M-17-52q-6-18 5-24h24q11 6 5 24q-17 10-34 0z', '#cbd5da') + f.rect(-14, -84, 28, 10, 4, GOLD) + f.dot(0, -88, 6, GOLD) + f.line('M-2-94q-8-10 2-18q10-8 0-16', '#efe8f4', 4, 'opacity=".85"') + hand(f, -17, -58, SKIN[3]) + hand(f, 17, -58, SKIN[3]);
const kingMyrrh = f => f.shade(0, -2, 60, 8) + robe(f, 100, 86, '#48578c') + f.path('M-22-102q22 26 44 0l18 14q-40 34-80 0z', GOLD) + f.stitch('M-30-40q30 10 60 0', '#48578c') + f.line('M-38-26q38 10 76 0', '#e58b45', 9) +
  head(f, -124, SKIN[1]) + f.path('M-27-126q-6-34 27-34t27 34q-4 30-8 36q4-40-4-46q-14 8-34 0q-6 10 0 46q-6-8-8-36z', '#3d343f') + f.path('M-26-142q26-14 52 0l-2 8q-24-8-48 0z', '#c4453f') + f.oval(0, -146, 6, 8, GOLD) +
  f.tube('M-32-80q0 26 18 24M32-80q0 26-18 24', '#48578c', 15) + f.path('M-8-90h16v10q18 10 14 28q-4 14-22 14t-22-14q-4-18 14-28z', '#c8506b') + f.rect(-12, -98, 24, 10, 4, GOLD) + f.line('M-20-60q20 8 40 0', GOLD, 5) + hand(f, -18, -50, SKIN[1]) + hand(f, 18, -50, SKIN[1]);

const baby = f => f.glow(0, -28, 42, '#ffe9a8', .8) + f.path('M-36-22q-2-20 22-22h24q30 4 30 22q-4 20-36 20q-36 0-40-20z', '#fdf6e8') + f.line('M-4-42q14 20 0 38M16-42q14 18 2 37', '#d9c6a0', 5) +
  f.oval(-24, -28, 18, 18, SKIN[0]) + face(f, -24, -27, 18, { shut: true }) + f.path('M-44-28q0-22 20-22q14 0 18 10q-14-4-24 2q-10 6-14 10z', '#fdf6e8');
const straws = (f, pts) => pts.map(([x, y, dx, dy]) => f.line(`M${x} ${y}l${dx} ${dy}`, STRAW, 5) + f.line(`M${x + 3} ${y + 2}l${dx * .7} ${dy * .7}`, '#c9a24c', 2)).join('');
const mangerBack = f => f.shade(0, -2, 68, 8) + f.tube('M-46-4L30-44M46-4L-30-44', WOODD, 10) + f.path('M-58-62q58-14 116 0l-6 20h-104z', STRAW) + straws(f, [[-50, -58, -12, -14], [-28, -64, -4, -16], [6, -66, 6, -15], [30, -62, 12, -12], [46, -58, 14, -8]]);
const mangerFront = f => f.path('M-60-52q60 12 120 0l-12 30q-48 8-96 0z', WOOD) + f.stitch('M-46-34q46 8 92 0', WOOD) + straws(f, [[-52, -50, -10, 8], [-30, -46, -2, -10], [-6, -46, 6, -9], [22, -46, 2, -11], [46, -49, 12, 6]]);

const stableArt = f => {
  const planks = f.d.rect(-168, -196, 336, 188, 6);
  let grain = '';
  for (let x = -140; x < 168; x += 42) grain += `M${x}-196V-8`;
  return f.shade(0, -3, 230, 14) + f.path(planks, '#8d6248') + f.clip(planks, f.line(grain, '#6f4a37', 4)) + f.path('M-168-196L0-278 168-196z', '#7a5240') +
    f.oval(0, -222, 24, 24, '#39356b') + f.star(0, -222, 15, '#ffe9a8') +
    f.wood(-192, -204, 28, 200, 9, WOOD) + f.wood(164, -204, 28, 200, 9, WOOD) +
    f.path('M-228-188L-8-296q8-4 16 0L228-188q8 14-6 20q-14 4-30-6L0-262-192-174q-18 10-30 6q-10-6-6-20z', '#d9ae58') +
    [-180, -132, -84, -36, 36, 84, 132, 180].map(x => { const y = -188 - (228 - Math.abs(x)) * .47; return f.line(`M${x} ${y}q${x < 0 ? -12 : 12} 14 ${x < 0 ? -22 : 22} 28`, '#f0d58a', 5) + f.line(`M${x + 14} ${y - 2}q${x < 0 ? -10 : 10} 12 ${x < 0 ? -18 : 18} 22`, '#b98a3c', 3.5); }).join('') +
    f.path('M-192-8q20-20 44-10q24-18 52-4q30-16 60-2q30-18 62-2q30-14 58 2q26-12 46 4q30-6 62 12z', STRAW) + straws(f, [[-150, -10, -14, -12], [-60, -12, 8, -16], [70, -12, -8, -16], [150, -10, 14, -12]]);
};

const ox = f => {
  const c = '#b98059';
  return f.shade(0, -2, 76, 9) + f.path('M-64-12q-14-44 22-56q40-12 74 2q28 16 20 52q-6 12-22 12h-76q-14 0-18-10z', c) + f.line('M-62-40q-14 8-12 30', f.dark(c, .75), 7) + f.lobe(-74, -10, 9, 11, '#6a4638') +
    f.rect(-40, -14, 34, 14, 7, '#8b593c') + f.rect(6, -14, 34, 14, 7, '#8b593c') + f.tube('M22-92q-20-4-18-24M58-92q20-4 18-24', '#efe2c4', 9) + f.oval(14, -74, 13, 9, c) + f.oval(68, -74, 13, 9, c) +
    f.oval(40, -64, 30, 32, c, 1) + f.oval(40, -47, 24, 16, '#e9c6a4') + f.dot(32, -48, 3, '#6a4638') + f.dot(48, -48, 3, '#6a4638') + face(f, 40, -71, 26, { shut: true, mouth: false }) + f.line('M32-40q8 6 16 0', INK, 2.4);
};
const donkey = f => {
  const c = '#a8a0ad';
  return f.shade(0, -2, 66, 9) + f.tube('M-38-40v32M-18-40v32M14-40v32M34-40v32', '#958c9a', 14) + f.oval(-6, -54, 48, 30, c, 1) + f.line('M-52-62q-14 12-8 34', '#8f8694', 7) + f.lobe(-60, -26, 7, 10, '#5c4a58') +
    f.path('M16-64q4-30 20-38l22 14q-8 24-20 36z', c) + f.path('M28-112q-14-34 0-40q14 8 12 36zM50-112q2-36 18-36q10 14-6 40z', c) + f.line('M30-118q-6-18-1-26M54-118q4-18 11-22', '#e7a3bd', 5) +
    f.lobe(42, -108, 9, 14, '#5c4a58') + f.oval(48, -88, 26, 26, c) + f.oval(62, -76, 19, 15, '#e4dbd8') + face(f, 46, -93, 24, { mouth: false }) + f.dot(64, -79, 3, INK) + f.line('M56-68q8 5 15-2', INK, 2.4) +
    f.path('M-28-82h32q4 28-16 34q-20-6-16-34z', '#c4453f') + f.stitch('M-22-74h20', '#c4453f');
};
const sheep = f => f.shade(0, -2, 50, 8) + f.tube('M-22-26v20M-6-24v18M12-24v18M26-26v20', '#8a6a5a', 9) + [[-22, -44, 22, 18], [4, -52, 24, 20], [20, -40, 22, 18], [-6, -34, 26, 18]].map(([x, y, a, b], i) => f.lobe(x, y, a, b, '#f6f0e4', i * 33)).join('') +
  f.oval(24, -66, 9, 6, '#c9a892') + f.oval(56, -66, 9, 6, '#c9a892') + f.oval(40, -56, 18, 19, '#e9d8c4') + f.lobe(40, -73, 14, 9, '#f6f0e4') + face(f, 40, -54, 18);
const camel = f => {
  const c = '#dcae6e';
  return f.shade(0, -2, 90, 10) + f.tube('M-52-66v58M-30-64v56M18-64v56M42-66v58', '#c89658', 15) + f.path('M-70-78q4-36 34-30q14-34 40-14q10 14 20 10q28-6 30 26q-4 28-34 28h-64q-26-2-26-20z', c) + f.line('M-68-78q-14 12-10 36', '#c89658', 7) + f.lobe(-78, -40, 7, 11, '#8a5a44') +
    f.tube('M44-76q30 0 30-36v-18', c, 24) + f.oval(62, -156, 7, 11, c) + f.oval(84, -141, 29, 20, c) + f.oval(101, -136, 14, 12, '#f0d3a0') + face(f, 78, -146, 20, { shut: true, mouth: false }) + f.line('M98-130q7 4 13-2', INK, 2.4) +
    f.path('M-40-108q30-12 62 0l8 48q-40 14-76 0z', '#c4453f') + f.line('M-44-74q38 12 72 0', GOLD, 7) + f.stitch('M-36-100q28-8 54 0', '#c4453f') + [-38, -18, 4, 24].map(x => f.oval(x, -54, 6, 8, GOLD, { edge: 1.2 })).join('') + f.rect(-22, -134, 32, 26, 8, '#48578c', 1);
};
const bethlehemStar = f => f.glow(0, -78, 110, '#ffe9a8', .9) + f.line('M-4-64L-34-6M10-62L8-4M-18-68L-54-30', '#ffe9a8', 5, 'opacity=".75"') + f.path('M0-150l11 56 52 16-52 16-11 56-11-56-52-16 52-16z', '#f6cf63') + f.path(f.d.star(0, -78, 34, 4, .42), '#fff3cf', 1.4) + f.dot(0, -78, 8, '#fff');

export default [
  item('nativity_stable', 'Stable', [456, 302], stableArt, { surface: [[-70, 70, -290]], weight: 'heavy', tap: { sound: 'wood' } }),
  item('nativity_manger', 'Manger', [132, 82], mangerBack, { container: { slots: [[2, -38]], accepts: ['nativity_baby'] }, tap: { sound: 'rustle' } }, { layers: { front: mangerFront } }),
  { ...item('nativity_baby', 'Baby Jesus', [86, 52], baby, { weight: 'light', tap: { sound: 'lullaby', effect: 'hearts' } }), tags: ['christmas', 'nativity', 'nativity_baby', 'quiet'] },
  item('nativity_mary', 'Mary', [104, 128], mary),
  item('nativity_joseph', 'Joseph', [100, 168], joseph),
  item('nativity_angel', 'Angel', [176, 176], angel, { tap: { sound: 'chime', effect: 'sparkle' } }),
  item('nativity_shepherd', 'Shepherd', [96, 168], shepherd),
  item('nativity_shepherd_child', 'Shepherd child', [76, 130], shepherdChild),
  item('wise_man_gold', 'Wise man with gold', [128, 150], kingGold),
  item('wise_man_incense', 'Wise man with incense', [120, 180], kingIncense),
  item('wise_man_myrrh', 'Wise man with myrrh', [96, 162], kingMyrrh),
  item('nativity_ox', 'Ox', [164, 118], ox, { tap: { sound: 'cloth' } }),
  item('nativity_donkey', 'Donkey', [150, 152], donkey, { tap: { sound: 'cloth' } }),
  item('nativity_sheep', 'Sheep', [112, 84], sheep, { tap: { sound: 'baa' } }),
  item('nativity_camel', 'Camel', [200, 176], camel, { tap: { sound: 'cloth' } }),
  item('nativity_star', 'Bethlehem star', [126, 154], bethlehemStar, { tap: { sound: 'chime', effect: 'sparkle' } }, { tags: ['hanging', 'light'] }),
];
