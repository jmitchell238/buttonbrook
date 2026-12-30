// The bakery: brick oven, shop counter, bread shelves, cake case and a little cafe corner.
import { loaf, cupcake } from '../sets/bakery/art.mjs';

const W = 2800, H = 1200;
const LIGHTS = [[560, 300, 420, '#ffd27a'], [1640, 300, 420, '#ffd27a'], [2440, 300, 420, '#ffd27a'], [230, 760, 260, '#ff9a5a']];

function room(f) {
  let s = f.flat(f.d.rect(0, 0, W, 880), '#f7e6cf');
  // wide soft stripes and tiny wheat sprigs
  for (let x = 0; x < W; x += 120) s += f.flat(f.d.rect(x, 0, 60, 640), '#f3dcc0');
  for (let x = 30; x < W; x += 120) for (let y = 120; y < 600; y += 170) {
    const oy = y + ((x - 30) / 120 % 2) * 80;
    s += f.line(`M${x} ${oy + 22}v-34M${x} ${oy - 2}l-9-9M${x} ${oy - 2}l9-9M${x} ${oy + 10}l-9-9M${x} ${oy + 10}l9-9`, '#dfb27e', 3.5);
  }
  // tiled lower wall
  s += f.flat(f.d.rect(0, 640, W, 230), '#cfe5dc');
  for (let r = 0; r < 4; r++) for (let x = -(r % 2) * 45; x < W; x += 90) s += f.flat(f.d.rect(x + 3, 646 + r * 56, 84, 50, 8), (r + Math.round(x / 90)) % 3 ? '#e8f3ee' : '#dcede6');
  s += f.flat(f.d.rect(0, 624, W, 22), '#b57c52') + f.line(`M0 628H${W}`, '#d3a173', 4);
  // scalloped pelmet along the ceiling
  for (let i = 0; i < W / 100; i++) s += f.flat(`M${i * 100} 0h100v44q-50 52-100 0z`, i % 2 ? '#fbf1de' : '#d9788f');
  // checked floor in rows that grow toward the front
  for (let r = 0, y = 870; y < H; r++) {
    const h = 54 + r * 14;
    for (let i = 0; i * 140 < W; i++) s += f.flat(f.d.rect(i * 140, y, 141, h + 1), (i + r) % 2 ? '#d9a97e' : '#e9c9a0');
    s += f.line(`M0 ${y}H${W}`, '#c48f64', 2);
    y += h;
  }
  s += f.flat(f.d.rect(0, 858, W, 16), '#8d5c3b') + f.flat(f.d.rect(0, 874, W, 30), '#3d2236', 'opacity=".12"');
  // warm brick patch behind the oven
  for (let r = 0; r < 14; r++) for (let i = 0; i < 6; i++) {
    const x = -40 + i * 92 - (r % 2) * 46, y = 250 + r * 44;
    if (!(r < 2 && i > 3) && !(r < 1 && i > 1)) s += f.flat(f.d.rect(x, y, 86, 38, 9), ['#d9906c', '#e09c78', '#d08460'][(r + i * 2) % 3]);
  }
  // rugs
  s += f.oval(640, 1100, 300, 66, '#d9788f') + f.oval(640, 1100, 240, 48, '#f3dcc0') + f.oval(640, 1100, 170, 30, '#8fc0ae');
  // framed wheat picture
  s += f.flat(f.d.rect(1108, 218, 120, 150, 12), '#3d2236', 'opacity=".12"') + f.path(f.d.rect(1100, 208, 120, 150, 12), '#a9714a') + f.flat(f.d.rect(1114, 222, 92, 122, 6), '#fbf1de') +
    f.line('M1160 328v-84M1160 274l-20-18M1160 274l20-18M1160 298l-20-18M1160 298l20-18M1160 252l-14-14M1160 252l14-14', '#d9a53f', 8);
  // pendant lamps
  for (const x of [560, 1640, 2440]) s += f.line(`M${x} 30V150`, '#8d5c3b', 6) + f.path(`M${x - 66} 210q4-64 66-66q62 2 66 66q-66 18-132 0z`, '#c8506b') + f.oval(x, 214, 40, 12, '#ffe9a8') + f.oval(x, 144, 12, 10, '#e8ae4a');
  return s;
}

