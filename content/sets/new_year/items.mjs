// The New Year's party: balloons, noise, light and photo fun. Furniture and food are in items_room.mjs.
import { C, PARTY, twinkle, bits } from './art.mjs';

const item = (id, name, size, art, tags, parts = {}, more = {}) =>
  ({ id, name, size, art: typeof art === 'function' ? { base: art } : art, tags: ['new_year', 'party', ...tags], parts, ...more });
const light = { weight: 'light' };

/* ---------- balloons: a tap pops them, another tap blows them up again ---------- */
const string = f => f.line('M0-28q-18-36 2-70q16-30-2-56', '#8d6a7a', 3.2);
const weight = (f, c) => f.shade(0, -2, 34, 7) + f.rect(-20, -30, 40, 28, 10, c, 1) + f.oval(0, -31, 8, 5, f.dark(c, .85));
const balloon = (id, name, c, shape) => item(id, name, [120, 270], {
  base: f => weight(f, C.plum) + string(f) + shape(f, c),
  popped: f => weight(f, C.plum) + f.line('M0-28q-22-20 6-40q20-10 30 6', '#8d6a7a', 3.2) + f.path('M22-26q22-26 40-6q-10 0-8 10q-10-6-14 6q-6-10-18-4z', c) + bits(f, -56, -74, 112, 46, 16, id.length, 12),
}, ['balloon', 'toy'], { toggle: { on: 'popped' }, tap: { sound: 'pop', effect: 'confetti' }, ...light }, { pad: 110 });
const knot = (f, c, y) => f.path(`M0 ${y - 4}l-10 14h20z`, c, 2);

const balloons = [
  balloon('round_balloon', 'Round balloon', C.berry, (f, c) => knot(f, c, -160) + f.path('M0-158C-40-172-58-206-56-226C-52-262-28-268 0-268S52-262 56-226C58-206 40-172 0-158Z', c) + f.line('M-36-232q6-20 24-24', f.lite(c, .6), 9) + f.dot(-40, -214, 4.5, f.lite(c, .6))),
  balloon('star_balloon', 'Star balloon', C.honey, (f, c) => knot(f, c, -166) + f.path(f.d.star(0, -214, 58, 5, .58), c) + f.stitch(f.d.star(0, -214, 40, 5, .58), c) + f.line('M-22-226l12-4 8-22', '#fff', 6, 'opacity=".7"')),
  balloon('heart_balloon', 'Heart balloon', C.pink, (f, c) => knot(f, c, -160) + f.path('M0-158C-70-200-66-266-28-266Q-6-266 0-244Q6-266 28-266C66-266 70-200 0-158Z', c) + f.line('M-40-226q0-24 20-28', '#fff', 8, 'opacity=".65"')),
];

const balloonPup = item('balloon_pup', 'Balloon puppy', [150, 130], f => {
  const c = C.blue, tube = (d, w = 30) => f.tube(d, c, w);
  return f.shade(0, -3, 70, 9) + tube('M-40-14v-34') + tube('M-10-14v-34') + tube('M34-14v-34', 28) + tube('M-40-54h72') + tube('M36-54q24-6 24-34', 18) + f.oval(62, -94, 13, 13, c) +
    tube('M-42-58q-6-18-4-32') + f.oval(-52, -96, 26, 22, c) + f.oval(-70, -88, 16, 13, c) + f.oval(-34, -112, 11, 22, c) + f.dot(-56, -102, 4, '#3d2a40') + f.dot(-82, -90, 5, '#3d2a40') +
    f.line('M-66-108q6-8 14-8M-28-62h40', '#fff', 5, 'opacity=".6"');
}, ['toy', 'animal', 'balloon'], { tap: { sound: 'squeak', effect: 'hearts' }, ...light });

