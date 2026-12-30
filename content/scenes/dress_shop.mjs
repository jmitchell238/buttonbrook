// The dress shop: a changing booth, a tall mirror, rails of clothes, a shop counter and a sewing corner.
const W = 2800, H = 1200;
const LIGHTS = [[430, 250, 430, '#ffd998'], [1800, 250, 430, '#ffd998'], [2300, 560, 280, '#ffd998']];

function room(f) {
  let s = f.flat(f.d.rect(0, 0, W, 880), '#f6dfe0');
  for (let x = 0; x < W; x += 110) s += f.flat(f.d.rect(x, 0, 55, 660), '#f2d3d8') + f.line(`M${x + 82} 0V660`, '#eabfc8', 3);
  for (let x = 82; x < W; x += 220) for (let y = 110; y < 640; y += 150) s += f.flat(f.d.heart(x, y, 10), '#dc9aaa');
  // panelled lower wall
  s += f.flat(f.d.rect(0, 660, W, 215), '#cfe3df');
  for (let x = 26; x < W; x += 172) s += f.flat(f.d.rect(x, 694, 130, 144, 14), '#bcd7d2') + f.flat(f.d.rect(x + 8, 702, 114, 128, 9), '#d8ebe7');
  s += f.flat(f.d.rect(0, 646, W, 26), '#b57c52') + f.line(`M0 650H${W}`, '#d3a173', 4);
  // ribbon swags and tassels along the ceiling
  for (let x = 0; x < W; x += 200) s += f.flat(`M${x} 0h200v30q-100 86-200 0z`, x % 400 ? '#a58cc0' : '#c8506b') + f.line(`M${x + 8} 30q92 74 184 0`, '#fbf1de', 6) + f.oval(x, 40, 17, 17, '#e8ae4a') + f.line(`M${x} 54v26`, '#e8ae4a', 7);
  // wooden floor
  for (let i = 0, y = 870; y < H; i++) {
    const h = 44 + i * 9;
    s += f.flat(f.d.rect(0, y, W, h + 1), ['#d9ab7c', '#d2a173', '#ddb182', '#cd9c6e'][i % 4]) + f.line(`M0 ${y}H${W}`, '#b98458', 2.5);
    for (let x = (i * 197) % 410; x < W; x += 410) s += f.line(`M${x} ${y + 3}v${h - 6}`, '#b98458', 2.5) + f.line(`M${x + 70} ${y + h * .45}q60-6 130 0`, '#e8c49a', 2);
    y += h;
  }
  s += f.flat(f.d.rect(0, 858, W, 16), '#8d5c3b') + f.flat(f.d.rect(0, 874, W, 30), '#3d2236', 'opacity=".12"');
  // rugs: the dolls' round rug and a long runner
  s += f.flat(f.d.oval(440, 1092, 250, 66), '#8fc0ae') + f.flat(f.d.oval(440, 1092, 196, 50), '#fbf1de') + f.flat(f.d.oval(440, 1092, 140, 34), '#e7a3bd');
  s += f.flat(f.d.oval(1560, 1110, 420, 70), '#b47a9a') + f.flat(f.d.oval(1560, 1110, 370, 56), '#e8c6d4') + f.flat(f.d.oval(1560, 1110, 300, 40), '#d9a0b8');
  // framed fashion sketches
  const frame = (x, y, art) => f.flat(f.d.rect(x + 8, y + 10, 150, 190, 12), '#3d2236', 'opacity=".12"') + f.line(`M${x + 45} ${y}L${x + 75} ${y - 32}L${x + 105} ${y}`, '#a9714a', 3) + f.dot(x + 75, y - 32, 6, '#8d5c3b') + f.path(f.d.rect(x, y, 150, 190, 12), '#a9714a') + f.flat(f.d.rect(x + 14, y + 14, 122, 162, 6), '#fbf1de') + art;
  s += frame(340, 270, f.path('M392 318q23 12 46 0l12 20-12 12-6-6q22 50 26 78q-43 16-86 0q4-28 26-78l-6 6-12-12z', '#6fa8b8', 1.5));
  s += frame(2580, 250, f.path('M2616 352q-4-44 40-44t40 44z', '#e58b45', 1.5) + f.path(f.d.oval(2656, 356, 62, 12), '#e8ae4a', 1.5) + f.flat(f.d.rect(2618, 334, 76, 14, 6), '#c8506b') + f.line('M2656 368v44M2630 406h52', '#8d5c3b', 7));
  // pendant lamps
  for (const x of [430, 1800]) s += f.line(`M${x} 20V150`, '#8d5c3b', 6) + f.path(`M${x - 62} 208q4-62 62-64q58 2 62 64q-62 18-124 0z`, '#4f9a95') + f.oval(x, 212, 38, 12, '#ffe9a8') + f.oval(x, 144, 12, 10, '#e8ae4a');
  return s;
}

