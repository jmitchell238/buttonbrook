// The toy shop behind the store screen, the shopkeeper, and the wrapped boxes the packs come in.
import { TINT } from '../../lib/felt.mjs';

const PLUM = '#5b3a52', INK = '#4a2f42', CREAM = '#fbf1de', BERRY = '#c8506b', HONEY = '#e8ae4a', BLUE = '#6fa8b8',
  MOSS = '#7e9b5b', WOOD = '#b57c52', DARK = '#8d5c3b', LIGHT = '#d3a173';

/* ---------- the wall: 2400 x 1200, hung from the top of the screen ---------- */
export function wall(f) {
  const rect = f.d.rect(-1200, -1200, 2400, 1200);
  let s = f.flat(rect, f.gradient('shopwall', [[0, '#e9b98f'], [.3, '#f6d9ae'], [1, '#f2cf9f']]));
  // wallpaper stripes with small sprigs
  for (let x = -1200; x < 1200; x += 120) s += f.flat(f.d.rect(x, -1200, 52, 1200), '#fbe6c4', 'opacity=".55"');
  for (let x = -1140, i = 0; x < 1200; x += 120, i++)
    for (let y = -940 + (i % 2) * 90; y < -200; y += 180) s += f.heart(x + 26, y, 9, '#e59a8c', { edge: 0, opacity: .5 });
  // a wooden wainscot along the bottom
  s += f.flat(f.d.rect(-1200, -200, 2400, 200), '#c58d62') + f.flat(f.d.rect(-1200, -214, 2400, 22), DARK);
  for (let x = -1180; x < 1200; x += 96) s += f.flat(f.d.rect(x, -170, 76, 150, 12), '#b57c52') + f.line(`M${x + 8} -162h60`, LIGHT, 4, 'opacity=".7"');

  // a window on the evening town
  const win = (x) => {
    const glass = `M${x - 150} -500v-190a150 150 0 0 1 300 0v190z`;
    let w = f.path(`M${x - 178} -478v-212a178 178 0 0 1 356 0v212z`, DARK) +
      f.flat(glass, f.gradient('pane', [[0, '#8fb9e0'], [.65, '#f8c6a6'], [1, '#ffdf9c']])) +
      f.clip(glass, f.oval(x + 62, -690, 40, 40, '#ffd45e', { edge: 0 }) + f.flat(`M${x - 170} -560q80-70 170-20q90-60 180 0V-480H${x - 170}z`, '#93ad68') +
        [-90, -10, 80].map((a, i) => f.flat(f.d.rect(x + a - 24, -566, 48, 44, 5), '#f7e3c2') + f.flat(`M${x + a - 34} -562l34-34l34 34z`, [BERRY, '#4f8595', '#7e6aa0'][i]) + f.flat(f.d.rect(x + a - 9, -552, 18, 18, 3), '#ffd96e')).join(''));
    w += f.line(`M${x} -838v338M${x - 150} -668h300`, DARK, 12) + f.rect(x - 196, -486, 392, 30, 12, LIGHT) +
      // flower pots on the sill
      [-120, 122].map((a, i) => f.path(`M${x + a - 30} -532h60l-10 48h-40z`, '#d9735c') + [[-20, -548], [0, -570], [22, -546]].map(([p, q]) => f.oval(x + a + p, q, 17, 17, i ? '#a58cc0' : '#e58bb0', { edge: 1.6 }) + f.dot(x + a + p, q, 6, HONEY)).join('')).join('');
    return w;
  };
  s += win(-430) + win(430);
  // a little shelf of toys between the windows
  s += f.wood(-190, -590, 380, 26, 9, WOOD) +
    f.oval(-120, -626, 36, 36, BERRY) + f.line('M-152-626q32 18 64 0', CREAM, 8) +
    f.rect(-46, -650, 60, 60, 10, BLUE, 1) + f.rect(-34, -704, 46, 54, 10, HONEY, 1) + f.star(-11, -677, 13, CREAM) +
    f.path('M70-592q-6-70 46-72q52 2 46 72z', '#c99a68') + f.oval(82, -662, 17, 17, '#c99a68') + f.oval(150, -662, 17, 17, '#c99a68') + f.dot(102, -640, 5, INK) + f.dot(130, -640, 5, INK) + f.oval(116, -620, 17, 12, CREAM) + f.dot(116, -624, 5, INK);

  // fairy lights in swags under the awning
  const bulbs = ['#ffd45e', '#f3919f', '#9fd6e0', '#c5df8a'];
  for (let x = -1200, n = 0; x < 1200; x += 240) {
    s += f.line(`M${x} -1060q120 104 240 0`, '#8d5c3b', 5);
    for (const t of [.18, .5, .82]) {
      const bx = x + 240 * t, by = -1060 + 208 * t * (1 - t) + 6, c = bulbs[n++ % 4];
      s += f.glow(bx, by + 18, 40, c, .85) + f.rect(bx - 8, by - 2, 16, 12, 3, PLUM) + f.oval(bx, by + 22, 13, 17, c, { edge: 1.6 });
    }
  }
  // the striped awning
  s += f.flat(f.d.rect(-1200, -1090, 2400, 22), '#3d2236', 'opacity=".16"');
  for (let x = -1200, i = 0; x < 1200; x += 120, i++) s += f.path(`M${x} -1200h120v96q-60 70-120 0z`, i % 2 ? CREAM : BERRY, 3);
  s += f.line('M-1200-1118H1200', PLUM, 3, 'stroke-dasharray="14 12" opacity=".45"');
  return f.clip(rect, s);
}