const balloonNet = item('balloon_drop', 'Balloon drop', [300, 150], {
  base: f => f.tube('M-138-146H138', C.woodDark, 10) + [[-96, -86], [-48, -62], [0, -92], [48, -60], [96, -88], [-72, -112], [-24, -116], [26, -120], [72, -114]].map(([x, y], i) => f.oval(x, y, 27, 30, PARTY[i % 6])).join('') +
    f.path('M-140-142q10 118 140 120q130-2 140-120z', '#ffffff', { opacity: .16, edge: 0 }) + [-96, -48, 0, 48, 96].map(x => f.line(`M${x - 40}-140q30 90 60 112M${x + 40}-140q-30 90-60 112`, C.cream, 2.4, 'opacity=".8"')).join('') +
    f.line('M-140-142q10 118 140 120q130-2 140-120', C.cream, 5) + f.line('M0-24v16', C.cream, 4) + f.heart(0, -8, 10, C.berry),
  open: f => f.tube('M-138-146H138', C.woodDark, 10) + f.line('M-136-142q6 60 26 92M136-142q-6 60-26 92', C.cream, 5) + f.line('M-126-140q4 40 22 66M126-140q-4 40-22 66', C.cream, 2.4) + bits(f, -110, -130, 220, 120, 30, 8, 14) +
    [[-70, -70], [20, -40], [80, -84]].map(([x, y], i) => f.oval(x, y, 24, 27, PARTY[i * 2])).join(''),
}, ['decoration', 'hanging', 'balloon'], { toggle: { on: 'open' }, tap: { sound: 'whoosh', effect: 'confetti' } });

/* ---------- streamers, confetti and noise ---------- */
const streamer = item('streamer_roll', 'Streamers', [170, 100], {
  base: f => f.shade(0, -2, 58, 8) + [[-30, C.berry], [30, C.blue]].map(([x, c]) => f.oval(x, -34, 30, 32, c) + f.oval(x, -34, 18, 19, f.lite(c, .3)) + f.oval(x, -34, 8, 9, C.cream)).join('') + f.oval(0, -62, 28, 30, C.honey) + f.oval(0, -62, 16, 17, f.lite(C.honey, .35)) + f.oval(0, -62, 7, 8, C.cream),
  on: f => f.shade(0, -2, 66, 8) + f.tube('M-30-30q-50-10-46-44t24-30q16 8 0 22t6 20', C.berry, 9) + f.tube('M30-30q52 0 50-38t-30-30q-18 8-2 20t-4 24', C.blue, 9) + f.tube('M0-58q-30-26 2-36t2-30q14-16 34-6', C.honey, 9) +
    f.oval(-30, -28, 24, 26, C.berry) + f.oval(30, -28, 24, 26, C.blue) + f.oval(-30, -28, 8, 9, C.cream) + f.oval(30, -28, 8, 9, C.cream) + f.oval(0, -50, 22, 24, C.honey) + f.oval(0, -50, 7, 8, C.cream),
}, ['decoration', 'toy'], { toggle: { on: 'on' }, tap: { sound: 'whoosh', effect: 'confetti' }, ...light }, { pad: 120 });

const popper = item('party_popper', 'Party popper', [90, 120], {
  base: f => f.shade(0, -2, 34, 7) + f.path('M-32-86L-8-8q8 8 16 0L32-86z', C.lilac) + f.stripes('M-32-86L-8-8q8 8 16 0L32-86z', C.cream, { gap: 24, w: 9, angle: 40, opacity: .8 }) + f.oval(0, -86, 33, 10, C.honey) + f.line('M0-12q22 2 24 14', C.cream, 4) + f.button(26, -8, 8, C.berry),
  on: f => f.shade(0, -2, 34, 7) + f.path('M-32-86L-8-8q8 8 16 0L32-86z', C.lilac) + f.stripes('M-32-86L-8-8q8 8 16 0L32-86z', C.cream, { gap: 24, w: 9, angle: 40, opacity: .8 }) + f.oval(0, -86, 33, 10, C.plum) +
    f.tube('M-8-88q-30-20-18-46', C.berry, 6) + f.tube('M6-88q4-34 30-30t14-34', C.blue, 6) + f.tube('M0-90q-6-30 6-58', C.honey, 6) + bits(f, -48, -170, 96, 70, 14, 3),
}, ['toy', 'confetti'], { toggle: { on: 'on' }, tap: { sound: 'pop', effect: 'confetti' }, ...light }, { pad: 110 });

const confettiJar = item('confetti_jar', 'Confetti jar', [96, 120], f => f.shade(0, -2, 48, 8) + bits(f, -30, -74, 60, 64, 34, 9, 14) + f.glass(f.d.rect(-40, -92, 80, 90, 24)) + f.rect(-34, -110, 68, 24, 9, C.honey, 1) + f.heart(0, -46, 16, C.cream),
  ['container', 'toy'], { source: { gives: 'confetti_pile', max: 6 }, tap: { sound: 'rustle', effect: 'confetti' }, ...light });
