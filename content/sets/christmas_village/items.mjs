// The village square: church and bell, big tree, lamps, stalls, shop, post and places to sit.
import { INK, RED, BERRY, PINE, PINE2, PINE3, GOLD, CREAM, WOOD, WOODD, WOODL, BLUE, NAVY, STONE, COAL, SNOW, item, light, face, bow, berries, holly, tier, fir } from './art.mjs';

/* ---------- church and bell ---------- */
const arch = (x, y, w, h) => `M${x - w / 2} ${y}v${-(h - w / 2)}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}z`;
const window_ = (f, x, y, w, h, on) => (on ? f.glow(x, y - h / 2, h * .8, '#ffd77a', .8) : '') + f.path(arch(x, y, w + 14, h + 9), CREAM) +
  f.flat(arch(x, y - 5, w, h - 4), on ? '#ffe29a' : '#8fb8d0') + f.line(`M${x} ${y - 5}v${-(h - 6)}M${x - w / 2} ${y - h * .45}h${w}`, CREAM, 4);
const church = on => f => {
  const roof = '#8a4f5e';
  let s = f.shade(0, -3, 215, 20);
  // nave
  s += f.rect(-40, -250, 236, 246, 8, STONE, 1) + f.path('M-58-236L78-360 214-236q-6 20-24 10L78-326-34-226q-20 10-24-10z', roof) + f.path('M-40-244L78-348 196-244z', STONE) + f.snow(34, -336, 88, 10) +
    f.oval(78, -270, 36, 36, CREAM) + (on ? f.glow(78, -270, 70, '#ffd77a', .9) : '') +
    ['#c4453f', '#e9bd57', '#6fa8b8', '#7e9b5b'].map((c, i) => f.flat(`M78-270L${[78, 106, 78, 50][i]} ${[-298, -270, -242, -270][i]}A28 28 0 0 1 ${[106, 78, 50, 78][i]} ${[-270, -242, -270, -298][i]}z`, on ? f.lite(c, .4) : c)).join('') +
    f.line('M78-298v56M50-270h56', CREAM, 5) + window_(f, 0, -70, 34, 100, on) + window_(f, 156, -70, 34, 100, on) +
    f.path(arch(78, -4, 96, 140), WOODD) + f.path(arch(78, -4, 76, 126), on ? '#c98f4c' : WOOD) + f.line('M78-6v-120', WOODD, 4) + f.dot(64, -60, 6, GOLD) + f.dot(92, -60, 6, GOLD) + f.heart(78, -104, 11, CREAM);
  // bell tower with spire and cross
  s += f.rect(-188, -420, 140, 416, 10, STONE, 1) + f.path(arch(-118, -296, 84, 100), '#6a5360') +
    f.path('M-134-372q16-4 16 12q0 22 12 32q4 8-6 8h-44q-10 0-6-8q12-10 12-32q0-12 16-12z', GOLD)  +
    f.dot(-118, -317, 7, f.dark(GOLD, .75)) + f.rect(-176, -300, 116, 16, 7, CREAM) +
    window_(f, -118, -140, 42, 84, on) + f.path(arch(-118, -4, 56, 84), WOOD) + f.dot(-104, -40, 5, GOLD) +
    f.path('M-206-412L-118-556-30-412q-8 14-24 8l-64-12-64 12q-18 6-26-8z', roof) + f.snow(-168, -470, 62, 10) +
    f.line('M-118-556v-66M-138-600h40', GOLD, 12) + f.dot(-118, -622, 7, GOLD);
  s += f.snow(-192, -420, 48, 9) + f.snow(140, -250, 60, 10) + f.line('M-190-4h388', '#eef4fb', 12);
  return s;
};
const bellFrame = swing => f => f.shade(0, -3, 92, 11) + f.wood(-78, -190, 24, 188, 8, WOODD) + f.wood(54, -190, 24, 188, 8, WOODD) +
  f.path('M-102-184L0-244 102-184q-6 16-20 10L0-218-82-174q-14 6-20-10z', RED) + f.snow(-52, -214, 66, 9) + f.wood(-72, -188, 144, 22, 8, WOOD, { vertical: false }) +
  f.at(0, -168, f.line('M0 0v14', COAL, 7) + f.path('M0 10q30 0 30 34q0 30 18 42q8 10-8 10h-80q-16 0-8-10q18-12 18-42q0-34 30-34z', GOLD) + f.line('M-28 62h56', f.dark(GOLD, .8), 6) + f.line('M-16 32q2-12 12-14', '#fff', 6, 'opacity=".7"') + f.oval(0, 100, 11, 10, f.dark(GOLD, .75)), { r: swing }) +
  bow(f, 0, -172, .8, RED);

