// Snow play: the snow pile, snowballs, snowman pieces, sleds, the sleigh, the reindeer and friends.
import { INK, RED, BERRY, PINE, PINE2, PINE3, GOLD, CREAM, WOOD, WOODD, WOODL, BLUE, NAVY, ICE, ORANGE, COAL, SNOW, item, light, face, bow, fir, ball, holly, berries } from './art.mjs';

const heap = 'M-128-4q-4-44 36-54q2-46 50-50q14-34 46-32q34 0 40 36q48 2 50 48q36 12 34 52q-62 12-128 4q-66 8-128-4z';
const snowPile = f => f.shade(0, -2, 140, 11) + f.path(heap, '#dfeaf8', 0) + f.line(heap, '#93aed0', 3) +
  f.line('M-84-58q22-16 46-4M-26-108q20-20 44-6M46-72q24-8 38 10', '#ffffff', 9) + ball(f, -48, -32, 29, 26) + ball(f, 14, -30, 30, 27) + ball(f, 68, -28, 26, 24) + ball(f, -8, -70, 27, 25) + f.flake(48, -52, 9, '#9fc0e2');
const snowball = f => f.shade(0, -2, 38, 6) + ball(f, 0, -32, 33, 31) + f.flake(-6, -36, 9, '#b7cfe8');
const base = buttons => f => f.shade(0, -2, 90, 11) + ball(f, 0, -64, 78, 63) + (buttons ? [-92, -64, -36].map((y, i) => f.button(0, y, 10, [RED, BLUE, GOLD][i])).join('') : '');
const middle = arms => f => (arms ? f.tube('M-44-58l-52-30M-78-76l-6-22M44-58l52-30M78-76l8-22', WOODD, 9) + f.lobe(-100, -92, 12, 12, RED) + f.lobe(100, -92, 12, 12, RED) : '') +
  f.shade(0, -2, 62, 8) + ball(f, 0, -50, 58, 49);
const head = faced => f => f.shade(0, -2, 48, 6) + ball(f, 0, -44, 46, 43) +
  (faced ? f.dot(-16, -56, 6, COAL) + f.dot(16, -56, 6, COAL) + f.dot(-18, -58, 2, '#fff') + f.dot(14, -58, 2, '#fff') + f.blush(-28, -38, 11, 8) + f.blush(28, -38, 11, 8) +
    [[-18, -28], [-7, -21], [7, -21], [18, -28]].map(([x, y]) => f.dot(x, y, 4, COAL)).join('') : '');