const confettiPile = item('confetti_pile', 'Confetti', [124, 48], f => f.shade(0, -2, 62, 8) + f.path('M-58-4q6-20 26-22q14-22 34-14q24-10 34 12q20 4 22 24q-58 8-116 0z', C.cream) + bits(f, -48, -38, 96, 32, 36, 4, 14),
  ['confetti', 'paper'], { wear: 'hand', tap: { sound: 'rustle', effect: 'confetti' }, ...light });

const blower = item('party_blower', 'Party blower', [150, 66], {
  base: f => f.shade(0, -2, 66, 8) + f.path('M-66-30l34-10v26l-34-6z', C.honey) + f.oval(-6, -28, 27, 27, C.berry) + f.oval(-4, -28, 16, 16, C.blue) + f.oval(-3, -28, 6, 6, C.cream) + f.star(24, -12, 12, C.honey),
  on: f => f.shade(0, -2, 66, 8) + f.path('M-66-30l34-10v26l-34-6z', C.honey) + f.tube('M-32-28H46q22 0 22-14t-16-12q-10 4-4 12', C.berry, 17) + f.line('M-18-34v12M2-34v12M22-34v12M40-34v12', C.cream, 5) + twinkle(f, 66, -18, 12, C.honey),
}, ['toy', 'noisy', 'music'], { wear: 'hand', toggle: { on: 'on' }, tap: { sound: 'toot', effect: 'sparkle' }, ...light }, { pad: 110 });

const clacker = item('clacker', 'Clacker', [104, 130], f => f.shade(0, -2, 30, 6) + f.tube('M0-6v-70', C.wood, 14) + f.rect(-46, -122, 92, 52, 14, C.teal, 1) + f.oval(-24, -96, 13, 13, C.honey) + f.star(16, -96, 15, C.cream) + f.tube('M40-118l8-8M40-74l8 8', C.plum, 5),
  ['toy', 'noisy', 'music'], { wear: 'hand', tap: { sound: 'crackle', effect: 'notes' }, ...light });
const horn = item('party_horn', 'Party horn', [160, 80], f => f.shade(0, -2, 62, 8) + f.path('M-70-34l96-14q18-26 48-30v72q-30-4-48-28l-96 6q-8 0-8-6t8 0z', C.honey) + f.oval(74, -42, 11, 36, C.gold) + f.stripes('M-70-34l96-14v20l-96 6z', C.berry, { gap: 28, w: 10 }) + f.tube('M-30-24q14 22 34-2', C.plum, 6),
  ['toy', 'noisy', 'music'], { wear: 'hand', tap: { sound: 'horn', effect: 'notes' }, ...light });
const tambourine = item('tambourine', 'Tambourine', [112, 108], f => f.shade(0, -2, 46, 8) + f.oval(0, -54, 52, 52, C.wood, 1) + f.oval(0, -54, 36, 36, C.cream) + [0, 1, 2, 3, 4, 5].map(i => f.oval(+(44 * Math.cos(i * 1.047 + .5)).toFixed(1), +(-54 + 44 * Math.sin(i * 1.047 + .5)).toFixed(1), 9, 9, C.silver)).join('') + f.heart(0, -52, 15, C.berry),
  ['toy', 'noisy', 'music'], { wear: 'hand', tap: { sound: 'sleigh_bells', effect: 'notes' }, ...light });
const drum = item('party_drum', 'Party drum', [128, 112], f => f.shade(0, -2, 60, 9) + f.path('M-56-82v60q4 18 56 18t56-18v-60z', C.berry) + f.line('M-56-74l28 62 28-60 28 60 28-62', C.cream, 4) + f.tube('M-56-22q56 24 112 0', C.honey, 9) + f.oval(0, -82, 56, 17, C.cream, 1) + f.tube('M-44-108L-6-86M44-108L8-86', C.wood, 7) + f.dot(-44, -108, 8, C.honey) + f.dot(44, -108, 8, C.honey),
  ['toy', 'noisy', 'music'], { surface: [[-30, 30, -92]], tap: { sound: 'drum', effect: 'notes' } });
