// The mending clinic: mint walls, a soft tiled floor, a waiting bench and a mending table.
const W = 2600, H = 1200;
const LIGHTS = [[1700, 760, 380, '#ffd998'], [930, 560, 340, '#ffd27a'], [2200, 520, 360, '#ffc890'], [300, 500, 320, '#ffc890']];

function room(f) {
  let wall = f.flat(f.d.rect(0, 0, W, 880), '#d8ecdf');
  for (let y = 100, r = 0; y < 600; y += 130, r++) for (let x = (r % 2) * 105 + 50; x < W; x += 210)
    wall += f.flat(f.d.oval(x, y + 9, 11, 9), '#bfdccb') + [[-13, -4], [-5, -13], [6, -13], [14, -4]].map(([a, b]) => f.flat(f.d.oval(x + a, y + b, 5, 6), '#bfdccb')).join('') +
      f.flat(f.d.heart(x + 105, y + 40, 8), '#eec9c3');
  let dado = f.flat(f.d.rect(0, 640, W, 230), '#f7ead2') + f.line(`M0 640H${W}`, '#c9a071', 14) + f.line(`M0 634H${W}`, '#e3c296', 4);
  for (let x = 40; x < W; x += 130) dado += f.line(`M${x} 668v166`, '#e6d3ae', 5);
  let floor = f.flat(f.d.rect(0, 866, W, H - 866), '#e9d3b0');
  for (let r = 0, y = 866; y < H; r++) {
    const h = 52 + r * 16;
    for (let c = r % 2; c * 150 < W; c += 2) floor += f.flat(f.d.rect(c * 150, y, 150, h), '#dfc49b');
    floor += f.line(`M0 ${y}H${W}`, '#cfae83', 2.5);
    y += h;
  }
  const rug = (cx, cy, rx, ry, c) => c.map((col, i) => f.flat(f.d.oval(cx, cy, rx * (1 - i * .2), ry * (1 - i * .2)), col)).join('');
  const bunting = [...Array(25).keys()].map(i => f.path(f.d.heart(52 + i * 104, 50 + (i % 2) * 6, 22), ['#c8506b', '#e8ae4a', '#6fa8b8', '#7e9b5b'][i % 4], 1.5)).join('');
  return wall + f.line(`M0 26Q${W / 2} 40 ${W} 26`, '#a9714a', 3) + bunting + dado + f.flat(f.d.rect(0, 856, W, 16), '#c9a071') + floor +
    rug(550, 1076, 320, 74, ['#6f9aa6', '#a9cbd1', '#ead9b4']) + rug(1400, 1090, 390, 80, ['#c78079', '#e3b98e', '#9dae85', '#e8d5b0']) + rug(2150, 1100, 300, 68, ['#8f79ab', '#bfaed2', '#ead9b4']);
}

function windowArt(f, time) {
  const t = ['day', 'dusk', 'night'].indexOf(time);
  const dim = c => time === 'day' ? c : f.mix(c, time === 'dusk' ? '#8a3a4a' : '#232a66', time === 'dusk' ? .16 : .42);
  const sky = ['#a9d8e6', '#f0a878', '#2c2f6e'][t];
  const e = t === 0 ? f.oval(1320, 236, 34, 34, '#f4c64f') + f.path('M1100 290q8-32 42-22q28-30 52 6q28-2 24 26h-116q-10-2-2-10z', '#ffffff', 1) :
    t === 1 ? f.oval(1310, 368, 44, 44, '#e8674e') + f.path('M1100 250q20-20 50-6q26-12 40 10z', '#f8c9a0', 1) :
      f.glow(1310, 240, 84, '#fff0c0', .8) + f.oval(1310, 240, 34, 34, '#fdf3d6') + f.oval(1326, 231, 28, 28, sky, { edge: 0, fill: sky }) +
      [[1110, 200], [1160, 280], [1230, 215], [1130, 345], [1350, 340], [1250, 390], [1280, 300]].map(([x, y], i) => f.dot(x, y, i % 2 ? 3 : 4.5, '#ffe9a8')).join('');
  const hills = [['#8fab6b', '#7e9b5b'], ['#8a8a55', '#76764a'], ['#2b4668', '#1f3458']][t];
  const curtain = (x, s) => f.at(x, 0, f.path('M0 158h84q2 96-32 154q-10 14 2 30q22 50 16 124q-22 14-38 0q-18 12-32 0z', dim('#e3848f')) + f.line('M20 172q10 86 18 138M48 172q4 80-6 136M24 366q-6 46-4 90M48 368q10 46 6 90', f.dark(dim('#e3848f'), .82), 7, 'opacity=".5"') + f.rect(8, 312, 62, 24, 12, dim('#fbf1de')), { sx: s });
  return f.flat(f.d.rect(1060, 178, 320, 310), sky) + e + f.path('M1060 488v-64q80-62 170-16t150-30v110z', hills[0], 1) + f.path('M1060 488v-30q100-28 180-4t140 0v34z', hills[1], 1) +
    f.line('M1220 180v308M1060 330h320', dim('#fbf1de'), 15) + f.line(f.d.rect(1053, 171, 334, 324, 12), dim('#fbf1de'), 18) + f.rect(1036, 486, 368, 28, 10, dim('#fbf1de')) +
    f.line('M1010 158H1430', dim('#a9714a'), 12) + f.dot(1010, 158, 13, dim('#8d5c3b')) + f.dot(1430, 158, 13, dim('#8d5c3b')) + curtain(1012, 1) + curtain(1428, -1);
}

