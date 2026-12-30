// Drawing pieces for the bakery. Every function takes the felt toolbox and returns SVG.
const CRUST = '#cf8e4c', CRUST2 = '#dca25e', DOUGH = '#f3deb0', CREAM = '#fbf1de';
const CHOC = '#7a4a34', ICE = '#f2a7c0';

export const rays = (f, pts, c, w) => f.line(pts, c, w);

/** Toppings, placed over a round top: cx, cy, half width w, height of the dome h. */
export function topping(f, kind, cx, cy, w, h) {
  if (!kind) return '';
  const icing = c => {
    let d = `M${cx - w} ${cy}q${w * .1} ${-h * 1.7} ${w} ${-h * 1.7}q${w * .9} 0 ${w} ${h * 1.7}`;
    const n = 5, step = 2 * w / n;
    for (let i = 0; i < n; i++) d += `q${-step * .1} ${i % 2 ? h * 1.1 : h * .45} ${-step / 2} ${i % 2 ? h * .55 : h * .2}q${-step * .4} 0 ${-step / 2} ${i % 2 ? -h * .55 : -h * .2}`;
    return f.path(d + 'z', c) + f.shine(`M${cx - w * .6} ${cy - h * .8}q${w * .15} ${-h * .55} ${w * .5} ${-h * .65}`, 4, .7);
  };
  if (kind === 'iced') return icing(ICE);
  if (kind === 'choc') return icing(CHOC);
  if (kind === 'sprinkles') {
    const cols = ['#c8506b', '#6fa8b8', '#7e9b5b', '#e8ae4a', '#a58cc0'];
    let s = icing(CREAM);
    for (let i = 0; i < 14; i++) {
      const x = cx - w * .72 + (i % 7) * w * .24 + (i > 6 ? w * .1 : 0), y = cy - h * (i > 6 ? .35 : .95) + (i % 3) * 2;
      s += f.line(`M${x.toFixed(0)} ${y.toFixed(0)}l${i % 2 ? 6 : -5} ${i % 3 ? 4 : -4}`, cols[i % 5], 4.5);
    }
    return s;
  }
  // berry: cream and three strawberries
  return icing(CREAM) + [-.5, .5, 0].map((k, i) => berry(f, cx + w * k, cy - h * (i === 2 ? .9 : .65), Math.min(w * .22, 22))).join('');
}

/** A strawberry with its point at the bottom; x,y is the bottom. */
export const berry = (f, x, y, r) => f.path(`M${x} ${y}c${-r * .5} 0 ${-r * 1.3} ${-r * .9} ${-r} ${-r * 1.6}q${r * .2} ${-r * .6} ${r} ${-r * .5}q${r * .8} ${-r * .1} ${r} ${r * .5}c${r * .3} ${r * .7} ${-r * .5} ${r * 1.6} ${-r} ${r * 1.6}z`, '#d24a55') +
  f.dot(x - r * .4, y - r, r * .09, '#ffe9a8') + f.dot(x + r * .35, y - r * 1.2, r * .09, '#ffe9a8') + f.dot(x, y - r * .55, r * .09, '#ffe9a8') +
  f.path(`M${x} ${y - r * 1.9}l${-r * .7} ${-r * .05}l${r * .45} ${-r * .3}l${r * .1} ${-r * .45}l${r * .3} ${r * .4}l${r * .5} ${r * .1}z`, '#6f9a52', 1.4);