/* ---------- one shelf: 1200 x 90. Boxes stand at y -74. ---------- */
export function shelf(f) {
  let s = '';
  for (const x of [-520, -172, 172, 520]) s += f.path(`M${x - 14} -40h28q0 24-14 38q-14-14-14-38z`, DARK);
  s += f.path('M-572-90H572L598-62H-598Z', LIGHT, 3) + f.wood(-600, -64, 1200, 34, 10, WOOD) + f.stitch('M-584-47H584', WOOD);
  return s;
}

/* ---------- the counter: 600 x 260. Its top is at y -190. ---------- */
export function counter(f) {
  let s = f.rect(-286, -180, 572, 180, 14, '#c58d62');
  for (const x of [-258, -82, 94]) s += f.rect(x, -152, 164, 130, 16, WOOD, 1);
  s += f.heart(0, -88, 30, CREAM) + f.button(-176, -88, 22, HONEY) + f.button(176, -88, 22, BLUE);
  s += f.wood(-300, -200, 600, 32, 12, LIGHT);
  // a brass bell
  s += f.rect(-236, -212, 110, 16, 7, DARK) + f.path('M-224-210q0-56 43-56t43 56z', HONEY) + f.oval(-181, -270, 11, 9, HONEY) + f.shine('M-208-226q4-24 20-28', 6);
  // rolls of wrapping paper, kept to the end so the shopkeeper shows
  const roll = (x, y, c) => f.rect(x, y, 120, 28, 14, c) + f.dots(f.d.rect(x + 10, y + 3, 92, 22, 8), CREAM, { gap: 22, r: 3.4, opacity: .9 }) + f.oval(x + 109, y + 14, 11, 14, CREAM) + f.dot(x + 109, y + 14, 4, DARK);
  s += roll(154, -226, '#7ebdd0') + roll(172, -252, '#e58bb0');
  return s;
}

