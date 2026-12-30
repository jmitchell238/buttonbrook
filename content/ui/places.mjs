// A little building or place for the town map, one for each scene: ui/place_<scene id>. Each is 200 x 200, origin at
// the bottom centre, standing on its own small felt island. place_new is for a place with no picture of its own yet.
const PLUM = '#5b3a52', CREAM = '#fbf1de', BERRY = '#c8506b', HONEY = '#e8ae4a', BLUE = '#6fa8b8', MOSS = '#7e9b5b',
  WOOD = '#b57c52', DARK = '#8d5c3b';

const ground = (f, c = '#8fb066') => f.shade(0, -8, 98, 14) + f.path(f.d.oval(0, -20, 94, 20), c, { stitch: true });
const win = (f, x, y, w, h, arch = false) => {
  const d = arch ? `M${x} ${y + h}v${-h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}z` : f.d.rect(x, y, w, h, 6);
  return f.flat(d, '#ffe08a') + f.line(`M${x + w / 2} ${y + 2}v${h - 4}M${x + 2} ${y + h / 2}h${w - 4}`, DARK, 3) + f.line(d, DARK, 4.5);
};
const door = (f, x, c, w = 32, h = 48) => f.path(`M${x - w / 2}-22v${-h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}z`, c) + f.dot(x + w / 2 - 8, -42, 3.6, CREAM);
const walls = (f, w, h, c) => f.rect(-w / 2, -h - 22, w, h, 10, c, 1);
const roof = (f, w, y, peak, c) => f.path(`M${-w / 2 - 14} ${y}L-6 ${y - peak}q6-5 12 0L${w / 2 + 14} ${y}q0 10-12 10H${-w / 2 - 2}q-12 0-12-10z`, c, { stitch: false }) +
  f.stitch(`M${-w / 2 + 6} ${y - 1}L0 ${y - peak + 12}L${w / 2 - 6} ${y - 1}`, c);
const badge = (f, x, y, art, r = 30) => f.oval(x, y, r, r, CREAM, { edgeColor: PLUM, edge: 4 }) + art;
const awning = (f, w, y, a, b = CREAM, n = 6) => {
  let s = '';
  const step = w / n;
  for (let i = 0; i < n; i++) s += f.path(`M${-w / 2 + i * step} ${y}h${step}v14q${-step / 2} 20 ${-step} 0z`, i % 2 ? b : a, 1.6);
  return s + f.rect(-w / 2 - 4, y - 10, w + 8, 14, 7, a);
};
const tree = (f, x, y, k, c = '#6f9160') => f.rect(x - 6 * k, y - 36 * k, 12 * k, 40 * k, 4, DARK) +
  [[-22, -52, 26], [22, -54, 24], [0, -76, 30], [0, -44, 26]].map(([a, b, r]) => f.oval(x + a * k, y + b * k, r * k, r * k, c, { edge: 1.6 })).join('');
const flower = (f, x, y, c) => [0, 1, 2, 3, 4].map(k => f.dot(x + Math.cos(k * 1.2566) * 7, y + Math.sin(k * 1.2566) * 6, 6, c)).join('') + f.dot(x, y, 4, HONEY);
const house = (f, wall, top) => ground(f) + f.rect(30, -168, 22, 44, 5, '#b5715a') + walls(f, 134, 92, wall) + roof(f, 134, -108, 70, top);

const place = (id, art) => ({ name: `place_${id}`, size: [200, 200], art });