export default {
  id: 'clinic',
  name: 'Mending clinic',
  width: W,
  order: 8,
  sets: ['clinic'],
  theme: 'day',
  ambient: 'indoor',
  lights: LIGHTS,
  backdrop: (f, time) => room(f) + f.wash(W, H, time, LIGHTS) + windowArt(f, time),
  patch: f => f.rect(6, 6, 208, 208, 34, '#d8ecdf', 1) + f.rect(24, 152, 172, 46, 14, '#e9d3b0') + f.path('M46 90l64-52l64 52v80q0 8-8 8h-112q-8 0-8-8z', '#fbf1de') + f.path('M32 96l78-68l78 68l-12 14l-66-56l-66 56z', '#c8506b') +
    f.heart(110, 100, 22, '#c8506b') + f.rect(92, 130, 36, 48, 14, '#6fa8b8') + f.rect(56, 122, 26, 28, 7, '#a9d8e6') + f.rect(138, 122, 26, 28, 7, '#a9d8e6'),
  place: [
    { item: 'clinic_cupboard', x: 180, y: 930, has: ['clinic_bag', 'clinic_patches', 'clinic_hot_bottle', 'clinic_ice_pack', 'clinic_card', 'clinic_lolly'] },
    { item: 'clinic_paw_poster', x: 180, y: 420 },
    { item: 'clinic_clock', x: 545, y: 290 },
    { item: 'clinic_eye_chart', x: 545, y: 560 },
    { item: 'clinic_shelf', x: 820, y: 500 },
    { item: 'clinic_plaster_tin', x: 675, y: 456 }, { item: 'clinic_stuffing_bag', x: 815, y: 456 }, { item: 'clinic_button_jar', x: 945, y: 456 },
    { item: 'clinic_desk', x: 980, y: 950 },
    { item: 'clinic_bell', x: 860, y: 746 }, { item: 'clinic_phone', x: 990, y: 746 },
    { item: 'clinic_lamp', x: 1180, y: 990, state: 'on' },
    { item: 'clinic_exam_table', x: 1420, y: 1000 },
    { item: 'clinic_sore_teddy', x: 1450, y: 804 }, { item: 'clinic_bandage', x: 1570, y: 804 },
    { item: 'clinic_xray', x: 1615, y: 556 },
    { item: 'clinic_height_chart', x: 1850, y: 620 },
    { item: 'clinic_trolley', x: 1765, y: 990 },
    { item: 'clinic_stethoscope', x: 1735, y: 820 }, { item: 'clinic_thermometer', x: 1815, y: 820 },
    { item: 'clinic_bench', x: 2120, y: 970 },
    { item: 'clinic_sore_puppy', x: 2030, y: 820 }, { item: 'clinic_sore_kitten', x: 2212, y: 820 },
    { item: 'clinic_basin', x: 2450, y: 935 },
    { item: 'clinic_fish_tank', x: 150, y: 1130 },
    { item: 'clinic_mending_box', x: 930, y: 1130 },
    { item: 'clinic_pet_bed', x: 1390, y: 1128 }, { item: 'clinic_sore_bunny', x: 1390, y: 1088 },
    { item: 'clinic_scale', x: 1680, y: 1130 }, { item: 'clinic_sore_tortoise', x: 1910, y: 1120 },
    { item: 'clinic_wheelchair', x: 2290, y: 1125 }, { item: 'clinic_stick', x: 2490, y: 1110 },
  ],
  dolls: ['clinic_clover', 'clinic_bramble'],
};
