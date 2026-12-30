// Shared bits for the New Year's party pictures.
export const C = {
  berry: '#c8506b', moss: '#7e9b5b', blue: '#6fa8b8', honey: '#e8ae4a', gold: '#e9bd57', plum: '#5b3a52', cream: '#fbf1de',
  lilac: '#a58cc0', pink: '#e7a3bd', teal: '#4f9a95', orange: '#e58b45', navy: '#48578c', wood: '#b57c52', woodDark: '#8d5c3b', silver: '#cbd5da',
};
export const PARTY = [C.berry, C.honey, C.blue, C.moss, C.lilac, C.pink];

/** A little four-pointed twinkle. */
export const twinkle = (f, x, y, r, c = '#fff6cf') =>
  f.flat(`M${x} ${y - r}q${r * .18} ${r * .82} ${r} ${r}q${-r * .82} ${r * .18} ${-r} ${r}q${-r * .18} ${-r * .82} ${-r} ${-r}q${r * .82} ${-r * .18} ${r} ${-r}z`, c);

/** Small paper pieces scattered in a box. The same seed always scatters the same way. */
export const bits = (f, x, y, w, h, count, seed = 5, size = 10) => {
  let s = seed * 97 + 11, out = '';
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < count; i++) {
    const px = +(x + r() * w).toFixed(1), py = +(y + r() * h).toFixed(1), a = Math.round(r() * 360), c = PARTY[i % PARTY.length];
    out += f.at(px, py, f.path(f.d.rect(-size / 2, -size / 4, size, size / 2, 2), c, 1), { r: a });
  }
  return out;
};