const maraca = item('maraca', 'Shaker', [70, 130], f => f.shade(0, -2, 22, 6) + f.tube('M0-8v-56', C.wood, 14) + f.oval(0, -90, 32, 38, C.orange) + f.clip(f.d.oval(0, -90, 32, 38), f.line('M-34-96l12-10 12 10 12-10 12 10 12-10 12 10', C.cream, 7) + f.line('M-34-74h68', C.teal, 9)) + f.dot(-10, -118, 4, '#fff'),
  ['toy', 'noisy', 'music'], { wear: 'hand', tap: { sound: 'rustle', effect: 'notes' }, ...light });
const handBell = item('hand_bell', 'Hand bell', [90, 120], f => f.shade(0, -2, 40, 7) + f.tube('M0-76v-30', C.woodDark, 16) + f.oval(0, -110, 10, 10, C.woodDark) + f.metal('M-24-72q24-20 48 0q4 40 20 54q2 12-10 12h-68q-12 0-10-12q16-14 20-54z', C.gold) + f.oval(0, -6, 10, 7, C.woodDark) + f.line('M-30-24q30 8 60 0', '#fff', 4, 'opacity=".55"') + f.path('M-6-78q-22-20-34-2q14 16 34 2zM6-78q22-20 34-2q-14 16-34 2z', C.berry, 2),
  ['toy', 'noisy', 'music'], { wear: 'hand', tap: { sound: 'bell', effect: 'sparkle' }, ...light });
const xylophone = item('xylophone', 'Xylophone', [180, 92], f => f.shade(0, -2, 82, 8) + f.path('M-82-20l164-12v22l-164 4z', C.woodDark) + PARTY.map((c, i) => f.rect(-80 + i * 27, -72 + i * 4, 22, 66 - i * 6, 8, c)).join('') + PARTY.map((c, i) => f.dot(-69 + i * 27, -62 + i * 4, 3.5, C.cream)).join('') + f.tube('M30-86l44 26', C.wood, 6) + f.oval(28, -87, 11, 11, C.berry),
  ['toy', 'noisy', 'music'], { tap: { sound: 'xylophone', effect: 'notes' }, ...light });
const microphone = item('microphone', 'Microphone', [70, 130], f => f.shade(0, -2, 30, 6) + f.path('M-12-72h24l-6 66h-12z', C.plum) + f.rect(-18, -80, 36, 14, 6, C.honey) + f.metal(f.d.oval(0, -102, 27, 27), C.silver) + f.line('M-24-102h48M-20-116h40M-20-88h40M0-128v52M-13-125v46M13-125v46', f.dark(C.silver, .72), 2) + f.heart(0, -44, 8, C.pink),
  ['toy', 'noisy', 'music'], { wear: 'hand', tap: { sound: 'cheer', effect: 'notes' }, ...light });

const player = (f, on) => f.shade(0, -2, 82, 9) + f.rect(-78, -70, 156, 68, 16, C.teal, 1) + f.oval(-16, -72, 58, 17, '#4a3d52') + f.oval(-16, -73, 20, 6, C.berry) + f.dot(-16, -74, 3, C.cream) + f.tube(on ? 'M52-78L4-78' : 'M52-78L44-112', C.silver, 7) + f.oval(52, -78, 10, 8, C.honey) + [30, 56].map(x => f.button(x, -34, 9, C.cream)).join('') + f.rect(-60, -48, 66, 30, 8, f.dark(C.teal, .82)) + f.line('M-50-40v14M-38-40v14M-26-40v14M-14-40v14M-4-40v14', C.cream, 4) +
  (on ? [[-50, -112, C.berry], [-6, -132, C.plum], [38, -122, C.moss]].map(([x, y, c]) => f.oval(x, y + 24, 10, 8, c) + f.line(`M${x + 9} ${y + 24}v-28q10 4 14 12`, c, 5)).join('') : '');
const musicPlayer = item('record_player', 'Record player', [170, 100], { base: f => player(f, false), on: f => player(f, true) }, ['machine', 'music'],
  { toggle: { on: 'on' }, tap: { sound: 'music', effect: 'notes' }, weight: 'heavy' }, { pad: 120 });