export const loaf = {
  roll: f => f.shade(0, -2, 46, 7) + f.path('M-44-6q-8-40 44-46q52 6 44 46q-6 7-16 7h-56q-12 0-16-7z', CRUST) + f.path('M-32-14q-4-28 32-32q36 4 32 32q-32 8-64 0z', CRUST2, 0) +
    f.line('M-20-36q10 8 8 18M2-42q10 9 8 22M22-36q8 8 6 16', '#f6dcaa', 6),
  baguette: f => f.shade(0, -2, 90, 7) + f.at(0, -26, f.path('M-96 4q0-24 30-24h130q32 0 32 22q0 22-32 22h-130q-30 0-30-20z', CRUST) + f.path('M-82-6q10-10 26-10h122q18 2 20 10q-84 12-168 0z', CRUST2, 0) +
    [-58, -26, 6, 38].map(x => f.line(`M${x} -14q16 8 22 22`, '#f6dcaa', 7)).join(''), { r: -3 }),
  braid: f => f.shade(0, -2, 76, 9) + f.path('M-78-18q4-26 34-28q14-18 44-12q30-8 44 10q30 2 34 28q0 20-24 20h-108q-24 0-24-18z', CRUST) +
    [-48, -16, 16, 48].map((x, i) => f.path(`M${x - 20} -12q2-34 24-42q22 14 14 36q-18 14-38 6z`, i % 2 ? '#d9994f' : CRUST2) + f.line(`M${x - 8} -38q10 4 12 16`, '#f6dcaa', 4)).join('') +
    f.dot(-30, -48, 2.5, '#fff6dc') + f.dot(4, -52, 2.5, '#fff6dc') + f.dot(36, -46, 2.5, '#fff6dc') + f.dot(-2, -30, 2.5, '#fff6dc'),
  pretzel: f => f.shade(0, -2, 52, 7) + f.tube('M-30-10C-64-28-54-86-22-82C2-78 4-50 30-14M30-10C64-28 54-86 22-82C-2-78-4-50-30-14', '#b9713a', 17) +
    [[-44, -56], [-24, -76], [24, -76], [44, -56], [-42, -30], [42, -30], [0, -50]].map(([x, y]) => f.dot(x, y, 3, '#fff8e8')).join(''),
  croissant: f => f.shade(0, -2, 62, 8) + f.path('M-66-4q-2-34 30-46q36-20 72 0q32 12 30 46q-12 8-24-6q-10-14-42-16q-32 2-42 16q-12 14-24 6z', '#dc9a4c') +
    f.path('M-22-56q22-10 44 0l-8 34q-14-4-28 0z', '#eab160') + f.line('M-22-54l8 32M22-54l-8 32M-44-42l10 24M44-42l-10 24', '#a96a33', 4) + f.shine('M-14-50q12-6 24-2', 5, .5),
  cinnamon: f => f.shade(0, -2, 48, 7) + f.path('M-48-24q0-30 48-32q48 2 48 32q0 24-48 24t-48-24z', CRUST2) + f.line('M2-32q8 0 6 6q-10 8-18-2q-6-14 12-16q24-2 26 12q0 16-30 16q-34-2-34-20q4-18 38-18q32 2 38 18', '#8a5030', 6) +
    f.path('M-34-44q20-14 40-8q-2 8 6 6q14-4 26 8q-6 6-12 2q-4 14-10 2q-14-4-22 2q-6 14-12-2q-10-2-16-10z', '#fdf6e6', 1.6),
  eclair: f => f.shade(0, -2, 58, 7) + f.path('M-60-20q0-20 24-20h72q24 0 24 20q0 20-24 20h-72q-24 0-24-20z', CRUST2) + f.line('M-56-19h112', '#fbf1de', 8) +
    f.path('M-52-30q0-16 22-16h60q22 0 22 16q-12 6-24 0q-8 12-18 2q-16 6-28-2q-14 6-34 0z', CHOC) + f.shine('M-38-40h30', 4, .6),
};

export const cake = kind => f => f.shade(0, -2, 90, 10) + f.path('M-78-70v52q0 18 78 18t78-18v-52z', '#e9b86a') + f.path('M-78-46q78 18 156 0v12q-78 18-156 0z', '#c8506b', 1.6) +
  f.stitch('M-70-18q70 16 140 0', '#e9b86a') + f.oval(0, -70, 78, 20, '#f2ca80') + topping(f, kind, 0, -70, 80, 22);

