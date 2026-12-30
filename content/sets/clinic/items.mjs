// Furniture and the check-up tools.
import { item, face, C, plaster } from './art.mjs';

const wallShadow = (x, y, w, h, r) => `<rect x="${x + 12}" y="${y + 12}" width="${w}" height="${h}" rx="${r}" fill="#4a5a6a" opacity=".12"/>`;
const caster = (f, x) => f.oval(x, -13, 13, 13, C.plum) + f.dot(x, -13, 4.5, C.silver);
const cross = (f, x, y, s, c = C.berry) => f.heart(x, y, s, c);

/* ---------- furniture ---------- */
const examTable = f => f.shade(0, -3, 224, 16) + [-176, 154].map(x => f.wood(x, -150, 22, 148, 9, C.woodD)).join('') + f.wood(-190, -74, 380, 24, 9, C.wood) +
  f.rect(-204, -168, 408, 38, 14, C.wood, 1) + f.rect(-210, -196, 420, 36, 18, C.mint, 1) + f.rect(-204, -220, 92, 34, 16, C.white, 1) +
  f.heart(0, -150, 13, C.cream) + [-70, 70].map(x => f.oval(x, -150, 8, 8, C.honey)).join('') +
  f.rect(-120, -74, 74, 48, 10, C.blue, 1) + f.rect(40, -74, 90, 30, 14, C.white, 1) + f.rect(52, -100, 72, 28, 13, C.pink, 1);

const bench = f => f.shade(0, -3, 196, 15) + [-160, 138].map(x => f.wood(x, -124, 22, 122, 9, C.woodD)).join('') +
  [-168, 146].map(x => f.wood(x, -270, 22, 160, 10, C.woodD) + f.oval(x + 11, -274, 15, 15, C.wood)).join('') +
  f.wood(-164, -256, 328, 34, 14, C.wood) + f.wood(-164, -208, 328, 30, 13, C.wood) + f.heart(0, -239, 13, C.cream) +
  f.rect(-182, -138, 364, 34, 14, C.wood) + [-176, 4].map((x, i) => f.rect(x, -152, 172, 30, 15, i ? C.honey : C.berry, 1)).join('');

const cabinetShell = f => f.shade(0, -3, 136, 16) + [-108, 80].map(x => f.rect(x, -22, 28, 22, 8, C.woodD)).join('') + f.rect(-118, -370, 236, 354, 20, C.white, 1) + f.wood(-130, -388, 260, 28, 11, C.wood);
const cabinetDoor = (f, x) => f.rect(x, -350, 102, 318, 14, C.mint, 1) + f.glass(f.d.rect(x + 16, -330, 70, 132, 12)) + f.stitch(f.d.rect(x + 16, -176, 70, 126, 10), C.mint);
const cabinetShut = f => cabinetShell(f) + cabinetDoor(f, -106) + cabinetDoor(f, 4) + f.oval(-18, -188, 9, 9, C.honey) + f.oval(18, -188, 9, 9, C.honey) + cross(f, -55, -115, 25) + cross(f, 55, -115, 25);
const cabinetOpen = f => cabinetShell(f) + f.rect(-104, -350, 208, 318, 12, '#5f7f86') + [-254, -146].map(y => f.wood(-104, y, 208, 14, 5, C.woodL)).join('') +
  f.path('M-106-350l-42 20v296l42 8z', C.mint) + f.path('M106-350l42 20v296l-42 8z', C.mint) + f.oval(-136, -186, 7, 7, C.honey) + f.oval(136, -186, 7, 7, C.honey);

const desk = f => f.shade(0, -3, 180, 15) + f.rect(-156, -180, 312, 178, 18, C.blue, 1) + f.rect(-134, -158, 82, 62, 10, f.lite(C.blue, .35)) + f.rect(-134, -84, 82, 62, 10, f.lite(C.blue, .35)) +
  f.oval(-93, -127, 8, 8, C.honey) + f.oval(-93, -53, 8, 8, C.honey) + f.oval(52, -92, 66, 62, C.cream, 1) +
  f.oval(52, -77, 23, 19, C.berry) + [[-26, -106], [-10, -127], [14, -127], [30, -106]].map(([x, y]) => f.oval(52 + x, y, 10, 11, C.berry)).join('') + f.wood(-172, -208, 344, 32, 13, C.wood);

