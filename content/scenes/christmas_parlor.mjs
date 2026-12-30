// The Christmas parlour: fire and tree on the left, piano under the snowy window, and a quiet blue corner for the nativity.
const W = 2800, H = 1200;
const LIGHTS = [[770, 760, 520, '#ff9a4a'], [250, 620, 470, '#ffd27a'], [1520, 420, 340, '#ffe0a0'], [2390, 560, 470, '#ffdc8a']];
const ARCH = 'M1992 866V420C1992 230 2170 118 2390 118S2788 230 2788 420V866z';

const room = f => {
  let s = f.flat(f.d.rect(0, 0, W, 870), '#f2e2c6');
  for (let x = 30; x < W; x += 130) s += f.flat(f.d.rect(x, 0, 46, 870), '#ecd8b6');
  for (let i = 0; i < 90; i++) s += f.flat(f.d.star(95 + (i % 22) * 130, 170 + Math.floor(i / 22) * 130 + (i % 2) * 50, 9, 4, .4), '#d9bd8e');
  // wainscot
  s += f.flat(f.d.rect(0, 660, W, 210), '#9fb8ae');
  for (let x = 24; x < W; x += 200) s += f.line(f.d.rect(x, 694, 162, 140, 12), '#86a298', 7) + f.line(`M${x + 6} 700h148`, '#bdd0c7', 4);
  s += f.flat(f.d.rect(0, 646, W, 24), '#fbf1de') + f.line(`M0 670H${W}`, '#c9b392', 3) + f.flat(f.d.rect(0, 850, W, 22), '#fbf1de');
  // the nativity corner: a blue hanging with a gold hem
  s += f.paper(ARCH, '#4a5690') + f.line('M2016 852V420C2016 248 2184 142 2390 142S2764 248 2764 420v432', '#e9bd57', 8);
  for (const [x, y, r] of [[2070, 340, 11], [2130, 250, 8], [2200, 200, 6], [2580, 205, 9], [2660, 275, 7], [2720, 380, 11], [2060, 470, 6], [2700, 500, 7], [2110, 600, 8], [2660, 620, 6], [2480, 170, 6], [2300, 168, 5]]) s += f.flat(f.d.star(x, y, r, 4, .4), '#ffe9a8');
  // floor
  for (let i = 0, y = 866; y < H; i++) {
    const h = 44 + i * 9;
    s += f.flat(f.d.rect(0, y, W, h), ['#c99467', '#c28d60', '#cb976a', '#bd885c'][i % 4]) + f.line(`M0 ${y}H${W}`, '#a9764e', 2.5);
    for (let x = (i * 173) % 390; x < W; x += 390) s += f.line(`M${x} ${y + 3}v${h - 6}`, '#a9764e', 2.5);
    y += h;
  }
  s += f.flat(f.d.rect(0, 870, W, 40), '#6b3f2c', 'opacity=".14"');
  const rug = (x, y, rx, ry) => f.oval(x, y, rx, ry, '#a8485a') + f.oval(x, y, rx * .86, ry * .8, '#f1ddc0') + f.oval(x, y, rx * .72, ry * .62, '#5f8a68') + f.oval(x, y, rx * .5, ry * .4, '#f1ddc0');
  return s + rug(640, 1086, 440, 92) + rug(2390, 1084, 350, 78);
};

const garland = (f, lit) => {
  let s = '';
  const cols = ['#ffd45c', '#ff7f6e', '#8fd0e6', '#f6a8d0'];
  for (let i = 0; i < 8; i++) {
    const x = i * 350;
    s += f.line(`M${x} 26q175 112 350 0`, '#4f7d5c', 30) + f.line(`M${x} 26q175 112 350 0`, '#6c9872', 20, 'stroke-dasharray="4 14"');
    for (let j = 1; j < 6; j++) {
      const t = j / 6, lx = x + 350 * t, ly = 26 + 224 * t * (1 - t) + 16, c = cols[(i + j) % 4];
      s += (lit ? f.glow(lx, ly, 30, c, 1) : '') + f.oval(lx, ly, 8, 11, lit ? f.lite(c, .3) : c, { edge: 1.4 });
    }
  }
  for (let i = 0; i <= 8; i++) {
    const x = i * 350;
    s += f.path(`M${x} 30c-30-30-52-8-40 8c12 14 30 4 40-8c10 12 28 22 40 8c12-16-10-38-40-8z`, '#c4453f') + f.path(`M${x - 4} 34l-22 48 14-4 8 12 8-52zM${x + 4} 34l22 48-14-4-8 12-8-52z`, '#ab3a35', 1.4) + f.oval(x, 30, 10, 11, '#e9bd57');
  }
  return s;
};

