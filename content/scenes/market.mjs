// The market square: three stalls, a flower cart, a fountain and a puppet theatre under an open sky.
import { veg, bloom } from '../sets/market/art.mjs';

const W = 2800, H = 1200, BASE = 850;
const LIGHTS = [[2730, 380, 480, '#ffd27a'], [440, 520, 330, '#ffc870'], [990, 520, 330, '#ffc870'], [1540, 520, 330, '#ffc870'], [2470, 620, 280, '#ffd998']];

// houses along the back: x, width, wall height, roof height, wall, roof
const HOUSES = (() => {
  const walls = ['#f2c9b0', '#f6e3c5', '#cfe0d8', '#e8c8dc', '#f7d98c'], roofs = ['#b4584f', '#5b7d94', '#4f7d5c', '#8a5a7a', '#c9704f'];
  const widths = [250, 210, 290, 230, 260, 200, 280, 240, 220, 270, 230, 180], heights = [330, 390, 290, 360, 320, 410, 300, 370, 330, 390, 300, 350];
  let x = -30;
  return widths.map((w, i) => { const h = { x, w, h: heights[i], r: 70 + (i % 3) * 22, wall: walls[i % 5], roof: roofs[(i * 2) % 5] }; x += w; return h; });
})();
const windowsOf = o => {
  const list = [], cols = o.w > 240 ? 3 : 2;
  for (let r = 0; r < 2; r++) for (let c = 0; c < cols; c++) list.push([o.x + (c + 1) * o.w / (cols + 1) - 24, BASE - o.h + 46 + r * 104, 48, 60]);
  return list;
};

function square(f) {
  let s = f.flat(f.d.rect(0, 0, W, 884), '#c9dfe2');
  for (const o of HOUSES) {
    s += f.flat(`M${o.x} ${BASE}v-${o.h}l${o.w / 2} -${o.r}l${o.w / 2} ${o.r}v${o.h}z`, o.wall) +
      f.line(`M${o.x} ${BASE - o.h}l${o.w / 2} -${o.r - 8}l${o.w / 2} ${o.r - 8}`, o.roof, 24) + f.flat(f.d.rect(o.x, BASE - o.h - 4, o.w, 16), o.roof) +
      f.line(`M${o.x} ${BASE - o.h}V${BASE}`, f.dark(o.wall, .88), 4);
    for (const [x, y, w, h] of windowsOf(o)) s += f.flat(f.d.rect(x - 6, y - 6, w + 12, h + 12, 20), '#fbf1de') + f.flat(f.d.rect(x, y, w, h, 16), '#8fb8c6') + f.line(`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`, '#fbf1de', 4) + f.flat(f.d.rect(x - 8, y + h + 4, w + 16, 10, 5), o.roof);
  }
  // low hedge and wall
  s += f.flat(f.d.rect(0, BASE - 10, W, 44), '#c9b79c');
  for (let x = 0; x < W; x += 70) s += f.flat(f.d.oval(x + 35, BASE - 8, 44, 26), x % 140 ? '#7e9b5b' : '#8fab6b');
  // cobbles
  s += f.flat(f.d.rect(0, 874, W, H - 874), '#cdb49a');
  for (let r = 0, y = 884; y < H; r++) {
    const h = 30 + r * 5, step = h * 2.2;
    for (let x = -(r % 2) * step / 2; x < W; x += step) s += f.flat(f.d.rect(x + 3, y + 2, step - 6, h - 4, h * .45), ['#dcc6aa', '#d5bca0', '#e2ceb4'][Math.abs(Math.round(x / step) + r * 2) % 3]);
    y += h;
  }
  s += f.flat(f.d.rect(0, 874, W, 26), '#3d2236', 'opacity=".12"');
  // picnic cloth
  s += f.flat('M980 1085l120-50h420l90 50l-90 62h-440z', '#d9788f', 'opacity=".9"') + f.flat('M1030 1085l90-34h390l60 34l-70 42h-390z', '#f3dcc0') + f.flat('M1090 1086l60-18h330l40 18l-48 22h-330z', '#a9c8b4');
  return s;
}

const skyline = () => 'M0 0H' + W + 'V' + (BASE - HOUSES.at(-1).h - 9) + [...HOUSES].reverse().map(o => `L${o.x + o.w} ${BASE - o.h - 9}L${o.x + o.w / 2} ${BASE - o.h - o.r - 9}L${o.x} ${BASE - o.h - 9}`).join('') + 'Z';

function sky(f, time) {
  const t = ['day', 'dusk', 'night'].indexOf(time);
  const [top, low] = [['#8cc8e4', '#d8eef0'], ['#8d6c9e', '#f7b577'], ['#1f2258', '#474a8c']][t];
  let s = f.flat(f.d.rect(0, 0, W, 640), f.gradient('sky' + t, [[0, top], [1, low]]));
  if (t === 0) s += f.glow(760, 190, 130, '#fff0b0', .8) + f.oval(760, 190, 58, 58, '#f6c94f');
  if (t === 1) s += f.glow(1800, 420, 220, '#ffcf8a', .8) + f.oval(1800, 440, 80, 80, '#ef7a52');
  if (t === 2) {
    s += f.glow(760, 180, 130, '#fff0c0', .7) + f.oval(760, 180, 52, 52, '#fdf3d6') + [[-18, -12, 11], [14, 8, 14], [-8, 22, 7]].map(([x, y, r]) => f.dot(760 + x, 180 + y, r, '#eadfb8')).join('');
    let k = 11;
    for (let i = 0; i < 110; i++) { k = (k * 16807) % 2147483647; const x = k % W; k = (k * 16807) % 2147483647; s += f.dot(x, 20 + k % 400, i % 7 ? 2.6 : 5, '#ffe9a8'); }
  } else {
    const c = t ? '#f8cfae' : '#ffffff';
    for (const [x, y, k] of [[260, 150, 1], [1220, 100, 1.3], [1900, 210, .9], [2480, 130, 1.1]]) s += f.at(x, y, f.path('M-100 20q-4-44 44-36q16-44 70-30q48-6 46 34q46 0 44 32z', c, 1), { s: k });
  }
  return f.clip(skyline(), s);
}