/* ---------- lights ---------- */
const mirrorBall = (f, on) => {
  let tiles = '';
  for (let r = 0; r < 7; r++) for (let c = 0; c < 8; c++) tiles += f.rect(-64 + c * 17, -122 + r * 17, 15, 15, 3, (r * 3 + c * 5) % 7 === 0 ? (on ? '#ffe9a8' : '#ffffff') : (r + c) % 3 === 0 ? (on ? '#d7b8ee' : '#aab6c4') : (on ? '#bfe6ee' : '#d6dee5'), { edge: .8 });
  return (on ? f.glow(0, -66, 118, '#ffe6b0', .9) : '') + f.line('M0-190v66', '#8d6a7a', 5) + f.rect(-13, -132, 26, 16, 5, C.honey) + f.oval(0, -66, 62, 62, '#b8c4d0') + f.clip(f.d.oval(0, -66, 60, 60), tiles) + f.line('M-42-88q10-20 30-26', '#fff', 8, 'opacity=".7"') +
    (on ? twinkle(f, -78, -104, 18) + twinkle(f, 76, -50, 22) + twinkle(f, -66, -10, 13) + twinkle(f, 66, -122, 12) : twinkle(f, 24, -90, 10, '#ffffff'));
};
const discoBall = item('mirror_ball', 'Mirror ball', [140, 190], { base: f => mirrorBall(f, false), lit: f => mirrorBall(f, true) }, ['light', 'decoration', 'hanging', 'sparkly'],
  { toggle: { on: 'lit', light: [0, -66, 320, '#cfb8ff'] }, tap: { sound: 'magic', effect: 'sparkle' } }, { pad: 120 });

const danceTile = (f, on) => (on ? f.glow(0, -18, 110, '#ff9ad0', .75) : '') + f.path('M-66-40h132l18 36h-168z', on ? '#f7d36a' : C.lilac) + f.path('M-58-35h56l-3 26h-64z', on ? '#ff8fbd' : '#8f74ad', 1.5) + f.path('M2-35h56l11 26H5z', on ? '#8fe0ee' : '#b79fd0', 1.5) + f.path('M-84-4h168v4h-168z', C.plum, 1) + f.star(-30, -22, 9, C.cream) + f.star(32, -22, 9, C.cream);
const tile = item('dance_tile', 'Dancing square', [170, 42], { base: f => danceTile(f, false), on: f => danceTile(f, true) }, ['light'],
  { toggle: { on: 'on', light: [0, -18, 170, '#ff9ad0'] }, surface: [[-56, 56, -18]], tap: { sound: 'xylophone', effect: 'notes' } }, { pad: 120 });

const spot = (f, on) => (on ? f.glow(14, -128, 96, '#ffe08a', .95) + f.path('M-14-92L-44-190q52-26 104-2L32-108z', '#fff0b0', { opacity: .5, edge: 0 }) : '') + f.shade(0, -2, 40, 7) + f.rect(-30, -16, 60, 14, 6, C.plum) + f.tube('M0-16v-46', C.silver, 9) + f.at(4, -84, f.path('M-28-22h40l20-10v64l-20-10h-40q-10 0-10-22t10-22z', C.navy) + f.oval(32, 0, 9, 31, on ? '#ffe9a0' : '#b9c2d8'), { r: -55 }) + f.button(0, -62, 8, C.honey);
const spotLamp = item('spot_lamp', 'Party spotlight', [110, 132], { base: f => spot(f, false), on: f => spot(f, true) }, ['light', 'machine'],
  { toggle: { on: 'on', light: [20, -130, 260, '#ffe08a'] }, ...light }, { pad: 110 });

const lanternRound = (f, on) => (on ? f.glow(0, -66, 110, '#ffc46a', .9) : '') + f.line('M0-150v24', '#8d6a7a', 4) + f.rect(-24, -132, 48, 16, 6, C.plum) + f.oval(0, -74, 56, 48, on ? '#ffb04f' : C.orange) + f.line('M0-120v92M-28-114q-20 40 0 80M28-114q20 40 0 80', on ? '#ffe6a8' : f.lite(C.orange, .35), 3.5) + f.rect(-24, -32, 48, 14, 6, C.plum) + f.line('M0-18v16M-10-18l-4 14M10-18l4 14', C.honey, 4);
const lanternA = item('paper_lantern', 'Paper lantern', [120, 150], { base: f => lanternRound(f, false), on: f => lanternRound(f, true) }, ['light', 'decoration', 'hanging', 'paper'],
  { toggle: { on: 'on', light: [0, -74, 260, '#ffb04f'] }, ...light }, { pad: 110 });
