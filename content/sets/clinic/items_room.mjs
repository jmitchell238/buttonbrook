// Things that make the clinic a cheerful place, and the helpers for getting about.
import { item, face, C, bow } from './art.mjs';

const wallShadow = (x, y, w, h, r) => `<rect x="${x + 10}" y="${y + 10}" width="${w}" height="${h}" rx="${r}" fill="#4a5a6a" opacity=".12"/>`;

const scale = full => f => f.shade(0, -3, 112, 12) + f.rect(-84, -62, 168, 60, 20, C.honey, 1) + f.rect(-20, -90, 40, 32, 8, C.silver) + f.rect(-104, -110, 208, 26, 12, C.silver) + f.rect(-96, -120, 192, 18, 9, C.mint) +
  f.oval(0, -34, 27, 27, C.cream) + [-60, -30, 0, 30, 60].map(a => f.dot(+(19 * Math.sin(a * .01745)).toFixed(1), +(-34 - 19 * Math.cos(a * .01745)).toFixed(1), 2.6, C.plum)).join('') +
  f.line(full ? 'M0-30l16-12' : 'M0-30l-16-12', C.berry, 5) + f.dot(0, -30, 5, C.plum) + (full ? f.star(62, -36, 13, C.cream) + f.star(-62, -36, 13, C.cream) : '');

const lamp = on => f => (on ? f.glow(46, -230, 130, '#ffe08a', .85) : '') + f.shade(0, -3, 66, 9) + f.oval(0, -14, 54, 13, C.teal) + f.tube('M0-20v-190q0-70 46-60', C.silver, 12) + f.oval(0, -120, 11, 11, C.honey) +
  f.at(52, -262, f.path('M-44 26q4-52 44-52t44 52z', C.teal) + f.oval(0, 27, 44, 10, on ? '#fff3b8' : C.silver) + f.heart(0, 0, 9, C.cream), { r: 16 });

const nightlight = on => f => (on ? f.glow(0, -58, 112, '#ffb8c8', .95) : '') + f.shade(0, -3, 44, 7) + f.rect(-34, -18, 68, 16, 7, C.woodD) + f.oval(0, -56, 36, 34, on ? '#ffd3de' : C.pink) +
  [[-34, -92], [-12, -108], [14, -108], [36, -92]].map(([x, y]) => f.oval(x, y, 11, 13, on ? '#ffd3de' : C.pink)).join('') + face(f, 0, -60, .8);

const tank = feed => f => { const water = f.d.rect(-96, -180, 192, 132, 28);
  const fish = (x, y, s, c, d = 1) => f.at(x, y, f.path('M14 0l22-16q-4 16 0 32z', c) + f.oval(0, 0, 22, 16, c) + f.dot(-9, -4, 3.5, C.ink) + f.line('M-20 4q5 4 9 0', C.ink, 2), { s, sx: d });
  return f.shade(0, -3, 112, 11) + f.wood(-92, -46, 184, 44, 12, C.wood) + f.rect(-96, -172, 192, 124, 22, '#a9dbe6') +
    f.tube('M-66-56q-14-30 4-52q14-20 0-40', C.moss, 9) + f.tube('M66-56q12-24-4-40', C.leaf, 9) + f.path('M-80-62q80-18 160 0v14h-160z', '#e8cf9a') + f.oval(34, -62, 16, 10, C.lilac) +
    (feed ? fish(-34, -140, 1, C.orange) + fish(8, -154, .9, C.berry, -1) + fish(44, -134, .9, C.honey) + [[-12, -172], [6, -176], [22, -170]].map(([x, y]) => f.dot(x, y, 4, C.woodD)).join('')
      : fish(-30, -110, 1.1, C.orange) + fish(36, -134, .9, C.berry, -1) + fish(30, -86, .75, C.honey)) +
    [[-4, -100, 6], [4, -124, 8], [-6, -150, 5]].map(([x, y, r]) => f.oval(x, y, r, r, '#e2f6f9', { edge: 1.2 })).join('') + f.glass(water, { opacity: .12 }) + f.rect(-102, -194, 204, 22, 9, C.blue); };

const eyeChart = f => wallShadow(-72, -196, 144, 190, 16) + f.rect(-72, -196, 144, 190, 16, C.wood) + f.paper(f.d.rect(-58, -182, 116, 162, 8), C.white, { shadow: false }) +
  f.star(0, -152, 25, C.honey) + f.heart(-24, -108, 17, C.berry) + f.oval(26, -108, 15, 15, C.blue) + f.path('M-40-60l13-24l13 24z', C.moss) + f.rect(-10, -82, 21, 21, 4, C.lilac) + f.heart(30, -73, 10, C.orange) +
  [-36, -18, 0, 18, 36].map((x, i) => f.oval(x, -38, 6, 6, [C.berry, C.honey, C.moss, C.blue, C.lilac][i])).join('');