export default [
  // a cottage with a big teapot over the door
  place('kitchen', f => house(f, '#f6e3c5', BERRY) + win(f, -52, -88, 34, 34) + door(f, 30, BLUE) +
    badge(f, 0, -130, f.path('M-16-136q16-8 32 0q8 22-16 22t-16-22z', BLUE, 2) + f.line('M-16-132q-14 0-4 14M16-128q10-2 12-14', BLUE, 5) + f.dot(0, -143, 4, HONEY), 28)),
  // a tall narrow house under a moon, with a bed sign
  place('bedroom', f => ground(f) + walls(f, 118, 104, '#cfd4ee') + roof(f, 118, -120, 62, '#6a5a9a') + win(f, -38, -112, 30, 36, true) + win(f, 8, -112, 30, 36, true) +
    f.path('M-48-38v-28q0-6 7-6t7 6v10h62q14 0 14 14v4zM-48-40h90v16h-9v-7h-72v7h-9z', DARK, 2) + f.rect(-32, -54, 24, 12, 6, CREAM) + f.rect(-6, -52, 46, 14, 6, BERRY) +
    f.path('M62-196c-22 6-28 36-6 48c10 5 24 2 30-8c-24 2-38-18-24-40z', '#ffe9a8', 2.4)),
  // a bathtub full of bubbles
  place('bathroom', f => ground(f, BLUE) + f.tube('M-44-44l-8 22M44-44l8 22', HONEY, 10) +
    f.path('M-82-98h164q0 68-56 68h-52q-56 0-56-68z', CREAM, { edgeColor: PLUM, edge: 3 }) + f.rect(-90, -108, 180, 20, 10, BLUE, 1) +
    [[-44, -114, 18], [-18, -124, 22], [14, -116, 17], [38, -112, 13], [-62, -108, 11]].map(([x, y, r]) => f.oval(x, y, r, r, '#e8f8fb', { edgeColor: BLUE, edge: 2.4 }) + f.dot(x - r * .3, y - r * .3, r * .22, '#fff')).join('') +
    f.tube('M70-108v-50q0-16-22-14', '#cbd5da', 9) + f.path('M34-160q10 14 0 18q-10-4 0-18z', BLUE, 2) +
    f.oval(52, -122, 15, 12, '#ffd45e') + f.oval(61, -138, 10, 10, '#ffd45e') + f.path('M70-140l10 4l-10 4z', '#e58b45', 1.5) + f.dot(62, -141, 2.4, PLUM)),
  // flowers and a little tree behind a picket gate
  place('garden', f => ground(f) + tree(f, -46, -40, 1.2) + tree(f, 58, -34, .8, '#86a870') +
    [-70, -48, -26, 26, 48, 70].map(x => f.path(`M${x - 8}-22v-44l8-9l8 9v44z`, CREAM, 1.8)).join('') + f.rect(-78, -54, 58, 9, 4, '#dcc59c') + f.rect(20, -54, 58, 9, 4, '#dcc59c') +
    f.line('M-18-26v-72q18-34 36 0v72', DARK, 10) + flower(f, -18, -92, '#e7a3bd') + flower(f, 0, -114, CREAM) + flower(f, 18, -92, '#e7a3bd') +
    flower(f, -52, -30, '#a58cc0') + flower(f, 40, -28, BERRY) + flower(f, 68, -34, '#f4c64f')),
  // a shop with a striped awning and a big cupcake on top
  place('bakery', f => ground(f, '#d3a173') + walls(f, 140, 96, '#d9906c') + f.rect(-78, -134, 156, 18, 8, DARK) + awning(f, 148, -102, BERRY) +
    win(f, -54, -70, 46, 36) + door(f, 32, MOSS, 32, 46) +
    f.path('M-26-158h52l-8 30h-36z', HONEY, 2.4) + f.path('M-34-156q-8-24 16-24q2-24 24-20q22-2 18 18q20 6 10 26z', '#f3b6c8', 2.4) + f.dot(2, -200 + 4, 9, '#c4453f')),
  // a shop with a dress on a hanger for its sign
  place('dress_shop', f => ground(f, '#d3a173') + walls(f, 140, 96, '#e9c3d6') + roof(f, 140, -114, 50, '#7e6aa0') + awning(f, 148, -96, '#a58cc0') + win(f, -54, -66, 44, 36) + door(f, 32, BERRY, 32, 44) +
    badge(f, 0, -150, f.line('M0-164q0-10 8-8M0-164l-14 9h28z', PLUM, 3) + f.path('M-9-154h18l-3 11l12 23q-15 8-30 0l12-23z', BERRY, 2), 34)),
  // a school with a bell tower, a book over the door and a flag
  place('school', f => ground(f) + walls(f, 156, 82, '#d9735c') + roof(f, 156, -100, 34, '#6b5468') + f.rect(-30, -174, 60, 56, 8, CREAM, 1) + roof(f, 60, -172, 24, '#6b5468') +
    f.path('M-14-134q2-30 14-30t14 30q-14 6-28 0z', HONEY, 2.4) + f.dot(0, -128, 5, DARK) + win(f, -66, -84, 30, 34) + win(f, 36, -84, 30, 34) + door(f, 0, BLUE, 36, 52) +
    f.path('M-20-102q10-6 20 2q10-8 20-2v18q-10-6-20 2q-10-8-20-2z', CREAM, 2.4) + f.line('M0-100v18M70-100v-72', PLUM, 3.6) + f.path('M72-172l26 9l-26 10z', BERRY, 2)),
  // the mending house: a heart and a sticking plaster, never a red cross
  place('clinic', f => house(f, '#e4f1ee', '#4f9a95') + win(f, -54, -86, 34, 34) + door(f, 30, BERRY) +
    badge(f, 0, -128, f.heart(0, -128, 19, BERRY) + f.at(2, -126, f.rect(-20, -7, 40, 14, 7, '#f2c79e') + f.rect(-7, -6, 14, 12, 2, '#e2ab7c') + f.dot(-13, 0, 1.6, DARK) + f.dot(13, 0, 1.6, DARK), { r: -30 }), 31)),
  // the brook, its bridge and a willow
  place('brook_park', f => ground(f) + tree(f, -52, -52, 1.25, '#86a870') + tree(f, 62, -52, .85) +
    f.flat('M-10-40C14-34-22-24-30-3q30 5 62 0C30-24 10-30 14-40z', '#7ec3d6') + f.line('M-12-18q8 4 16 0M2-9q8 4 16 0', '#e8f8fb', 3) +
    f.path('M-72-30Q0-112 72-30H52Q0-76-52-30z', WOOD, { stitch: false }) + f.stitch('M-62-32Q0-100 62-32', WOOD) +
    f.tube('M-56-78Q0-122 56-78', BERRY, 8) + f.line('M-44-52v-32M-15-70v-30M15-70v-30M44-52v-32', DARK, 6) +
    f.oval(48, -20, 14, 9, '#ffd45e') + f.oval(58, -30, 8, 8, '#ffd45e') + f.dot(60, -32, 2, PLUM) + f.path('M65-31l8 3l-8 3z', '#e58b45', 1)),
  // a market stall heaped with fruit
  place('market', f => ground(f, '#d3a173') + f.tube('M-68-30v-112M68-30v-112', DARK, 9) + awning(f, 164, -152, BERRY, CREAM, 7) +
    f.path('M-86-160q20-34 86-34t86 34z', BERRY, { stitch: false }) + f.path('M-30-160q4-34 30-34t30 34z', CREAM, 1.6) +
    [-52, -34, -16].map(x => f.oval(x, -84, 12, 12, '#e58b45') + f.dot(x, -93, 2.5, MOSS)).join('') + [8, 26, 44, 60].map(x => f.oval(x, -84, 11, 11, x % 4 ? '#c4453f' : '#9bbf5c') + f.line(`M${x}-94l3-6`, DARK, 2.5)).join('') +
    f.wood(-76, -78, 152, 52, 8, WOOD) + f.rect(-84, -84, 168, 14, 7, '#d3a173') + f.heart(0, -46, 13, CREAM)),
  // pack places
  place('christmas_parlor', f => house(f, '#c4584f', '#eef4fb') + win(f, -54, -88, 34, 34) + door(f, 30, '#4f7d5c') +
    f.path('M0-160l20 26h-10l18 24h-56l18-24h-10z', '#4f7d5c', 2.4) + f.star(0, -162, 10, HONEY) + f.dot(-8, -122, 4, BERRY) + f.dot(10, -116, 4, HONEY)),
  place('snowy_square', f => ground(f, '#e4eef9') + tree(f, -52, -34, 1, '#8fb0a0') + f.oval(20, -58, 44, 40, '#f6f9fc', { edgeColor: '#9fb4cf', edge: 3 }) +
    f.oval(20, -116, 32, 30, '#f6f9fc', { edgeColor: '#9fb4cf', edge: 3 }) + f.rect(-10, -100, 62, 14, 7, BERRY) + f.rect(36, -94, 14, 34, 7, BERRY) +
    f.rect(-10, -150, 60, 12, 5, PLUM) + f.rect(2, -178, 36, 32, 6, PLUM) + f.dot(10, -120, 4, PLUM) + f.dot(30, -120, 4, PLUM) + f.path('M20-114l22 5l-22 5z', '#e58b45', 1.5) +
    f.button(20, -66, 6, BLUE) + f.button(20, -44, 6, BLUE) + f.flake(-60, -150, 16, BLUE) + f.flake(72, -156, 12, BLUE) + f.flake(68, -74, 10, BLUE)),
  place('party_hall', f => ground(f, '#a58cc0') + walls(f, 142, 94, '#6a5a9a') + roof(f, 142, -112, 46, HONEY) + win(f, -56, -88, 32, 42, true) + win(f, 24, -88, 32, 42, true) + door(f, 0, BERRY, 34, 52) +
    [[-72, -160, BERRY], [72, -166, BLUE], [50, -184, MOSS]].map(([x, y, c]) => f.line(`M${x} ${y + 18}q-8 20 0 40`, PLUM, 2.4) + f.oval(x, y, 17, 21, c)).join('') + f.star(0, -134, 13, CREAM)),
  place('rooftop', f => ground(f, '#6a5a9a') + f.rect(-72, -118, 144, 96, 8, '#8c6f9e', 1) + f.rect(-82, -128, 164, 18, 8, PLUM) + [-52, -14, 24].map(x => win(f, x, -92, 28, 32)).join('') +
    f.line('M-70-128v-30M70-128v-30M-70-154q70 34 140 0', PLUM, 3.4) + [[-44, -146], [-14, -138], [16, -138], [46, -146]].map(([x, y], i) => f.oval(x, y, 7, 9, i % 2 ? HONEY : BERRY, { edge: 1.4 })).join('') +
    f.star(-20, -184, 14, HONEY) + f.star(30, -172, 9, HONEY) + f.star(58, -190, 11, CREAM, {})),
  // a plot waiting for whatever comes next
  place('new', f => ground(f) + tree(f, -58, -36, .9) + f.rect(-6, -70, 12, 48, 4, DARK) + f.rect(-48, -132, 96, 68, 14, WOOD, 1) + f.heart(0, -98, 22, CREAM) +
    flower(f, 40, -30, '#e7a3bd') + flower(f, 62, -40, CREAM) + flower(f, -34, -24, '#f4c64f')),
];