// Drawn after the wash: lit windows, bunting and trees, dimmed by hand.
function above(f, time) {
  const dim = c => time === 'day' ? c : f.mix(c, time === 'dusk' ? '#8a3a4a' : '#232a66', time === 'dusk' ? .18 : .42);
  let s = '';
  if (time !== 'day') HOUSES.forEach((o, i) => windowsOf(o).forEach(([x, y, w, h], n) => {
    if ((i + n) % 3 === 0) s += f.flat(f.d.rect(x, y, w, h, 16), time === 'night' ? '#ffd77a' : '#ffc27a') + f.line(`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`, '#8d5c3b', 4);
  }));
  const colours = ['#c8506b', '#e8ae4a', '#6fa8b8', '#7e9b5b', '#a58cc0'];
  for (const [x0, x1, y] of [[-20, 940, 60], [940, 1880, 80], [1880, 2820, 55]]) {
    s += f.line(`M${x0} ${y}Q${(x0 + x1) / 2} ${y + 150} ${x1} ${y}`, dim('#8d5c3b'), 4);
    for (let i = 1; i < 10; i++) {
      const u = i / 10, x = x0 + (x1 - x0) * u, yy = y + 300 * u * (1 - u);
      s += f.path(`M${x - 28} ${yy}q28 10 56 0q-14 34-28 54q-14-20-28-54z`, dim(colours[i % 5]), 2);
    }
  }
  return s;
}

export default {
  id: 'market',
  name: 'Market square',
  width: W,
  order: 10,
  sets: ['market'],
  theme: 'day',
  ambient: 'garden',
  lights: LIGHTS,
  backdrop: (f, time) => square(f) + f.wash(W, H, time, LIGHTS) + sky(f, time) + above(f, time),
  patch: f => f.rect(6, 6, 208, 208, 34, '#a9d8e6', 1) + f.rect(18, 156, 184, 46, 16, '#d5bca0') + f.tube('M50 168V70M170 168V70', '#8d5c3b', 10) + f.rect(38, 120, 144, 58, 10, '#d3a173') +
    [0, 1, 2, 3, 4].map(i => f.path(`M${30 + i * 32} 52h32v30q-16 22-32 0z`, i % 2 ? '#fbf1de' : '#c8506b')).join('') + f.rect(28, 38, 164, 20, 9, '#8d5c3b') +
    f.at(74, 122, veg.orange(f), { s: .5 }) + f.at(112, 122, veg.pear(f), { s: .45 }) + f.at(150, 122, veg.tomato(f), { s: .55 }),
  place: [
    { item: 'balloon_stand', x: 100, y: 930 },
    { item: 'fruit_stall', x: 450, y: 884 },
    { item: 'veg_stall', x: 1000, y: 884 },
    { item: 'honey_stall', x: 1550, y: 884 },
    { item: 'fountain', x: 2060, y: 900 },
    { item: 'puppet_stand', x: 2470, y: 884 },
    { item: 'street_lamp', x: 2730, y: 930, state: 'on' },
    { item: 'orange', x: 300, y: 672 }, { item: 'pear', x: 390, y: 672 }, { item: 'pineapple', x: 500, y: 672 }, { item: 'grapes', x: 600, y: 672 },
    { item: 'tomato', x: 840, y: 672 }, { item: 'cabbage', x: 945, y: 672 }, { item: 'broccoli', x: 1060, y: 672 }, { item: 'bell_pepper', x: 1160, y: 672 },
    { item: 'honey_jar', x: 1390, y: 672 }, { item: 'honeycomb', x: 1520, y: 672 }, { item: 'round_cheese', x: 1665, y: 672 },
    { item: 'market_scales', x: 1280, y: 985 },
    { item: 'crate', x: 870, y: 1100, has: ['sweetcorn', 'aubergine', 'onion'] },
    { item: 'pumpkin', x: 1020, y: 1130 },
    { item: 'market_basket', x: 1190, y: 1105, has: ['banana', 'cherries'] },
    { item: 'toy_drum', x: 1340, y: 1110 },
    { item: 'market_bench', x: 1700, y: 1070 },
    { item: 'guitar', x: 1890, y: 1100 },
    { item: 'market_cat', x: 2030, y: 1120 },
    { item: 'pigeon', x: 2180, y: 1040 },
    { item: 'flower_cart', x: 2500, y: 1140 },
    { item: 'seed_pot', x: 1455, y: 1135 },
    { item: 'busy_bee', x: 2290, y: 1010 },
    { item: 'market_coin', x: 1980, y: 1000 },
    { item: 'straw_hat', x: 560, y: 1150 },
    { item: 'wagon', x: 200, y: 1140, has: ['watermelon', 'potted_sunflower'] },
  ],
  dolls: ['marlo', 'fig'],
};