/* ---------- big tree ---------- */
const treeArt = on => f => {
  let s = (on ? f.glow(0, -300, 300, '#ffd77a', .4) : '') + f.shade(0, -3, 180, 20) + f.wood(-26, -78, 52, 74, 8, WOODD) +
    f.path('M-84-44h168l-12 40q-72 14-144 0z', '#8f7f8c') + f.line('M-80-30q80 12 160 0', STONE, 7);
  s += tier(f, 0, -62, 360, 200, PINE) + tier(f, 0, -168, 300, 186, PINE2) + tier(f, 0, -276, 236, 172, PINE) + tier(f, 0, -376, 168, 150, PINE2);
  for (const [x, y, w] of [[-168, -72, 60], [116, -72, 56], [-130, -178, 46], [92, -182, 46], [-102, -286, 40], [66, -288, 40]]) s += f.snow(x, y, w, 8);
  const cols = ['#ffd45c', '#ff7f6e', '#8fd0e6', '#f6a8d0'];
  [[-150, -110, 0, -62, 150, -110], [-116, -212, 0, -166, 118, -212], [-92, -314, 0, -272, 92, -314], [-60, -412, 0, -376, 60, -412]].forEach(([x1, y1, mx, my, x2, y2], w) => {
    s += f.line(`M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`, '#38593f', 3);
    for (let i = 0; i < 7; i++) {
      const t = (i + .5) / 7, x = (1 - t) ** 2 * x1 + 2 * t * (1 - t) * mx + t * t * x2, y = (1 - t) ** 2 * y1 + 2 * t * (1 - t) * my + t * t * y2 + 7, c = cols[(i + w) % 4];
      s += (on ? f.glow(x, y, 28, c, 1) : '') + f.oval(x, y, 7, 9, on ? f.lite(c, .35) : f.mix(c, '#5a6e58', .5), { edge: 1.4 });
    }
  });
  return s + (on ? f.glow(0, -530, 80, '#ffe28a', .95) : '') + f.star(0, -532, 40, on ? '#ffe27a' : GOLD);
};

/* ---------- lamp, bench ---------- */
const lamp = on => f => (on ? f.glow(0, -332, 130, '#ffd77a', .9) : '') + f.shade(0, -3, 54, 8) + f.path('M-34-4q2-30 22-34h24q20 4 22 34z', PINE3) + f.tube('M0-34V-290', PINE3, 18) +
  f.path('M-30-366h60l-10 72h-40z', on ? '#ffe29a' : '#cfe0e2') + f.line('M0-366v72', PINE3, 5) + f.path('M-44-364q44-52 88 0z', PINE3) + f.rect(-26, -298, 52, 14, 6, PINE3) + f.oval(0, -394, 8, 9, GOLD) +
  f.snow(-36, -376, 68, 8) + bow(f, 0, -262, .85, RED) + f.line('M-10-240q22 40-2 80q-12 36 10 70', RED, 7, 'opacity=".9"');
