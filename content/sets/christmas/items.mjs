// The parlour: furniture, tree, ornaments, stockings, presents and lights.
import { INK, RED, PINE, PINE2, GOLD, CREAM, WOOD, WOODD, face, loop, bow } from './art.mjs';

const item = (id, name, size, art, tags, parts = {}, more = {}) => ({ id, name, size, art: typeof art === 'function' ? { base: art } : art, tags: ['christmas', ...tags], parts, ...more });
const light = { weight: 'light' };

/* ---------- tree ---------- */
const tier = (f, y, w, h, c) => {
  let d = `M0 ${y - h}C${w * .12} ${y - h * .62} ${w * .34} ${y - h * .3} ${w / 2} ${y - 12}`;
  const n = 5, step = w / n;
  for (let i = 0; i < n; i++) d += `q${-step / 2} ${34} ${-step} 0`;
  d += `C${-w * .34} ${y - h * .3} ${-w * .12} ${y - h * .62} 0 ${y - h}Z`;
  return f.path(d, c) + f.stitch(`M${-w * .4} ${y - 14}q${w * .1} 18 ${w * .2} 2q${w * .1} 18 ${w * .2} 2q${w * .1} 18 ${w * .2} 0q${w * .1} 16 ${w * .2} -4`, c, .7);
};
const treeArt = on => f => {
  let s = f.shade(0, -3, 190, 22) + f.wood(-24, -120, 48, 60, 8, WOODD) + f.path('M-74-76h148l-16 72q-58 12-116 0z', RED) + f.rect(-84, -92, 168, 26, 12, GOLD, 1) +
    f.heart(0, -40, 16, CREAM);
  if (on) s = f.glow(0, -340, 330, '#ffd77a', .42) + s;
  s += tier(f, -112, 390, 200, PINE) + tier(f, -222, 322, 190, PINE2) + tier(f, -334, 252, 180, PINE) + tier(f, -440, 178, 156, PINE2);
  const wires = [[-150, -140, 0, -96, 150, -140], [-118, -244, 0, -198, 120, -244], [-88, -354, 0, -310, 92, -354], [-58, -462, 0, -424, 60, -462]];
  const cols = ['#ffd45c', '#ff7f6e', '#8fd0e6', '#f6a8d0'];
  wires.forEach(([x1, y1, mx, my, x2, y2], w) => {
    s += f.line(`M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`, '#38593f', 3);
    for (let i = 0; i < 7; i++) {
      const t = (i + .5) / 7, x = (1 - t) ** 2 * x1 + 2 * t * (1 - t) * mx + t * t * x2, y = (1 - t) ** 2 * y1 + 2 * t * (1 - t) * my + t * t * y2 + 6, c = cols[(i + w) % 4];
      s += (on ? f.glow(x, y, 26, c, 1) : '') + f.oval(x, y, 6, 8, on ? f.lite(c, .35) : f.mix(c, '#5a6e58', .5), { edge: 1.4 });
    }
  });
  return s;
};
const treeSlots = [[-112, -130], [44, -116], [128, -142], [-44, -184], [70, -228], [-100, -252], [4, -286], [92, -318], [-54, -354], [40, -390], [-24, -446], [30, -486]];

