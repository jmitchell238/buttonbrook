// Drawing pieces for the dress shop, shared by its items, clothes and scene.
export const C = { berry: '#c8506b', moss: '#7e9b5b', leaf: '#93ad6b', blue: '#6fa8b8', honey: '#e8ae4a', gold: '#e9bd57', cream: '#fbf1de', plum: '#5b3a52', ink: '#4a2f42',
  wood: '#b57c52', woodD: '#8d5c3b', woodL: '#d3a173', pink: '#e7a3bd', lilac: '#a58cc0', teal: '#4f9a95', orange: '#e58b45', silver: '#cbd5da', red: '#c4453f', white: '#fdfaf4' };

export const item = (id, name, size, art, tags, parts = {}, more = {}) =>
  ({ id, name, size, art: typeof art === 'function' ? { base: art } : art, tags: ['shop', ...tags], parts, ...more });

export const face = (f, x, y, s = 1) => f.dot(x - 13 * s, y, 4.5 * s, C.ink) + f.dot(x + 13 * s, y, 4.5 * s, C.ink) + f.dot(x - 11.5 * s, y - 1.5 * s, 1.5 * s, '#fff') + f.dot(x + 14.5 * s, y - 1.5 * s, 1.5 * s, '#fff') +
  f.blush(x - 22 * s, y + 9 * s, 9 * s, 6 * s) + f.blush(x + 22 * s, y + 9 * s, 9 * s, 6 * s) + f.line(`M${x - 7 * s} ${y + 8 * s}q${7 * s} ${7 * s} ${14 * s} 0`, C.ink, 2.6 * s);

/** A small four-point glint. */
export const glint = (f, x, y, r, c = '#fff6cf') => f.flat(`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`, c);
