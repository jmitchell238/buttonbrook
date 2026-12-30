// Small drawing helpers shared by the outdoor items.
export const C = {
  berry: '#c8506b', moss: '#7e9b5b', leaf: '#8fb066', pine: '#4f7d5c', blue: '#6fa8b8', water: '#8fd0de', honey: '#e8ae4a',
  cream: '#fbf1de', plum: '#5b3a52', ink: '#4a2f42', wood: '#b57c52', woodD: '#8d5c3b', woodL: '#d3a173', red: '#c4453f',
  pink: '#e7a3bd', lilac: '#a58cc0', orange: '#e58b45', brown: '#8a5a44', soil: '#7a5240', sand: '#edd29a', white: '#fdfaf4',
  grey: '#b9b3b8', silver: '#cbd5da', teal: '#4f9a95', navy: '#48578c', yellow: '#f4c64f', rose: '#d96d80',
};

/** Two bright felt eyes with a glint, a smile and rosy cheeks. Never button eyes. */
export function face(f, x, y, s = 1, { smile = true, gap = 14 } = {}) {
  const g = gap * s;
  let o = '';
  for (const ex of [x - g, x + g]) o += f.dot(ex, y, 4.6 * s, C.ink) + f.dot(ex - 1.6 * s, y - 1.8 * s, 1.7 * s, '#ffffff');
  if (smile) o += f.line(`M${x - 6 * s} ${y + 8 * s}q${6 * s} ${6 * s} ${12 * s} 0`, C.ink, 2.6 * s);
  return o + f.blush(x - g - 7 * s, y + 8 * s, 8 * s, 5 * s) + f.blush(x + g + 7 * s, y + 8 * s, 8 * s, 5 * s);
}

export const leaf = (f, x, y, a, c = C.moss, k = 1) =>
  f.at(x, y, f.path('M0 0q-20-20 0-50q20 30 0 50z', c, 2) + f.line('M0-6v-32', f.lite(c, .35), 2), { r: a, s: k });

/** A round flower: petals round a middle. */
export function flower(f, x, y, r, c, mid = C.honey, petals = 6) {
  let o = '';
  for (let i = 0; i < petals; i++) {
    const a = i * Math.PI * 2 / petals - Math.PI / 2;
    o += f.oval(+(x + Math.cos(a) * r * .62).toFixed(1), +(y + Math.sin(a) * r * .62).toFixed(1), r * .46, r * .46, c, { edge: 1.6 });
  }
  return o + f.oval(x, y, r * .42, r * .42, mid, { edge: 1.6 });
}

export const tulip = (f, x, y, c, k = 1) =>
  f.at(x, y, f.tube('M0 0V-52', C.moss, 6) + leaf(f, -2, -4, -38, C.leaf, .7) + leaf(f, 2, -10, 40, C.moss, .7) +
    f.path('M-19-78q4 8 10 10q3-14 9-18q6 4 9 18q6-2 10-10q8 38-19 38t-19-38z', c), { s: k });

/** A clump of leafy canopy made of overlapping rounds. */
export function canopy(f, rounds, c) {
  let o = '';
  for (const [x, y, r] of rounds) o += f.oval(x, y, r, r * .9, c);
  for (const [x, y, r] of rounds) o += f.flat(f.d.oval(x - r * .1, y - r * .08, r * .82, r * .72), c, 'opacity=".55"') +
    f.line(`M${x - r * .5} ${y - r * .2}q${r * .15} ${-r * .3} ${r * .45} ${-r * .28}M${x + r * .1} ${y + r * .25}q${r * .2} ${r * .12} ${r * .42} ${-r * .05}`, f.lite(c, .3), 5, 'opacity=".75"');
  return o;
}

export const item = (id, name, size, art, tags, parts = {}, more = {}) =>
  ({ id, name, size, art: typeof art === 'function' ? { base: art } : art, tags: ['outdoor', ...tags], parts, ...more });
export const light = { weight: 'light' };
export const food = (bites = 2) => ({ food: { bites }, weight: 'light' });
