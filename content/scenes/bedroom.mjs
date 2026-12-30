// The bedroom: moon-blue walls, a big bed, bunks, a wardrobe and toys.
const W = 2400, H = 1200;
const LIGHTS = [[1530, 740, 380, '#ffd27a'], [700, 500, 300, '#ffc890'], [2100, 700, 300, '#ffc890']];

function room(f) {
  let paper = f.flat(f.d.rect(0, 0, W, 880), '#dcdcf0');
  for (let x = 40, i = 0; x < W; x += 120, i++) paper += f.flat(f.d.rect(x, 0, 44, 850), '#d3d2ea');
  for (let y = 80, r = 0; y < 800; y += 130, r++) for (let x = (r % 2) * 120 + 60; x < W; x += 240) paper += f.flat(f.d.star(x + 2, y, 13), '#fbf1de') + f.dot(x + 122, y + 40, 4, '#b9b4dd');
  let boards = '';
  for (let i = 0, y = 866; y < H; i++) {
    const h = 44 + i * 9;
    boards += f.flat(f.d.rect(0, y, W, h), ['#cf9f74', '#c89769', '#d2a47a', '#c49064'][i % 4]) + f.line(`M0 ${y}H${W}`, '#b07d55', 2.5);
    for (let x = (i * 211) % 420; x < W; x += 420) boards += f.line(`M${x} ${y + 3}v${h - 6}`, '#b07d55', 2.5);
    y += h;
  }
  const rug = (cx, cy, rx, ry, c) => c.map((col, i) => f.flat(f.d.oval(cx, cy, rx * (1 - i * .2), ry * (1 - i * .2)), col)).join('');
  const bunting = [...Array(14).keys()].map(i => f.path(`M${1780 + i * 44} ${54 + Math.sin(i / 13 * Math.PI) * 30}l36 4l-22 40z`, ['#c8506b', '#e8ae4a', '#6fa8b8', '#7e9b5b'][i % 4], 1.5)).join('');
  return paper + f.flat(f.d.rect(0, 840, W, 32), '#fbf1de') + f.line(`M0 840H${W}`, '#c9bddb', 3) + boards +
    rug(560, 1070, 330, 80, ['#6f9aa6', '#a9cbd1', '#ead9b4']) + rug(1350, 1100, 420, 82, ['#c78079', '#e3b98e', '#9dae85', '#e8d5b0']) +
    f.line('M1770 50Q2070 140 2390 50', '#a9714a', 3) + bunting;
}

function windowArt(f, time) {
  const t = ['day', 'dusk', 'night'].indexOf(time);
  const dim = c => time === 'day' ? c : f.mix(c, time === 'dusk' ? '#8a3a4a' : '#232a66', time === 'dusk' ? .16 : .42);
  const sky = ['#a9d8e6', '#f0a878', '#2c2f6e'][t];
  const e = t === 0 ? f.oval(1240, 260, 36, 36, '#f4c64f') + f.path('M1020 300q8-32 42-22q28-30 52 6q28-2 24 26h-116q-10-2-2-10z', '#ffffff', 1) :
    t === 1 ? f.oval(1230, 390, 46, 46, '#e8674e') + f.path('M1010 270q20-20 50-6q26-12 40 10z', '#f8c9a0', 1) :
      f.glow(1230, 260, 90, '#fff0c0', .8) + f.oval(1230, 260, 36, 36, '#fdf3d6') + f.oval(1248, 250, 30, 30, sky, { edge: 0, fill: sky }) +
      [[1040, 220], [1100, 300], [1160, 230], [1060, 370], [1270, 360], [1140, 410], [1200, 340]].map(([x, y], i) => f.dot(x, y, i % 2 ? 3 : 4.5, '#ffe9a8')).join('');
  const hills = [['#8fab6b', '#7e9b5b'], ['#8a8a55', '#76764a'], ['#2b4668', '#1f3458']][t];
  const curtain = (x, s) => f.at(x, 0, f.path('M0 158h96q4 100-36 160q-10 14 2 30q26 56 18 130q-24 16-44 0q-18 12-36 0z', dim('#8f70b5')) + f.line('M22 170q10 90 22 144M52 170q6 84-4 140M26 366q-8 50-6 96M52 366q14 50 10 96', f.dark(dim('#8f70b5'), .82), 7, 'opacity=".55"') + f.rect(10, 322, 70, 24, 12, dim('#e8ae4a')), { sx: s });
  return f.flat(f.d.rect(980, 178, 340, 310), sky) + e + f.path('M980 488v-64q88-62 180-16t160-30v110z', hills[0], 1) + f.path('M980 488v-30q110-28 190-4t150 0v34z', hills[1], 1) +
    f.line('M1150 180v308M980 330h340', dim('#fbf1de'), 16) + f.line(f.d.rect(973, 171, 354, 324, 10), dim('#fbf1de'), 18) + f.rect(955, 486, 390, 28, 10, dim('#fbf1de')) +
    f.line('M930 158H1370', dim('#a9714a'), 12) + f.dot(930, 158, 13, dim('#8d5c3b')) + f.dot(1370, 158, 13, dim('#8d5c3b')) + curtain(932, 1) + curtain(1368, -1);
}