/* ---------- fireplace ---------- */
const flame = (f, x, y, s) => f.at(x, y, f.path('M0 0C-34 0-40-36-18-58q2 16 12 18C-14-66 4-84 8-98C16-70 44-52 34-24Q28 0 0 0z', '#f08a3c') + f.path('M2-2C-18-2-20-26-4-44q4 14 10 10q2-14 8-22c2 20 20 26 14 42q-6 14-26 12z', '#ffd45c', 1.4), { s });
const hearth = on => f => {
  let bricks = '';
  for (let r = 0; r < 8; r++) for (let i = 0; i < 9; i++) {
    const x = -302 + i * 70 - (r % 2) * 35, y = -336 + r * 40;
    bricks += f.flat(f.d.rect(x + 3, y + 3, 64, 34, 8), ['#c47460', '#b8685a', '#cf8069'][(r * 3 + i) % 3]);
  }
  const wall = f.d.rect(-290, -346, 580, 332, 14);
  return f.shade(0, -3, 330, 24) + f.path(wall, '#dba58c') + f.clip(wall, bricks) +
    f.path('M-124-20V-166q0-92 124-92t124 92V-20z', '#4a2f42') + f.flat('M-106-22V-162q0-76 106-76t106 76V-22z', on ? '#7a3f3c' : '#34233a') +
    (on ? f.glow(0, -90, 190, '#ff9a3d', .85) : '') +
    f.line('M-90-44L80-70M-80-70L90-42', on ? '#8d5c3b' : '#7a5038', 30) + f.oval(90, -42, 13, 15, '#d3a173') + f.oval(-90, -44, 13, 15, '#d3a173') +
    (on ? flame(f, -48, -62, .9) + flame(f, 46, -60, .8) + flame(f, 0, -54, 1.25) : f.dot(-20, -52, 6, '#e58b45') + f.dot(24, -54, 5, '#c4453f')) +
    f.rect(-160, -26, 320, 22, 10, '#8f7f8c') +
    f.rect(-312, -392, 624, 46, 18, CREAM, 1) + f.rect(-290, -350, 580, 18, 8, '#ecdcbc') +
    [-255, -175, 175, 255].map(x => f.oval(x, -326, 7, 7, GOLD)).join('');
};

/* ---------- piano ---------- */
const piano = f => {
  let keys = '';
  for (let i = 0; i < 15; i++) keys += f.rect(-150 + i * 20, -176, 19, 34, 4, '#fdfaf4', { edge: 1.4 });
  for (let i = 0; i < 14; i++) if (![2, 6, 9, 13].includes(i)) keys += f.rect(-137 + i * 20, -176, 11, 20, 3, INK, { edge: 1 });
  return f.shade(0, -3, 190, 18) + f.rect(-168, -330, 336, 322, 26, '#8d5c3b', 1) + f.rect(-148, -304, 296, 100, 16, '#a9714a') +
    f.path(f.d.rect(-70, -292, 140, 76, 8), '#fbf6ea') + f.line('M-50-276h100M-50-258h100M-50-240h100', '#b9a890', 3) +
    [[-30, -258], [-4, -270], [22, -248], [42, -264]].map(([x, y]) => f.dot(x, y, 7, INK) + f.line(`M${x + 6} ${y}v-18`, INK, 3)).join('') +
    f.rect(-172, -346, 344, 24, 11, WOOD) + f.rect(-176, -186, 352, 56, 14, WOOD) + keys +
    f.rect(-160, -112, 26, 108, 10, '#a9714a') + f.rect(134, -112, 26, 108, 10, '#a9714a') + f.rect(-110, -106, 220, 74, 12, '#a9714a', 1) +
    f.heart(0, -74, 18, GOLD) + f.oval(-24, -16, 14, 8, GOLD) + f.oval(24, -16, 14, 8, GOLD);
};

/* ---------- seats and tables ---------- */
const armchair = f => {
  const c = '#4f9a95';
  return f.shade(0, -3, 150, 18) + f.wood(-104, -40, 24, 38, 7, WOODD) + f.wood(80, -40, 24, 38, 7, WOODD) +
    f.path('M-100-86q-14-190 20-214q80-36 160 0q34 24 20 214z', c) + f.stitch('M-78-100q-8-160 14-180q64-26 128 0q22 20 14 180', c) +
    f.button(-34, -228, 8, GOLD) + f.button(34, -228, 8, GOLD) + f.button(0, -190, 8, GOLD) +
    f.rect(-118, -122, 236, 92, 24, f.dark(c, .9)) + f.rect(-88, -138, 176, 48, 22, f.lite(c, .14), 1) +
    f.rect(-136, -176, 52, 148, 26, c, 1) + f.rect(84, -176, 52, 148, 26, c, 1);
};
const parlorTable = f => f.shade(0, -3, 150, 16) + f.tube('M0-170V-26', WOODD, 30) + f.path('M-82-4q8-30 82-30t82 30q-40 6-52-8q-30 22-60 0q-12 14-52 8z', WOODD) +
  f.path('M-170-186h340q14 44-4 70q-28 22-56-4q-28 26-56 0q-28 26-54 0q-28 26-56 0q-28 26-56 0q-28 26-54 4q-18-26-4-70z', CREAM) +
  f.line('M-160-150q80 16 160 0t160 0', RED, 8) + f.stitch('M-158-134q80 16 158 0t158 0', CREAM) + f.rect(-176, -204, 352, 24, 12, WOOD);
