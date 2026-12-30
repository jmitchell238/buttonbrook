// The bathroom: tiles, a claw-foot bath, a basin and the washing.
const W = 2200, H = 1200;
const LIGHTS = [[660, 260, 330, '#ffe0a0'], [1700, 420, 300, '#ffd998']];

function room(f) {
  let s = f.flat(f.d.rect(0, 0, W, 880), '#d9eeea');
  for (let y = 60, r = 0; y < 460; y += 90, r++) for (let x = (r % 2) * 90 + 40; x < W; x += 180) s += f.flat(`M${x} ${y - 16}q18 22 0 32q-18-10 0-32z`, '#bfe0dc');
  for (let r = 0; r < 6; r++) for (let x = 0, c = 0; x < W; x += 74, c++) s += f.flat(f.d.rect(x + 3, 480 + r * 62 + 3, 68, 56, 9), ['#f4f8f6', '#e8f3f0', '#f4f8f6', '#cfe8e6'][(r * 2 + c * 3 + r * c) % 4]);
  s += f.flat(f.d.rect(0, 462, W, 18, 6), '#4f9a95') + f.flat(f.d.rect(0, 850, W, 22), '#4f9a95');
  for (let r = 0, y = 872; y < H; r++) {
    const h = 46 + r * 10;
    for (let x = 0, c = 0; x < W; x += 110, c++) s += f.flat(f.d.rect(x, y, 110, h), (r + c) % 2 ? '#a9c9cd' : '#f0e6d2');
    y += h;
  }
  const lamp = x => f.line(`M${x} 0v200`, '#d99c3c', 4) + f.flat(f.d.rect(x - 8, 196, 16, 44, 6), '#d99c3c') + f.path(`M${x - 46} 254q4-56 46-56t46 56z`, '#fbe0a0', 1.5);
  return s + lamp(660) + f.line('M1960 0v150', '#d99c3c', 4) + f.path('M1900 204q6-60 60-60t60 60z', '#fbe0a0', 1.5);
}

function windowArt(f, time) {
  const t = ['day', 'dusk', 'night'].indexOf(time);
  const dim = c => time === 'day' ? c : f.mix(c, time === 'dusk' ? '#8a3a4a' : '#232a66', time === 'dusk' ? .16 : .42);
  const sky = ['#a9d8e6', '#f0a878', '#2c2f6e'][t];
  const e = t === 0 ? f.oval(1660, 210, 30, 30, '#f4c64f') + f.path('M1690 290q8-32 42-22q28-30 52 6q28-2 24 26h-116q-10-2-2-10z', '#ffffff', 1) :
    t === 1 ? f.oval(1760, 320, 40, 40, '#e8674e') : f.glow(1680, 220, 80, '#fff0c0', .8) + f.oval(1680, 220, 30, 30, '#fdf3d6') + [[1750, 200], [1790, 270], [1720, 300], [1650, 320], [1800, 340]].map(([x, y], i) => f.dot(x, y, i % 2 ? 3 : 4.5, '#ffe9a8')).join('');
  return f.flat(f.d.oval(1720, 272, 130, 130), sky) + e + f.path('M1600 320q60-30 130-6t118 0q-30 86-128 88q-92-4-120-82z', ['#7e9b5b', '#76764a', '#1f3458'][t], 1) +
    f.line('M1720 142v260M1590 272h260', dim('#fbf1de'), 12) + f.line(f.d.oval(1720, 272, 134, 134), dim('#b57c52'), 22);
}

export default {
  id: 'bathroom',
  name: 'Bathroom',
  width: W,
  order: 3,
  sets: ['home'],
  theme: 'day',
  ambient: 'indoor',
  lights: LIGHTS,
  backdrop: (f, time) => room(f) + f.wash(W, H, time, LIGHTS) + windowArt(f, time) + (time === 'day' ? '' : f.glow(660, 250, 110, '#ffe29a', .8) + f.glow(1960, 200, 120, '#ffe29a', .7)),
  patch: f => f.rect(6, 6, 208, 208, 34, '#d9eeea', 1) + f.rect(24, 156, 172, 44, 14, '#8fb8c0') + f.path('M42 106h136q2 52-36 62h-64q-38-10-36-62z', '#fdfaf4') + f.rect(36, 96, 148, 18, 9, '#fdfaf4') + f.line('M54 132q56 8 112 0', '#6fa8b8', 9) + f.rect(62, 164, 18, 16, 6, '#e8ae4a') + f.rect(140, 164, 18, 16, 6, '#e8ae4a') +
    f.oval(118, 74, 22, 20, '#f4c84f') + f.oval(132, 54, 14, 14, '#f4c84f') + f.path('M142 52q14-2 18 6q-8 8-18 2z', '#e58b45') + f.dot(135, 50, 3, '#4a2f42') + [[54, 70, 15], [72, 44, 10], [176, 88, 9]].map(([x, y, r]) => f.oval(x, y, r, r, '#f4fbff') + f.dot(x - r * .35, y - r * .35, r * .25, '#fff')).join(''),
  place: [
    { item: 'home_laundry_basket', x: 180, y: 950, has: ['towel', 'home_sock', 'blanket'] },
    { item: 'home_mirror_cupboard', x: 660, y: 560, has: ['home_hair_brush', 'soap', 'home_comb', 'home_sponge'] },
    { item: 'home_washbasin', x: 660, y: 940 },
    { item: 'home_frog_stool', x: 860, y: 1000 },
    { item: 'wall_shelf', x: 1220, y: 440 },
    { item: 'home_shampoo', x: 1010, y: 388 }, { item: 'home_tooth_mug', x: 1110, y: 388 }, { item: 'home_toothpaste', x: 1205, y: 388 }, { item: 'home_toothbrush', x: 1330, y: 388 }, { item: 'home_bubble_pot', x: 1450, y: 388 },
    { item: 'home_bathtub', x: 1230, y: 1020, state: 'on' },
    { item: 'home_rubber_duck', x: 1160, y: 848 }, { item: 'home_toy_boat', x: 1330, y: 848 },
    { item: 'home_towel_rail', x: 1600, y: 560 }, { item: 'home_towel_stack', x: 1600, y: 542 },
    { item: 'home_washing_machine', x: 1800, y: 960 },
    { item: 'home_shower_cap', x: 1800, y: 692 },
    { item: 'home_bucket', x: 2100, y: 1010 },
    { item: 'home_bath_mat', x: 1230, y: 1140 },
    { item: 'home_sock', x: 1690, y: 1120 }, { item: 'home_scales', x: 1950, y: 1100 }, { item: 'home_bath_frog', x: 960, y: 1130 },
  ],
  dolls: ['tumble'],
};