const carrot = f => f.path('M-30-28q2-14 18-12l46 14q6 4-2 7l-48 10q-16 2-14-19z', ORANGE) + f.line('M-12-34q2 8-2 14M6-28q2 6-1 10', f.dark(ORANGE, .8), 3) + f.path('M-28-22q-22-20-12-22q8 0 14 14q-2-20 8-18q8 4-2 24z', PINE2, 1.4);
const coal = f => f.shade(0, -2, 46, 6) + [[-27, -16, 14], [0, -21, 17], [28, -15, 13]].map(([x, y, r]) => f.path(f.d.poly([[x - r, y], [x - r * .5, y - r * .9], [x + r * .6, y - r * .8], [x + r, y + 2], [x + r * .4, y + r * .9], [x - r * .6, y + r * .8]]), COAL) + f.dot(x - r * .3, y - r * .3, 3.5, '#a294a8')).join('');
const snowButtons = f => f.shade(0, -2, 52, 6) + f.button(-28, -18, 18, RED) + f.button(26, -18, 18, BLUE) + f.button(0, -40, 18, GOLD);
const stickArms = f => f.shade(0, -2, 74, 6) + f.tube('M-68-14q50-8 104-6M10-19l22-22M36-20l24-12', WOODD, 9) + f.tube('M-50-44q50 8 104 4M-22-40l-20-20M-46-44l-24-6', WOOD, 9) + f.lobe(62, -38, 13, 13, RED) + f.lobe(-68, -16, 13, 13, RED);
const topHat = f => f.shade(0, -2, 62, 7) + f.oval(0, -14, 62, 13, COAL) + f.path('M-38-16l-4-62q42-14 84 0l-4 62q-38 10-76 0z', COAL) + f.line('M-40-32q40 10 80 0', RED, 13) + holly(f, 24, -34, -20, PINE, .55) + berries(f, 24, -40);
const snowScarf = f => f.shade(0, -2, 66, 6) + f.path('M-62-32q62 22 124 0q10 16-4 24q-58 18-116 0q-14-8-4-24z', '#4f9a95') + f.path('M24-24l22 0 8 24h-32z', '#4f9a95') + [-34, -6, 22].map(x => f.line(`M${x}-22l-4 18`, CREAM, 7)).join('') + f.line('M26 0v7M36 0v7M46 0v7', '#4f9a95', 4);
const shovel = f => f.shade(0, -2, 40, 6) + f.tube('M0-50V-168M-17-168h34', WOODD, 12) + f.path('M-36-56h72l4 46q0 10-12 10h-56q-12 0-12-10z', RED) + f.line('M-20-44v34M0-44v34M20-44v34', f.lite(RED, .25), 5) + f.snow(-30, -10, 58, 7);
const bucket = f => f.shade(0, -2, 48, 7) + f.tube('M-38-68q38-56 76 0', COAL, 6) + f.path('M-44-72h88l-12 68q-32 8-64 0z', BLUE) + f.oval(0, -72, 44, 10, f.lite(BLUE, .25)) + f.star(0, -38, 15, CREAM);
const iceStar = f => f.shade(0, -2, 40, 5) + f.glow(0, -44, 56, '#d8f4ff', .8) + f.path(f.d.star(0, -44, 44, 6, .58), ICE) + f.flake(0, -44, 24, '#ffffff') + f.dot(0, -44, 6, '#fff');
const snowLantern = on => f => {
  let s = (on ? f.glow(0, -46, 110, '#ffcf6a', .9) : '') + f.shade(0, -2, 70, 8);
  for (const [x, y] of [[-42, -20], [-14, -20], [14, -20], [42, -20], [-28, -46], [28, -46], [-14, -70], [14, -70], [0, -92]]) s += ball(f, x, y, 19, 18);
  return s + (on ? f.glow(0, -40, 36, '#ffb84d', 1) + f.path('M0-60q14 18 7 27q-7 8-14 0q-7-9 7-27z', '#ffd45c', 1.4) : f.oval(0, -38, 11, 11, '#8fa8c8', { edge: 0 }));
};
const mould = f => f.shade(0, -2, 62, 6) + f.tube('M40-34h22', WOODD, 12) + f.rect(-50, -74, 92, 30, 7, SNOW) + f.line('M-4-72v24', '#c3d6ec', 4) +
  f.path('M-56-48h104l-10 46h-84z', BERRY) + f.stitch('M-44-40h80l-6 30h-68z', BERRY) + f.rect(-60-0, -54, 112, 14, 6, f.lite(BERRY, .15));
/* ---------- sleds and sleigh ---------- */
const sled = f => f.shade(0, -2, 115, 8) + f.tube('M-100-10H66q48 0 44-44q-2-18-20-14', RED, 12) + f.tube('M-66-12v-30M46-12v-30', WOODD, 12) +
  f.wood(-108, -60, 180, 24, 10, WOOD, { vertical: false }) + f.line('M-96-54h156', WOODD, 3) + f.line('M102-62q-40-30-70 6', CREAM, 5) + f.star(-30, -48, 8, CREAM);
const saucer = f => f.shade(0, -2, 92, 8) + f.path('M-90-38q4 36 90 36t90-36z', '#3f7f7a') + f.oval(0, -38, 90, 20, '#4f9a95') + f.oval(0, -38, 68, 13, f.lite('#4f9a95', .25)) + f.line('M-72-36q-22-30 8-28M72-36q22-30-8-28', CREAM, 6) + f.star(0, -14, 10, CREAM);
const sleighBody = f => f.path('M-150-170q26-10 34 14q10 34 50 34h112q20-4 24-34q4-40 44-36q30 4 22 34q-8 18-22 6q10-22-6-20q-16 4-14 34q0 92-64 96h-108q-72-8-72-128z', RED) +
  f.stitch('M-124-140q8 78 62 84h100q42-6 46-62', RED) + f.line('M-112-108q40 26 92 22q42 0 70-18', GOLD, 7) + f.star(-30, -76, 15, GOLD) + f.flake(34, -76, 13, CREAM) + f.flake(-82, -86, 11, CREAM);