const trolley = f => f.shade(0, -3, 92, 10) + [-60, 60].map(x => f.tube(`M${x} -24V-164`, C.silver, 10) + caster(f, x)).join('') + f.tube('M68-164q22-2 22-28', C.silver, 8) +
  f.rect(-76, -172, 152, 24, 10, C.mint) + f.rect(-74, -84, 148, 22, 9, C.mint) + f.rect(-48, -122, 44, 40, 9, C.honey, 1) + f.heart(-26, -103, 9, C.cream) + f.rect(8, -112, 46, 30, 14, C.white, 1);

const basin = on => f => f.shade(0, -3, 84, 11) + f.path('M-22-116h44l10 112h-64z', C.white) + f.rect(-50, -14, 100, 12, 6, C.white) +
  f.tube('M0-168v-42q0-22 24-22t24 22v6', C.honey, 14) + f.oval(-34, -170, 13, 11, C.berry) + f.oval(34, -170, 13, 11, C.blue) +
  (on ? f.line('M48-204v34', '#8fd0de', 12) + f.line('M46-202v30', '#e2f6f9', 4) : '') +
  f.path('M-88-164h176q-4 58-58 58h-60q-54 0-58-58z', C.white) + f.rect(-94, -176, 188, 18, 9, C.silver) + f.stitch('M-62-136q62 22 124 0', C.white) +
  (on ? [[-40, -180, 11], [-22, -186, 8], [22, -181, 9], [58, -184, 7]].map(([x, y, r]) => f.oval(x, y, r, r, '#e8f7fb')).join('') : '');

const shelf = f => wallShadow(-200, -44, 400, 24, 9) + [-156, 156].map(x => f.path(`M${x - 8}-22v46q${x < 0 ? 30 : -14}-8 ${x < 0 ? 42 : 16}-46z`, C.woodD)).join('') + f.rect(-200, -46, 400, 26, 10, C.wood);

/* ---------- the picture box (x-ray): friendly silly pictures, never bones ---------- */
const boxFrame = (f, lit, inner) => wallShadow(-112, -230, 224, 222, 26) + f.rect(-112, -230, 224, 222, 26, C.white, 1) +
  f.rect(-94, -212, 188, 166, 16, lit ? '#4f6fa8' : '#57506a') + (lit ? f.glow(0, -130, 92, '#a9d8ff', .75) : f.line('M-70-160l38-36M-70-130l68-64', '#8b84a0', 7)) + inner +
  f.oval(-52, -27, 11, 11, C.berry) + f.oval(-20, -27, 11, 11, C.honey) + f.oval(12, -27, 11, 11, C.moss) + f.heart(68, -28, 12, C.pink) + f.tube('M-34-230q34-24 68 0', C.silver, 9);
const GH = '#d9f0ff';
const ghost = (f, d) => f.path(d, GH, { edge: 2.5, opacity: .55 });
const duckShape = (f, x, y, s) => f.at(x, y, f.oval(0, 8, 24, 16, '#f6cf4c') + f.oval(10, -12, 14, 13, '#f6cf4c') + f.path('M22-14l14 4-14 6z', C.orange) + f.dot(13, -15, 2.6, C.ink) + f.line('M-14 8q10 8 22 0', '#d9a82f', 3), { s });
const xTeddy = f => boxFrame(f, true, ghost(f, 'M-24-170a16 16 0 1 1 8-12h32a16 16 0 1 1 8 12q12 24-4 36q34 8 34 34q0 14-18 10q8 30-10 30q-14 0-18-14h-16q-4 14-18 14q-18 0-10-30q-18 4-18-10q0-26 34-34q-16-12-4-36z') +
  face(f, 0, -162, .8) + duckShape(f, 0, -104, .9));
const xFish = f => boxFrame(f, true, ghost(f, 'M-78-128q34-58 96-36q20 8 34 24l34-30q-6 36 0 72l-34-30q-30 48-86 34q-30-8-44-34z') + face(f, -40, -138, .65) +
  f.path('M0-160h22v38q0 8 10 8h14q10 2 8 14q-2 8-12 8h-28q-14 0-14-14z', C.berry) + f.rect(-4, -168, 30, 12, 5, C.cream) + [[58, -186, 8], [70, -172, 5]].map(([x, y, r]) => f.oval(x, y, r, r, GH, { opacity: .7 })).join(''));
