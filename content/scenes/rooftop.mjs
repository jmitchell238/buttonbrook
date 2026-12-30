// A roof garden above the town: stars and chimneys, a plank deck, a low brick wall and the little stair hut.
import { sky, shader, pools } from '../sets/outdoors/scenery.mjs';

const W = 2600, H = 1200;
const LIGHTS = [[200, 560, 330, '#ffd27a'], [1300, 720, 320, '#ffc46a'], [1950, 800, 300, '#ffd998'], [2380, 420, 300, '#ffb884']];
const flat = (f, x, y, w, h, c, extra = '') => f.flat(f.d.rect(x, y, w, h), c, extra);

// Two rows of houses below the roof.
function town(f, time) {
  const c = shader(f, time), dayish = time === 'day';
  let s = '';
  for (const [base, top, step, walls, roofs, seed] of [[800, 560, 168, ['#c3cfd8', '#d9c9c0', '#bfd0c6'], ['#9fadc2', '#b9939b', '#95b0ab'], 3], [860, 650, 214, ['#f1dcc0', '#d7e4e4', '#efc9b6'], ['#c8506b', '#4f8595', '#8d5c3b'], 11]]) {
    for (let x = -40, i = 0; x < W; x += step, i++) {
      const h = top + ((i * 73 + seed * 31) % 110), w = step - 18, tint = k => time === 'night' && seed === 3 ? f.mix(k, '#27306a', .7) : c(k);
      s += flat(f, x, h, w, base - h + 60, tint(walls[(i + seed) % 3]));
      s += (i + seed) % 2 ? f.flat(`M${x - 12} ${h + 4}L${x + w / 2} ${h - 56}L${x + w + 12} ${h + 4}z`, tint(roofs[i % 3])) : flat(f, x - 8, h - 18, w + 16, 24, tint(roofs[i % 3])) + flat(f, x + 24, h - 52, 22, 36, tint(roofs[(i + 1) % 3]));
      for (let k = 0; k < 2; k++) for (let r = 0; r < 2; r++) {
        const wx = x + 24 + k * (w - 76), wy = h + 26 + r * 58, on = !dayish && (i + k * 2 + r + seed) % 3 !== 0;
        if (on) s += f.glow(wx + 14, wy + 17, 30, '#ffd77a', .6);
        s += f.flat(f.d.rect(wx, wy, 28, 34, 6), on ? '#ffdf8a' : tint('#8fb4c8'));
      }
    }
  }
  return s;
}

function roof(f, time) {
  const c = shader(f, time);
  // the low brick wall round the edge, with a stone top
  let s = flat(f, 0, 772, W, 108, c('#b9705a'));
  for (let r = 0; r < 4; r++) for (let x = (r % 2) * -43; x < W; x += 86) s += f.line(f.d.rect(x + 4, 778 + r * 25, 78, 19, 4), c('#cd8a70'), 3);
  s += flat(f, 0, 752, W, 26, c('#e9d9bd')) + flat(f, 0, 778, W, 7, '#3d2236', 'opacity=".2"');
  // deck boards
  for (let i = 0, y = 868; y < H; i++) {
    const h = 44 + i * 10;
    s += flat(f, 0, y, W, h, c(['#c4925f', '#bc8a59', '#c89764', '#b88656'][i % 4])) + f.line(`M0 ${y}H${W}`, c('#a5744a'), 3);
    for (let x = (i * 233) % 460; x < W; x += 460) s += f.line(`M${x} ${y + 3}v${h - 6}`, c('#a5744a'), 3);
    y += h;
  }
  s += flat(f, 0, 860, W, 16, c('#8d5c3b'));
  // a round rug for the children and a long one by the breakfast table
  s += f.oval(540, 1092, 320, 66, c('#5f8f9e'), { edge: 0 }) + f.oval(540, 1088, 256, 50, c('#a9cbd1'), { edge: 0 }) + f.oval(540, 1086, 170, 30, c('#f1dfbf'), { edge: 0 });
  s += f.oval(1930, 1056, 300, 62, c('#b9607a'), { edge: 0 }) + f.oval(1930, 1052, 236, 46, c('#e3b0a4'), { edge: 0 });
  // the stair hut on the right
  s += flat(f, 2186, 330, W - 2186, 546, c('#d9a08a')) + flat(f, 2186, 330, 16, 546, '#3d2236', 'opacity=".16"');
  for (let y = 352; y < 866; y += 44) for (let x = 2210 + ((y / 44) % 2) * 40; x < W - 30; x += 96) s += f.line(`M${x} ${y}h34`, c('#c4866f'), 7);
  s += f.path(`M2150 340L2400 232L${W + 40} 340v24H2150z`, c('#4f7d8c'), 0) + flat(f, 2150, 340, W - 2150, 20, c('#3f6675'));
  const lit = time !== 'day';
  if (lit) s += f.glow(2500, 640, 130, '#ffd77a', .7);
  s += f.path('M2440 870V650q0-66 62-66t62 66v220z', c('#8d5c3b'), 0) + f.flat(f.d.oval(2502, 660, 30, 30), lit ? '#ffdf8a' : c('#bfe3ea')) + f.line('M2502 630v60M2472 660h60', c('#8d5c3b'), 7) + f.dot(2540, 760, 10, c('#e8ae4a'));
  // chimneys on the wall and a string of little flags
  for (const [x, k] of [[660, 1], [1560, .82]]) s += f.path(f.d.rect(x, 752 - 130 * k, 84 * k, 130 * k, 5), c('#a9604c'), 0) + flat(f, x - 10, 752 - 142 * k, 84 * k + 20, 20, c('#e9d9bd'));
  return s;
}