export const cupcake = kind => f => f.shade(0, -2, 40, 6) + f.path('M-36-44h72l-10 40q-2 4-8 4h-36q-6 0-8-4z', '#6fa8b8') +
  f.line('M-22-42l5 40M-6-42l1 40M10-42l-1 40M24-42l-5 40', f.lite('#6fa8b8', .4), 4) + f.path('M-40-44q-4-30 40-32q44 2 40 32q-40 10-80 0z', '#d99c56') + topping(f, kind, 0, -48, 38, 18);

export const donut = kind => f => f.shade(0, -2, 46, 7) + f.path('M-48-30q0-32 48-32t48 32q0 30-48 30t-48-30z', '#d99c56') +
  (kind ? f.path('M-42-36q2-24 42-24t42 24q-2 8-10 6q-4 14-14 2q-6 8-14 4q-8 14-16 2q-10 6-14-4q-12 12-16-4q-8 2-8-6z', kind === 'choc' ? CHOC : kind === 'iced' ? ICE : CREAM) : '') +
  (kind === 'sprinkles' ? [[-28, -38, '#c8506b'], [-16, -52, '#6fa8b8'], [6, -55, '#7e9b5b'], [24, -48, '#e8ae4a'], [30, -34, '#a58cc0'], [-30, -26, '#7e9b5b'], [14, -26, '#c8506b'], [-8, -24, '#6fa8b8']].map(([x, y, c]) => f.line(`M${x} ${y}l6 3`, c, 4.5)).join('') : '') +
  f.oval(0, -38, 13, 9, '#b9783e') + f.flat(f.d.oval(0, -36, 9, 5), '#6b4432') + (kind === 'berry' ? berry(f, -22, -40, 13) + berry(f, 24, -38, 13) : '') + f.shine('M-34-42q6-12 18-14', 4, .6);

export const starCookie = kind => f => f.shade(0, -2, 40, 6) + f.path(f.d.star(0, -39, 44, 5, .56), '#d99c56', { edge: 4 }) + f.stitch(f.d.star(0, -39, 33, 5, .56), '#d99c56') +
  (kind && kind !== 'berry' ? f.path(f.d.star(0, -39, 30, 5, .56), kind === 'choc' ? CHOC : kind === 'iced' ? ICE : CREAM) : '') +
  (kind === 'sprinkles' ? [[-10, -44, '#c8506b'], [8, -48, '#6fa8b8'], [-4, -30, '#7e9b5b'], [12, -32, '#e8ae4a'], [-2, -58, '#a58cc0']].map(([x, y, c]) => f.line(`M${x} ${y}l5 3`, c, 4)).join('') : '') +
  (kind === 'berry' ? berry(f, 0, -26, 15) : '') + (kind ? '' : f.dot(-8, -42, 3.5, CHOC) + f.dot(8, -42, 3.5, CHOC) + f.line('M-8-32q8 7 16 0', CHOC, 3));

export const frosted = (make) => ({ base: make(null), iced: make('iced'), choc: make('choc'), sprinkles: make('sprinkles'), berry: make('berry') });

export const mug = (f, x = 0, y = 0) => f.at(x, y, f.tube('M20-44q28-2 22 18q-6 14-24 12', '#c8506b', 9) + f.path('M-30-58h58q2 44-8 54q-4 4-10 4h-22q-6 0-10-4q-10-10-8-54z', '#c8506b') +
  f.heart(-1, -28, 11, CREAM) + f.oval(-1, -58, 29, 8, '#f2a0b0') + f.flat(f.d.oval(-1, -58, 23, 5), '#7a4a34') + f.oval(-10, -63, 10, 8, '#fdfaf4') + f.oval(6, -61, 11, 8, '#fdfaf4'));
export { CRUST, CRUST2, DOUGH, CREAM, CHOC, ICE };