/* ---------- the shopkeeper, a hedgehog: 320 x 400, from the counter top up ---------- */
export function keeper(f) {
  const spikes = '#8d6248', fur = '#f2d9b6';
  // a round coat of yarn-tipped spikes
  let s = '';
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI * (.9 + i * 1.2 / 14), x = Math.cos(a) * 112, y = -236 + Math.sin(a) * 112;
    s += f.path(`M${(x - Math.sin(a) * 30).toFixed(1)} ${(y + Math.cos(a) * 30).toFixed(1)}L${(x + Math.cos(a) * 36).toFixed(1)} ${(y + Math.sin(a) * 36).toFixed(1)}L${(x + Math.sin(a) * 30).toFixed(1)} ${(y - Math.cos(a) * 30).toFixed(1)}Z`, i % 2 ? '#7a5240' : spikes, 3);
  }
  s += f.oval(0, -236, 118, 116, spikes);
  // body, apron and the resting arm
  s += f.path('M-108 0q-4-150 108-150t108 150z', '#4f9a95') + f.path('M-62 0v-92q62-22 124 0V0z', CREAM) + f.stitch('M-50-8v-76q50-16 100 0v76', CREAM) +
    f.line('M-52-92L-70-130M52-92L70-130', CREAM, 14) + f.heart(0, -52, 22, BERRY) +
    f.tube('M-82-112q-46 30-40 88', '#4f9a95', 40) + f.oval(-122, -20, 25, 22, fur);
  // the waving arm
  s += f.tube('M80-112q64-4 62-96', '#4f9a95', 40) + f.oval(143, -226, 29, 32, fur) + f.line('M128-248l-6-14M143-256v-16M158-248l8-13', fur, 12) +
    f.line('M180-270q16 16 14 40M196-292q28 28 24 66', PLUM, 6, 'opacity=".5"');
  // face
  s += f.oval(-78, -290, 27, 27, fur) + f.oval(-78, -290, 13, 13, '#e8a7a0') + f.oval(78, -290, 27, 27, fur) + f.oval(78, -290, 13, 13, '#e8a7a0') +
    f.path('M-86-240q0-78 86-78t86 78q0 46-42 74q-44 32-88 0q-42-28-42-74z', fur);
  // hair tuft with a flower
  s += [[-34, -314, 24], [0, -328, 28], [34, -314, 24]].map(([x, y, r]) => f.lobe(x, y, r, r * .8, spikes)).join('') +
    [0, 1, 2, 3, 4].map(i => f.oval(46 + Math.cos(i * 1.2566) * 17, -334 + Math.sin(i * 1.2566) * 17, 12, 12, '#f3b6c8', { edge: 1.5 })).join('') + f.button(46, -334, 11, HONEY);
  for (const x of [-32, 32]) s += f.oval(x, -238, 9, 12, INK, { edge: 0 }) + f.dot(x + 3, -243, 3.4, '#fff') + f.circle(x, -238, 25, 'none', { fill: 'none', edgeColor: '#8d5c3b', edge: 5 });
  s += f.line('M-8-242q8-6 16 0', '#8d5c3b', 5) + f.blush(-58, -208, 24, 17) + f.blush(58, -208, 24, 17) +
    f.oval(0, -212, 18, 14, '#6a4650') + f.dot(-5, -217, 4, '#fff', 'opacity=".7"') + f.path('M-24-188q24 36 48 0q-24 8-48 0z', '#8e3348', 3);
  return s;
}

/* ---------- wrapped boxes: every piece is drawn in the same 400 x 460 space ---------- */
export const WINDOW = { x: -150, y: -256, w: 300, h: 200 };
const RIBBON = BERRY, EDGE = '#9a8f93';
const paper = (f, d) => f.path(d, TINT, { edgeColor: EDGE, edge: 4 });
const speckle = (f, d) => f.dots(d, '#ffffff', { gap: 44, r: 7, opacity: .95 });

