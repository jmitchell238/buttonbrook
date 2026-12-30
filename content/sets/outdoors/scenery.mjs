// Sky, hills and ground for the outdoor scenes. Backdrops have no stitches.
const SKY = {
  day: ['#86c5e3', '#bde2ee', '#eef5e2'],
  dusk: ['#6d5c99', '#d8819b', '#ffcb8e'],
  night: ['#1b1f4e', '#2d3776', '#5a6aa3'],
};
/** A land colour as it looks at this time of day. */
export const shader = (f, time) => c => time === 'day' ? c : time === 'dusk' ? f.mix(c, '#a8526e', .24) : f.mix(c, '#232b63', .56);

const rnd = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const n = v => v.toFixed(0);

export function sky(f, W, time, sun = [520, 190], duskX = sun[0]) {
  let s = `<rect width="${W}" height="900" fill="${f.gradient('sky' + time, [[0, SKY[time][0]], [.55, SKY[time][1]], [.92, SKY[time][2]]])}"/>`;
  const r = rnd(19);
  if (time === 'night') {
    for (let i = 0; i < 150; i++) s += f.dot(n(r() * W), n(r() * 520), (1.5 + r() * 2.6).toFixed(1), '#fff2c4', `opacity="${(.45 + r() * .55).toFixed(2)}"`);
    for (let i = 0; i < 9; i++) { const x = r() * W, y = 40 + r() * 340; s += f.flat(f.d.star(+n(x), +n(y), 11, 4, .34), '#fff6d0'); }
    // a crescent: one path, so no patch of another colour shows beside it
    s += f.glow(sun[0], sun[1], 190, '#fff0c0', .6) +
      f.path(`M${sun[0] - 6} ${sun[1] - 66}a66 66 0 1 0 70 100a58 58 0 0 1 -70 -100z`, '#fdf3d6', 0);
  } else if (time === 'dusk') {
    s += f.glow(duskX, 470, 380, '#ffd48a', .9) + f.oval(duskX, 430, 82, 82, '#ffa45e', { edge: 0 });
  } else {
    s += f.glow(sun[0], sun[1], 180, '#fff2b0', .85) + f.oval(sun[0], sun[1], 64, 64, '#ffd45e') +
      f.blush(sun[0] - 30, sun[1] + 12, 15, 10) + f.blush(sun[0] + 30, sun[1] + 12, 15, 10) +
      f.line(`M${sun[0] - 28} ${sun[1] - 10}q9-10 18 0M${sun[0] + 10} ${sun[1] - 10}q9-10 18 0M${sun[0] - 18} ${sun[1] + 16}q18 18 36 0`, '#b0742c', 6);
  }
  const cloud = { day: '#ffffff', dusk: '#f7b7a8', night: '#46508f' }[time];
  for (const [x, y, k] of [[180, 300, 1], [900, 150, 1.25], [1420, 340, .75], [1900, 180, 1], [2420, 300, 1.15]]) {
    if (x > W) continue;
    s += `<g transform="translate(${x} ${y}) scale(${k})" opacity="${time === 'night' ? .8 : .96}">` +
      f.paper('M-130 30q-30-46 24-54q4-52 62-44q34-46 90-12q54-16 62 30q58 4 36 52q-6 14-30 14h-220q-20 0-24 14z', cloud, { edge: 0 }) + '</g>';
  }
  return s;
}

const tree = (f, c, x, y, k) => f.flat(f.d.rect(x - 6 * k, y - 30 * k, 12 * k, 34 * k, 4), c('#8d5c3b')) +
  [[-24, -52, 28], [24, -54, 26], [0, -78, 32], [0, -44, 28]].map(([a, b, r]) => f.oval(x + a * k, y + b * k, r * k, r * k, c('#6f9160'), { edge: 0 })).join('');
const pine = (f, c, x, y, k) => f.path(`M${x} ${y - 112 * k}l${30 * k} ${44 * k}h${-12 * k}l${30 * k} ${44 * k}h${-96 * k}l${30 * k} ${-44 * k}h${-12 * k}z`, c('#4f7d5c'), 0);
function cottage(f, c, time, x, y, wall, roof) {
  const lit = time !== 'day', win = lit ? '#ffdf8a' : c('#cfe8ee');
  return f.flat(f.d.rect(x + 26, y - 106, 16, 32, 3), c('#8d5c3b')) + f.path(f.d.rect(x - 42, y - 62, 84, 66, 8), c(wall), 0) +
    f.path(`M${x - 56} ${y - 56}L${x} ${y - 106}l56 50q-4 10-14 4L${x} ${y - 90}l-42 38q-10 6-14-4z`, c(roof), 0) + f.path(`M${x - 44} ${y - 56}L${x} ${y - 94}l44 38z`, c(roof), 0) +
    (lit ? f.glow(x - 17, y - 36, 34, '#ffd77a', .8) : '') + f.flat(f.d.rect(x - 28, y - 46, 22, 22, 4), win) + f.flat(f.d.rect(x + 8, y - 38, 20, 42, 9), c('#8d5c3b'));
}

