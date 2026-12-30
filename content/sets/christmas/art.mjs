// Small drawing helpers shared by the Christmas item files (not an items file, so the build does not read it directly).
export const INK = '#4a2f42';
export const RED = '#c4453f', PINE = '#4f7d5c', PINE2 = '#628f68', GOLD = '#e9bd57', CREAM = '#fbf1de', WOOD = '#b57c52', WOODD = '#8d5c3b', STRAW = '#e6c46c';

/** A soft friendly face: eyes (open or gently closed), cheeks and a small smile, centred on a head at cx, cy of radius r. */
export function face(f, cx, cy, r, { shut = false, mouth = true } = {}) {
  const ex = r * .38, ey = cy + r * .04;
  const eye = x => shut
    ? f.line(`M${x - r * .15} ${ey - 1}q${r * .15} ${r * .17} ${r * .3} 0`, INK, Math.max(2, r * .1))
    : f.flat(f.d.oval(x, ey, r * .11, r * .14), INK) + f.dot(x + r * .04, ey - r * .06, r * .045, '#fff');
  return eye(cx - ex) + eye(cx + ex) + f.blush(cx - r * .56, cy + r * .38, r * .28, r * .22) + f.blush(cx + r * .56, cy + r * .38, r * .28, r * .22) +
    (mouth ? f.line(`M${cx - r * .2} ${cy + r * .46}q${r * .2} ${r * .2} ${r * .4} 0`, INK, Math.max(1.8, r * .09)) : '');
}

/** A loop of thread at the top of a tree ornament. */
export const loop = (f, y) => f.line(`M-7 ${y}q-6-14 7-14q13 0 7 14`, GOLD, 3.5);

/** A ribbon bow centred at x, y. */
export const bow = (f, x, y, s, c) => f.at(x, y, f.path('M-4 0C-26-24-44-14-40 2C-38 18-20 14-4 4Z', c) + f.path('M4 0C26-24 44-14 40 2C38 18 20 14 4 4Z', c) +
  f.path('M-4 4l-18 26l10-2l4 9l12-29zM4 4l18 26l-10-2l-4 9l-12-29z', f.dark(c, .9), 1.6) + f.oval(0, 1, 9, 10, c), { s });

/** A red and white candy cane with its foot at 0,0. */
export const cane = f => {
  const d = 'M14 -6V-70a20 20 0 0 0 -40 0v10';
  return f.tube(d, '#fdfaf4', 15) + f.line(d, RED, 14, 'stroke-dasharray="11 13" style="stroke-linecap:butt"') + f.line('M10-12V-68', '#fff', 3, 'opacity=".55"');
};

/** A rounded gingerbread-style star. */
export const cookieStar = (f, cx, cy, r) => f.path(f.d.star(cx, cy, r, 5, .55), '#d39a5b') + f.stitch(f.d.star(cx, cy, r * .6, 5, .55), '#fdfaf4', 1) + f.dot(cx, cy, r * .14, RED);