export default {
  id: 'bedroom',
  name: 'Bedroom',
  width: W,
  order: 2,
  sets: ['home'],
  theme: 'day',
  ambient: 'indoor',
  lights: LIGHTS,
  backdrop: (f, time) => room(f) + f.wash(W, H, time, LIGHTS) + windowArt(f, time),
  patch: f => f.rect(6, 6, 208, 208, 34, '#dcdcf0', 1) + f.rect(24, 160, 172, 40, 14, '#d2a47a') + f.wood(34, 78, 26, 96, 10, '#b57c52') + f.wood(166, 112, 22, 62, 9, '#b57c52') + f.rect(52, 122, 124, 34, 14, '#fbf1de') + f.rect(58, 104, 46, 28, 14, '#fdfaf4') + f.rect(96, 114, 80, 46, 14, '#c8506b', 1) +
    f.path('M146 30q-34 4-34 34t36 34q-22-10-22-34t20-34z', '#f4c64f') + f.star(70, 46, 16, '#fbf1de') + f.star(176, 74, 11, '#fbf1de'),
  place: [
    { item: 'home_wardrobe', x: 200, y: 930, has: ['home_nightcap', 'home_toy_crown', 'home_star_glasses', 'home_slippers', 'home_sock', 'blanket'] },
    { item: 'wall_shelf', x: 640, y: 420 },
    { item: 'home_alarm_clock', x: 440, y: 368 }, { item: 'home_music_box', x: 580, y: 368 }, { item: 'home_toy_train', x: 790, y: 368 },
    { item: 'home_toy_chest', x: 800, y: 940, has: ['home_robot', 'home_spinning_top', 'ball'] },
    { item: 'home_bed', x: 1180, y: 1000 },
    { item: 'home_bunny', x: 1015, y: 834 },
    { item: 'home_bedside_table', x: 1530, y: 990 },
    { item: 'home_night_light', x: 1530, y: 840, state: 'on' },
    { item: 'home_picture', x: 1540, y: 420 },
    { item: 'home_bookcase', x: 1720, y: 912 },
    { item: 'home_star_lamp', x: 1665, y: 570 }, { item: 'story_book', x: 1785, y: 570 },
    { item: 'home_bunk_bed', x: 2110, y: 990 },
    { item: 'home_mobile', x: 1420, y: 250 },
    { item: 'home_pillow', x: 880, y: 1130 }, { item: 'home_drum', x: 1070, y: 1140 }, { item: 'home_xylophone', x: 1260, y: 1135 },
    { item: 'home_drawing', x: 1500, y: 1120 }, { item: 'home_crayons', x: 1635, y: 1125 },
    { item: 'home_rocking_horse', x: 1850, y: 1120 },
    { item: 'home_block', x: 2090, y: 1120 }, { item: 'home_ring_stack', x: 2220, y: 1125 },
  ],
  dolls: ['nana_tansy'],
};