const benchSeat = f => f.shade(0, -3, 150, 14) + [-112, 112].map(x => f.tube(`M${x} -8V-176M${x - 16}-92h34`, COAL, 13)).join('') +
  f.wood(-138, -190, 276, 34, 12, WOOD, { vertical: false }) + f.wood(-138, -148, 276, 30, 12, WOOD, { vertical: false }) + f.wood(-144, -92, 288, 34, 12, WOODL, { vertical: false }) +
  f.heart(0, -173, 12, CREAM) + f.snow(-134, -190, 96, 9) + f.snow(44, -190, 90, 9);

/* ---------- stalls and shop ---------- */
const stallArt = (c, sign) => f => {
  let awn = '';
  for (let i = 0; i < 7; i++) awn += f.path(`M${-168 + i * 48} -346h48v44q-24 28-48 0z`, i % 2 ? CREAM : c);
  return f.shade(0, -3, 180, 18) + f.wood(-156, -330, 22, 326, 8, WOODD) + f.wood(134, -330, 22, 326, 8, WOODD) + awn + f.path('M-176-346q10-44 56-46h240q46 2 56 46z', c) + f.snow(-150, -388, 300, 13) +
    f.rect(-160, -128, 320, 124, 14, WOOD, 1) + [-80, 0, 80].map(x => f.line(`M${x}-112v94`, WOODD, 3)).join('') + f.rect(-176, -152, 352, 30, 12, WOODL) +
    f.oval(0, -66, 46, 40, CREAM, 1) + sign(f);
};
const cocoaSign = f => f.path('M-20-82h40v24q0 18-20 18t-20-18z', RED) + f.tube('M20-74q18 0 12 14q-4 8-14 6', RED, 6) + f.line('M-7-90q-7-8 0-16M8-90q-7-8 0-16', '#9a7a6a', 4);
const cookieSign = f => f.path('M-6-90q-22-2-20 14q2 10 16 8l-4 12-10 18q2 8 12 6l12-14 12 14q10 2 12-6l-10-18-4-12q14 2 16-8q2-16-20-14q10-6 6-18q-4-10-12-10t-12 10q-4 12 6 18z', '#c98a4e') + face(f, 0, -100, 12);
const shopArt = open => f => {
  let tiles = '';
  for (let i = 0; i < 9; i++) tiles += f.path(`M${-198 + i * 44} -318h44v24q-22 26-44 0z`, i % 2 ? CREAM : PINE);
  let s = f.shade(0, -3, 215, 18) + f.rect(-190, -330, 380, 326, 12, '#c98f6a', 1) + f.path('M-214-318q30-86 90-96h248q60 10 90 96z', PINE3) + f.snow(-150, -410, 300, 18) + tiles +
    f.rect(-118, -398, 236, 50, 14, CREAM, 1) + fir(f, -50, -354, 30, 40) + fir(f, 0, -354, 34, 44) + fir(f, 50, -354, 30, 40);
  // window with little trees
  s += f.rect(-164, -240, 176, 164, 14, CREAM) + f.flat(f.d.rect(-152, -228, 152, 140, 8), '#ffe9b8') + fir(f, -112, -92, 62, 118) + fir(f, -46, -92, 54, 90) + f.star(-112, -212, 12, GOLD) +
    f.line('M-76-228v140', CREAM, 6) + f.rect(-176, -88, 200, 20, 8, WOODD) + f.snow(-172, -88, 90, 8);
  if (!open) s += f.path(arch(96, -4, 110, 210), RED) + f.stitch(arch(96, -12, 88, 190), RED) + f.dot(62, -100, 8, GOLD) + f.oval(96, -154, 26, 26, PINE2) + f.oval(96, -154, 11, 11, RED) + bow(f, 96, -130, .5, GOLD);
  else s += f.path(arch(96, -4, 110, 210), '#5b3a52') + f.glow(96, -90, 90, '#ffd77a', .7) + f.rect(46, -96, 100, 12, 5, WOOD) + f.path('M151-4V-176l34-18V14z', RED);
  return s;
};