const sleigh = {
  base: f => f.shade(0, -3, 185, 14) + f.tube('M-150-12H100q62 0 62-40q0-22-24-18', GOLD, 13) + f.tube('M-90-14v-48M56-14v-48', WOODD, 13) +
    f.path('M-124-154q8 30 44 32h120q20 0 26-26l4 66q-70 34-180 0z', '#8a2f3c') + f.rect(-104, -128, 76, 40, 16, PINE, 1) + sleighBody(f),
  front: f => sleighBody(f),
};
const deer = lit => f => {
  const c = '#b57c52', d = '#8d5c3b';
  let s = f.shade(0, -3, 100, 10) + f.tube('M-58-64v52M-30-62v50M24-62v50M52-64v52', d, 19) + [-58, -30, 24, 52].map(x => f.oval(x, -9, 13, 9, '#6a4638')).join('');
  s += f.path('M-84-100q4-42 56-42h50q40 0 52 26q8 46-36 54h-80q-40-2-42-38z', c) + f.path('M-58-68q40 16 90 0q-20 26-56 20q-24-2-34-20z', '#e6c7a0', 1.4) + f.lobe(-86, -112, 16, 15, CREAM);
  s += f.path('M20-120q6-52 32-70l40 24q-10 44-36 60z', c);
  // antlers, head and face
  s += f.tube('M50-222q-10-24-30-34M32-244q4-20 0-26M84-222q14-26 34-30M106-244q-2-20 6-28', '#d9b07a', 11) +
    f.path('M38-214l-30-12q-2 24 26 30zM96-214l30-12q2 24-26 30z', c) + f.oval(68, -194, 40, 38, c) + f.oval(72, -176, 26, 19, '#e6c7a0') + face(f, 66, -201, 30, { mouth: false }) +
    (lit ? f.glow(74, -184, 40, '#ff8a6e', 1) : '') + f.oval(74, -184, 11, 9, lit ? '#ff6a55' : '#8a4a44') + (lit ? f.dot(70, -188, 3.5, '#fff') : '') + f.line('M62-170q11 9 22-1', INK, 2.6);
  s += f.tube('M28-138q28 22 66 2', RED, 13) + [34, 54, 74, 90].map((x, i) => f.oval(x, [-124, -117, -118, -126][i], 9, 9, GOLD, { edge: 1.4 })).join('') +
    f.rect(-48, -146, 56, 44, 12, PINE, 1) + f.line('M-48-104h56', GOLD, 6);
  return s;
};

/* ---------- friends ---------- */
const penguin = f => f.shade(0, -2, 54, 8) + f.oval(-20, -8, 20, 9, ORANGE) + f.oval(20, -8, 20, 9, ORANGE) + f.path('M0-138q52 0 50 80q-2 50-50 50t-50-50q-2-80 50-80z', '#48578c') +
  f.path('M0-118q34 0 32 52q-2 40-32 40t-32-40q-2-52 32-52z', CREAM, 1.4) + f.path('M-46-82q-24 24-18 46q16-2 24-26zM46-82q24 24 18 46q-16-2-24-26z', '#3d4a78') +
  face(f, 0, -102, 28, { mouth: false }) + f.path('M-10-92q10-6 20 0l-10 13z', ORANGE, 1.4) + f.path('M-36-70q36 18 72 0l-2 16q-34 16-68 0z', RED) + f.path('M14-60l18 30-16 4-12-30z', RED) +
  f.path('M-32-128q4-30 32-30t32 30q-32-12-64 0z', RED) + f.lobe(0, -160, 10, 10, SNOW);
const robin = (f, x, y, k = 1) => f.at(x, y, f.line('M-8 0v-12M10 0v-12', WOODD, 4) + f.path('M-24-26l-24-8 6 20z', '#73482f') + f.oval(0, -34, 30, 26, '#8a5a44') + f.oval(6, -26, 20, 17, '#e0684a') + f.oval(-14, -36, 13, 17, '#73482f') +
  face(f, 8, -44, 20, { mouth: false }) + f.path('M2-38l7 10 8-10q-8-5-15 0z', GOLD, 1.2), { s: k });
const feeder = visit => f => f.shade(0, -3, 62, 8) + f.wood(-10, -130, 20, 128, 6, WOODD) + f.lobe(0, -10, 34, 12, SNOW) +
  f.wood(-74, -144, 148, 20, 7, WOOD, { vertical: false }) + f.wood(-58, -212, 12, 72, 4, WOODD) + f.wood(46, -212, 12, 72, 4, WOODD) +
  f.path('M-80-204L0-262 80-204q-6 14-18 10L0-238-62-194q-12 4-18-10z', PINE) + f.snow(-42, -234, 58, 9) +
  [[-30, -148], [-18, -152], [-6, -147], [12, -151], [26, -148]].map(([x, y]) => f.dot(x, y, 6, '#e6c46c')).join('') +
  (visit ? robin(f, 6, -148, 1.05) + f.heart(-34, -196, 11, BERRY) : '');