const nativityTable = f => {
  let fringe = '';
  for (let i = 0; i < 19; i++) fringe += f.oval(-342 + i * 38, -36, 7, 9, GOLD, { edge: 1.2 });
  return f.shade(0, -3, 390, 20) + f.wood(-350, -60, 28, 58, 8, WOODD) + f.wood(322, -60, 28, 58, 8, WOODD) +
    f.path('M-374-148h748q10 60-4 104q-92 14-186 0q-92 14-184 0q-94 14-188 0q-92 14-182 0q-14-44-4-104z', '#48578c') + fringe +
    f.line('M-362-70q180 12 362 0t362 0', GOLD, 6) + [-276, -92, 92, 276].map(x => f.star(x, -106, 17, GOLD)).join('') +
    f.rect(-384, -168, 768, 26, 12, WOOD);
};
const stove = on => f => {
  const c = '#5e6f8c';
  return f.shade(0, -3, 100, 14) + f.tube('M-52-34l-12 30M52-34l12 30', '#4a3f52', 14) + f.tube('M44-196V-276', '#6a5a66', 26) + f.rect(24, -290, 40, 18, 8, '#6a5a66') +
    f.rect(-84, -190, 168, 164, 40, c, 1) + f.rect(-98, -212, 196, 28, 13, '#4a3f52') +
    f.rect(-52, -150, 104, 92, 20, '#3f2a3a') + f.flat(f.d.rect(-40, -138, 80, 68, 12), on ? '#ffb04d' : '#6d4d5c') +
    (on ? f.glow(0, -104, 90, '#ffb04d', .8) + flame(f, 0, -74, .55) : '') + f.line('M-40-118h80M-40-94h80', '#3f2a3a', 6) +
    f.oval(-60, -168, 9, 9, GOLD) + f.heart(60, -168, 12, RED);
};

/* ---------- ornaments ---------- */
const bauble = c => f => loop(f, -66) + f.rect(-11, -70, 22, 13, 5, GOLD) + f.oval(0, -31, 31, 31, c) + f.line('M-30-30q30 14 60 0', GOLD, 7) + f.stitch('M-26-42q26 10 52 0', c) + f.line('M-20-42q3-10 13-13', '#fff', 6, 'opacity=".75"');
const bellOrnament = f => loop(f, -68) + f.path('M0-70q24 2 24 30q0 20 14 28q6 8-6 8h-64q-12 0-6-8q14-8 14-28q0-28 24-30z', GOLD) + f.oval(0, -3, 9, 7, f.dark(GOLD, .8)) +
  f.line('M-24-20h48', CREAM, 6) + f.line('M-14-48q2-10 10-12', '#fff', 5, 'opacity=".75"');