/* ---------- post ---------- */
const mailBox = flag => f => f.shade(0, -3, 60, 9) + f.wood(-14, -90, 28, 88, 8, WOODD) +
  f.path('M-56-84v-74q0-52 56-52t56 52v74z', RED) + f.stitch('M-46-94v-64q0-42 46-42t46 42v64z', RED) + f.rect(-32, -158, 64, 16, 7, '#4a2f42') +
  f.rect(-22, -134, 44, 30, 5, CREAM) + f.line('M-22-134l22 16 22-16', BERRY, 3) + f.snow(-42, -202, 80, 11) +
  (flag ? f.tube('M54-120V-216', WOODD, 8) + f.path('M58-216l40 14-40 18z', GOLD) + f.star(-52, -222, 16, GOLD) + f.glow(0, -150, 80, '#ffe9a8', .6) : f.tube('M54-124h40', WOODD, 8) + f.path('M84-124l20 2-2 30-18-4z', GOLD));
const signpost = f => f.shade(0, -3, 50, 8) + f.wood(-11, -210, 22, 208, 7, WOODD) +
  f.path('M-78-204h116l30 26-30 26h-116z', WOODL) + fir(f, -30, -160, 34, 44) + f.path('M78-140h-112l-30 24 30 24h112z', WOOD) + f.heart(22, -116, 14, RED) + f.snow(-72, -204, 106, 9) + f.lobe(0, -12, 30, 12, SNOW);

/* ---------- carrying things ---------- */
const satchel = {
  base: f => f.shade(0, -2, 62, 7) + f.tube('M-44-66q44-70 88 0', WOODD, 9) + f.rect(-56, -82, 112, 80, 18, '#a9714a') + f.path('M-48-74h96l-4 16q-44 12-88 0z', '#6a4638', 0),
  front: f => f.path('M-56-58q56 20 112 0v42q0 14-16 14h-80q-16 0-16-14z', WOOD) + f.stitch('M-46-42q46 14 92 0v28h-92z', WOOD) + f.rect(-16, -34, 32, 22, 6, CREAM) + f.line('M-16-34l16 12 16-12', BERRY, 3),
};
const letter = f => f.rect(-42, -54, 84, 52, 7, CREAM) + f.line('M-40-52L0-24 40-52', '#cbb592', 3) + f.heart(0, -24, 11, RED) + f.rect(18, -20, 17, 13, 2, BLUE);
const card = open => f => open
  ? f.shade(0, -2, 62, 6) + f.path('M-64-74q32-14 64 2q32-16 64-2v70q-32-10-64 4q-32-14-64-4z', CREAM) + f.line('M0-72v70', '#cbb592', 3) + fir(f, -32, -12, 36, 52) +
    [-52, -38, -24].map(y => f.line(`M14 ${y}q10-6 20 0t20 0`, INK, 2.4)).join('') + f.heart(34, -12, 8, RED)
  : f.shade(0, -2, 44, 6) + f.rect(-38, -86, 76, 84, 7, NAVY, 1) + f.snow(-32, -20, 62, 9) + fir(f, 0, -20, 40, 50) + f.star(0, -72, 10, GOLD) + f.flake(-23, -60, 7) + f.flake(23, -48, 6);
const parcelBody = f => f.rect(-58, -68, 116, 66, 9, '#c99a68', 1) + f.line('M0-68v66M-58-36H58', CREAM, 6);
const parcel = {
  art: {
    base: f => f.shade(0, -2, 70, 8) + parcelBody(f) + f.rect(-60, -78, 120, 16, 6, '#d3a878') + f.line('M0-78v12', CREAM, 6) + bow(f, 0, -82, .6, CREAM) + f.rect(20, -26, 28, 20, 3, CREAM) + f.line('M26-18h16M26-12h12', INK, 2),
    open: f => f.shade(0, -2, 70, 8) + f.path('M-58-66l-24-20 40-8 8 26zM58-66l24-20-40-8-8 26z', '#d3a878') + f.rect(-52, -72, 104, 18, 5, '#8a6448'),
  },
  front: { open: f => parcelBody(f) },
};