const windowArt = (f, time) => {
  const t = ['day', 'dusk', 'night'].indexOf(time), sky = ['#bfe0ef', '#e8a0a0', '#2c2f6e'][t], snow = ['#f7fbff', '#f3dbe4', '#8c9ccf'][t], tree = ['#5f8a68', '#4f6f62', '#2b4668'][t];
  const x0 = 1336, y0 = 186, w = 368, h = 320;
  const pine = (x, y, s) => f.at(x, y, f.path('M0-90l28 38h-14l30 38h-18l26 30h-104l26-30h-18l30-38h-14z', tree, 1.4) + f.flat('M0-90l18 24q-18 8-36 0z', snow), { s });
  let s = f.flat(f.d.rect(x0, y0, w, h), sky);
  if (t === 2) s += f.glow(1622, 250, 62, '#fff0c0', .8) + f.oval(1622, 250, 24, 24, '#fdf3d6') + [[1380, 230], [1430, 290], [1545, 215], [1660, 330], [1500, 265]].map(([x, y]) => f.dot(x, y, 3.5, '#ffe9a8')).join('');
  if (t === 1) s += f.oval(1610, 390, 38, 38, '#f08a5a');
  s += f.path(`M${x0} ${y0 + h}v-90q100-60 200-20t168-44v154z`, snow, 0) + pine(1400, 452, .9) + pine(1452, 468, .6) + pine(1648, 440, 1) +
    f.path(`M${x0} ${y0 + h}v-44q120-40 220-6t148-12v62z`, f.dark(snow, .96), 0) +
    [[1366, 220], [1410, 350], [1466, 236], [1500, 372], [1556, 300], [1604, 196], [1668, 262], [1578, 420], [1380, 290], [1690, 372], [1530, 200]].map(([x, y], i) => f.flake(x, y, i % 2 ? 7 : 10)).join('');
  const frame = f.mix('#fbf1de', time === 'day' ? '#fbf1de' : '#232a66', time === 'day' ? 0 : .3), curtain = f.mix('#b8434a', time === 'day' ? '#b8434a' : '#232a66', time === 'day' ? 0 : .34);
  const drape = (x, side) => `<g transform="translate(${x} 0) scale(${side} 1)">` + f.path('M0 162h92q4 100-30 176q-10 14 2 28q26 56 18 152q-20 16-42 0q-20 16-40 0z', curtain) +
    f.line('M24 172q8 90 18 160q-14 80-12 170M58 172q0 90-22 160q22 80 18 170', f.dark(curtain, .8), 7, 'opacity=".55"') + f.rect(10, 334, 62, 22, 11, '#e9bd57') + '</g>';
  return s + f.line(`M1520 ${y0}v${h}M${x0} 346h${w}`, frame, 14) + f.line(f.d.rect(x0, y0, w, h, 8), frame, 20) + f.rect(x0 - 22, y0 + h + 4, w + 44, 26, 10, frame) +
    f.line('M1284 170h472', '#a9714a', 12) + f.dot(1284, 170, 13, '#8d5c3b') + f.dot(1756, 170, 13, '#8d5c3b') + drape(1288, 1) + drape(1752, -1);
};

