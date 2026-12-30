// Small drawing helpers for the Christmas village items.
export const INK = '#4a2f42', RED = '#c4453f', BERRY = '#c8506b', PINE = '#4f7d5c', PINE2 = '#628f68', PINE3 = '#3f6f4f', GOLD = '#e9bd57', CREAM = '#fbf1de',
  WOOD = '#b57c52', WOODD = '#8d5c3b', WOODL = '#d3a173', BLUE = '#6fa8b8', NAVY = '#48578c', SNOW = '#f6f9fc', ICE = '#bfe0ee', ORANGE = '#e58b45', STONE = '#e9dcc4', COAL = '#4a3f52';

export const item = (id, name, size, art, tags, parts = {}, more = {}) =>
  ({ id, name, size, art: typeof art === 'function' ? { base: art } : art, tags: ['christmas', ...tags], parts, ...more });
export const light = { weight: 'light' };
export const food = (bites = 2) => ({ food: { bites }, weight: 'light' });

/** A soft friendly face: two bright eyes, cheeks and a small smile. */
export function face(f, x, y, r, { mouth = true, shut = false } = {}) {
  const eye = ex => shut ? f.line(`M${ex - r * .15} ${y}q${r * .15} ${r * .18} ${r * .3} 0`, INK, Math.max(2, r * .1))
    : f.flat(f.d.oval(ex, y, r * .11, r * .14), INK) + f.dot(ex + r * .04, y - r * .06, r * .045, '#fff');
  return eye(x - r * .38) + eye(x + r * .38) + f.blush(x - r * .56, y + r * .34, r * .28, r * .22) + f.blush(x + r * .56, y + r * .34, r * .28, r * .22) +
    (mouth ? f.line(`M${x - r * .2} ${y + r * .42}q${r * .2} ${r * .2} ${r * .4} 0`, INK, Math.max(1.8, r * .09)) : '');
}

export const bow = (f, x, y, s, c) => f.at(x, y, f.path('M-4 0C-26-24-44-14-40 2C-38 18-20 14-4 4Z', c) + f.path('M4 0C26-24 44-14 40 2C38 18 20 14 4 4Z', c) +
  f.path('M-4 4l-18 26l10-2l4 9l12-29zM4 4l18 26l-10-2l-4 9l-12-29z', f.dark(c, .9), 1.6) + f.oval(0, 1, 9, 10, c), { s });

export const berries = (f, x, y) => f.dot(x, y, 7, RED) + f.dot(x + 11, y + 4, 6, '#d65a50') + f.dot(x + 2, y + 11, 6, '#b03a39') + f.dot(x - 2, y - 2, 2, '#fff');

/** A holly leaf. */
export const holly = (f, x, y, r, c = PINE, s = 1) => f.at(x, y, f.path('M-26 0q6-4 8-13q8 6 14-3q8 9 16 0l14 16q-10 5-14 16q-8-9-16 0q-6-9-14-3q-2-9-8-13z', c, 2.2) + f.line('M-20 0H20', f.lite(c, .3), 2.2), { r, s });

/** One skirt of a fir tree: peak at y - h, scalloped hem at y. */
export const tier = (f, x, y, w, h, c) => {
  let d = `M${x} ${y - h}C${x + w * .12} ${y - h * .62} ${x + w * .34} ${y - h * .3} ${x + w / 2} ${y - 10}`;
  const n = 4, step = w / n;
  for (let i = 0; i < n; i++) d += `q${-step / 2} ${Math.min(28, h * .2)} ${-step} 0`;
  return f.path(d + `C${x - w * .34} ${y - h * .3} ${x - w * .12} ${y - h * .62} ${x} ${y - h}Z`, c);
};
/** A whole little fir with its foot at x, y. */
export const fir = (f, x, y, w, h, snow = false) => f.wood(x - w * .08, y - h * .14, w * .16, h * .14, 4, WOODD) +
  tier(f, x, y - h * .12, w, h * .44, PINE) + tier(f, x, y - h * .34, w * .78, h * .42, PINE2) + tier(f, x, y - h * .56, w * .56, h * .44, PINE) +
  (snow ? f.path(`M${x} ${y - h}q${w * .14} ${h * .14} ${w * .17} ${h * .22}q${-w * .08} ${-h * .04} ${-w * .12} ${h * .02}q${-w * .06} ${-h * .06} ${-w * .12} ${-h * .01}q${-w * .03} ${-h * .05} ${-w * .1} ${-h * .02}q${w * .04} ${-h * .1} ${w * .17} ${-h * .21}z`, SNOW, 1.4) : '');

/** A round lump of snow with a soft blue shadow side. */
export const ball = (f, cx, cy, rx, ry) => f.path(f.d.oval(cx, cy, rx, ry), '#eef4fb', 0) +
  f.flat(f.d.oval(cx - rx * .1, cy - ry * .12, rx * .84, ry * .8), '#fdfeff') +
  f.line(`M${cx + rx * .78} ${cy - ry * .2}q${rx * .06} ${ry * .75} ${-rx * .66} ${ry * .9}`, '#c3d6ec', Math.max(3, rx * .1), 'opacity=".85"') +
  f.line(f.d.oval(cx, cy, rx, ry), '#94aed0', Math.max(2.4, rx * .05)) +
  [[-.45, -.2], [.1, .45], [.35, -.35], [-.15, -.6], [-.55, .3], [.5, .2]].map(([a, b], i) => f.dot(+(cx + a * rx).toFixed(1), +(cy + b * ry).toFixed(1), +Math.max(1.6, rx * (i % 2 ? .045 : .03)).toFixed(1), '#b9d0ea')).join('');