const lanternStar = (f, on) => (on ? f.glow(0, -74, 116, '#ffe08a', .9) : '') + f.line('M0-160v24', '#8d6a7a', 4) + f.path(f.d.star(0, -74, 72, 5, .55), on ? '#ffd45c' : C.blue) + f.path(f.d.star(0, -74, 40, 5, .55), on ? '#fff0b4' : f.lite(C.blue, .3), 1.5) + f.line('M0-74v-68M0-74l66-22M0-74l42 56M0-74l-42 56M0-74l-66-22', on ? '#fff8d8' : C.cream, 2.4, 'opacity=".8"');
const lanternB = item('star_lantern', 'Star lantern', [150, 160], { base: f => lanternStar(f, false), on: f => lanternStar(f, true) }, ['light', 'decoration', 'hanging', 'paper', 'sparkly'],
  { toggle: { on: 'on', light: [0, -74, 260, '#ffe08a'] }, ...light }, { pad: 110 });

const garland = (f, on) => f.line('M-160-92q80 70 160 34q80 36 160-34', '#6a5a66', 4.5) + [[-134, -74], [-94, -54], [-52, -50], [-8, -58], [36, -52], [80, -52], [122, -68], [152, -86]].map(([x, y], i) => (on ? f.glow(x, y + 24, 36, PARTY[i % 6], .95) : '') + f.rect(x - 7, y - 3, 14, 11, 3, C.plum) + f.path(`M${x} ${y + 6}q18 16 12 30q-12 14-24 0q-6-14 12-30z`, on ? f.lite(PARTY[i % 6], .35) : PARTY[i % 6])).join('');
const fairy = item('party_lights', 'String of lights', [340, 100], { base: f => garland(f, false), on: f => garland(f, true) }, ['light', 'decoration', 'hanging'],
  { toggle: { on: 'on', light: [0, -40, 300, '#ffd27a'] }, ...light });

const starBanner = item('star_banner', 'Star banner', [360, 90], f => f.line('M-174-78q174 44 348 0', C.woodDark, 5) + [-140, -84, -28, 28, 84, 140].map((x, i) => { const y = -68 + 22 * (1 - (x / 174) ** 2); return f.path(f.d.star(x, y + 22, 26, 5, .55), PARTY[i]) + f.dot(x, y + 24, 6, C.cream); }).join(''),
  ['decoration', 'hanging', 'paper'], { tap: { sound: 'sparkle', effect: 'sparkle' }, ...light });

/* ---------- photo corner and keepsakes ---------- */
const camera = item('party_camera', 'Camera', [124, 96], f => f.shade(0, -2, 58, 8) + f.rect(-32, -92, 40, 18, 6, C.plum) + f.rect(-58, -78, 116, 76, 16, C.berry, 1) + f.oval(2, -40, 32, 32, C.silver) + f.oval(2, -40, 22, 22, '#3f3a58') + f.dot(-6, -48, 6, '#fff') + f.rect(32, -68, 18, 12, 4, '#fff3cf') + f.button(-42, -62, 7, C.honey),
  ['toy', 'machine'], { wear: 'hand', tap: { sound: 'camera', effect: 'sparkle' }, ...light });
const card = (f, inner, c = '#fdfaf4') => f.shade(0, -2, 40, 5) + f.paper(f.d.rect(-44, -100, 88, 98, 6), c) + inner + f.oval(0, -98, 8, 8, C.berry);
const photo = item('instant_photo', 'Party photo', [96, 108], {
  base: f => card(f, f.rect(-35, -90, 70, 64, 3, '#8c8198') + f.line('M-20-60q8-12 20-16M6-44l14-12', '#aaa0b4', 5)),
  on: f => card(f, f.rect(-35, -90, 70, 64, 3, C.blue) + f.oval(-13, -54, 15, 15, '#f8c59a') + f.path('M-28-58q4-18 30-4q-12 0-14-6q-6 8-16 10z', '#5c3a34', 1) + f.oval(17, -48, 14, 13, '#a26c4d') + f.dot(-18, -55, 2, '#3d2a40') + f.dot(-7, -55, 2, '#3d2a40') + f.dot(12, -49, 2, '#3d2a40') + f.dot(22, -49, 2, '#3d2a40') + f.line('M-19-47q6 6 12 0M11-41q6 5 12 0', '#3d2a40', 2.4) + f.path('M-22-68l9-20 9 20z', C.honey, 1) + bits(f, -30, -88, 60, 20, 9, 2, 8)),
}, ['paper', 'photo'], { toggle: { on: 'on' }, tap: { sound: 'paper', effect: 'sparkle' }, ...light });
const drawing = item('wish_drawing', 'Wish picture', [96, 108], f => card(f, f.path('M-30-28q30-14 60 0z', C.moss, 1) + f.oval(20, -76, 10, 10, C.honey) + f.rect(-22, -60, 26, 26, 3, C.orange) + f.path('M-26-58l17-18 17 18z', C.berry, 1.5) + f.heart(18, -48, 11, C.pink), '#fbf1de'),
  ['paper', 'photo'], { tap: { sound: 'paper', effect: 'hearts' }, ...light });
