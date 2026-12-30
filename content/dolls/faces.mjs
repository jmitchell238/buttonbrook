// Faces from the approved sample: eyes open, eyes closed, mouth. Never tinted.
const INK = '#4a2f42', CAVE = '#8e3348', TONGUE = '#e8808c';

const eye = (f, x, rx = 7.5, ry = 10) => f.flat(f.d.oval(x, -296, rx, ry), INK) + f.dot(x + 2.6, -296 - ry * .4, ry * .3, '#fff') + f.dot(x - 2.4, -296 + ry * .4, ry * .14, '#fff');
const eyes = (f, rx, ry) => eye(f, -28, rx, ry) + eye(f, 28, rx, ry);
const arch = (f, x) => f.line(`M${x - 11}-294q11-14 22 0`, INK, 5);
const down = (f, x) => f.line(`M${x - 11}-297q11 11 22 0`, INK, 5);
const arches = f => arch(f, -28) + arch(f, 28);
const shut = f => down(f, -28) + down(f, 28);
const brow = f => f.line('M-38-316q10-5 19-1M19-317q9-4 19 1', INK, 3, 'opacity=".5"');
const worried = f => f.line('M-40-318l22-6M40-318l-22-6', INK, 3);
const cheeks = f => f.blush(-46, -272, 18, 18) + f.blush(46, -272, 18, 18);
const smile = (f, d, w = 4.5) => f.line(d, INK, w);
const open = (d, w = 3.5) => `<path d="${d}" fill="${CAVE}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/>`;
const hearts = f => f.heart(-28, -295, 11, f.PAL.berry, { edge: 0 }) + f.heart(28, -295, 11, f.PAL.berry, { edge: 0 });

const face = (id, name, openEyes, mouth, closed = f => brow(f) + shut(f)) => ({ type: 'face', id, name, layers: { open: openEyes, closed, mouth: f => cheeks(f) + mouth(f) } });

export default [
  face('happy', 'Happy', f => brow(f) + eyes(f), f => smile(f, 'M-18-265q18 17 36 0')),
  face('giggle', 'Giggling', f => brow(f) + arches(f), f => open('M-23-269q23 6 46 0q-4 30-23 30t-23-30z') + f.flat('M-12-246q12-9 24 0q-12 9-24 0z', TONGUE)),
  face('wow', 'Surprised', f => f.line('M-39-322q10-7 20 0M19-322q10-7 20 0', INK, 3) + eyes(f, 8.5, 11.5), f => open(f.d.oval(0, -257, 11, 13))),
  face('sleepy', 'Sleepy', f => brow(f) + shut(f), f => open(f.d.oval(0, -257, 7, 8), 3)),
  face('brr', 'Chilly', f => worried(f) + eyes(f), f => smile(f, 'M-20-258l8-7 8 7 8-7 8 7 8-7', 4), f => worried(f) + shut(f)),
  face('eat', 'Munching', f => brow(f) + arches(f), f => open(f.d.oval(0, -258, 12, 9))),
  face('silly', 'Silly', f => brow(f) + eyes(f), f => smile(f, 'M-20-266q20 14 40 0') + `<path d="M2-259q2 20 13 17q9-4 3-20z" fill="${TONGUE}" stroke="#b9505f" stroke-width="2.5"/>`),
  face('wink', 'Wink', f => brow(f) + eye(f, -28) + arch(f, 28), f => smile(f, 'M-18-265q18 18 36-2')),
  face('calm', 'Calm', f => brow(f) + eyes(f), f => smile(f, 'M-12-261q12 7 24 0'), f => brow(f) + arches(f)),
  face('love', 'Loving', f => brow(f) + hearts(f), f => smile(f, 'M-20-267q20 26 40 0')),
];