const flakeOrnament = f => loop(f, -76) + f.oval(0, -38, 37, 37, '#a9d8e6', 1) + f.flake(0, -38, 29, '#ffffff') + f.dot(0, -38, 7, '#fdfaf4');
const heartOrnament = f => loop(f, -62) + f.heart(0, -34, 34, '#c8506b') + f.stitch(f.d.heart(0, -34, 24), '#c8506b') + f.button(0, -36, 9, CREAM);
const tinsel = f => {
  const d = 'M-76-52q76 66 152 0';
  let tufts = '';
  for (let i = 0; i <= 12; i++) {
    const t = i / 12, x = -76 + 152 * t, y = -52 + 132 * t * (1 - t);
    tufts += f.lobe(x, y, 13, 11, i % 2 ? '#e9bd57' : '#cbd5da', i * 27);
  }
  return f.line(d, '#b98a3c', 9) + tufts + f.star(-76, -52, 11, RED) + f.star(76, -52, 11, RED);
};
const starTopper = f => f.glow(0, -54, 70, '#ffe28a', .7) + f.path('M-17 0l9-30h16l9 30q-17 7-34 0z', WOOD) + f.star(0, -54, 48, GOLD, { inner: .5 }) + f.stitch(f.d.star(0, -54, 29, 5, .5), GOLD) + f.button(0, -53, 10, CREAM);

/* ---------- stockings ---------- */
const mouse = f => f.at(0, -20, f.oval(-22, -170, 12, 12, '#b9aeb8') + f.oval(14, -170, 12, 12, '#b9aeb8') + f.oval(-22, -170, 6, 6, '#e7a3bd', { edge: 0 }) + f.oval(14, -170, 6, 6, '#e7a3bd', { edge: 0 }) +
  f.oval(-4, -153, 22, 20, '#cbc1ca') + face(f, -4, -157, 19, { mouth: false }) + f.oval(-4, -149, 4, 3, '#e58bb0', { edge: 1 }) + f.line('M-12-147l-13-2M4-147l13-2', INK, 1.4) + f.oval(-4, -141, 9, 7, '#d39a5b', { edge: 1.4 }));
const stockingArt = (c, t, peek = false) => f => {
  const leg = 'M-32-132H28V-60q0 16 12 26q16 20-6 30q-14 8-34 2q-40-8-42-34q0-20 10-26z';
  return (peek ? mouse(f) : '') + f.path(leg, c) + f.clip(leg, f.oval(-42, -28, 26, 30, t) + f.oval(30, -8, 24, 22, t) + f.line('M-40-100h80M-40-76h80', t, 9)) +
    f.stitch('M-20-122V-56q-8 10-8 22q4 16 30 20', c) + f.rect(-40, -154, 76, 30, 13, CREAM, 1) + f.tube('M32-150q14-10 6-4', GOLD, 6) + f.heart(0, -50, 14, t);
};