export default [
  item('xv_church', 'Little church', [420, 640], { base: church(false), on: church(true) }, ['furniture', 'light', 'decoration'],
    { fixed: true, toggle: { on: 'on', light: [-20, -200, 360, '#ffd27a'] }, tap: { sound: 'bell', effect: 'notes' } }, { pad: 60 }),
  item('xv_bell', 'Church bell', [210, 250], { base: bellFrame(0), ring: bellFrame(-22) }, ['music', 'decoration'], { fixed: true, toggle: { on: 'ring' }, tap: { sound: 'bell', effect: 'notes' } }),
  item('xv_village_tree', 'Village tree', [370, 580], { base: treeArt(false), on: treeArt(true) }, ['furniture', 'plant', 'decoration', 'tree', 'light'],
    { fixed: true, container: { slots: [[-96, -106], [60, -96], [-40, -196], [84, -218], [-62, -308], [30, -300], [-6, -412]], accepts: ['ornament'] }, toggle: { on: 'on', light: [0, -280, 420, '#ffd27a'] }, tap: { sound: 'sparkle', effect: 'sparkle' } }),
  item('xv_lamppost', 'Lamppost', [120, 405], { base: lamp(false), on: lamp(true) }, ['light', 'furniture'], { fixed: true, toggle: { on: 'on', light: [0, -330, 300, '#ffd27a'] } }),
  item('xv_bench', 'Snowy bench', [290, 198], benchSeat, ['furniture', 'outdoor'], { fixed: true, seat: [{ x: -64, y: -82, pose: 'sit' }, { x: 64, y: -82, pose: 'sit' }] }),
  item('xv_cocoa_stall', 'Cocoa stall', [360, 402], stallArt(RED, cocoaSign), ['furniture', 'market'], { fixed: true, surface: [[-168, 168, -150]] }),
  item('xv_cookie_stall', 'Cookie stall', [360, 402], stallArt('#4f8595', cookieSign), ['furniture', 'market'], { fixed: true, surface: [[-168, 168, -150]] }),
  item('xv_shop', 'Evergreen shop', [430, 430], { base: shopArt(false), open: shopArt(true) }, ['furniture', 'shop'],
    { fixed: true, container: { slots: [[96, -96], [96, -12]], accepts: ['decoration', 'plant', 'gift', 'toy'], opens: true }, tap: { sound: 'door' } }),
  item('xv_mail_box', 'Letter box', [140, 214], { base: mailBox(false), flag: mailBox(true) }, ['furniture'], { fixed: true, tap: { sound: 'metal' } }, { pad: 70 }),
  item('xv_signpost', 'Signpost', [160, 216], signpost, ['decoration', 'outdoor'], { fixed: true, tap: { sound: 'wood' } }),
  item('xv_satchel', 'Post bag', [116, 112], satchel.base, ['container', 'fabric'],
    { container: { slots: [[-18, -48], [20, -48]], accepts: ['letter', 'gift', 'paper', 'toy'] }, wear: 'hand', tap: { sound: 'rustle' } }, { layers: { front: satchel.front } }),
  item('xv_letter', 'Letter', [86, 56], letter, ['letter', 'paper'], { ...light, wear: 'hand', tap: { sound: 'paper' } }),
  item('xv_card', 'Christmas card', [130, 90], { base: card(false), open: card(true) }, ['letter', 'paper'], { toggle: { on: 'open' }, ...light, wear: 'hand', tap: { sound: 'paper' } }),
  item('xv_parcel', 'Parcel', [130, 108], parcel.art, ['gift', 'container'],
    { container: { slots: [[0, -38]], accepts: ['toy', 'food', 'sweet', 'gift', 'ornament', 'book', 'clothing', 'fabric', 'letter'], opens: true }, tap: { sound: 'unwrap', effect: 'confetti' } }, { layers: { front: parcel.front } }),
];