const hareDrift = out => f => {
  const c = '#e9e2d8';
  let s = f.shade(0, -2, 120, 10);
  if (out) s += f.oval(-24, -130, 11, 34, c) + f.oval(16, -132, 11, 34, c) + f.oval(-24, -130, 5, 24, '#e7a3bd', { edge: 0 }) + f.oval(16, -132, 5, 24, '#e7a3bd', { edge: 0 }) + f.oval(-4, -82, 38, 34, c) + face(f, -4, -88, 32) + f.oval(-4, -76, 6, 5, '#e58bb0', { edge: 1 });
  s += f.path('M-116-4q-4-36 32-44q10-34 52-26q30 18 64 0q42-4 48 30q34 10 34 40q-56 10-116 4q-56 6-114-4z', '#eef4fb', 0) + f.line('M-116-4q-4-36 32-44q10-34 52-26q30 18 64 0q42-4 48 30q34 10 34 40', '#a9bdd4', 2.4) +
    f.line('M-76-34q20-14 40-6M36-30q22-10 40 2', '#c3d6ec', 5);
  if (out) s += f.oval(-40, -62, 14, 11, c) + f.oval(32, -62, 14, 11, c);
  else s += f.oval(20, -80, 9, 22, c) + f.oval(20, -80, 4, 14, '#e7a3bd', { edge: 0 });
  return s + f.line('M82-34q4-30 22-40M92-52q14-2 22-10', WOODD, 5) + berries(f, 104, -82);
};