const pawPoster = f => wallShadow(-88, -148, 176, 142, 16) + f.rect(-88, -148, 176, 142, 16, C.mint, 1) + f.rect(-70, -130, 140, 106, 10, C.cream) +
  [[-30, -68, 1, C.berry, -16], [32, -88, .85, C.blue, 18]].map(([x, y, s, c, r]) => f.at(x, y, f.oval(0, 12, 20, 16, c) + [[-23, -8], [-9, -23], [9, -23], [23, -8]].map(([a, b]) => f.oval(a, b, 8, 9, c)).join(''), { s, r })).join('') + f.heart(34, -40, 9, C.honey) + bow(f, 0, -148, C.honey, .8);

const heightChart = f => wallShadow(-42, -360, 84, 356, 18) + f.rect(-42, -360, 84, 356, 18, C.honey, 1) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => f.line(`M-42 ${-32 - i * 36}h${i % 2 ? 22 : 36}`, C.cream, 6)).join('') +
  f.oval(14, -298, 22, 22, C.cream) + face(f, 14, -301, .55) + [-1, 1].map(s => f.oval(14 + s * 14, -320, 6, 9, C.woodD)).join('') + f.tube('M14-274v214', C.cream, 17) + [[-240, 0], [-190, 1], [-138, 0], [-88, 1]].map(([y, i]) => f.oval(14 + (i ? 4 : -3), y, 7, 9, C.woodD)).join('') + f.star(12, -30, 13, C.cream);

const clock = f => f.oval(0, -74, 72, 72, C.berry, 1) + f.oval(0, -74, 54, 54, C.cream) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => f.dot(+(42 * Math.sin(i * .785)).toFixed(1), +(-74 - 42 * Math.cos(i * .785)).toFixed(1), i % 2 ? 3 : 5, C.plum)).join('') +
  f.line('M0-74v-30M0-74l23 12', C.plum, 6) + f.heart(0, -76, 8, C.berry);

const ambulance = f => f.shade(0, -3, 112, 10) + f.path('M-102-28v-84q0-18 18-18h100q14 0 14 18v14h34q14 0 22 16l18 34v20q0 10-12 10h-182q-12 0-12-10z', C.white) + f.rect(38, -90, 40, 32, 8, '#cfe8ee') + face(f, 80, -40, .55) +
  f.rect(-102, -54, 200, 16, 4, C.mint) + f.heart(-44, -88, 26, C.berry) + f.rect(-26, -148, 38, 20, 9, C.honey) + [-60, 56].map(x => f.oval(x, -24, 23, 23, C.plum) + f.oval(x, -24, 9, 9, C.silver)).join('');

const beads = f => f.shade(0, -3, 92, 10) + f.wood(-84, -28, 168, 26, 11, C.wood) + f.tube('M-66-28q-6-104 30-106t24 58q-4 40 24 34q22-6 14-48t18-40q34 6 24 102', C.silver, 7) +
  f.tube('M-44-28q-4-52 34-54t32 54', C.teal, 7) + [[-65, -76, C.berry], [-42, -133, C.honey], [-11, -82, C.blue], [28, -106, C.moss], [50, -130, C.lilac], [66, -64, C.orange]].map(([x, y, c]) => f.oval(x, y, 15, 15, c) + f.dot(x, y, 4, C.cream)).join('');

const plant = f => f.shade(0, -3, 60, 9) + [[-44, -40], [-22, -16], [2, 4], [26, 20], [44, 40]].map(([x, a], i) => f.at(x * .45, -66, f.path('M0 0q-30-34 0-92q30 58 0 92z', i % 2 ? C.moss : C.leaf) + f.line('M0-10v-62', '#b9cf96', 3), { r: a })).join('') +
  f.path('M-42-78h84l-12 70q-2 6-10 6h-40q-8 0-10-6z', C.blue) + f.rect(-48, -88, 96, 20, 9, C.blue) + face(f, 0, -48, .7);