export function box(f) {
  const d = f.d.rect(-182, -306, 364, 306, 30);
  return f.shade(0, -2, 196, 18) + paper(f, d) + speckle(f, d) + f.flat(f.d.rect(-182, -306, 364, 26), '#3d2236', 'opacity=".12"') +
    f.flat(f.d.rect(WINDOW.x, WINDOW.y, WINDOW.w, WINDOW.h), '#ffffff');
}
/** Frame round the window (outside it only), and a ribbon under it. */
export function boxRibbon(f) {
  const { x, y, w, h } = WINDOW;
  return f.line(f.d.rect(x - 6, y - 6, w + 12, h + 12, 8), '#b8860b', 14) + f.line(f.d.rect(x - 6, y - 6, w + 12, h + 12, 8), '#f4cf6a', 9) +
    f.rect(-184, -36, 368, 26, 8, RIBBON) + f.stitch('M-174-23H174', RIBBON) + f.button(0, -23, 17, HONEY);
}
export function lid(f) {
  const d = f.d.rect(-196, -370, 392, 78, 22);
  return paper(f, d) + speckle(f, d);
}
const bow = (f, y) => f.path(`M0 ${y}C-30 ${y - 78} -128 ${y - 76} -112 ${y - 26}C-100 ${y + 8} -40 ${y + 4} 0 ${y}Z`, RIBBON) + f.path(`M0 ${y}C30 ${y - 78} 128 ${y - 76} 112 ${y - 26}C100 ${y + 8} 40 ${y + 4} 0 ${y}Z`, RIBBON) +
  f.flat(`M-18 ${y - 10}C-40 ${y - 46} -86 ${y - 48} -82 ${y - 24}C-66 ${y - 14} -40 ${y - 12} -18 ${y - 10}ZM18 ${y - 10}C40 ${y - 46} 86 ${y - 48} 82 ${y - 24}C66 ${y - 14} 40 ${y - 12} 18 ${y - 10}Z`, '#9e3650') +
  f.oval(0, y - 6, 28, 24, RIBBON, 1);
export function lidRibbon(f) {
  return f.rect(-30, -370, 60, 78, 6, RIBBON) + f.stitch('M-18-362v62M18-362v62', RIBBON) + bow(f, -372);
}
export function open(f) {
  const d = f.d.rect(-182, -306, 364, 306, 30);
  // the back of the box, seen inside
  return f.shade(0, -2, 196, 18) + f.glow(0, -320, 160, '#ffe58a', .95) + f.path('M-182-300l22-52h320l22 52z', '#b3aeb1', { edgeColor: EDGE, edge: 4 }) + paper(f, d) + speckle(f, d) +
    f.flat(f.d.rect(WINDOW.x, WINDOW.y, WINDOW.w, WINDOW.h), '#ffffff');
}
/** Tissue paper, sparkles and confetti coming out, with the same frame and ribbon as the closed box. */
export function openRibbon(f) {
  // soft puffs of tissue: pointed tips with curved sides, leaning different ways
  let s = f.path('M-164-300C-176-336-168-366-150-384C-128-372-112-356-106-340C-100-376-84-398-62-408C-44-386-34-360-32-342C-16-378 2-392 24-398C36-372 40-354 40-338C58-372 82-394 112-400C118-372 118-354 110-336C128-354 146-362 168-362C172-338 166-318 152-300Z', '#fdf6ea', 2.4) +
    f.path('M-112-300C-112-326-100-342-84-352C-66-340-56-328-52-316C-38-346-18-362 6-368C18-346 22-330 22-320C40-340 60-350 84-348C84-328 76-312 64-300Z', '#f6c9d4', 1.8) +
    f.line('M-140-350q14 14 22 36M-60-378q0 28 14 50M96-370q-12 20-14 40', '#e3d8c6', 4);
  for (const [x, y, r, c] of [[-120, -402, 24, '#ffd45e'], [4, -432, 24, '#ffd45e'], [126, -398, 20, '#ffd45e'], [-58, -398, 13, BLUE], [70, -420, 13, MOSS]]) s += f.star(x, y, r, c);
  for (const [x, y, c] of [[-170, -372, BERRY], [-86, -440, MOSS], [58, -388, BERRY], [162, -360, BLUE], [-28, -374, HONEY], [110, -440, '#a58cc0']]) s += f.rect(x, y, 16, 16, 5, c);
  return s + boxRibbon(f);
}