/* ---------- presents ---------- */
const lidBox = (c, r) => ({
  base: f => f.shade(0, -2, 76, 9) + f.rect(-58, -84, 116, 84, 10, c, 1) + f.rect(-12, -84, 24, 84, 2, r) + f.rect(-66, -104, 132, 28, 9, f.lite(c, .12)) + f.rect(-13, -104, 26, 28, 3, r) + bow(f, 0, -112, .95, r),
  open: f => f.shade(0, -2, 76, 9) + f.at(58, -96, f.rect(-66, -14, 132, 28, 9, f.lite(c, .12)) + f.rect(-13, -14, 26, 28, 3, r) + bow(f, 0, -22, .7, r), { r: 38, s: .82 }) +
    f.rect(-58, -96, 116, 30, 8, f.dark(c, .62)),
});
const boxFront = (c, r) => ({ open: f => f.path('M-56-66l14-14 12 12 14-16 16 14 16-14 12 14 14-12 14 16v10h-112z', CREAM) + f.rect(-58, -66, 116, 66, 10, c, 1) + f.rect(-12, -66, 24, 66, 2, r) + f.heart(-36, -28, 10, CREAM) + f.heart(36, -28, 10, CREAM) });
const hatbox = (() => {
  const c = '#7e9b5b', body = f => f.path('M-56-78h112v66q-56 24-112 0z', c) + f.line('M-30-64v52M0-62v56M30-64v52', CREAM, 9) + f.stitch('M-48-14q48 18 96 0', c);
  return {
    art: {
      base: f => f.shade(0, -2, 70, 10) + body(f) + f.path('M-62-92q62-24 124 0v18q-62 24-124 0z', '#93ad6b') + f.oval(0, -92, 62, 13, f.lite(c, .2)) + bow(f, 0, -106, .85, RED),
      open: f => f.shade(0, -2, 70, 10) + f.at(56, -92, f.path('M-62-4q62-24 124 0v14q-62 24-124 0z', '#93ad6b') + bow(f, 0, -16, .65, RED), { r: 42, s: .82 }) + f.oval(0, -78, 56, 15, f.dark(c, .6)),
    },
    front: { open: f => body(f) + f.line('M-56-77q56 20 112 0', f.lite(c, .3), 7) },
  };
})();
const longBox = (() => {
  const c = '#6fa8b8', body = f => f.rect(-104, -54, 208, 54, 9, c, 1) + [-70, -34, 34, 70].map(x => f.star(x, -27, 11, CREAM)).join('') + f.rect(-9, -54, 18, 54, 2, GOLD);
  return {
    art: {
      base: f => f.shade(0, -2, 122, 9) + body(f) + f.rect(-110, -70, 220, 22, 8, f.lite(c, .15)) + f.rect(-9, -70, 18, 22, 2, GOLD) + bow(f, 0, -78, .85, GOLD),
      open: f => f.shade(0, -2, 122, 9) + f.at(16, -88, f.rect(-108, -11, 216, 22, 8, f.lite(c, .15)) + bow(f, 0, -20, .6, GOLD), { r: -5 }) + f.rect(-104, -64, 208, 24, 7, f.dark(c, .62)),
    },
    front: { open: f => body(f) },
  };
})();
const sackBody = f => f.path('M-52-92q52 20 104 0q30 40 14 76q-8 18-30 18h-72q-22 0-30-18q-16-36 14-76z', RED) + f.stitch('M-52-70q52 18 104 0', RED) + f.line('M-50-92q50 20 100 0', GOLD, 9) + bow(f, -40, -82, .55, GOLD) + f.star(8, -40, 22, CREAM);

/* ---------- wrapping ---------- */
const wrappingPaper = f => f.shade(0, -2, 80, 8) + f.at(-16, -70, f.rect(-64, -17, 128, 34, 15, '#4f7d5c') + f.dots(f.d.rect(-64, -17, 128, 34, 15), CREAM, { gap: 24, r: 3.5 }) + f.oval(64, 0, 10, 17, CREAM) + f.oval(64, 0, 4, 7, WOODD), { r: -12 }) +
  f.at(6, -26, f.rect(-72, -22, 144, 44, 18, RED) + f.stripes(f.d.rect(-72, -22, 144, 44, 18), CREAM, { gap: 28, w: 8, angle: 35 }) + f.oval(72, 0, 12, 22, CREAM) + f.oval(72, 0, 5, 9, WOODD), { r: 3 });
const giftBow = f => bow(f, 0, -34, 1.05, '#e7a3bd') + f.oval(0, -33, 8, 9, GOLD);

