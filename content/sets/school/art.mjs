// Drawing pieces for the schoolroom.
export const C = { berry: '#c8506b', moss: '#7e9b5b', leaf: '#93ad6b', blue: '#6fa8b8', honey: '#e8ae4a', gold: '#e9bd57', cream: '#fbf1de', plum: '#5b3a52', ink: '#4a2f42',
  wood: '#b57c52', woodD: '#8d5c3b', woodL: '#d3a173', pink: '#e7a3bd', lilac: '#a58cc0', teal: '#4f9a95', orange: '#e58b45', silver: '#cbd5da', red: '#c4453f', white: '#fdfaf4', board: '#47705f' };

export const item = (id, name, size, art, tags, parts = {}, more = {}) =>
  ({ id, name, size, art: typeof art === 'function' ? { base: art } : art, tags: ['school', ...tags], parts, ...more });
export const light = (more = {}) => ({ weight: 'light', ...more });

export const face = (f, x, y, s = 1) => f.dot(x - 13 * s, y, 4.5 * s, C.ink) + f.dot(x + 13 * s, y, 4.5 * s, C.ink) + f.dot(x - 11.5 * s, y - 1.5 * s, 1.5 * s, '#fff') + f.dot(x + 14.5 * s, y - 1.5 * s, 1.5 * s, '#fff') +
  f.blush(x - 22 * s, y + 9 * s, 9 * s, 6 * s) + f.blush(x + 22 * s, y + 9 * s, 9 * s, 6 * s) + f.line(`M${x - 7 * s} ${y + 8 * s}q${7 * s} ${7 * s} ${14 * s} 0`, C.ink, 2.6 * s);
export const flower = (f, x, y, r, c) => [0, 1, 2, 3, 4].map(i => f.oval(+(x + r * Math.cos(i * 1.2566 - 1.57)).toFixed(1), +(y + r * Math.sin(i * 1.2566 - 1.57)).toFixed(1), r * .72, r * .72, c, { edge: 1.6 })).join('') + f.oval(x, y, r * .62, r * .62, C.honey, { edge: 1.6 });
