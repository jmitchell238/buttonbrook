// The start screen's picture, in four layers that share one space: 2400 wide, 1200 tall, origin at the bottom centre
// (x -1200..1200, y -1200..0). The logo covers the top third, the save places the bottom quarter or so.
import { person, dog } from './doll.mjs';

const rnd = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const n = v => +v.toFixed(1);
const at = (x, y, s, art) => `<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;

/* ---------- sky ---------- */
function cloud(f, x, y, k, top = '#fff3e2', under = '#f4b7a4') {
  const d = 'M-130 30q-30-46 24-54q4-52 62-44q34-46 90-12q54-16 62 30q58 4 36 52q-6 14-30 14h-220q-20 0-24 14z';
  return at(x, y, k, f.flat(d, under, 'transform="translate(4 14)" opacity=".85"') + f.flat(d, top) +
    f.line('M-92-8q14-22 40-18M-20-44q26-22 52-6', '#ffffff', 7, 'opacity=".8"'));
}
const bird = (f, x, y, k) => f.line(`M${x - 26 * k} ${y - 6 * k}q${14 * k} ${-14 * k} ${26 * k} ${6 * k}q${12 * k} ${-20 * k} ${26 * k} ${-6 * k}`, '#8a5a72', 6 * k);

function balloon(f) {
  const skin = 'M0-110C70-110 104-62 104-14C104 38 50 70 24 104H-24C-50 70-104 38-104-14C-104-62-70-110 0-110Z';
  return f.line('M-22 100l6 46M22 100l-6 46', '#8d5c3b', 5) + f.path(skin, '#c8506b') +
    f.clip(skin, f.flat('M-62-120q-44 110 34 236h22q-52-118-18-240z', '#fbf1de') + f.flat('M62-120q44 110-34 236h-22q52-118 18-240z', '#fbf1de') +
      f.flat('M-14-120h28v240h-28z', '#e8ae4a')) + f.stitch('M-92-20q92 26 184 0', '#c8506b') +
    f.button(0, -20, 15, '#6fa8b8') + f.rect(-30, 142, 60, 44, 10, '#b57c52', 1);
}

/** `busy: false` leaves out the clouds, balloon and birds, for pictures cropped close. */
// The sun sits right of the logo on wide screens; a phone held upright sees only its rays.
export function sky(f, { sun = [385, -722], busy = true, face = true } = {}) {
  const rect = f.d.rect(-1200, -1200, 2400, 1200);
  let s = f.flat(rect, f.gradient('golden', [[0, '#6f9fd6'], [.2, '#93b9de'], [.34, '#cdc3d8'], [.44, '#f6bfae'], [.54, '#ffcf8c'], [.64, '#ffe2a0'], [1, '#ffd98f']]));
  const [sx, sy] = sun;
  for (let i = 0; i < 13; i++) {
    const a = -Math.PI + i * Math.PI / 12, w = .055;
    s += f.flat(`M${sx} ${sy}L${n(sx + Math.cos(a - w) * 1900)} ${n(sy + Math.sin(a - w) * 1900)}L${n(sx + Math.cos(a + w) * 1900)} ${n(sy + Math.sin(a + w) * 1900)}Z`, '#fff4cc', 'opacity=".13"');
  }
  s += f.glow(sx, sy, 440, '#fff0b0', 1) + f.oval(sx, sy, 98, 98, '#ffd45e', { edgeColor: '#f3a94a', edge: 4 });
  if (face) s += f.blush(sx - 48, sy + 20, 24, 16) + f.blush(sx + 48, sy + 20, 24, 16) +
    f.line(`M${sx - 44} ${sy - 14}q14-16 28 0M${sx + 16} ${sy - 14}q14-16 28 0M${sx - 28} ${sy + 22}q28 28 56 0`, '#a86828', 9);
  if (!busy) return f.clip(rect, s);
  s += cloud(f, -520, -850, 1.25) + cloud(f, 640, -900, 1.05) + cloud(f, -1010, -990, .9) + cloud(f, 1040, -760, 1.1) +
    cloud(f, -200, -700, .62, '#ffeeda', '#f2a996') + cloud(f, 610, -650, .55, '#ffeeda', '#f2a996') + cloud(f, -880, -690, .7, '#ffeeda', '#f2a996') +
    cloud(f, 150, -1110, .6, '#f6f4fb', '#c9c3e0') + cloud(f, 890, -1080, .7, '#f6f4fb', '#c9c3e0');
  s += at(-640, -760, .8, balloon(f));
  s += bird(f, -330, -790, 1) + bird(f, -270, -745, .7) + bird(f, 470, -790, .85) + bird(f, 780, -690, .7);
  return f.clip(rect, s);
}

/* ---------- far hills ---------- */
const round = (f, x, y, k, c = '#7f9d62') => f.flat(f.d.rect(x - 5 * k, y - 28 * k, 10 * k, 32 * k, 3), '#8d5c3b') +
  [[-22, -48, 26], [22, -50, 24], [0, -72, 30], [0, -42, 26]].map(([a, b, r]) => f.oval(x + a * k, y + b * k, r * k, r * k, c, { edge: 0 })).join('');
const pine = (f, x, y, k, c = '#58835f') => f.path(`M${x} ${y - 108 * k}l${28 * k} ${42 * k}h${-11 * k}l${28 * k} ${42 * k}h${-90 * k}l${28 * k} ${-42 * k}h${-11 * k}z`, c, 0);
const farHouse = (f, x, y, k, roof) => at(x, y, k, f.path(f.d.rect(-30, -44, 60, 46, 6), '#f7e3c2', 0) + f.path('M-40-40L0-78L40-40Z', roof, 0) +
  f.glow(-12, -24, 24, '#ffdf8a', .9) + f.flat(f.d.rect(-20, -34, 16, 16, 3), '#ffd96e') + f.flat(f.d.rect(6, -28, 14, 30, 6), '#8d5c3b'));

function windmill(f, x, y) {
  let s = f.path(`M${x - 34} ${y}L${x - 22} ${y - 110}H${x + 22}L${x + 34} ${y}Z`, '#f2dcc0', 2) + f.path(`M${x - 30} ${y - 108}q30-42 60 0z`, '#b5577a', 2) +
    f.flat(f.d.rect(x - 9, y - 32, 18, 34, 8), '#8d5c3b') + f.glow(x, y - 68, 22, '#ffdf8a', .9) + f.dot(x, y - 68, 9, '#ffd96e');
  for (let i = 0; i < 4; i++) s += `<g transform="translate(${x} ${y - 112}) rotate(${22 + i * 90})">${f.line('M0 0V-88', '#8d5c3b', 7) + f.path(f.d.rect(5, -88, 24, 62, 5), '#fbf1de', 1.6)}</g>`;
  return s + f.button(x, y - 112, 12, '#e8ae4a');
}

export function hills(f) {
  const ridge = (d, top, bottom, id) => f.flat(d, f.gradient(id, [[0, top], [1, bottom]]));
  let s = ridge('M-1200-560C-1060-700-900-700-760-600C-640-690-500-680-380-590C-250-540-150-520 0-525C120-530 240-560 340-620C480-710 640-690 760-600C900-690 1060-680 1200-590V0H-1200Z', '#c3a2b4', '#b89aa6', 'far');
  s += f.line('M-1150-610q120-80 230-24M-600-650q90-22 160 30M420-650q130-70 240-4M850-636q110-40 210-8', '#e3c4cb', 9, 'opacity=".7"');
  s += at(-445, -540, .78, windmill(f, 0, 0));
  s += ridge('M-1200-500C-1000-590-820-580-640-500C-470-600-300-560-160-480C-60-440 80-440 180-485C330-590 520-580 680-500C860-590 1040-590 1200-510V0H-1200Z', '#b0bd85', '#94ab72', 'mid');
  // patchwork fields, sewn onto the middle hill
  for (const [d, c] of [['M-1080-520q120-50 210-30l-20 90q-100-16-220 20z', '#d9bd72'], ['M-560-528q90-30 180 8l-36 74q-80-30-170-4z', '#c9b56e'],
    ['M420-535q90-34 190-10l10 80q-110-22-214 14z', '#d9bd72'], ['M820-538q110-32 214 0l-20 82q-90-22-188 6z', '#aebd6c']]) s += f.flat(d, c) + f.stitch(d, c, .7);
  for (const [x, y, k] of [[-1120, -520, .9], [-930, -545, .7], [-700, -500, 1], [-620, -505, .75], [-230, -497, .8], [330, -522, .75], [640, -494, 1], [720, -500, .7], [1000, -545, .85], [1140, -510, 1]]) s += round(f, x, y, k);
  for (const [x, y, k] of [[-1010, -535, .8], [-290, -505, .65], [-170, -460, .55], [270, -515, .6], [400, -548, .8], [920, -545, .65]]) s += pine(f, x, y, k);
  s += farHouse(f, -830, -530, 1, '#c8506b') + farHouse(f, 540, -548, .95, '#4f8595') + farHouse(f, 800, -522, .8, '#b5577a') +
    farHouse(f, -168, -497, .72, '#c8506b') + farHouse(f, 182, -500, .66, '#6a5a9a') + farHouse(f, -108, -512, .5, '#4f8595');
  s += ridge('M-1200-420C-900-490-650-450-420-420C-200-390 200-400 420-430C700-480 950-460 1200-420V0H-1200Z', '#93ad68', '#7c9a5a', 'near');
  return f.clip(f.d.rect(-1200, -700, 2400, 700), s);
}

/* ---------- the town ---------- */
function window_(f, x, y, w, h, frame = '#8d5c3b', arch = false) {
  const d = arch ? `M${x} ${y + h}v${-h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}z` : f.d.rect(x, y, w, h, 8);
  return f.glow(x + w / 2, y + h / 2, w * 1.35, '#ffd06a', .75) + f.flat(d, f.gradient('lit', [[0, '#fff3b4'], [1, '#ffbe4d']])) +
    f.line(`M${x + w / 2} ${y + 3}v${h - 6}M${x + 3} ${y + h / 2}h${w - 6}`, frame, 4.5) + f.line(d, frame, 6) +
    f.path(f.d.rect(x - 6, y + h - 2, w + 12, 10, 5), frame, 0);
}
function roofRows(f, d, c) {
  let rows = '';
  for (let y = -270, i = 0; y < 0; y += 24, i++) {
    let p = '';
    for (let x = -180 + (i % 2) * 17; x < 180; x += 34) p += `M${x} ${y}q17 20 34 0`;
    rows += f.line(p, f.dark(c, .8), 3.4, 'opacity=".65"');
  }
  return f.path(d, c) + f.clip(d, rows) + f.line(d, f.dark(c, .7), 3);
}
/** A felt cottage, origin at the bottom centre of its wall. */
function cottage(f, { w = 180, h = 130, wall = '#fbe6c4', roof = '#c8506b', door = '#6fa8b8', chimney = 1, peak = 92 }) {
  let s = f.shade(0, 0, w * .72, 15);
  if (chimney) s += f.rect(chimney * w * .26 - 17, -h - peak * .82, 34, 62, 6, '#b5715a') + f.rect(chimney * w * .26 - 22, -h - peak * .82 - 9, 44, 16, 6, '#8d5c3b') +
    [[0, -30, 12], [13, -52, 16]].map(([a, b, r]) => f.oval(chimney * w * .26 + a * chimney, -h - peak * .82 + b, r, r * .82, '#fbeee4', { edge: 0, opacity: .8 })).join('');
  s += f.rect(-w / 2, -h, w, h + 2, 10, wall) + f.stitch(f.d.rect(-w / 2 + 9, -h + 9, w - 18, h - 14, 6), wall);
  s += roofRows(f, `M${-w / 2 - 24} ${-h + 8}L-6 ${-h - peak}q6-5 12 0L${w / 2 + 24} ${-h + 8}q2 10-12 10H${-w / 2 - 12}q-14 0-12-10z`, roof);
  s += f.heart(0, -h - peak * .42, 13, '#fbf1de');
  s += window_(f, -w / 2 + 20, -h + 40, 46, 48, '#8d5c3b');
  s += f.path(`M${w / 2 - 68} 0v-54a24 24 0 0 1 48 0v54z`, door) + f.button(w / 2 - 33, -32, 7, '#e8ae4a');
  return s;
}
function tower(f) {
  return f.shade(0, 0, 80, 14) + f.rect(-48, -190, 96, 192, 10, '#f3d9b8') + roofRows(f, 'M-68-182L-5-254q5-6 10 0L68-182q0 10-12 10H-56q-12 0-12-10z', '#6a5a9a') +
    f.line('M0-254v-24', '#8d5c3b', 6) + f.path('M2-279l32 9l-32 11z', '#e8ae4a', 2) +
    f.oval(0, -140, 27, 27, '#fbf6ea', { edgeColor: '#8d5c3b', edge: 7 }) + f.line('M0-140v-17M0-140l12 7', '#5b3a52', 5) + f.dot(0, -140, 4.5, '#c8506b') +
    window_(f, -19, -96, 38, 44, '#8d5c3b', true) + f.path('M-23 0v-20a23 23 0 0 1 46 0v20z', '#c8506b');
}
function shop(f) {
  let s = f.shade(0, 0, 135, 15) + f.rect(-100, -176, 200, 178, 12, '#d9906c') + f.rect(-112, -196, 224, 30, 12, '#8d5c3b');
  s += window_(f, -78, -92, 72, 62, '#fbf1de') + f.path('M26 0v-72q0-20 26-20t26 20v72z', '#7e9b5b') + f.button(66, -36, 7, '#e8ae4a');
  for (let i = 0; i < 6; i++) s += f.path(`M${-108 + i * 36} -132h36v20q-18 24-36 0z`, i % 2 ? '#fbf1de' : '#c8506b', 1.6);
  s += f.rect(-110, -144, 220, 16, 7, '#c8506b');
  // a cupcake for a sign
  s += f.path('M-22-204h44l-6 30h-32z', '#e8ae4a', 2) + f.path('M-30-204q-6-22 14-22q2-22 22-18q20-2 16 18q16 6 8 22z', '#f3b6c8', 2) + f.dot(2, -244, 8, '#c4453f');
  return s;
}
const lamp = (f, x, y) => f.shade(x, y, 30, 7) + f.tube(`M${x} ${y}V${y - 128}`, '#5b3a52', 9) + f.glow(x, y - 142, 62, '#ffd77a', 1) +
  f.rect(x - 16, y - 160, 32, 36, 9, '#ffe08a') + f.path(`M${x - 24} ${y - 156}q24-28 48 0z`, '#c8506b', 2);

function tuft(f, x, y, c) {
  let p = '';
  for (let k = 0; k < 5; k++) p += f.dot(n(x + Math.cos(k * 1.2566) * 9), n(y + Math.sin(k * 1.2566) * 6), 7, c);
  return f.line(`M${x - 18} ${y + 14}q6-10 12-4M${x + 18} ${y + 14}q-6-10-12-4`, '#5f8448', 4.5) + p + f.dot(x, y, 5, '#f4c64f');
}

function water(f, x, y, w) { return f.line(`M${x - w} ${y}q${w / 2} 10 ${w} 0t${w} 0`, '#fff3da', 6, 'opacity=".75"'); }

/** `half` leaves out any house that a picture cropped to x = -half..half would slice. */
export function town(f, { half = Infinity } = {}) {
  const house = (x, y, k, wide, art) => Math.abs(x) + wide * k / 2 > half ? '' : at(x, y, k, art);
  const green = f.gradient('meadow', [[0, '#a9c473'], [.45, '#8fb066'], [1, '#6f924f']]);
  let s = f.flat('M-1200-400C-950-440-700-420-430-400C-200-386 200-386 430-404C700-430 950-440 1200-396V0H-1200Z', green);
  const r = rnd(7);
  let blades = '';
  for (let i = 0; i < 700; i++) { const x = r() * 2380 - 1190, y = -370 + r() * 360; blades += `M${n(x)} ${n(y)}l${n(r() * 8 - 4)} ${n(-6 - r() * 7)}`; }
  s += f.line(blades, '#5f8448', 2.6, 'opacity=".45"');

  // trees behind the houses
  for (const [x, y, k] of [[-1175, -385, 1.7], [-705, -405, 1.45], [-285, -425, 1.2], [290, -430, 1.25], [670, -410, 1.5], [1170, -385, 1.7]]) s += round(f, x, y, k, '#6f9160');
  for (const [x, y, k] of [[-935, -400, 1.35], [-460, -410, 1.1], [455, -415, 1.15], [930, -400, 1.3]]) s += pine(f, x, y, k);

  // cottages with warm windows; the two small ones beside the bridge are what a phone held upright sees
  s += house(-262, -418, .62, 228, cottage(f, { wall: '#f4cfc4', roof: '#4f8595', door: '#c8506b', chimney: -1 }));
  s += house(268, -420, .6, 228, cottage(f, { wall: '#f7d98c', roof: '#b5577a', door: '#7e9b5b' }));
  s += house(-1050, -362, 1, 228, cottage(f, { wall: '#cfe0e2', roof: '#8d5c3b', door: '#c8506b', chimney: -1 }));
  s += house(-825, -350, 1.05, 224, shop(f));
  s += house(-590, -372, 1, 228, cottage(f, { wall: '#f7d98c', roof: '#4f8595', door: '#c8506b' }));
  s += house(-355, -360, 1.05, 218, cottage(f, { w: 170, h: 120, roof: '#c8506b', chimney: -1 }));
  s += house(372, -362, .9, 136, tower(f));
  s += house(575, -352, 1.05, 218, cottage(f, { w: 170, h: 122, wall: '#f4cfc4', roof: '#7e6aa0', door: '#7e9b5b' }));
  s += house(815, -372, 1, 228, cottage(f, { wall: '#fbe6c4', roof: '#4f7d5c', door: '#e58b45', chimney: -1 }));
  s += house(1055, -350, 1.05, 228, cottage(f, { wall: '#d6e3c4', roof: '#c8506b', door: '#6fa8b8' }));

  // the brook comes down from the hills and widens toward us
  const brook = 'M-18-428C8-400-62-372-44-330C-20-270 70-250 50-190C20-110-150-90-240 0H270C300-70 210-120 190-180C166-250 40-270 22-330C10-372 58-398 30-428Z';
  s += f.line(brook, '#b99c6c', 30) + f.line(brook, '#e6cf9c', 16) + f.flat(brook, f.gradient('water', [[0, '#ffdca0'], [.3, '#a9d6dc'], [1, '#5f9fc0']]));
  s += water(f, 0, -212, 34) + water(f, 70, -135, 48) + water(f, -40, -78, 54) + water(f, 90, -40, 62) + water(f, -110, -22, 44);
  for (const [x, y, rr] of [[-58, -262, 22], [118, -228, 18], [-168, -68, 34], [236, -46, 38], [202, -150, 24], [-96, -122, 20]])
    s += f.oval(x, y, rr, rr * .62, '#c2bcc4', { edge: 0 }) + f.oval(x - rr * .2, y - rr * .18, rr * .55, rr * .24, '#e3dee6', { edge: 0 });

  s += lamp(f, -232, -330) + lamp(f, 245, -330);

  // flowers and bushes round the houses
  for (const [x, y, k] of [[-940, -340, .5], [-705, -336, .46], [-475, -345, .5], [470, -336, .46], [700, -340, .55], [940, -345, .5], [1180, -335, .5]])
    s += at(x, y, k, f.shade(0, 0, 100, 14) + [[-50, -28, 42], [46, -30, 44], [0, -54, 52]].map(([a, b, rr]) => f.oval(a, b, rr, rr * .86, '#5f8753', { edge: 0 }) + f.oval(a - 8, b - 10, rr * .6, rr * .45, '#7a9f66', { edge: 0 })).join('') +
      [[-60, -40], [-10, -80], [20, -40], [58, -46]].map(([a, b]) => f.dot(a, b, 10, '#f3b6c8') + f.dot(a, b, 4, '#f4c64f')).join(''));
  for (const [i, [x, y]] of [[-1140, -292], [-980, -250], [-700, -268], [-420, -282], [-300, -200], [325, -225], [455, -280], [720, -262], [930, -230], [1100, -290]].entries())
    s += tuft(f, x, y, ['#fbf1de', '#f3b6c8', '#f4c64f', '#c7b2e0'][i % 4]);

  // the bridge, with friends waving on it
  const deck = x => -362 - 46 * (1 - (x / 210) ** 2);
  const arch = (dy, a = 214) => `M${-a} ${-340 + dy}Q0 ${-478 + dy} ${a} ${-340 + dy}`;
  s += '<g transform="translate(0 -30)">' + f.shade(0, -300, 250, 24, .8);
  for (const x of [-176, -108, -38, 38, 108, 176]) s += f.tube(`M${x} ${n(deck(x) - 4)}v-52`, '#a5683f', 10);
  s += f.tube(arch(-72, 196), '#c8506b', 15) + f.button(-196, -410, 14, '#e8ae4a') + f.button(196, -410, 14, '#e8ae4a');
  // wooden arch under their feet
  s += f.path(`M-240-296Q0-518 240-296L190-292Q0-410-190-292Z`, '#b57c52') + f.stitch('M-214-302Q0-484 214-302', '#b57c52') +
    f.line('M-150-362l12 26M-70-398l6 27M14-408l-1 27M96-390l-8 27M166-352l-14 24', '#8d5c3b', 4, 'opacity=".7"');
  // the tall one stands to the side, so that no head reaches up into the logo
  s += person(f, 'marlo', -116, -386, .46, { armL: 118 });
  s += person(f, 'wren', 6, -403, .55, { armL: 122, face: 'giggle' });
  s += person(f, 'pip', 126, -384, .5, { armR: 128, face: 'happy' }) + '</g>';
  return f.clip(f.d.rect(-1200, -660, 2400, 660), s);
}

/* ---------- near things ---------- */
function bigFlower(f, x, y, h, c, k = 1) {
  let p = f.tube(`M${x} ${y}q${-8 * k} ${-h / 2} 0 ${-h}`, '#6c8c4a', 7 * k) + f.path(`M${x - 2} ${y - h * .35}q-34 ${-4} -40-30q32-4 40 30z`, '#7ea05a', 1.6) +
    f.path(`M${x - 2} ${y - h * .5}q30-2 38-28q-32-6-38 28z`, '#7ea05a', 1.6);
  for (let i = 0; i < 6; i++) p += f.oval(n(x + Math.cos(i * 1.047) * 24 * k), n(y - h + Math.sin(i * 1.047) * 24 * k), 17 * k, 17 * k, c, { edge: 1.6 });
  return p + f.button(x, y - h, 17 * k, '#f4c64f');
}
const bushF = (f, x, y, k, bloom) => at(x, y, k, [[-92, -38, 58], [88, -40, 60], [-38, -86, 70], [42, -82, 66], [0, -36, 76]]
  .map(([a, b, r]) => f.oval(a, b, r, r * .86, '#5c8250', { edge: 0 }) + f.flat(f.d.oval(a - 10, b - 12, r * .66, r * .5), '#76985f')).join('') +
  [[-108, -52], [-52, -122], [6, -68], [66, -110], [108, -44], [-30, -36]].map(([a, b]) => f.dot(a, b, 13, bloom) + f.dot(a, b, 5, '#f4c64f')).join(''));
function pickets(f, x1, x2, y) {
  let s = f.path(f.d.rect(x1, y - 92, x2 - x1, 18, 9), '#dcc59c', 0) + f.path(f.d.rect(x1, y - 44, x2 - x1, 18, 9), '#dcc59c', 0);
  for (let x = x1 + 6; x < x2 - 30; x += 60) s += f.path(`M${x} ${y}v-108q0-6 5-11l10-10l10 10q5 5 5 11v108z`, '#f6e8cc', 1.8);
  return s;
}

export const flowerAt = bigFlower;
export function front(f, { pup = true } = {}) {
  let s = '';
  // left side
  s += pickets(f, -1198, -620, -26) + bushF(f, -1045, 0, 1.25, '#f3b6c8') + bushF(f, -690, 0, .8, '#fbf1de');
  s += bigFlower(f, -905, -18, 172, '#c8506b') + bigFlower(f, -840, -6, 120, '#fbf1de') + bigFlower(f, -565, -4, 112, '#a58cc0', .85) + bigFlower(f, -505, 0, 76, '#e58b45', .75);
  s += bigFlower(f, -1150, -20, 215, '#e8ae4a');
  // right side, with Fig
  s += pickets(f, 620, 1198, -26) + bushF(f, 1050, 0, 1.25, '#c7b2e0') + bushF(f, 800, 0, .7, '#f3b6c8');
  s += bigFlower(f, 940, -14, 165, '#e8ae4a') + bigFlower(f, 1150, -20, 215, '#c8506b') + bigFlower(f, 530, -2, 96, '#c8506b', .8) + bigFlower(f, 480, 0, 66, '#fbf1de', .7);
  if (pup) s += f.shade(730, -14, 120, 16) + dog(f, 730, -12, 1);
  // a grass hem with low flowers: the middle stays low so the save places read clearly
  let hem = 'M-1200 0V-52';
  for (let x = -1200; x < 1200; x += 100) hem += `q50 ${Math.abs(x + 50) < 420 ? -14 : -40} 100 0`;
  s += f.flat(hem + 'V0Z', f.gradient('hem', [[0, '#7ea05a'], [1, '#5c7f45']]));
  const r = rnd(23);
  let blades = '';
  for (let i = 0; i < 420; i++) { const x = r() * 2360 - 1180, y = -6 - r() * 42; blades += `M${n(x)} ${n(y)}l${n(r() * 12 - 6)} ${n(-10 - r() * 14)}`; }
  s += f.line(blades, '#a9c473', 3.4, 'opacity=".6"');
  for (const [i, x] of [-1100, -950, -760, -620, -430, -300, -170, -40, 110, 240, 360, 430, 600, 760, 880, 1010, 1110].entries())
    s += tuft(f, x, -30 - (i % 3) * 8, ['#fbf1de', '#f3b6c8', '#f4c64f', '#c7b2e0'][i % 4]);
  return f.clip(f.d.rect(-1200, -360, 2400, 360), s);
}