const xRobot = f => boxFrame(f, true, ghost(f, f.d.rect(-38, -200, 76, 58, 16)) + ghost(f, f.d.rect(-50, -138, 100, 82, 18)) + face(f, 0, -176, .75) +
  [[-20, -102, 22, C.honey], [18, -82, 16, C.mint]].map(([x, y, r, c]) => f.star(x, y, r, c, { points: 8, inner: .72 }) + f.oval(x, y, r * .3, r * .3, C.cream)).join('') + f.heart(20, -114, 16, C.berry));
const xSock = f => boxFrame(f, true, ghost(f, 'M-40-200h56v78q0 14 18 22q34 18 16 38q-16 16-52 0q-38-18-38-52z') + face(f, -12, -172, .75) +
  f.star(-14, -126, 18, C.honey) + f.button(12, -92, 13, C.berry) + f.heart(40, -76, 11, C.pink));

/* ---------- check-up tools ---------- */
const stethoscope = f => f.shade(0, -3, 62, 8) + f.tube('M-30-108q-26 60 16 74q30 10 40-14q8-22 24-20', C.plum, 9) + f.tube('M22-108q22 54-30 72', C.plum, 9) +
  f.tube('M-38-118q8-12 18 2M14-116q10-14 20-2', C.silver, 7) + f.oval(-40, -114, 8, 8, C.berry) + f.oval(36, -112, 8, 8, C.berry) +
  f.oval(46, -40, 24, 24, C.silver, 1) + f.heart(46, -39, 11, C.berry);
const thermo = warm => f => f.shade(0, -3, 62, 7) + f.at(0, -40, f.rect(-64, -17, 112, 34, 17, C.white, 1) + f.oval(50, 0, 17, 17, C.silver) + f.rect(-48, -9, 76, 18, 9, '#cfe8ee') +
  f.rect(-45, -5, warm ? 68 : 30, 10, 5, C.berry, { edge: 0 }) + [-22, -2, 18].map(x => f.line(`M${x} -9v6`, C.blue, 2.6)).join('') + (warm ? f.star(58, -30, 12, C.honey) : ''), { r: -16 });
const magnifier = f => f.shade(0, -3, 44, 7) + f.tube('M14-54L44-10', C.wood, 18) + f.oval(-12, -84, 48, 48, C.honey, 1) + f.glass(f.d.oval(-12, -84, 34, 34));
const earLight = on => f => (on ? f.glow(-2, -128, 72, '#ffe08a', 1) : '') + f.shade(0, -3, 34, 6) + f.rect(-18, -84, 36, 80, 15, C.blue, 1) + f.oval(0, -42, 7, 9, C.honey) +
  f.rect(-24, -106, 48, 28, 10, C.silver) + f.path('M-22-106q2-28 14-36h16q12 8 14 36z', C.plum) + f.oval(0, -142, 11, 6, on ? '#fff3a8' : '#8a7a90');
const mallet = f => f.shade(0, -3, 66, 7) + f.tube('M-60-14L22-58', C.woodL, 14) + f.at(30, -62, f.rect(-22, -38, 44, 76, 20, C.berry, 1) + f.rect(-24, -12, 48, 24, 8, C.cream), { r: 62 });
const hotBottle = f => f.shade(0, -3, 56, 8) + f.rect(-13, -132, 26, 26, 8, C.woodD) + f.path('M-22-112h44q4 14 20 24q10 10 10 34v30q0 20-20 20h-64q-20 0-20-20v-30q0-24 10-34q16-10 20-24z', C.berry) +
  f.stitch('M-38-80q-6 10-6 26v28q0 10 10 10h68q10 0 10-10v-28q0-16-6-26', C.berry) + f.heart(0, -52, 24, C.cream) + face(f, 0, -58, .45);