const greeting = item('greeting_card', 'Greeting card', [110, 110], {
  base: f => f.shade(0, -2, 48, 6) + f.paper(f.d.rect(-46, -104, 92, 102, 8), C.navy) + f.star(0, -58, 26, C.honey) + twinkle(f, -28, -84, 10) + twinkle(f, 28, -30, 12) + twinkle(f, 26, -86, 7) + f.line('M-46-104v102', C.cream, 4),
  open: f => f.shade(0, -2, 54, 6) + f.paper('M-54-98L0-108v102l-54-8z', C.cream) + f.paper('M54-98L0-108v102l54-8z', C.cream) + f.heart(-28, -56, 18, C.berry) + f.star(27, -66, 17, C.honey) + f.oval(27, -34, 9, 9, C.blue) + f.line('M0-106v100', '#d9c4a0', 3),
}, ['paper', 'photo', 'book'], { toggle: { on: 'open' }, tap: { sound: 'paper', effect: 'hearts' }, ...light });

const stick = (f, top) => f.shade(0, -2, 18, 5) + f.tube('M0-6v-72', C.wood, 7) + top;
const mustache = item('prop_mustache', 'Pretend moustache', [120, 110], f => stick(f, f.path('M0-86q-12-20-30-12q-16 8-28-6q0 34 30 32q18 0 28-14q10 14 28 14q30 2 30-32q-12 14-28 6q-18-8-30 12z', '#5c3a34') + f.line('M-42-82q12 6 26-6M42-82q-12 6-26-6', '#8a5a44', 3)),
  ['toy', 'decoration'], { wear: 'hand', tap: { sound: 'giggle' }, ...light });
const crownStick = item('prop_crown', 'Crown on a stick', [110, 140], f => stick(f, f.path('M-44-76l-8-56 28 26 24-34 24 34 28-26-8 56z', C.gold) + f.rect(-46, -82, 92, 14, 6, C.gold) + [-52, 0, 52].map((x, i) => f.oval(x, i === 1 ? -140 : -132, 8, 8, C.cream)).join('') + f.heart(0, -94, 11, C.berry) + f.oval(-28, -92, 6, 6, C.blue) + f.oval(28, -92, 6, 6, C.moss)),
  ['toy', 'decoration', 'sparkly'], { wear: 'hand', tap: { sound: 'sparkle', effect: 'sparkle' }, ...light });
const heartSign = item('prop_heart', 'Heart sign', [110, 140], f => stick(f, f.heart(0, -108, 40, C.berry) + f.heart(0, -108, 24, C.pink) + f.line('M-30-116q4-16 18-16', '#fff', 6, 'opacity=".6"')),
  ['toy', 'decoration', 'photo'], { wear: 'hand', tap: { sound: 'chime', effect: 'hearts' }, ...light });
const photoFrame = item('prop_frame', 'Golden frame', [150, 130], f => { const d = f.d.rect(-70, -126, 140, 122, 22) + 'M-44-102v74h88v-74z'; return f.shade(0, -2, 66, 7) + f.path(d, C.gold) + f.stitch(f.d.rect(-58, -114, 116, 98, 12), C.gold) + [[-58, -114], [58, -114], [-58, -16], [58, -16]].map(([x, y]) => f.oval(x, y, 9, 9, C.berry)).join('') + f.star(0, -122, 13, C.cream); },
  ['toy', 'decoration', 'photo'], { wear: 'hand', tap: { sound: 'camera', effect: 'sparkle' }, ...light });

