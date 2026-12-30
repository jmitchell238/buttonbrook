// Shared bits for the New Year's rooftop pictures.
import { C, PARTY, twinkle } from '../new_year/art.mjs';
export { C, PARTY, twinkle };

export const INK = '#3d2a40';

export const item = (id, name, size, art, tags, parts = {}, more = {}) =>
  ({ id, name, size, art: typeof art === 'function' ? { base: art } : art, tags: ['new_year', ...tags], parts, ...more });
export const light = { weight: 'light' };

/** Points are numbers to one place, so the pictures stay small. */
export const n = v => +v.toFixed(1);

/** A felt crescent moon centred on x, y. */
export const moon = (f, x, y, r, c = '#fdf0c4') =>
  f.path(`M${n(x + r * .3)} ${n(y - r)}A${r} ${r} 0 1 0 ${n(x + r * .95)} ${n(y + r * .45)}A${n(r * .85)} ${n(r * .85)} 0 0 1 ${n(x + r * .3)} ${n(y - r)}z`, c);

/** Two closed, happy eyes and a small mouth. */
export const dozy = (f, x, y, gap = 12) =>
  f.line(`M${x - gap - 6} ${y}q6 6 12 0M${x + gap - 6} ${y}q6 6 12 0M${x - 4} ${y + 9}q4 4 8 0`, INK, 2.6) +
  f.blush(x - gap - 8, y + 9, 8, 5) + f.blush(x + gap + 8, y + 9, 8, 5);
/** Two bright eyes, a smile and rosy cheeks. */
export const awake = (f, x, y, gap = 12) =>
  [x - gap, x + gap].map(e => f.dot(e, y, 4.4, INK) + f.dot(e - 1.5, y - 1.6, 1.6, '#fff')).join('') +
  f.line(`M${x - 6} ${y + 8}q6 6 12 0`, INK, 2.6) + f.blush(x - gap - 8, y + 9, 8, 5) + f.blush(x + gap + 8, y + 9, 8, 5);