export default {
  id: 'christmas_parlor',
  name: 'Christmas parlour',
  width: W,
  sets: ['christmas'],
  theme: 'day',
  ambient: 'indoor',
  lights: LIGHTS,
  backdrop: (f, time) => room(f) + f.wash(W, H, time, LIGHTS) + windowArt(f, time) + garland(f, time !== 'day') +
    (time !== 'day' ? f.glow(2390, 330, 340, '#ffe9a8', .2) : ''),
  patch: f => f.rect(6, 6, 208, 208, 34, '#f2e2c6', 1) + f.rect(24, 160, 172, 40, 14, '#c99467') +
    f.path('M110 40l34 46h-16l36 44h-18l32 40H42l32-40H56l36-44H76z', '#4f7d5c') + f.star(110, 40, 20, '#e9bd57') +
    [[96, 100, '#c4453f'], [128, 128, '#e9bd57'], [88, 148, '#6fa8b8'], [140, 156, '#c4453f']].map(([x, y, c]) => f.oval(x, y, 9, 9, c)).join('') +
    f.rect(150, 160, 36, 30, 6, '#c8506b') + f.line('M168 160v30', '#e9bd57', 7),
  place: [
    { item: 'christmas_tree', x: 250, y: 975, state: 'on', has: ['christmas_bauble', 'bauble_blue', 'bauble_gold', 'bell_ornament', 'snowflake_ornament', 'tinsel_garland', 'heart_ornament', 'bauble_gold', 'christmas_bauble'] },
    { item: 'tree_star', x: 250, y: 415 },
    { item: 'present_box', x: 110, y: 1085, has: ['christmas_drum'] },
    { item: 'present_hatbox', x: 265, y: 1150, has: ['gingerbread_man'] },
    { item: 'present_long', x: 520, y: 1000, has: ['carol_book'] },

    { item: 'parlor_fireplace', x: 770, y: 890, state: 'on', has: ['christmas_stocking', 'stocking_green', 'christmas_stocking', 'stocking_green'] },
    { item: 'advent_wreath', x: 760, y: 500, has: ['advent_candle', 'advent_candle', 'christ_candle', 'advent_candle_rose', 'advent_candle'] },
    { item: 'nutcracker', x: 1000, y: 500 },
    { item: 'parlor_lantern', x: 540, y: 500 },

    { item: 'door_wreath', x: 1190, y: 440 },
    { item: 'parlor_stove', x: 1190, y: 920, state: 'on' },
    { item: 'cocoa_pot', x: 1185, y: 710 },

    { item: 'parlor_piano', x: 1520, y: 912 },
    { item: 'cookie_plate', x: 1448, y: 568 },
    { item: 'christmas_milk', x: 1570, y: 568 },
    { item: 'snow_globe', x: 1652, y: 568 },

    { item: 'parlor_table', x: 1420, y: 1115 },
    { item: 'xmas_mug', x: 1304, y: 913, state: 'cocoa' },
    { item: 'gingerbread_house', x: 1462, y: 913, has: ['gumdrop', 'gumdrop_red', 'peppermint'] },
    { item: 'gift_bow', x: 1286, y: 660 },
    { item: 'parlor_armchair', x: 1850, y: 990 },
    { item: 'christmas_rocking_horse', x: 1870, y: 1120 },
    { item: 'toy_engine', x: 920, y: 1140 },
    { item: 'toy_carriage', x: 1110, y: 1140 },

    { item: 'nativity_table', x: 2390, y: 1010 },
    { item: 'nativity_stable', x: 2390, y: 844 },
    { item: 'nativity_shepherd', x: 2085, y: 844 },
    { item: 'nativity_ox', x: 2205, y: 844 },
    { item: 'nativity_donkey', x: 2590, y: 844 },
    { item: 'nativity_mary', x: 2302, y: 844 },
    { item: 'nativity_joseph', x: 2486, y: 844 },
    { item: 'nativity_manger', x: 2394, y: 844, has: ['nativity_baby'] },
    { item: 'nativity_sheep', x: 2710, y: 844 },
    { item: 'nativity_angel', x: 2390, y: 554 },
    { item: 'nativity_star', x: 2390, y: 366 },
    { item: 'wise_man_gold', x: 2090, y: 1125 },
    { item: 'wise_man_incense', x: 2215, y: 1110 },
    { item: 'wise_man_myrrh', x: 2330, y: 1135 },
    { item: 'nativity_camel', x: 2640, y: 1125 },
    { item: 'christmas_story_book', x: 1650, y: 1150 },
  ],
  dolls: ['wren', 'nana_tansy'],
};