// The bow window looks onto the street and keeps its own light.
function windowArt(f, time) {
  const t = ['day', 'dusk', 'night'].indexOf(time), night = t === 2;
  const sky = ['#a9d8e6', '#f0a878', '#2c2f6e'][t];
  const dim = c => t === 0 ? c : f.mix(c, t === 1 ? '#8a3a4a' : '#232a66', t === 1 ? .18 : .45);
  const hole = f.d.rect(1120, 180, 460, 390, 30);
  let out = f.flat(f.d.rect(1120, 180, 460, 390), sky);
  out += night ? f.glow(1500, 260, 66, '#fff0c0', .8) + f.oval(1500, 260, 28, 28, '#fdf3d6') + [[1170, 240], [1260, 215], [1330, 280], [1220, 320], [1420, 225]].map(([x, y]) => f.dot(x, y, 3.5, '#ffe9a8')).join('')
    : f.oval(1500, t ? 350 : 250, 34, 34, t ? '#e8674e' : '#f4c64f') + f.path('M1180 270q8-30 40-20q26-28 48 6q28-2 24 24h-102q-18 0-10-10z', t ? '#f8c9a0' : '#ffffff', 1);
  const house = (x, w, h, wall, roof) => f.path(`M${x} 570v-${h}h${w}v${h}z`, dim(wall), 2) + f.path(`M${x - 10} ${570 - h}l${w / 2 + 10}-54l${w / 2 + 10} 54z`, dim(roof), 2) +
    [.28, .72].map(k => f.flat(f.d.rect(x + w * k - 15, 570 - h + 30, 30, 36, 8), night ? '#ffd77a' : dim('#fbf1de'))).join('');
  out += house(1108, 140, 170, '#f6e3c5', '#c8506b') + house(1262, 120, 126, '#8fc0ae', '#4f7d5c') + house(1396, 150, 196, '#e7a3bd', '#5b3a52') + f.flat(f.d.rect(1120, 524, 460, 46), dim('#b9b3b8'));
  const frame = dim('#8d5c3b');
  out = f.clip(hole, out) + f.line('M1274 180v390M1426 180v390', frame, 11) + f.line('M1120 300h460', frame, 9) + f.line(hole, frame, 22);
  // striped awning and flower box
  out += [0, 1, 2, 3, 4, 5, 6, 7].map(i => f.path(`M${1108 + i * 60.5} 146h60.5v34q-30 34-60.5 0z`, dim(i % 2 ? '#fbf1de' : '#c8506b'), 1.5)).join('') + f.path(f.d.rect(1100, 132, 500, 22, 10), dim('#b57c52'));
  out += f.path(f.d.rect(1100, 560, 500, 44, 14), dim('#b57c52')) + [0, 1, 2, 3, 4, 5, 6].map(i => f.path(`M${1116 + i * 70} 562q6-30 28-26q24-4 28 26z`, dim('#8fab6b'), 1.5) + f.dot(1134 + i * 70, 544, 9, dim(i % 2 ? '#e7a3bd' : '#f4c64f')) + f.dot(1156 + i * 70, 550, 7, dim('#fbf1de'))).join('');
  return out;
}

export default {
  id: 'dress_shop',
  name: 'Dress shop',
  width: W,
  order: 5,
  sets: ['shop'],
  theme: 'day',
  ambient: 'indoor',
  lights: LIGHTS,
  backdrop: (f, time) => room(f) + f.wash(W, H, time, LIGHTS) + windowArt(f, time) +
    (time === 'night' ? [430, 1800].map(x => f.glow(x, 214, 120, '#ffd998', .7)).join('') : ''),
  patch: f => f.rect(6, 6, 208, 208, 34, '#f6dfe0', 1) + f.rect(20, 154, 180, 46, 14, '#d9ab7c') + [0, 1, 2, 3, 4].map(i => f.path(`M${30 + i * 32} 26h32v22q-16 22-32 0z`, i % 2 ? '#fbf1de' : '#c8506b', 1.5)).join('') +
    f.tube('M110 98q0-18 14-14q10 6-2 14', '#cbd5da', 6) + f.tube('M62 124L110 96l48 28', '#b57c52', 10) + f.path('M82 120q28 16 56 0l18 20-14 16-9-8q18 30 22 46q-45 16-90 0q4-16 22-46l-9 8-14-16z', '#e7a3bd') + [[96, 164], [120, 178], [134, 160]].map(([x, y]) => f.dot(x, y, 5, '#fbf1de')).join(''),
  place: [
    { item: 'shop_booth', x: 180, y: 936 },
    { item: 'shop_mirror', x: 660, y: 944 },
    { item: 'shop_rail', x: 990, y: 962, has: ['shop_frock', 'shop_dungarees', 'shop_jumper', 'shop_coat'] },
    { item: 'shop_form', x: 1360, y: 968 },
    { item: 'shop_hat_stand', x: 1610, y: 956, has: ['shop_beret', 'shop_boater'] },
    { item: 'shop_counter', x: 1960, y: 1000 },
    { item: 'shop_roll_rack', x: 2010, y: 600 },
    { item: 'shop_sewing_desk', x: 2375, y: 1010 },
    { item: 'shop_shoe_shelf', x: 2660, y: 990 },
    { item: 'shop_till', x: 1850, y: 738 }, { item: 'shop_bell', x: 1996, y: 738 }, { item: 'shop_purse', x: 2110, y: 738 },
    { item: 'shop_roll_berry', x: 1940, y: 298 }, { item: 'shop_roll_blue', x: 1930, y: 434 }, { item: 'shop_roll_gold', x: 2070, y: 570 },
    { item: 'shop_lamp', x: 2095, y: 434, state: 'on' },
    { item: 'shop_scissors', x: 2475, y: 788 },
    { item: 'shop_frog_boots', x: 2660, y: 606 }, { item: 'shop_red_boots', x: 2660, y: 738 }, { item: 'shop_ballet_shoes', x: 2660, y: 850 },
    { item: 'shop_trunk', x: 870, y: 1112, has: ['shop_mask', 'shop_crown', 'shop_wings', 'shop_boa', 'shop_shades'] },
    { item: 'shop_handbag', x: 1500, y: 1120 },
    { item: 'shop_wand', x: 1100, y: 1126 },
    { item: 'shop_hat_box', x: 1290, y: 1110 },
    { item: 'shop_button_jar', x: 2150, y: 1108 },
    { item: 'shop_stool', x: 2420, y: 1136 }, { item: 'shop_pins', x: 2420, y: 1014 },
    { item: 'shop_plant', x: 2735, y: 1140 },
  ],
  dolls: ['posy'],
};