const icePack = f => f.shade(0, -3, 62, 8) + f.path('M-60-14q-10-30 2-56q4-16 24-12q18-8 36-2q20-8 40 0q18 0 18 20q10 24-2 50q-4 14-24 10q-18 8-36 2q-18 8-36 0q-18 4-22-12z', '#a9d8e6') +
  f.stitch('M-48-24q-8-20 2-40M48-24q8-20-2-40', '#a9d8e6') + f.flake(0, -46, 22) + f.rect(-12, -100, 24, 16, 6, C.blue);
const clipboard = drawn => f => f.shade(0, -3, 50, 7) + f.rect(-52, -140, 104, 136, 14, C.wood, 1) + f.paper(f.d.rect(-40, -124, 80, 108, 6), C.white, { shadow: false }) + f.rect(-20, -150, 40, 22, 8, C.silver) +
  (drawn ? f.heart(0, -88, 22, C.berry) + face(f, 0, -92, .4) + f.star(-18, -40, 14, C.honey) + f.star(18, -40, 14, C.honey)
    : f.line('M-26-98h52M-26-78h38M-26-58h46M-26-38h30', '#c9b8a0', 5) + f.dot(28, -38, 6, C.moss));
const bagShell = f => f.shade(0, -3, 92, 10) + f.tube('M-34-96q0-40 34-40t34 40', C.woodD, 12);
const bag = open => f => bagShell(f) + (open ? f.path('M-78-86l-8-30h172l-8 30z', C.plum) : '') +
  f.path(open ? 'M-80-90h160l8 68q2 18-18 18h-140q-20 0-18-18z' : 'M-60-102h120q22 4 24 40l4 40q2 18-18 18h-140q-20 0-18-18l4-40q4-36 42-40z', C.wood) +
  f.stitch('M-68-20h136M-62-80h124', C.wood) + (open ? '' : f.oval(0, -50, 27, 27, C.cream) + f.heart(0, -48, 16, C.berry)) + f.rect(-62, -102, 20, 24, 6, C.honey) + f.rect(42, -102, 20, 24, 6, C.honey);
const bagFront = f => f.path('M-80-60q80 16 160 0l8 38q2 18-18 18h-140q-20 0-18-18z', C.wood) + f.stitch('M-68-20h136', C.wood) + f.oval(0, -30, 20, 20, C.cream) + f.heart(0, -29, 12, C.berry);
const phone = f => f.shade(0, -3, 68, 8) + f.path('M-48-70q48-14 96 0l16 54q4 14-12 14h-104q-16 0-12-14z', C.berry) + f.oval(0, -38, 29, 27, C.cream) +
  [0, 1, 2, 3, 4, 5].map(i => f.dot(Math.round(17 * Math.cos(i * 1.047)), Math.round(-38 + 16 * Math.sin(i * 1.047)), 4.2, C.plum)).join('') +
  f.tube('M-52-90q52-30 104 0', C.berry, 16) + f.oval(-56, -86, 17, 13, C.berry) + f.oval(56, -86, 17, 13, C.berry) + f.line('M-66-80q-18 24 6 40q-14 10 6 24', C.plum, 4);
const bell = f => f.shade(0, -3, 52, 7) + f.rect(-48, -18, 96, 16, 7, C.woodD) + f.path('M-42-18q0-56 42-56t42 56z', C.honey) + f.oval(0, -78, 11, 9, C.silver) + f.line('M-26-34q4-24 24-28', '#fff', 6, 'opacity=".55"');

const xray = (id, art) => item(id, 'Picture box', [224, 244], art, ['medical', 'machine', 'wall', 'clinic_xray'], { fixed: true });