// The shop window is drawn after the night wash so the street outside keeps its own light.
function windowArt(f, time) {
  const t = ['day', 'dusk', 'night'].indexOf(time), night = t === 2;
  const sky = ['#a9d8e6', '#f0a878', '#2c2f6e'][t];
  const dim = c => t === 0 ? c : f.mix(c, t === 1 ? '#8a3a4a' : '#232a66', t === 1 ? .18 : .45);
  const hole = 'M640 560V270q4-130 180-134q176 4 180 134v290z';
  let out = f.flat(f.d.rect(640, 130, 360, 430), sky);
  out += night ? f.glow(930, 250, 66, '#fff0c0', .8) + f.oval(930, 250, 28, 28, '#fdf3d6') + [[690, 250], [760, 200], [840, 290], [700, 340], [870, 190]].map(([x, y]) => f.dot(x, y, 3.5, '#ffe9a8')).join('')
    : f.oval(930, t ? 340 : 240, 32, 32, t ? '#e8674e' : '#f4c64f') + f.path('M680 250q8-30 40-20q26-28 48 6q28-2 24 24h-102q-18 0-10-10z', t ? '#f8c9a0' : '#ffffff', 1);
  const house = (x, w, h, wall, roof) => f.path(`M${x} 560v-${h}h${w}v${h}z`, dim(wall), 2) + f.path(`M${x - 10} ${560 - h}l${w / 2 + 10}-52l${w / 2 + 10} 52z`, dim(roof), 2) +
    [.28, .68].map(k => f.flat(f.d.rect(x + w * k - 14, 560 - h + 28, 28, 34, 8), night ? '#ffd77a' : dim('#fbf1de'))).join('');
  out += house(628, 116, 150, '#e7a3bd', '#a14a5e') + house(756, 130, 118, '#f6e3c5', '#4f7d5c') + house(900, 118, 176, '#a58cc0', '#5b3a52') + f.flat(f.d.rect(640, 520, 360, 40), dim('#b9b3b8'));
  const frame = dim('#8d5c3b');
  return f.clip(hole, out) + f.line('M820 136v424M640 330h360', frame, 12) + f.line(hole + '', frame, 22) + f.path(f.d.rect(612, 548, 416, 34, 12), dim('#b57c52')) +
    [0, 1, 2].map(i => f.path(f.d.oval(680 + i * 140, 548, 40, 12), dim('#c9704f'), 1.5) + f.path(`M${652 + i * 140} 546q4-34 28-30q24-4 28 30z`, dim('#8fab6b'), 1.5) + f.dot(668 + i * 140, 526, 8, dim('#e7a3bd')) + f.dot(694 + i * 140, 530, 8, dim('#f4c64f'))).join('');
}

export default {
  id: 'bakery',
  name: 'Bakery',
  width: W,
  order: 5,
  sets: ['bakery'],
  theme: 'day',
  ambient: 'indoor',
  lights: LIGHTS,
  backdrop: (f, time) => room(f) + f.wash(W, H, time, LIGHTS) + windowArt(f, time) +
    (time === 'night' ? [560, 1640, 2440].map(x => f.glow(x, 220, 90, '#ffd77a', .9) + f.oval(x, 214, 38, 11, '#fff3cf')).join('') : ''),
  patch: f => f.rect(6, 6, 208, 208, 34, '#f7e6cf', 1) + f.rect(34, 70, 152, 126, 14, '#d9906c') + f.rect(52, 116, 68, 62, 12, '#a9d8e6') + f.rect(132, 116, 38, 80, 10, '#8d5c3b') +
    [0, 1, 2, 3, 4].map(i => f.path(`M${24 + i * 35} 68h35v26q-17 22-35 0z`, i % 2 ? '#fbf1de' : '#c8506b')).join('') + f.rect(22, 44, 176, 30, 12, '#c8506b') +
    f.at(84, 172, cupcake('iced')(f), { s: .55 }) + f.at(110, 62, loaf.pretzel(f), { s: .5 }),
  place: [
    { item: 'bakery_oven', x: 230, y: 884, state: 'on' },
    { item: 'bakery_counter', x: 772, y: 940 },
    { item: 'stand_mixer', x: 592, y: 712 }, { item: 'dough_ball', x: 722, y: 712 }, { item: 'rolling_pin', x: 857, y: 712 }, { item: 'bakery_till', x: 992, y: 712 },
    { item: 'flour_sack', x: 130, y: 1060 }, { item: 'cake_batter', x: 230, y: 762 },
    { item: 'mouse_house', x: 1112, y: 874 },
    { item: 'bread_rack', x: 1390, y: 884 },
    { item: 'bread_basket', x: 1290, y: 594 }, { item: 'braided_loaf', x: 1480, y: 594 },
    { item: 'bread_roll', x: 1270, y: 724 }, { item: 'croissant', x: 1390, y: 724 }, { item: 'bakery_pretzel', x: 1520, y: 724 },
    { item: 'cookie_jar', x: 2105, y: 606 }, { item: 'cinnamon_bun', x: 1290, y: 850 }, { item: 'baguette', x: 1460, y: 850 },
    { item: 'pretzel_sign', x: 1390, y: 370 },
    { item: 'bakery_case', x: 1920, y: 960, has: ['cupcake', 'donut', 'eclair', 'macarons', 'star_cookie', 'berry_muffin', 'bread_roll', 'berry_pie'] },
    { item: 'cake_stand', x: 1810, y: 606 }, { item: 'sponge_cake', x: 1810, y: 544 },
    { item: 'piping_bag', x: 1940, y: 606 }, { item: 'sprinkle_shaker', x: 2015, y: 606 },
    { item: 'menu_board', x: 1920, y: 330 },
    { item: 'cocoa_machine', x: 2300, y: 890 },
    { item: 'cafe_chair', x: 2455, y: 1066 }, { item: 'cafe_table', x: 2595, y: 1076 }, { item: 'cafe_chair', x: 2735, y: 1066 },
    { item: 'chocolate_pot', x: 2545, y: 876 }, { item: 'strawberry_punnet', x: 2650, y: 876 },
    { item: 'party_candle', x: 1730, y: 1100 },
    { item: 'play_coin', x: 1600, y: 1115 }, { item: 'chef_hat', x: 1250, y: 1120 },
  ],
  dolls: ['pip', 'wren'],
};
