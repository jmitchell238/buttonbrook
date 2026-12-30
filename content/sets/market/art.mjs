// Drawing pieces for the market: produce, flowers and stall frames.
const MOSS = '#7e9b5b', LEAF = '#8fab6b', STEM = '#6f8c4c', WOOD = '#b57c52', DEEP = '#8d5c3b', CREAM = '#fbf1de';

export const leafShape = (f, x, y, a, c = LEAF, k = 1) => f.at(x, y, f.path('M0 0q-18-18 0-42q18 24 0 42z', c, 1.8) + f.line('M0-5v-28', f.lite(c, .35), 2), { r: a, s: k });

export const veg = {
  pear: f => f.path('M0-86q20 0 22 28q22 14 20 34q-4 22-42 22t-42-22q-2-20 20-34q2-28 22-28z', '#b9c65a') + f.line('M0-84q0-12 8-18', DEEP, 6) + leafShape(f, 6, -92, 60, LEAF, .6) + f.dot(-18, -24, 3, '#9aa844') + f.dot(14, -16, 3, '#9aa844') + f.shine('M-26-36q4-10 14-16', 6, .5),
  plum: f => f.oval(0, -30, 32, 29, '#7a4a8a') + f.line('M0-58q-10 22 2 54', '#5e3470', 3) + f.line('M2-58l8-12', DEEP, 5) + leafShape(f, 10, -62, 70, LEAF, .55) + f.shine('M-20-38q4-10 14-13', 6, .5),
  orange: f => f.oval(0, -40, 40, 39, '#f0983a') + [[-12, -30], [12, -22], [18, -48], [-4, -52], [2, -38], [-24, -46]].map(([x, y]) => f.dot(x, y, 2.4, '#d67a24')).join('') + leafShape(f, 2, -74, 66, MOSS, .7) + f.dot(0, -76, 4, DEEP) + f.shine('M-28-50q6-14 18-18', 6, .5),
  banana: f => f.path('M-62-44q14 34 62 34q40-2 54-40q10-2 12 4q-8 46-66 46q-54 0-68-36z', '#f4d04e') + f.path('M-58-46q6 14 28 20q-20-2-30-12z', '#f8e07a', 0) + f.line('M-40-20q40 22 80-4', '#d9ae32', 3) + f.path('M54-50l8-10l8 6l-4 8z', DEEP, 1.5) + f.dot(-62, -44, 5, DEEP),
  melon: f => f.oval(0, -62, 76, 60, '#5d9250') + ['M-48-108q-26 46 0 92', 'M-18-120q-14 58 0 116', 'M18-120q14 58 0 116', 'M48-108q26 46 0 92'].map(d => f.line(d, '#3f7040', 8)).join('') + f.line('M0-120q2-14 14-14', STEM, 7) + f.shine('M-50-86q10-20 28-26', 7, .45),
  slice: f => f.path('M-66-58h132q-6 56-66 56t-66-56z', '#5d9250') + f.path('M-55-58h110q-6 44-55 44t-55-44z', '#f3f0d8', 0) + f.path('M-48-58h96q-6 36-48 36t-48-36z', '#e2555a', 0) + [[-24, -46], [0, -34], [24, -46], [-8, -48], [12, -46]].map(([x, y]) => f.path(`M${x} ${y - 5}q5 8 0 10q-5-2 0-10z`, '#4a2f42', 0)).join(''),
  grapes: f => [[-24, -58], [0, -62], [24, -58], [-14, -40], [13, -41], [0, -22]].map(([x, y]) => f.oval(x, y, 17, 17, '#8a5aa0') + f.dot(x - 6, y - 6, 3.5, '#d9c0e8')).join('') + f.line('M0-76v-16', DEEP, 6) + leafShape(f, 2, -82, -70, LEAF, .8) + leafShape(f, 4, -84, 55, MOSS, .6),
  cherries: f => f.tube('M-24-30q4-40 30-60M22-34q-10-30-16-56', STEM, 5) + leafShape(f, 8, -90, 72, LEAF, .9) + f.oval(-24, -22, 22, 21, '#c23a4c') + f.oval(22, -26, 22, 21, '#d24a55') + f.shine('M-36-28q3-7 9-9M10-32q3-7 9-9', 5, .6),
  pineapple: f => [-40, -20, 0, 20, 40].map((a, i) => leafShape(f, a / 4, -98, a, i % 2 ? MOSS : LEAF, 1.3 - Math.abs(a) / 120)).join('') + f.oval(0, -52, 38, 52, '#e8ae4a') + f.clip(f.d.oval(0, -52, 38, 52), [-2, -1, 0, 1, 2, 3].map(i => f.line(`M${-50} ${-92 + i * 24}l100 ${56}M${50} ${-92 + i * 24}l-100 56`, '#b9802c', 3)).join('')),
  tomato: f => f.oval(0, -32, 38, 31, '#d4483f') + f.path('M0-58l-20-6l12-4l-4-12l12 9l12-9l-4 12l12 4z', STEM, 1.6) + f.shine('M-26-38q6-12 16-14', 6, .55),
  pumpkin: f => f.oval(-42, -48, 34, 46, '#d9752c') + f.oval(42, -48, 34, 46, '#d9752c') + f.oval(-20, -52, 36, 50, '#e58b45') + f.oval(20, -52, 36, 50, '#e58b45') + f.oval(0, -52, 26, 52, '#ef9a50') + f.tube('M0-100q0-18 16-22', STEM, 13) + f.stitch('M-12-90q-10 38 0 76', '#ef9a50'),
  cabbage: f => f.oval(0, -48, 52, 46, '#93ad6b') + f.path('M-52-50q-10 38 40 46q-32-20-28-58z', '#a9c27e') + f.path('M52-50q10 38-40 46q32-20 28-58z', '#a9c27e') + f.path('M-32-56q4-36 32-38q30 4 32 38q-30 24-64 0z', '#b9d18c') + f.line('M0-28v-52M0-50l-18-18M0-60l18-18', '#dfeabc', 4),
  broccoli: f => f.path('M-14-6q4-26-8-48h44q-12 22-8 48q-10 6-20 0z', '#a9c27e') + [[-30, -60, 24], [30, -60, 24], [-14, -82, 25], [17, -82, 25], [0, -62, 26]].map(([x, y, r], i) => f.oval(x, y, r, r - 3, i % 2 ? '#5f8a48' : '#6f9a52') + f.dot(x - 8, y - 6, 3, '#a9c27e') + f.dot(x + 7, y + 2, 3, '#a9c27e')).join(''),
  corn: f => f.path('M-20-10q-6-60 20-102q26 42 20 102q-20 14-40 0z', '#f4cc50') + [-92, -76, -60, -44, -28].map((y, i) => f.line(`M${-14 + (i === 0 ? 8 : 0)} ${y}h${28 - (i === 0 ? 16 : 0)}`, '#d9a532', 3)).join('') + f.line('M0-104v88', '#d9a532', 3) + f.path('M-4-4q-42-6-36-68q22 12 36 68z', LEAF) + f.path('M4-4q42-6 36-68q-22 12-36 68z', MOSS),
  aubergine: f => f.path('M-58-24q0-24 32-26q22-2 40-14q34-18 48 8q12 34-30 52q-38 14-66 4q-24-8-24-24z', '#6a3f74') + f.path('M40-66q30-6 34 22l-12-6l-4 12l-8-12l-12 6z', STEM) + f.tube('M62-60q4-12 14-12', STEM, 8) + f.shine('M-44-30q8-10 26-12', 6, .45),
  pepper: f => f.path('M-38-70q18-16 38-2q20-14 38 2q14 14 8 40q-4 24-14 30q-12 8-18-4q-4 6-14 6t-14-6q-8 12-20 2q-10-10-12-30q-4-26 8-38z', '#6f9a52') + f.line('M-14-64q-10 26-2 56M14-64q10 26 2 56', '#557c40', 4) + f.tube('M0-72q-2-14 14-18', '#8d5c3b', 10) + f.shine('M-32-58q-5 16 0 32', 7, .6),
  mushroom: f => f.path('M-18-4q4-24 0-40h36q-4 16 0 40q-18 8-36 0z', CREAM) + f.path('M-48-40q0-44 48-46q48 2 48 46q-48 16-96 0z', '#c9574a') + f.oval(-22, -62, 8, 6, CREAM) + f.oval(12, -72, 10, 7, CREAM) + f.oval(26, -52, 7, 5, CREAM),
  onion: f => f.path('M0-78q4 14 24 24q22 14 16 32q-8 20-40 20t-40-20q-6-18 16-32q20-10 24-24z', '#d9a860') + f.line('M0-74q-30 30-14 70M0-74q30 30 14 70M0-74v72', '#b98438', 3) + f.line('M-8-2l-4 2M0 0v0M8-2l4 2', DEEP, 3) + f.line('M0-76l-6-14M0-76l8-12', LEAF, 5),
  peas: f => f.path('M-64-34q60 48 128-10q-4 36-40 40q-60 8-88-30z', '#6f9a52') + [-34, -12, 11, 34].map((x, i) => f.oval(x, -26 - (i === 3 ? 5 : 0), 13, 13, '#a9c86a') + f.dot(x - 4, -30, 3, '#e0eeb0')).join('') + f.path('M-64-34q60 36 128-10q-50 62-128 10z', LEAF) + f.tube('M62-42q8-10 4-16', STEM, 5),
};

export const bloom = {
  tulip: (f, x, y, c) => f.path(`M${x - 17} ${y}q-4-26 2-36l8 12l7-18l7 18l8-12q6 10 2 36q-17 16-34 0z`, c, 2),
  daisy: (f, x, y) => Array.from({ length: 8 }, (_, i) => f.at(x, y, f.oval(0, -15, 7, 13, '#fdfaf4'), { r: i * 45 })).join('') + f.oval(x, y, 10, 10, '#f4b73c'),
  sun: (f, x, y, r = 30) => Array.from({ length: 12 }, (_, i) => f.at(x, y, f.path(`M0 ${-r * .5}q${-r * .4}${-r * .55} 0 ${-r}q${r * .4} ${r * .45} 0 ${r}z`, i % 2 ? '#f2bd3c' : '#f7cc50', 1.4), { r: i * 30 })).join('') + f.oval(x, y, r * .62, r * .62, '#8d5c3b'),
};
export { MOSS, LEAF, STEM, WOOD, DEEP, CREAM };
