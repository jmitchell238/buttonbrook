// Small shared drawings for the clinic set.
export const C = { berry: '#c8506b', moss: '#7e9b5b', leaf: '#93ad6b', blue: '#6fa8b8', mint: '#8fc3b4', honey: '#e8ae4a', cream: '#fbf1de', white: '#fdfaf4', plum: '#5b3a52', ink: '#4a2f42',
  wood: '#b57c52', woodD: '#8d5c3b', woodL: '#d3a173', pink: '#e7a3bd', lilac: '#a58cc0', teal: '#4f9a95', orange: '#e58b45', silver: '#cbd5da', grey: '#b9b3b8' };

export const item = (id, name, size, art, tags, parts = {}, more = {}) =>
  ({ id, name, size, art: typeof art === 'function' ? { base: art } : art, tags: ['clinic', ...tags], parts, ...more });

/** A friendly face. mood 'happy' smiles widely; 'meh' is a small, hopeful look (never crying). */
export const face = (f, x, y, s = 1, mood = 'happy') =>
  (mood === 'happy'
    ? f.dot(x - 14 * s, y, 5 * s, C.ink) + f.dot(x + 14 * s, y, 5 * s, C.ink) + f.dot(x - 12.4 * s, y - 1.8 * s, 1.7 * s, '#fff') + f.dot(x + 15.6 * s, y - 1.8 * s, 1.7 * s, '#fff') +
      f.line(`M${x - 8 * s} ${y + 8 * s}q${8 * s} ${10 * s} ${16 * s} 0`, C.ink, 3 * s)
    : f.dot(x - 14 * s, y + 1 * s, 4.5 * s, C.ink) + f.dot(x + 14 * s, y + 1 * s, 4.5 * s, C.ink) + f.dot(x - 12.6 * s, y - .6 * s, 1.5 * s, '#fff') + f.dot(x + 15.4 * s, y - .6 * s, 1.5 * s, '#fff') +
      f.line(`M${x - 19 * s} ${y - 9 * s}l${9 * s} ${-4 * s}M${x + 19 * s} ${y - 9 * s}l${-9 * s} ${-4 * s}`, C.ink, 2.4 * s) + f.line(`M${x - 6 * s} ${y + 12 * s}q${6 * s} ${-4 * s} ${12 * s} 0`, C.ink, 2.6 * s)) +
  f.blush(x - 24 * s, y + 9 * s, 10 * s, 7 * s) + f.blush(x + 24 * s, y + 9 * s, 10 * s, 7 * s);

/** A sticking plaster, centred on x, y, turned r degrees. */
export const plaster = (f, x, y, r = 0, s = 1, c = '#f0c39a') => f.at(x, y, f.rect(-26, -10, 52, 20, 10, c) + f.rect(-9, -10, 18, 20, 4, f.lite(c, .45), { edge: 1.2 }) +
  [-19, 19].map(u => f.dot(u, -3, 1.8, f.dark(c, .75)) + f.dot(u, 4, 1.8, f.dark(c, .75))).join(''), { r, s });

/** A bandage wrap: a cream band with its turns showing. */
export const wrap = (f, x, y, w, h, r = 0) => f.at(x, y, f.rect(-w / 2, -h / 2, w, h, h / 2.4, C.white) + f.line(`M${-w / 2 + 4} ${-h * .1}l${w - 8} ${-h * .22}M${-w / 2 + 4} ${h * .28}l${w - 8} ${-h * .22}`, '#dfd0b8', 2.6), { r });

/** A ribbon bow. */
export const bow = (f, x, y, c = C.berry, s = 1) => f.at(x, y, f.path('M0 0q-28-22-28 0t28 0zM0 0q28-22 28 0t-28 0z', c) + f.tube('M-3 4l-8 18M3 4l8 18', c, 5) + f.oval(0, 0, 7, 7, f.dark(c, .9)), { s });
