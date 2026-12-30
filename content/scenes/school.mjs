// The schoolroom: the big chalkboard, the story rug, the art corner, the class pets and somewhere to make music.
const W = 2800, H = 1200;
const LIGHTS = [[420, 250, 430, '#ffd998'], [1800, 250, 430, '#ffd998'], [2480, 560, 300, '#ffd998']];

function room(f) {
  let s = f.flat(f.d.rect(0, 0, W, 880), '#f8ecc9');
  for (let x = 40; x < W; x += 120) for (let y = 130; y < 620; y += 150) s += f.flat(f.d.oval(x + ((y - 130) / 150 % 2) * 60, y, 9, 9), '#ecd59c');
  s += f.flat(f.d.rect(0, 660, W, 215), '#bfd9c8');
  for (let x = 0; x < W; x += 80) s += f.line(`M${x} 668V862`, '#a9c9b5', 5);
  s += f.flat(f.d.rect(0, 646, W, 26), '#b57c52') + f.line(`M0 650H${W}`, '#d3a173', 4);
  // paper chains along the ceiling
  for (let i = 0; i < W / 62; i++) s += f.line(f.d.oval(i * 62 + 20, 30 + (i % 5 < 3 ? i % 5 : 5 - i % 5) * 13, 36, 19), ['#c8506b', '#e8ae4a', '#6fa8b8', '#7e9b5b', '#a58cc0'][i % 5], 11);
  // wooden floor
  for (let i = 0, y = 870; y < H; i++) {
    const h = 44 + i * 9;
    s += f.flat(f.d.rect(0, y, W, h + 1), ['#dcae78', '#d5a470', '#e0b480', '#d0a06c'][i % 4]) + f.line(`M0 ${y}H${W}`, '#b98458', 2.5);
    for (let x = (i * 231) % 430; x < W; x += 430) s += f.line(`M${x} ${y + 3}v${h - 6}`, '#b98458', 2.5) + f.line(`M${x + 80} ${y + h * .45}q60-6 130 0`, '#eac89c', 2);
    y += h;
  }
  s += f.flat(f.d.rect(0, 858, W, 16), '#8d5c3b') + f.flat(f.d.rect(0, 874, W, 30), '#3d2236', 'opacity=".12"');
  s += f.flat(f.d.oval(440, 1092, 250, 66), '#e58b45') + f.flat(f.d.oval(440, 1092, 196, 50), '#fbf1de') + f.flat(f.d.oval(440, 1092, 140, 34), '#6fa8b8');
  s += f.flat(f.d.oval(1290, 1070, 400, 92), '#4f9a95') + f.flat(f.d.oval(1290, 1070, 350, 76), '#fbf1de') + f.flat(f.d.oval(1290, 1070, 290, 60), '#c8506b') + f.flat(f.d.oval(1290, 1070, 200, 40), '#e8ae4a');
  for (const [x, y] of [[960, 1070], [1620, 1070], [1100, 1017], [1480, 1017], [1100, 1123], [1480, 1123]]) s += f.flat(f.d.star(x, y, 15), '#fbf1de');
  // the big chalkboard: flat scenery, so felt shapes stick on top of it
  s += f.flat(f.d.rect(936, 186, 700, 420, 22), '#3d2236', 'opacity=".13"') + f.path(f.d.rect(920, 170, 700, 420, 22), '#b57c52') + f.flat(f.d.rect(946, 196, 648, 368, 10), '#47705f') +
    f.line('M990 244q50-18 90 0M1500 520q30 14 66-4M1476 236l0 34M1459 253h34', '#e9f1ea', 4, 'opacity=".55"') + f.line('M986 532q14-26 28 0t28 0t28 0t28 0', '#ffe28a', 4, 'opacity=".6"') +
    f.flat(f.d.rect(900, 586, 740, 24, 10), '#8d5c3b');
  // a map of a made-up island
  s += f.flat(f.d.rect(232, 236, 300, 214, 14), '#3d2236', 'opacity=".12"') + f.path(f.d.rect(222, 226, 300, 214, 14), '#a9714a') + f.flat(f.d.rect(236, 240, 272, 186, 8), '#a9d8e6') +
    f.path('M266 362q-10-60 46-74q34-40 82-8q62-8 76 40q20 50-40 62q-44 34-90 6q-58 14-74-26z', '#a8c077', 1.5) + f.path('M322 350l30-46l30 46z', '#8d9a9e', 1.2) + f.path('M404 372q-4-26 14-30q18 4 14 30z', '#4f7d5c', 1.2) + f.line('M296 372q30 16 60-6t80-2', '#c8506b', 4, 'stroke-dasharray="9 9"');
  // children's pictures pegged on a string
  s += f.line('M1930 232q200 46 420 0', '#8d5c3b', 4);
  [['#c8506b', 1975, 250], ['#6fa8b8', 2090, 264], ['#e8ae4a', 2205, 262]].forEach(([c, x, y], i) => {
    s += f.paper(f.d.rect(x, y, 90, 108, 5), '#fdfaf4') + f.flat(f.d.rect(x + 36, y - 14, 18, 30, 6), '#b57c52') +
      (i === 0 ? f.flat(f.d.heart(x + 45, y + 58, 28), c) : i === 1 ? f.flat(f.d.oval(x + 45, y + 48, 24, 24), c) + f.line(`M${x + 45} ${y + 74}v24`, '#7e9b5b', 6) : f.flat(f.d.star(x + 45, y + 56, 32), c));
  });
  for (const x of [420, 1800]) s += f.line(`M${x} 40V150`, '#8d5c3b', 6) + f.path(`M${x - 62} 208q4-62 62-64q58 2 62 64q-62 18-124 0z`, '#c8506b') + f.oval(x, 212, 38, 12, '#ffe9a8') + f.oval(x, 144, 12, 10, '#e8ae4a');
  return s;
}