/** Three layers of hills with trees and far-off cottages. */
export function hills(f, W, time) {
  const c = shader(f, time);
  const far = { day: '#a7c7b4', dusk: '#a97f98', night: '#2f3d6e' }[time];
  const mid = c('#9dba74'), nearer = c('#8aab66');
  let s = f.path(`M0 620q220-190 480-40q190-170 470-20q240-200 520-10q200-150 430-20q260-200 520-20q160-90 ${W - 2420} 0V900H0z`, far, 0);
  s += f.path(`M0 690q300-130 640 0q330 90 620-30q280-90 560 20q260 90 560-30q230-60 ${W - 2380} 10V900H0z`, mid, 0);
  const r = rnd(5);
  for (let x = 70; x < W; x += 150 + r() * 130) {
    const y = 668 + r() * 44;
    s += r() > .45 ? tree(f, c, +n(x), +n(y), .6 + r() * .35) : pine(f, c, +n(x), +n(y), .6 + r() * .4);
  }
  s += cottage(f, c, time, 1060, 700, '#f6e3c5', '#c8506b') + cottage(f, c, time, 1640, 672, '#cfe0e2', '#8d5c3b') + cottage(f, c, time, 2200, 706, '#f7d98c', '#4f8595');
  s += f.path(`M0 752q360-80 720-10q420 66 800-20q380-60 ${W - 1520} 14V900H0z`, nearer, 0);
  return s;
}

export function lawn(f, W, time, top = 800) {
  const c = shader(f, time);
  let s = f.flat(`M0 ${top + 20}Q${W * .25} ${top - 24} ${W * .5} ${top + 8}T${W} ${top}V1200H0z`, f.gradient('lawn' + time, [[0, c('#a3c272')], [.45, c('#8fb066')], [1, c('#769954')]]));
  const r = rnd(41);
  let dark = '', lite = '';
  for (let i = 0; i < W * .7; i++) {
    const x = r() * W, y = top + 40 + r() * (1190 - top - 40), stroke = `M${n(x)} ${n(y)}l${n(r() * 8 - 4)} ${n(-5 - r() * 7)}`;
    if (i % 2) dark += stroke; else lite += stroke;
  }
  s += f.line(dark, c('#6c8c4a'), 2.4, 'opacity=".45"') + f.line(lite, c('#c6dd94'), 2.2, 'opacity=".4"');
  return s;
}

export function daisies(f, W, time, list) {
  const c = shader(f, time), colours = ['#fbf1de', '#e7a3bd', '#f4c64f', '#a58cc0'];
  return list.map(([x, y], i) => {
    let p = '';
    for (let k = 0; k < 5; k++) { const a = k * 1.2566; p += f.dot(n(x + Math.cos(a) * 8), n(y + Math.sin(a) * 5), 6, c(colours[i % 4])); }
    return p + f.dot(x, y, 4.5, c('#e8ae4a')) + f.line(`M${x - 18} ${y + 14}q6-10 12-4M${x + 18} ${y + 14}q-6-10-12-4`, c('#6c8c4a'), 4);
  }).join('');
}

export const pavers = (f, time, list) => list.map(([x, y, rx]) => f.oval(x, y + 6, rx, rx * .27, shader(f, time)('#6c8c4a'), { edge: 0, opacity: .5 }) +
  f.oval(x, y, rx, rx * .27, shader(f, time)('#d9cbb4'), { edge: 0 })).join('');

export function fence(f, x1, x2, y, time) {
  const c = shader(f, time), wood = c('#f3e4c6');
  let s = f.flat(f.d.rect(x1, y + 4, x2 - x1, 16, 8), '#3d2236', 'opacity=".12"') +
    f.path(f.d.rect(x1, y - 76, x2 - x1, 16, 8), c('#dcc59c'), 0) + f.path(f.d.rect(x1, y - 30, x2 - x1, 16, 8), c('#dcc59c'), 0);
  for (let x = x1 + 10; x < x2 - 24; x += 52) s += f.path(`M${x} ${y}v-94q0-6 4-10l9-9l9 9q4 4 4 10v94z`, wood, 1.6);
  return s;
}

export function bush(f, time, x, y, k = 1, bloom = '#e7a3bd') {
  const c = shader(f, time);
  return `<g transform="translate(${x} ${y}) scale(${k})">${f.shade(0, 0, 120, 16)}${[[-64, -34, 48], [62, -36, 50], [-22, -68, 56], [30, -66, 52], [0, -34, 60]]
    .map(([a, b, r]) => f.oval(a, b, r, r * .86, c('#6f9160'), { edge: 0 }) + f.flat(f.d.oval(a - 8, b - 10, r * .66, r * .5), c('#86a870'))).join('')}${
    [[-70, -40], [-30, -88], [12, -52], [48, -84], [74, -34], [-12, -24]].map(([a, b]) => f.dot(a, b, 9, c(bloom)) + f.dot(a, b, 3.5, c('#f4c64f'))).join('')}</g>`;
}

export function fireflies(f, time, list) {
  if (time === 'day') return '';
  return list.map(([x, y]) => f.glow(x, y, 24, '#fff2a0', time === 'night' ? 1 : .6) + f.dot(x, y, 3.6, '#fffbe0')).join('');
}

/** Warm light on the ground round lamps and fires after dark. */
export const pools = (f, time, lights) => time === 'day' ? '' : lights.map(([x, y, r, c]) => {
  const o = time === 'night' ? .5 : .3;
  return f.glow(x, y, r, c, o) + (y < 700 ? '' : `<g transform="translate(${x} 1010) scale(1 .3)">${f.glow(0, 0, r * 1.2, c, o * 1.3)}</g>`);
}).join('');