/* ---------- surprises ---------- */
const bunnyHead = (f, y) => [-1, 1].map(s => f.path(`M${s * 8} ${y - 18}q${s * 2}-52 ${s * 20}-48q${s * 12} 12 ${-s * 4} 52z`, C.cream) + f.path(`M${s * 14} ${y - 24}q${s * 2}-30 ${s * 10}-30q${s * 4} 10 ${-s * 3} 32z`, C.pink, 0)).join('') + f.oval(0, y, 30, 27, C.cream) + f.dot(-11, y - 4, 4, '#3d2a40') + f.dot(11, y - 4, 4, '#3d2a40') + f.dot(0, y + 6, 4, '#d9848f') + f.line(`M-7 ${y + 12}q7 7 14 0`, '#8a6a66', 2.4);
const hat = f => f.shade(0, -2, 60, 9) + f.path('M-42-78h84l-6 66q-36 14-72 0z', C.plum) + f.path('M-40-34q40 12 80 0l-2 16q-38 12-76 0z', C.berry) + f.oval(0, -78, 62, 16, C.plum) + f.oval(0, -80, 40, 9, '#3a2436');
const magicHat = item('magic_hat', 'Magic hat', [130, 100], { base: f => hat(f) + twinkle(f, 34, -52, 11), bunny: f => hat(f) + bunnyHead(f, -104) + f.path('M-40-78q40 14 80 0q-40 20-80 0z', C.plum) + twinkle(f, -54, -110, 14) + twinkle(f, 52, -126, 11) },
  ['toy', 'container'], { toggle: { on: 'bunny' }, tap: { sound: 'magic', effect: 'sparkle' } }, { pad: 130 });
const feltBunny = item('felt_bunny', 'Little felt bunny', [80, 120], f => f.shade(0, -2, 34, 7) + f.oval(0, -28, 30, 27, C.cream, 1) + f.oval(-18, -6, 14, 8, C.cream) + f.oval(18, -6, 14, 8, C.cream) + bunnyHead(f, -62) + f.path('M-12-42l12 6 12-6v12l-12-6-12 6z', C.berry, 1.5),
  ['toy', 'animal', 'soft'], { wear: 'hand', tap: { sound: 'squeak', effect: 'hearts' }, ...light });

const mouseBody = (f, awake) => f.shade(0, -2, 60, 8) + f.tube('M38-14q34 2 26-26', '#d98fa0', 6) + f.oval(8, -26, 42, 25, '#b9aebc', 1) + [-44, -10].map((x, i) => f.oval(x, awake ? -84 + i * 2 : -68 + i * 4, 18, 18, '#b9aebc') + f.oval(x, awake ? -84 + i * 2 : -68 + i * 4, 10, 10, C.pink)).join('') + f.oval(-28, awake ? -52 : -36, 30, 27, '#c8bdca') + (awake
  ? f.dot(-40, -58, 4.5, '#3d2a40') + f.dot(-18, -58, 4.5, '#3d2a40') + f.line('M-37-43q8 8 16 0', '#8a6a76', 3) + f.path('M-44-74l14-40 16 36z', C.honey) + f.dot(-30, -116, 7, C.berry)
  : f.line('M-46-40q6 5 12 0M-22-40q6 5 12 0', '#5b4660', 3) + f.path('M-2-48q30-14 52 6q8 14-2 26q-30 8-52 2q-8-18 2-34z', C.blue) + f.stitch('M4-40q22-8 40 6', C.blue) + f.line('M14-78h14l-14 14h14M36-102h11l-11 11h11', '#8f74ad', 4)) + f.dot(-57, awake ? -50 : -32, 5, '#d98fa0');
const sleepyMouse = item('sleepy_mouse', 'Sleepy mouse', [130, 90], f => mouseBody(f, false), ['toy', 'animal', 'soft'], { emits: 'sleepy', tap: { sound: 'snore' }, ...light }, { pad: 90 });
const partyMouse = item('party_mouse', 'Party mouse', [130, 124], f => mouseBody(f, true), ['toy', 'animal', 'soft'], { wear: 'hand', ...light });

export default [
  ...balloons, balloonPup, balloonNet, streamer, popper, confettiJar, confettiPile, blower, clacker, horn, tambourine, drum, maraca, handBell, xylophone, microphone, musicPlayer,
  discoBall, tile, spotLamp, lanternA, lanternB, fairy, starBanner, camera, photo, drawing, greeting, mustache, crownStick, heartSign, photoFrame, magicHat, feltBunny, sleepyMouse, partyMouse,
];