function windowArt(f, time) {
  const t = ['day', 'dusk', 'night'].indexOf(time), night = t === 2;
  const sky = ['#a9d8e6', '#f0a878', '#2c2f6e'][t];
  const dim = c => t === 0 ? c : f.mix(c, t === 1 ? '#8a3a4a' : '#232a66', t === 1 ? .18 : .45);
  const hole = f.d.rect(2450, 220, 280, 320, 130);
  let out = f.flat(f.d.rect(2450, 220, 280, 320), sky);
  out += night ? f.glow(2650, 300, 60, '#fff0c0', .8) + f.oval(2650, 300, 24, 24, '#fdf3d6') + [[2500, 300], [2560, 256], [2610, 380], [2520, 390]].map(([x, y]) => f.dot(x, y, 3.5, '#ffe9a8')).join('')
    : f.oval(2650, t ? 420 : 300, 30, 30, t ? '#e8674e' : '#f4c64f') + f.path('M2490 320q8-30 40-20q26-28 48 6q28-2 24 24h-102q-18 0-10-10z', t ? '#f8c9a0' : '#ffffff', 1);
  out += f.path('M2440 470q80-60 160-20t140-20v120h-300z', dim('#8fab6b'), 0) + f.flat(f.d.rect(2506, 420, 18, 80), dim('#8d5c3b')) + f.path(f.d.oval(2515, 404, 46, 50), dim('#7e9b5b'), 1.5);
  const frame = dim('#fbf1de');
  return f.clip(hole, out) + f.line('M2590 220v320M2450 380h280', frame, 12) + f.line(hole, frame, 20) + f.path(f.d.rect(2424, 534, 332, 28, 11), dim('#b57c52'));
}

export default {
  id: 'school',
  name: 'Schoolroom',
  width: W,
  order: 6,
  sets: ['school'],
  theme: 'day',
  ambient: 'indoor',
  lights: LIGHTS,
  board: [[920, 170, 1620, 590]], // the chalkboard
  backdrop: (f, time) => room(f) + f.wash(W, H, time, LIGHTS) + windowArt(f, time) +
    (time === 'night' ? [420, 1800].map(x => f.glow(x, 214, 120, '#ffd998', .7)).join('') : ''),
  patch: f => f.rect(6, 6, 208, 208, 34, '#f8ecc9', 1) + f.rect(20, 156, 180, 44, 14, '#dcae78') + f.rect(32, 36, 156, 104, 12, '#b57c52') + f.rect(44, 48, 132, 80, 6, '#47705f') + f.line('M62 110v-26l18-16l18 16v26z', '#f6f4ec', 4) + f.star(142, 80, 20, '#e9bd57') +
    f.rect(46, 150, 48, 40, 6, '#c8506b') + f.rect(100, 162, 56, 28, 6, '#6fa8b8') + f.path('M150 150l22-28l22 28z', '#7e9b5b'),
  place: [
    { item: 'sch_cubby', x: 162, y: 946, has: ['sch_owl_bag', 'sch_rocket_bag', 'sch_lunchbox', 'sch_books'] },
    { item: 'sch_globe', x: 162, y: 614 },
    { item: 'sch_teacher_desk', x: 750, y: 942 },
    { item: 'sch_bell', x: 632, y: 692 }, { item: 'sch_slate', x: 772, y: 692 }, { item: 'sch_sprout', x: 900, y: 692 },
    { item: 'sch_clock', x: 750, y: 390 },
    { item: 'sch_chalk', x: 1090, y: 588 }, { item: 'sch_eraser', x: 1210, y: 588 },
    { item: 'sch_sun', x: 1060, y: 360 }, { item: 'sch_cloud', x: 1230, y: 330 }, { item: 'sch_apple', x: 1370, y: 450 }, { item: 'sch_star', x: 1500, y: 390 }, { item: 'sch_fish', x: 1180, y: 500 },
    { item: 'sch_chair', x: 1010, y: 985 },
    { item: 'sch_cushion', x: 1130, y: 1042 }, { item: 'sch_cushion_green', x: 1455, y: 1042 },
    { item: 'sch_block', x: 700, y: 1084 }, { item: 'sch_roof', x: 1080, y: 1138 }, { item: 'sch_book', x: 1300, y: 1134 },
    { item: 'sch_brush', x: 1932, y: 1052 },
    { item: 'sch_easel', x: 1810, y: 986 },
    { item: 'sch_desk', x: 2080, y: 970 },
    { item: 'sch_paint_red', x: 2012, y: 794 }, { item: 'sch_paint_blue', x: 2080, y: 794 }, { item: 'sch_paint_yellow', x: 2148, y: 794 },
    { item: 'sch_beanbag', x: 1765, y: 1140 },
    { item: 'sch_bookshelf', x: 2330, y: 960 },
    { item: 'sch_tank', x: 2330, y: 656 }, { item: 'sch_water_cup', x: 2372, y: 792 },
    { item: 'sch_cage', x: 2620, y: 990, has: ['sch_hamster'] },
    { item: 'sch_wheel', x: 2690, y: 1140 }, { item: 'sch_seed_bag', x: 2520, y: 1134 },
    { item: 'sch_chimes', x: 2230, y: 1120 }, { item: 'sch_bongos', x: 2010, y: 1140 },
  ],
  dolls: ['juniper'],
};
