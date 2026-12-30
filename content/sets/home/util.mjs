// Shared by the home set's extra item files.
export const item = (id, name, size, art, tags, parts = {}, more = {}) =>
  ({ id, name, size, art: typeof art === 'function' ? { base: art } : art, tags, parts, ...more });
export const food = (bites = 2) => ({ food: { bites }, weight: 'light' });
export const C = { berry: '#c8506b', moss: '#7e9b5b', leaf: '#93ad6b', blue: '#6fa8b8', honey: '#e8ae4a', cream: '#fbf1de', plum: '#5b3a52', ink: '#4a2f42',
  wood: '#b57c52', woodD: '#8d5c3b', woodL: '#d3a173', pink: '#e7a3bd', lilac: '#a58cc0', teal: '#4f9a95', orange: '#e58b45', crust: '#cf8e4c', crumb: '#f3d39a' };
/** A happy little face: two eyes, cheeks and a smile, centred on x, y. */
export const face = (f, x, y, s = 1) => f.dot(x - 13 * s, y, 4.5 * s, C.ink) + f.dot(x + 13 * s, y, 4.5 * s, C.ink) + f.dot(x - 11.5 * s, y - 1.5 * s, 1.5 * s, '#fff') + f.dot(x + 14.5 * s, y - 1.5 * s, 1.5 * s, '#fff') +
  f.blush(x - 22 * s, y + 9 * s, 9 * s, 6 * s) + f.blush(x + 22 * s, y + 9 * s, 9 * s, 6 * s) + f.line(`M${x - 7 * s} ${y + 8 * s}q${7 * s} ${7 * s} ${14 * s} 0`, C.ink, 2.6 * s);