export default {
  id: 'rooftop',
  name: 'Rooftop',
  width: W,
  sets: ['new_year_sky'],
  theme: 'night',
  ambient: 'garden',
  lights: LIGHTS,
  backdrop: (f, time) => sky(f, W, time, [520, 150], 1500) + town(f, time) + roof(f, time) + pools(f, time, LIGHTS),
  patch: f => f.rect(6, 6, 208, 208, 34, '#39356b', 1) + [[42, 46, 4], [180, 60, 5], [118, 30, 3], [70, 90, 3]].map(([x, y, r]) => f.dot(x, y, r, '#fff2c4')).join('') +
    [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * .785; return f.line(`M${(150 + 14 * Math.cos(a)).toFixed(0)} ${(72 + 14 * Math.sin(a)).toFixed(0)}L${(150 + 36 * Math.cos(a)).toFixed(0)} ${(72 + 36 * Math.sin(a)).toFixed(0)}`, i % 2 ? '#ffd1e2' : '#ffd86a', 6); }).join('') + f.star(150, 72, 10, '#fbf1de') +
    f.rect(22, 150, 176, 50, 10, '#b9705a') + f.rect(18, 142, 184, 16, 7, '#e9d9bd') + f.tube('M86 140l-24-2M86 112l-22 28M86 112l22 28', '#8d5c3b', 6) + f.at(86, 108, f.rect(-42, -15, 76, 30, 13, '#48578c') + f.rect(28, -19, 22, 38, 8, '#e9bd57'), { r: -28 }),
  place: [
    // the swing under the lights
    { item: 'sky_fairy_arch', x: 600, y: 906, state: 'on' },
    { item: 'sky_swing_bench', x: 200, y: 950 },
    { item: 'sky_wind_chime', x: 210, y: 380 },
    // looking at the sky
    { item: 'sky_telescope', x: 950, y: 960 },
    { item: 'sky_roof_bell', x: 1180, y: 912 },
    { item: 'sky_wish_lantern', x: 860, y: 470 },
    { item: 'sky_heart_lantern', x: 1150, y: 390 },
    // cocoa and fireworks
    { item: 'sky_cocoa_cart', x: 1400, y: 930 },
    { item: 'sky_cocoa_flask', x: 1480, y: 772 }, { item: 'sky_churros', x: 1400, y: 772 },
    // the launchers stand along the top of the wall, clear of everything in front
    { item: 'sky_star_launcher', x: 1640, y: 766, state: 'on' },
    { item: 'sky_heart_launcher', x: 1850, y: 766 },
    { item: 'sky_flower_launcher', x: 2060, y: 766, state: 'on' },
    // breakfast
    { item: 'sky_breakfast_table', x: 1890, y: 1130 },
    { item: 'sky_dumpling_steamer', x: 1760, y: 946 }, { item: 'sky_waffle', x: 1900, y: 946 }, { item: 'sky_smoothie', x: 2020, y: 946 },
    // the hut wall
    { item: 'sky_wish_board', x: 2318, y: 640, has: ['sky_wish_read', 'sky_wish_grow'] },
    { item: 'sky_calendar', x: 2310, y: 880 },
    // things to find
    { item: 'sky_moonflower', x: 2160, y: 930 },
    { item: 'sky_owl_house', x: 2500, y: 985, has: ['sky_owl'] },
    { item: 'sky_herb_planter', x: 2465, y: 1140 },
    { item: 'sky_cat', x: 2220, y: 1140 },
    { item: 'sky_moon_cushion', x: 120, y: 1140 },
    { item: 'sky_star_projector', x: 940, y: 1130 },
    { item: 'sky_glow_jar', x: 1120, y: 1040 },
    { item: 'sky_beanbag', x: 1400, y: 1110 },
    { item: 'sky_toy_rocket', x: 1600, y: 1100 },
    { item: 'sky_moon_gong', x: 2340, y: 1045 },
    { item: 'sky_star_quilt', x: 1180, y: 1155 },
  ],
  dolls: ['otto', 'nana_tansy'],
};