/* ---------- lights ---------- */
const holly = (f, x, y, r, c) => f.at(x, y, f.path('M-26 0q6-4 8-13q8 6 14-3q8 9 16 0l14 16q-10 5-14 16q-8-9-16 0q-6-9-14-3q-2-9-8-13z', c, 2.2) + f.line('M-20 0H20', f.lite(c, .3), 2.2), { r });
const wreathLeaves = (f, cx, cy, rx, ry, n, from = 0, to = 6.283) => {
  let s = f.line(`M${cx + rx * Math.cos(from)} ${cy + ry * Math.sin(from)}A${rx} ${ry} 0 0 1 ${cx + rx * Math.cos((from + to) / 2)} ${cy + ry * Math.sin((from + to) / 2)}A${rx} ${ry} 0 0 1 ${cx + rx * Math.cos(to - .001)} ${cy + ry * Math.sin(to - .001)}`, '#3f684b', 22);
  for (let i = 0; i < n; i++) {
    const a = from + (to - from) * (i + .5) / n, turn = Math.atan2(ry * Math.cos(a), -rx * Math.sin(a)) * 57.3;
    s += holly(f, cx + (rx + (i % 2 ? 8 : -8)) * Math.cos(a), cy + (ry + (i % 2 ? 6 : -6)) * Math.sin(a), turn + (i % 2 ? 28 : -28), [PINE, PINE2, '#3f6f4f'][i % 3]);
  }
  return s;
};
const berries = (f, x, y) => f.dot(x, y, 7, RED) + f.dot(x + 11, y + 5, 6, '#d65a50') + f.dot(x + 1, y + 11, 6, '#b03a39') + f.dot(x - 2, y - 2, 2, '#fff');
const doorWreath = f => wreathLeaves(f, 0, -84, 64, 64, 18) + [[-50, -124], [42, -122], [56, -60], [-58, -52]].map(([x, y]) => berries(f, x, y)).join('') + bow(f, 0, -26, 1.1, RED);
const adventRing = f => f.shade(0, -2, 130, 12) + wreathLeaves(f, 0, -30, 100, 16, 9, 3.141, 6.283);
const adventFront = f => wreathLeaves(f, 0, -30, 100, 16, 11, 0, 3.141) + [[-78, -28], [-12, -14], [62, -24]].map(([x, y]) => berries(f, x, y)).join('') + bow(f, 30, -16, .5, '#8a6fa8');
const candleArt = (c, h, extra) => on => f => (on ? f.glow(0, -h - 24, 48, '#ffd77a', .95) : '') + f.rect(-13, -h, 26, h, 8, c) + f.line(`M-6-10V${-h + 10}`, '#fff', 4, 'opacity=".4"') +
  f.line(`M0 ${-h}v-9`, INK, 3.5) + (on ? f.path(`M0 ${-h - 42}q17 20 9 29q-9 9-18 0q-8-9 9-29z`, '#ffd45c', 1.6) + f.oval(0, -h - 18, 4, 7, '#fff6d2', { edge: 0 }) : '') + (extra ? extra(f) : '');
const candle = candleArt('#8a6fa8', 82);
const christCandle = candleArt('#fbf6ea', 108, f => f.line('M0-84v42M-13-70h26', GOLD, 8) + f.line('M-13-18h26', GOLD, 5));
const lantern = on => f => (on ? f.glow(0, -70, 110, '#ffd77a', .85) : '') + f.shade(0, -2, 52, 8) + f.tube('M-20-128q20-36 40 0', '#4f7d5c', 8) + f.path('M-44-112l44-24 44 24z', RED) +
  f.rect(-36, -112, 72, 98, 8, on ? '#ffe29a' : '#cfe0e2') + f.line('M0-112v98M-36-66h72', RED, 6) + (on ? f.path('M0-58q10 14 6 20q-6 8-12 0q-4-6 6-20z', '#f08a3c', 1) : '') + f.rect(-45, -18, 90, 18, 8, RED);