export default [
  item('xv_snow_pile', 'Snow pile', [270, 140], snowPile, ['snow', 'outdoor'], { source: { gives: 'xv_snowball', max: 8 }, tap: { sound: 'snow', effect: 'snow' } }),
  item('xv_snowball', 'Snowball', [72, 66], snowball, ['snowball', 'snow', 'frozen', 'round'], { ...light, wear: 'hand', tap: { sound: 'snow', effect: 'snow' } }),
  item('xv_snow_base', 'Big snowball', [164, 130], { base: base(false), buttons: base(true) }, ['snow', 'frozen', 'snow_base', 'round'], { surface: [[-24, 24, -118]], tap: { sound: 'snow', effect: 'snow' } }),
  item('xv_snow_middle', 'Snowman middle', [124, 102], { base: middle(false), arms: middle(true) }, ['snow', 'frozen', 'snow_middle', 'round'], { surface: [[-18, 18, -92]], tap: { sound: 'snow', effect: 'snow' } }, { pad: 80 }),
  item('xv_snow_head', 'Snowman head', [98, 90], { base: head(false), face: head(true) }, ['snow', 'frozen', 'snow_head', 'round'],
    { container: { slots: [[2, -24]], accepts: ['snow_nose'] }, surface: [[-14, 14, -80]], tap: { sound: 'snow', effect: 'snow' } }),
  item('xv_carrot', 'Carrot nose', [80, 46], carrot, ['snow_nose', 'vegetable', 'food'], { ...light, wear: 'hand' }),
  item('xv_coal', 'Coal pieces', [86, 40], coal, ['snow_eyes'], { ...light, wear: 'hand', tap: { sound: 'click' } }),
  item('xv_snow_buttons', 'Big buttons', [96, 60], snowButtons, ['snow_buttons'], { ...light, wear: 'hand', tap: { sound: 'click' } }),
  item('xv_stick_arms', 'Stick arms', [154, 64], stickArms, ['snow_arms'], { ...light, wear: 'hand', tap: { sound: 'wood' } }),
  item('xv_snow_hat', 'Holly top hat', [126, 92], topHat, ['wearable', 'clothing'], { wear: 'hat', ...light }),
  item('xv_snow_scarf', 'Stripy scarf', [136, 44], snowScarf, ['wearable', 'clothing', 'fabric', 'soft'], { wear: 'neck', ...light, tap: { sound: 'cloth' } }),
  item('xv_shovel', 'Snow shovel', [84, 180], shovel, ['tool', 'snow'], { wear: 'hand', tap: { sound: 'snow', effect: 'snow' } }),
  item('xv_bucket', 'Snow bucket', [96, 112], bucket, ['tool', 'snow', 'container', 'wearable'], { wear: 'hat', tap: { sound: 'metal' } }),
  item('xv_brick_maker', 'Snow brick maker', [108, 82], mould, ['tool', 'snow', 'toy'], { wear: 'hand', tap: { sound: 'snow', effect: 'snow' } }),
  item('xv_ice_star', 'Ice star', [90, 92], iceStar, ['ornament', 'decoration', 'frozen'], { ...light, wear: 'hand', tap: { sound: 'chime', effect: 'sparkle' } }),
  item('xv_snow_lantern', 'Snowball lantern', [134, 112], { base: snowLantern(false), on: snowLantern(true) }, ['light', 'snow', 'decoration'], { toggle: { on: 'on', light: [0, -40, 170, '#ffc25c'] }, tap: { sound: 'chime' } }),

  item('xv_sled', 'Wooden sled', [228, 84], sled, ['vehicle', 'toy', 'snow', 'sled'], { seat: [{ x: -20, y: -52, pose: 'sit' }], tap: { sound: 'whoosh', effect: 'snow' } }),
  item('xv_saucer', 'Saucer sled', [184, 68], saucer, ['vehicle', 'toy', 'snow', 'sled', 'round'], { seat: [{ x: 0, y: -34, pose: 'sit' }], tap: { sound: 'whoosh', effect: 'snow' } }),
  item('xv_sleigh', 'Sleigh', [340, 206], sleigh.base, ['vehicle', 'snow', 'sleigh'],
    { fixed: true, seat: [{ x: -30, y: -112, pose: 'sit' }], container: { slots: [[48, -108]], accepts: ['gift', 'toy'] }, tap: { sound: 'sleigh_bells', effect: 'snow' } }, { layers: { front: sleigh.front } }),
  item('xv_reindeer', 'Felt reindeer', [230, 274], { base: deer(false), glow: deer(true) }, ['animal', 'toy', 'soft'], { weight: 'heavy', tap: { sound: 'jingle', effect: 'hearts' } }, { pad: 60 }),
  item('xv_penguin', 'Skating penguin', [132, 172], penguin, ['animal', 'toy', 'soft', 'snow'], { tap: { sound: 'squeak', effect: 'hearts' } }),
  item('xv_robin', 'Felt robin', [90, 66], f => f.shade(0, -2, 34, 5) + robin(f, 4, -2), ['animal', 'toy', 'soft'], { ...light, wear: 'hand', tap: { sound: 'tweet', effect: 'notes' } }),
  item('xv_bird_feeder', 'Bird table', [170, 264], { base: feeder(false), robin: feeder(true) }, ['decoration', 'outdoor'], { fixed: true, tap: { sound: 'wood' } }),
  item('xv_drift', 'Snowdrift', [260, 110], { base: hareDrift(false), hare: hareDrift(true) }, ['snow', 'outdoor', 'drift'], { fixed: true, tap: { sound: 'snow', effect: 'snow' } }, { pad: 80 }),
  item('xv_little_fir', 'Little fir', [130, 180], {
    base: f => f.shade(0, -2, 58, 8) + fir(f, 0, -36, 116, 140) + f.path('M-32-42h64l-8 40h-48z', RED) + f.rect(-38, -48, 76, 14, 6, GOLD),
    on: f => f.glow(0, -100, 110, '#ffd77a', .6) + f.shade(0, -2, 58, 8) + fir(f, 0, -36, 116, 140) + f.path('M-32-42h64l-8 40h-48z', RED) + f.rect(-38, -48, 76, 14, 6, GOLD) +
      [[-32, -64, '#ffd45c'], [24, -68, '#ff7f6e'], [-10, -90, '#8fd0e6'], [22, -112, '#f6a8d0'], [-14, -126, '#ffd45c'], [2, -150, '#ff7f6e']].map(([x, y, c]) => f.glow(x, y, 20, c, 1) + f.oval(x, y, 6, 7, f.lite(c, .3), { edge: 1 })).join('') + f.star(0, -176, 14, GOLD),
  }, ['plant', 'decoration', 'light'], { toggle: { on: 'on', light: [0, -100, 150, '#ffd27a'] }, tap: { sound: 'rustle' } }, { pad: 40 }),
];