export default [
  item('clinic_exam_table', 'Mending table', [420, 224], examTable, ['furniture'], { fixed: true, surface: [[-96, 196, -196]], seat: [{ x: 0, y: -186, pose: 'lie' }] }),
  item('clinic_bench', 'Waiting bench', [368, 290], bench, ['furniture'], { fixed: true, seat: [{ x: -90, y: -144, pose: 'sit' }, { x: 90, y: -144, pose: 'sit' }], surface: [[-165, 165, -150]] }),
  item('clinic_cupboard', 'Mending cupboard', [262, 390], { base: cabinetShut, open: cabinetOpen }, ['furniture', 'container'],
    { fixed: true, container: { slots: [[-52, -254], [52, -254], [-52, -146], [52, -146], [-52, -34], [52, -34]], accepts: null, opens: true }, tap: { sound: 'door' } }, { pad: 120 }),
  item('clinic_desk', 'Welcome desk', [344, 210], desk, ['furniture'], { fixed: true, surface: [[-166, 166, -204]] }),
  item('clinic_shelf', 'Clinic shelf', [400, 72], shelf, ['furniture', 'wall'], { fixed: true, surface: [[-196, 196, -44]] }),
  item('clinic_trolley', 'Rolling trolley', [184, 196], trolley, ['furniture'], { surface: [[-66, 66, -170]], weight: 'heavy', tap: { sound: 'metal' } }),
  item('clinic_basin', 'Washing basin', [190, 232], { base: basin(false), on: basin(true) }, ['furniture', 'water', 'wash'],
    { fixed: true, surface: [[-80, 80, -174]], toggle: { on: 'on' }, source: { gives: 'wet' }, tap: { sound: 'water', effect: 'drips' } }),

  // Tap it to look through the pictures.
  item('clinic_xray', 'Picture box', [224, 244], { base: f => boxFrame(f, false, ''), teddy: xTeddy, fish: xFish, robot: xRobot, sock: xSock }, ['medical', 'machine', 'wall', 'clinic_xray'], { fixed: true, cycle: ['base', 'teddy', 'fish', 'robot', 'sock'] }),
  xray('clinic_xray_teddy', xTeddy),
  xray('clinic_xray_fish', xFish),
  xray('clinic_xray_robot', xRobot),
  xray('clinic_xray_sock', xSock),

  item('clinic_stethoscope', 'Heart listener', [144, 132], stethoscope, ['medical', 'tool', 'clinic_listen'], { wear: 'neck', weight: 'light', tap: { sound: 'drum', effect: 'hearts' } }),
  item('clinic_thermometer', 'Thermometer', [142, 76], { base: thermo(false), on: thermo(true) }, ['medical', 'tool', 'clinic_listen'],
    { wear: 'hand', toggle: { on: 'on' }, weight: 'light', tap: { sound: 'ting' } }),
  item('clinic_magnifier', 'Magnifying glass', [110, 136], magnifier, ['medical', 'tool', 'clinic_listen'], { wear: 'hand', weight: 'light', tap: { sound: 'glass', effect: 'sparkle' } }),
  item('clinic_ear_light', 'Little torch', [58, 150], { base: earLight(false), on: earLight(true) }, ['medical', 'tool', 'light', 'clinic_listen'],
    { wear: 'hand', toggle: { on: 'on', light: [0, -140, 130, '#ffe08a'] }, weight: 'light' }, { pad: 80 }),
  item('clinic_mallet', 'Squeaky knee tapper', [140, 110], mallet, ['medical', 'tool', 'toy'], { wear: 'hand', weight: 'light', tap: { sound: 'squeak' } }),
  item('clinic_hot_bottle', 'Hot water bottle', [106, 134], hotBottle, ['medical', 'soft'], { emits: 'warm', weight: 'light', tap: { sound: 'cloth', effect: 'hearts' } }),
  item('clinic_ice_pack', 'Cool pack', [132, 102], icePack, ['medical', 'soft', 'frozen'], { emits: 'cold', weight: 'light', tap: { sound: 'crunch', effect: 'snow' } }),
  item('clinic_clipboard', 'Check-up board', [106, 154], { base: clipboard(false), drawn: clipboard(true) }, ['medical', 'paper'], { wear: 'hand', weight: 'light', tap: { sound: 'paper' } }),
  item('clinic_bag', 'Doctor bag', [176, 140], { base: bag(false), open: bag(true) }, ['medical', 'container'],
    { container: { slots: [[-42, -44], [0, -50], [42, -44]], accepts: ['medical', 'clinic_mend', 'toy'], opens: true }, tap: { sound: 'zip' } }, { layers: { front: { open: bagFront } } }),
  item('clinic_phone', 'Clinic telephone', [148, 110], phone, ['toy'], { tap: { sound: 'bell', effect: 'notes' } }),
  item('clinic_bell', 'Desk bell', [96, 88], bell, ['music'], { weight: 'light', tap: { sound: 'ting', effect: 'notes' } }),
];