export default [
  item('christmas_tree', 'Christmas tree', [400, 600], { base: treeArt(false), on: treeArt(true) }, ['furniture', 'plant', 'decoration', 'tree', 'light'],
    { fixed: true, container: { slots: treeSlots, accepts: ['ornament'] }, surface: [[-45, 45, -560]], toggle: { on: 'on', light: [0, -320, 420, '#ffd27a'] }, tap: { sound: 'sparkle', effect: 'sparkle' } }),
  item('parlor_fireplace', 'Fireplace', [624, 392], { base: hearth(false), on: hearth(true) }, ['furniture', 'hot', 'light'],
    { fixed: true, surface: [[-295, 295, -390]], container: { slots: [[-255, -176], [-175, -176], [175, -176], [255, -176]], accepts: ['stocking'] }, toggle: { on: 'on', light: [0, -100, 480, '#ff9a3d'] }, emits: 'warm', tap: { sound: 'crackle' } }),
  item('parlor_piano', 'Piano', [352, 348], piano, ['furniture', 'music'], { fixed: true, surface: [[-166, 166, -344]] }),
  item('parlor_armchair', 'Armchair', [272, 304], armchair, ['furniture', 'soft'], { fixed: true, seat: [{ x: 0, y: -126, pose: 'sit' }] }),
  item('parlor_table', 'Round table', [352, 204], parlorTable, ['furniture'], { fixed: true, surface: [[-168, 168, -202]] }),
  item('nativity_table', 'Nativity table', [768, 168], nativityTable, ['furniture'], { fixed: true, surface: [[-376, 376, -166]] }),
  item('parlor_stove', 'Little stove', [200, 292], { base: stove(false), on: stove(true) }, ['furniture', 'cooking', 'hot'],
    { fixed: true, surface: [[-80, 80, -210]], cook: 'bake', toggle: { on: 'on', light: [0, -100, 220, '#ffb04d'] }, emits: 'warm', tap: { sound: 'click' } }),
  item('door_wreath', 'Wreath', [180, 176], { base: doorWreath, robin: f => doorWreath(f) + f.oval(6, -84, 33, 30, '#8a5a44') + f.oval(6, -74, 22, 19, '#e0684a') + f.oval(-22, -84, 13, 18, '#73482f') +
    face(f, 8, -92, 20, { mouth: false }) + f.path('M2-86l6 10 7-10q-7-5-13 0z', GOLD, 1.2) + f.line('M24-112q4-10 12-10', '#8a5a44', 5) }, ['decoration', 'wall', 'plant'], { tap: { sound: 'rustle' } }),

  item('christmas_bauble', 'Bauble', [66, 80], bauble(RED), ['ornament', 'decoration', 'round'], { ...light, tap: { sound: 'glass' } }),
  item('bauble_blue', 'Blue bauble', [66, 80], bauble('#5f8fb8'), ['ornament', 'decoration', 'round'], { ...light, tap: { sound: 'glass' } }),
  item('bauble_gold', 'Gold bauble', [66, 80], bauble('#e8ae4a'), ['ornament', 'decoration', 'round'], { ...light, tap: { sound: 'glass' } }),
  item('bell_ornament', 'Little bell', [66, 82], bellOrnament, ['ornament', 'decoration', 'music'], { ...light, wear: 'hand', tap: { sound: 'jingle', effect: 'notes' } }),
  item('snowflake_ornament', 'Snowflake', [78, 90], flakeOrnament, ['ornament', 'decoration', 'frozen'], { ...light, tap: { sound: 'chime', effect: 'sparkle' } }),
  item('heart_ornament', 'Felt heart', [72, 76], heartOrnament, ['ornament', 'decoration', 'soft'], { ...light, tap: { sound: 'pop', effect: 'hearts' } }),
  item('tinsel_garland', 'Tinsel', [172, 68], tinsel, ['ornament', 'decoration', 'soft'], { ...light, wear: 'neck', tap: { sound: 'rustle', effect: 'sparkle' } }),
  item('tree_star', 'Tree star', [96, 108], starTopper, ['topper', 'decoration', 'light'], { ...light, wear: 'hand', tap: { sound: 'chime', effect: 'sparkle' } }),

  item('christmas_stocking', 'Red stocking', [84, 154], { base: stockingArt(RED, PINE), mouse: stockingArt(RED, PINE, true) }, ['stocking', 'hanging', 'fabric', 'soft', 'container'],
    { container: { slots: [[-2, -112]], accepts: ['toy', 'food', 'sweet', 'gift', 'ornament', 'cookie', 'marshmallow'] }, ...light }, { layers: { front: (f, state) => stockingArt(RED, PINE, state === 'mouse')(f) } }),
  item('stocking_green', 'Green stocking', [84, 154], { base: stockingArt(PINE2, RED), mouse: stockingArt(PINE2, RED, true) }, ['stocking', 'hanging', 'fabric', 'soft', 'container'],
    { container: { slots: [[-2, -112]], accepts: ['toy', 'food', 'sweet', 'gift', 'ornament', 'cookie', 'marshmallow'] }, ...light }, { layers: { front: (f, state) => stockingArt(PINE2, RED, state === 'mouse')(f) } }),

  item('present_box', 'Present', [134, 134], lidBox('#c8506b', GOLD), ['gift', 'container', 'decoration'],
    { container: { slots: [[0, -44]], accepts: ['toy', 'food', 'sweet', 'gift', 'ornament', 'book', 'clothing', 'fabric'], opens: true }, tap: { sound: 'unwrap', effect: 'confetti' } }, { layers: { front: boxFront('#c8506b', GOLD) } }),
  item('present_hatbox', 'Round present', [128, 126], hatbox.art, ['gift', 'container', 'decoration', 'round'],
    { container: { slots: [[0, -40]], accepts: ['toy', 'food', 'sweet', 'gift', 'ornament', 'book', 'clothing', 'fabric'], opens: true }, tap: { sound: 'unwrap', effect: 'confetti' } }, { layers: { front: hatbox.front } }),
  item('present_long', 'Long present', [224, 98], longBox.art, ['gift', 'container', 'decoration'],
    { container: { slots: [[0, -30]], accepts: ['toy', 'food', 'sweet', 'gift', 'ornament', 'book'], opens: true }, tap: { sound: 'unwrap', effect: 'confetti' } }, { layers: { front: longBox.front } }),
  item('gift_sack', 'Gift sack', [150, 108], f => f.shade(0, -2, 84, 10) + f.oval(0, -92, 52, 12, f.dark(RED, .65)) + sackBody(f), ['gift', 'container', 'fabric', 'soft'],
    { container: { slots: [[-24, -62], [24, -62], [0, -74]], accepts: ['toy', 'food', 'sweet', 'gift', 'ornament', 'book', 'clothing', 'fabric'] }, tap: { sound: 'rustle' } }, { layers: { front: f => sackBody(f) } }),

  item('wrapping_paper', 'Wrapping paper', [176, 96], wrappingPaper, ['wrapping', 'paper'], { wear: 'hand', tap: { sound: 'paper' } }),
  item('gift_bow', 'Gift bow', [96, 76], giftBow, ['bow', 'wrapping', 'decoration', 'wearable'], { wear: 'hat', ...light, tap: { sound: 'rustle', effect: 'sparkle' } }),

  item('advent_wreath', 'Advent wreath', [252, 66], adventRing, ['decoration', 'plant', 'container'],
    { container: { slots: [[-78, -34], [-38, -42], [0, -46], [38, -42], [78, -34]], accepts: ['candle'] }, tap: { sound: 'rustle' } }, { layers: { front: adventFront } }),
  item('advent_candle', 'Advent candle', [44, 130], { base: candle(false), on: candle(true) }, ['candle', 'light'], { toggle: { on: 'on', light: [0, -106, 120, '#ffd27a'] }, ...light }),
  item('advent_candle_rose', 'Pink candle', [44, 130], { base: candleArt('#e58bb0', 82)(false), on: candleArt('#e58bb0', 82)(true) }, ['candle', 'light'], { toggle: { on: 'on', light: [0, -106, 120, '#ffd27a'] }, ...light }),
  item('christ_candle', 'White candle', [44, 156], { base: christCandle(false), on: christCandle(true) }, ['candle', 'light'], { toggle: { on: 'on', light: [0, -132, 150, '#ffd27a'] }, ...light }),
  item('parlor_lantern', 'Lantern', [96, 156], { base: lantern(false), on: lantern(true) }, ['light', 'decoration'], { toggle: { on: 'on', light: [0, -70, 220, '#ffd27a'] }, wear: 'hand' }),
];