/* ---------- getting about: ordinary, cheerful things ---------- */
const bigWheel = (f, x) => f.oval(x, -78, 30, 76, C.plum) + f.oval(x, -78, 20, 64, '#e8f0f2') + f.line(`M${x} -138v120M${x - 17} -108l34 60M${x + 17} -108l-34 60`, C.silver, 4) + f.oval(x, -78, 8, 12, C.honey) + f.tube(`M${x + (x < 0 ? -20 : 20)} -126q${x < 0 ? -18 : 18} 48 0 96`, C.teal, 7);
const chairBack = f => f.shade(0, -3, 136, 13) + f.tube('M-66-100v-148q0-16-18-16M66-100v-148q0-16 18-16', C.silver, 11) + f.oval(-86, -264, 13, 10, C.plum) + f.oval(86, -264, 13, 10, C.plum) +
  f.rect(-66, -236, 132, 122, 24, C.teal, 1) + f.star(0, -206, 17, C.honey) + f.tube('M-44-100l8 64M44-100l-8 64', C.silver, 10) + f.rect(-62, -42, 124, 18, 9, C.plum) + f.rect(-80, -112, 160, 28, 13, C.berry, 1);
const chairFront = f => bigWheel(f, -106) + bigWheel(f, 106) + [-44, 44].map(x => f.oval(x, -15, 13, 14, C.plum) + f.dot(x, -15, 5, C.silver)).join('');

// Both are drawn low in a taller box, so that the grip meets a doll's hand and the foot meets the floor.
const stick = f => f.tube('M0-2v-72q0-22 20-20q14 2 14 16', C.wood, 13) + f.rect(-9, -14, 18, 13, 6, C.plum) + [-56, -38].map(y => f.line(`M-7 ${y}l14-8`, C.honey, 6)).join('') + bow(f, 0, -66, C.berry, .55);
const crutch = f => f.tube('M-18-138L-3-50M18-138L3-50M0-52v46', C.silver, 10) + f.rect(-32, -154, 64, 22, 11, C.teal, 1) + f.rect(-18, -90, 36, 14, 7, C.teal) + f.rect(-11, -14, 22, 13, 6, C.plum) + f.star(0, -114, 12, C.honey);

export default [
  item('clinic_scale', 'Weighing scale', [210, 124], { base: scale(false), on: scale(true) }, ['machine'], { surface: [[-84, 84, -116]], toggle: { on: 'on' }, weight: 'heavy', tap: { sound: 'boing' } }),
  item('clinic_lamp', 'Mending lamp', [130, 300], { base: lamp(false), on: lamp(true) }, ['light', 'furniture'], { toggle: { on: 'on', light: [46, -235, 300, '#ffe08a'] }, weight: 'heavy' }, { pad: 120 }),
  item('clinic_paw_light', 'Paw night light', [100, 124], { base: nightlight(false), on: nightlight(true) }, ['light', 'toy'], { toggle: { on: 'on', light: [0, -60, 230, '#ffb8c8'] }, weight: 'light' }, { pad: 100 }),
  item('clinic_fish_tank', 'Fish tank', [208, 198], { base: tank(false), feed: tank(true) }, ['animal', 'water'], { toggle: { on: 'feed' }, weight: 'heavy', tap: { sound: 'bubble', effect: 'bubbles' } }),
  item('clinic_eye_chart', 'Picture eye chart', [146, 200], eyeChart, ['wall', 'decoration', 'paper', 'medical'], { tap: { sound: 'xylophone' } }),
  item('clinic_paw_poster', 'Paw print picture', [178, 168], pawPoster, ['wall', 'decoration'], { tap: { sound: 'paper' } }),
  item('clinic_height_chart', 'Giraffe height chart', [86, 364], heightChart, ['wall', 'decoration'], { tap: { sound: 'boing', effect: 'sparkle' } }),
  item('clinic_clock', 'Heart clock', [146, 148], clock, ['wall', 'decoration'], { tap: { sound: 'chime', effect: 'notes' } }),
  item('clinic_ambulance', 'Toy ambulance', [216, 150], ambulance, ['toy', 'vehicle'], { bounce: false, tap: { sound: 'toot', effect: 'hearts' } }),
  item('clinic_beads', 'Bead loops', [172, 146], beads, ['toy'], { tap: { sound: 'xylophone', effect: 'sparkle' } }),
  item('clinic_plant', 'Smiling plant', [122, 168], plant, ['plant', 'decoration'], { tap: { sound: 'rustle' } }),

  item('clinic_wheelchair', 'Wheelchair', [276, 276], chairBack, ['vehicle'], { seat: [{ x: 0, y: -102, pose: 'sit' }], weight: 'heavy', tap: { sound: 'bell' } }, { layers: { front: chairFront } }),
  item('clinic_stick', 'Walking stick', [68, 196], stick, ['tool'], { wear: 'hand', weight: 'light', tap: { sound: 'wood' } }),
  item('clinic_crutch', 'Crutch', [74, 200], crutch, ['tool', 'medical'], { wear: 'hand', weight: 'light', tap: { sound: 'metal' } }),
];
