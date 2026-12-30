// Brook park: a winding brook with a bridge and stepping stones, a duck pond and a playground.
import { sky, hills, lawn, daisies, pavers, bush, fireflies, pools, shader } from '../sets/outdoors/scenery.mjs';

const W = 2800, H = 1200;
const LIGHTS = [[1958, 510, 330, '#ffd27a']];
// The brook runs from the hills to the near edge, getting wider as it comes.
const BROOK = 'M1540 744C1500 780 1330 790 1360 850C1400 920 1560 930 1500 1010C1440 1080 1250 1100 1180 1200H1640C1650 1110 1750 1080 1740 1000C1730 920 1530 900 1490 850C1470 810 1590 780 1566 744Z';

function brook(f, time) {
  const c = shader(f, time);
  const water = { day: ['#a9dbe6', '#6fb4cc'], dusk: ['#e9a9a4', '#7d83ad'], night: ['#56699f', '#2e3f78'] }[time];
  let s = f.line(BROOK, c('#b99c6c'), 34) + f.line(BROOK, c('#d5bd8d'), 18) + f.flat(BROOK, f.gradient('brook' + time, [[0, water[0]], [1, water[1]]]));
  for (const [x, y, w] of [[1520, 768, 20], [1420, 826, 34], [1452, 884, 40], [1610, 962, 60], [1520, 1052, 66], [1360, 1120, 80], [1520, 1150, 70], [1290, 1180, 60]])
    s += f.line(`M${x - w} ${y}q${w / 2} 9 ${w} 0t${w} 0`, time === 'night' ? '#9fb4e8' : '#e8f8fb', 5, 'opacity=".75"');
  for (const [x, y, r] of [[1345, 872, 22], [1600, 910, 18], [1742, 1052, 30], [1210, 1140, 34], [1668, 1172, 24], [1560, 850, 14]])
    s += f.oval(x, y, r, r * .62, c('#b9b3b8'), { edge: 0 }) + f.oval(x - r * .2, y - r * .2, r * .55, r * .25, c('#d8d4da'), { edge: 0 });
  return s;
}
function willow(f, time, x, y, k = 1) {
  const c = shader(f, time);
  let s = f.shade(0, 0, 150, 20) + f.path('M-34 0q22-60 14-190q-30-60-60-80l26-10q28 24 42 50q0-60 26-110l20 8q-18 50-6 106q22-36 56-50l16 16q-50 30-56 100q-4 110 24 160z', c('#8d5c3b'), 0) +
    [[-130, -330, 100], [126, -340, 104], [-44, -420, 118], [60, -430, 108], [0, -350, 110]].map(([a, b, r]) => f.oval(a, b, r, r * .82, c('#93ad6b'), { edge: 0 })).join('');
  for (let i = 0; i < 17; i++) {
    const a = -216 + i * 27, top = -370 + Math.abs(i - 8) * 8, len = 130 + (i * 53) % 100;
    s += f.line(`M${a} ${top}q${i % 2 ? 22 : -22} ${len / 2} 0 ${len}`, c(i % 2 ? '#a9c47f' : '#86a35f'), 13);
  }
  return `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
}
const reeds = (f, time, x, y) => {
  const c = shader(f, time);
  return [[-20, 70], [0, 100], [22, 78]].map(([d, h]) => f.line(`M${x + d} ${y}q-6-${h / 2} 2-${h}`, c('#4f7d5c'), 6) + f.path(f.d.rect(x + d - 7, y - h - 22, 16, 34, 8), c('#8a5a44'), 0)).join('') +
    f.line(`M${x - 40} ${y}q4-40-16-56M${x + 40} ${y}q0-44 22-60`, c('#6c8c4a'), 7);
};

export default {
  id: 'brook_park',
  name: 'Brook park',
  width: W,
  order: 9,
  sets: ['outdoors'],
  theme: 'day',
  ambient: 'garden',
  lights: LIGHTS,
  backdrop: (f, time) => {
    const c = shader(f, time);
    return sky(f, W, time, [2160, 170], 1240) + hills(f, W, time) + lawn(f, W, time, 776) +
      willow(f, time, 130, 850, .85) + willow(f, time, 2680, 880, 1) +
      bush(f, time, 600, 830, .6, '#fbf1de') + bush(f, time, 1180, 826, .65) + bush(f, time, 1760, 830, .7, '#a58cc0') + bush(f, time, 2120, 838, .55, '#f4c64f') +
      // sandy ground under the playground, and a path to the bridge
      f.oval(470, 960, 480, 88, c('#d5b687'), { edge: 0 }) + f.oval(470, 954, 420, 66, c('#e2c89a'), { edge: 0 }) +
      pavers(f, time, [[1000, 990, 56], [1130, 956, 50], [1230, 918, 44], [1290, 886, 36], [1660, 892, 40], [1780, 916, 46], [1900, 944, 52], [2040, 962, 56]]) +
      brook(f, time) +
      reeds(f, time, 1310, 900) + reeds(f, time, 1700, 940) + reeds(f, time, 1120, 1186) + reeds(f, time, 2760, 1090) +
      daisies(f, W, time, [[90, 1080], [640, 1180], [860, 1010], [1050, 1110], [1850, 1130], [2030, 1190], [2180, 960], [2640, 1180], [240, 1190], [1960, 1040]]) +
      pools(f, time, LIGHTS) +
      fireflies(f, time, [[1270, 730], [1420, 640], [1660, 760], [1800, 610], [2420, 700], [900, 690], [220, 720], [2620, 620], [1140, 540]]);
  },
  patch: f => f.rect(6, 6, 208, 208, 34, '#8fb066', 1) + f.path('M96 14c-20 50 52 62 14 108c-30 34-56 50-60 92h104c-6-40 24-62 6-102c-20-34-52-48-34-98z', '#6fb4cc') +
    f.line('M84 176q18 8 36 0M104 70q10 6 22 0', '#e8f8fb', 5) + f.oval(112, 150, 40, 26, '#fbf1de') + f.oval(84, 118, 25, 24, '#fbf1de') + f.path('M62 118q-20 0-20 9q14 10 27 0z', '#e58b45') +
    f.dot(78, 112, 4.5, '#4a2f42') + f.blush(84, 127, 9, 6) + f.path('M104 146q22-12 40 0q-10 24-40 0z', '#e9e2d2') + f.path('M138 128q22 0 28-20q10 36-18 44z', '#fbf1de'),
  place: [
    { item: 'od_slide', x: 306, y: 926 },
    { item: 'od_swing', x: 752, y: 918 },
    { item: 'od_sandbox', x: 360, y: 1164 },
    { item: 'od_sand_pail', x: 270, y: 1128 }, { item: 'od_sand_spade', x: 448, y: 1128 },
    { item: 'od_park_lamp', x: 1958, y: 906, state: 'on' },
    { item: 'od_bridge', x: 1482, y: 890 },
    { item: 'od_stepping_stones', x: 1490, y: 1060 },
    { item: 'od_frog', x: 1632, y: 1010 },
    { item: 'od_bench', x: 1148, y: 892 },
    { item: 'od_owl_tree', x: 2164, y: 932 },
    { item: 'od_pond', x: 2440, y: 1080 },
    { item: 'od_toy_boat', x: 2340, y: 1030 }, { item: 'od_duck', x: 2480, y: 1030 }, { item: 'od_lily_pad', x: 2572, y: 1030 },
    { item: 'od_duckling', x: 2196, y: 1090 },
    { item: 'od_duck_sign', x: 2696, y: 962 },
    { item: 'od_fishing_rod', x: 2040, y: 1180 },
    { item: 'od_net', x: 2660, y: 1176 },
    { item: 'od_kite', x: 640, y: 390 },
    { item: 'od_fish_kite', x: 2420, y: 360 },
    { item: 'od_tadpole_jar', x: 1840, y: 1060 },
    { item: 'od_bird_bath', x: 1800, y: 966 },
    { item: 'od_bluebird', x: 1800, y: 828 },
    { item: 'od_wagon', x: 850, y: 1110 },
    { item: 'od_pinwheel', x: 640, y: 1100 },
  ],
  dolls: ['otto'],
};
