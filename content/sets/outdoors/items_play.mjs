// Playground, picnic and camping things.
import { C, face, leaf, flower, canopy, item, light, food } from './draw.mjs';

/* ---------- playground ---------- */
const swing = f => f.shade(-150, -4, 56, 10) + f.shade(150, -4, 56, 10) + f.shade(0, -4, 80, 10) +
  f.tube('M-192-4L-150-470M-110-4L-150-470M192-4L150-470M110-4L150-470', C.blue, 17) + f.tube('M-176-482H176', C.berry, 24) +
  f.button(-150, -482, 12, C.honey) + f.button(150, -482, 12, C.honey) + f.yarn('M-58-470V-150', C.woodL, 8) + f.yarn('M58-470V-150', C.woodL, 8) +
  f.wood(-78, -156, 156, 24, 10, C.wood) + f.stitch('M-66-144h132', C.wood);
const slide = f => f.shade(-130, -4, 90, 12) + f.shade(160, -4, 90, 12) + f.tube('M-206-4L-166-270M-124-4L-116-270', C.berry, 13) +
  [-52, -100, -148, -196].map(y => f.tube(`M${-199 - y * .15} ${y}H${-123 - y * .03}`, C.honey, 9)).join('') +
  f.tube('M-176-270v-74q34-22 74 0v74', C.berry, 11) + f.tube('M-90-250V-8M20-150V-8', C.plum, 12) +
  f.path('M-112-270h30q40 0 70 62q50 130 150 150l76 6q18 4 16 24q-2 18-24 18h-84q-100-6-164-138q-24-58-54-62h-16z', C.honey) +
  f.line('M-90-256q44 8 72 70q52 122 144 144l80 8', f.lite(C.honey, .55), 9) + f.stitch('M-104-236q36 0 60 56q62 144 164 158h70', C.honey) +
  f.rect(-180, -276, 98, 26, 10, C.wood);
const sandBack = f => f.shade(0, -5, 220, 18) + f.path('M-196-66h392l18 26h-428z', C.woodD) + f.oval(0, -40, 190, 24, C.sand) + f.path('M-176-36q20-30 62-26q34-24 76-4q50-18 90 2q60-12 100 28z', C.sand, 2) +
  f.oval(-70, -44, 44, 10, f.lite(C.sand, .3), { edge: 0 }) + [[-120, -38], [-20, -30], [30, -46], [96, -34], [140, -44]].map(([x, y]) => f.dot(x, y, 3, '#c9a86b')).join('') +
  f.heart(64, -40, 9, '#dcbb7c');
const sandRim = f => f.wood(-218, -36, 436, 36, 10, C.wood) + f.oval(-204, -40, 24, 13, C.berry) + f.oval(204, -40, 24, 13, C.berry) + f.stitch('M-176-18h352', C.wood);
const sandbox = f => sandBack(f) + sandRim(f);
const seesaw = f => f.shade(0, -4, 90, 13) + f.shade(-190, -4, 40, 8) + f.shade(190, -4, 40, 8) + f.path('M-46-2L-12-88h24l34 86z', C.berry) +
  f.wood(-234, -108, 468, 26, 12, C.honey) + f.button(0, -95, 11, C.plum) +
  [-1, 1].map(s => f.tube(`M${s * 148}-104v-44M${s * 130}-148h36`, C.blue, 9) + f.rect(s * 195 - 30, -122, 60, 16, 8, C.moss, 1)).join('');

const pail = f => f.shade(0, -3, 38, 6) + f.tube('M-30-58q30-46 60 0', C.honey, 7) + f.path('M-36-60h72l-9 54q-2 6-9 6h-36q-7 0-9-6z', C.berry) +
  f.oval(0, -60, 36, 9, f.dark(C.berry, .82)) + f.path('M-30-60q14-22 32-14q18-6 28 14q-30 8-60 0z', C.sand) + f.star(0, -28, 14, C.cream);
const spade = f => f.shade(0, -3, 54, 6) + f.path('M-62-26q30-14 44 4v18q-16 8-44-2q-6-10 0-20z', C.teal) + f.line('M-52-20q14-6 26 0', f.lite(C.teal, .5), 4) +
  f.tube('M-18-14h60', C.honey, 11) + f.tube('M42-26v24M42-26q22 0 22 12t-22 12', C.honey, 9);
const castle = f => f.shade(0, -3, 96, 11) + f.path('M-88-2v-56h16v-14h16v14h14v-14h14v14h56v-14h14v14h14v-14h16v14h16v56z', C.sand) +
  f.path('M-34-58v-44h13v-13h13v13h16v-13h13v13h13v44z', C.sand) + f.path('M-16-2v-26q16-22 32 0v26z', '#c29a5f') +
  [-60, 60].map(x => f.oval(x, -30, 8, 10, '#c29a5f')).join('') + f.line('M0-115v-36', C.woodD, 5) + f.path('M2-152l36 11-36 13z', C.berry) +
  f.heart(0, -76, 10, C.pink) + f.stitch('M-76-46h152', C.sand);

/* ---------- kites and toys that move ---------- */
const bow = (f, x, y, c) => f.path(`M${x} ${y}l-16-10v20zM${x} ${y}l16-10v20z`, c, 1.6) + f.dot(x, y, 4, C.cream);
const kite = f => f.line('M0-150q-34 40-2 78q24 30 0 70', C.woodD, 3) + bow(f, -16, -106, C.honey) + bow(f, 8, -66, C.blue) + bow(f, 6, -24, C.moss) +
  f.path('M0-330l88 82-88 100-88-100z', C.berry) + f.path('M0-330l88 82H0zM0-248v100l-88-100z', C.honey) + f.line('M0-326v174M-84-248h168', C.woodD, 5) +
  face(f, 0, -262, 1.25, { gap: 22 }) + f.stitch('M0-316l74 70-74 84-74-84z', C.berry);
const fishKite = f => f.line('M-96-96q30 60 90 92q30 20 66-4', C.woodD, 3) + bow(f, -62, -44, C.berry) + bow(f, -24, -10, C.honey) + bow(f, 24, -4, C.lilac) + f.path('M54-104l78-48q-20 46 0 92z', C.orange) + f.path('M-110-104q14-64 100-56q62 8 84 56q-22 48-84 56q-86 8-100-56z', C.teal) +
  [[-10, C.honey], [24, C.cream]].map(([x, c]) => f.tube(`M${x}-150q22 46 0 92`, c, 13)).join('') + face(f, -68, -112, 1.1, { gap: 14 }) +
  f.path('M-24-156q16-32 46-24q-6 22-20 28z', C.orange) + f.stitch('M-92-92q20 30 70 32', C.teal);
const pinwheel = f => { let s = ''; [C.berry, C.honey, C.blue, C.moss].forEach((c, i) => { s += f.at(0, -150, f.path('M0 0q-4-52 34-52q14 30-34 52z', c), { r: i * 90 + 20 }); });
  return f.shade(0, -3, 24, 5) + f.tube('M0-4V-150', C.wood, 9) + s + f.button(0, -150, 11, C.cream); };
const rope = f => f.shade(0, -3, 70, 8) + f.yarn('M-52-12q-10-30 40-32q56-4 58 16q0 20-50 18q-44-2-32-18q16-16 62-4q34 8 40 16', C.lilac, 9) +
  [[-52, -12, C.honey], [66, -14, C.teal]].map(([x, y, c]) => f.rect(x - 13, y - 8, 30, 17, 8, c, 1)).join('');
const bike = f => f.shade(0, -4, 130, 12) + [-82, 82].map(x => f.oval(x, -56, 54, 54, C.plum) + f.oval(x, -56, 40, 40, C.cream) +
  f.line(`M${x - 40}-56h80M${x}-96v80M${x - 28}-84l56 56M${x + 28}-84l-56 56`, C.grey, 3) + f.oval(x, -56, 10, 10, C.honey)).join('') +
  f.tube('M-82-56L-30-124H50L0-56ZM-30-124L0-56M50-124L82-56M50-124L42-160', C.berry, 11) + f.tube('M22-166q20 10 42 0', C.woodD, 9) +
  f.tube('M-30-124v-14', C.berry, 9) + f.rect(-56, -150, 48, 18, 9, C.woodD) + f.oval(0, -56, 14, 14, C.honey) + f.wood(52, -156, 56, 40, 8, C.woodL) + flower(f, 72, -160, 15, C.pink) + flower(f, 94, -158, 13, C.honey);
const wagonBody = f => f.path('M-104-102h208l-12 58q-2 8-12 8h-160q-10 0-12-8z', C.red) + f.rect(-112, -112, 224, 18, 9, C.honey) + f.stitch('M-86-84h172l-6 32h-160z', C.red) +
  f.star(0, -68, 16, C.cream) + [-66, 66].map(x => f.oval(x, -28, 28, 28, C.plum) + f.oval(x, -28, 12, 12, C.silver)).join('');
const wagon = f => f.shade(0, -4, 120, 12) + f.tube('M-98-60l-52-52M-160-118l18-6', C.woodD, 9) + wagonBody(f);

/* ---------- picnic ---------- */
const blanket = f => f.path('M-160-54h320l30 52h-380z', C.berry) + f.clip('M-160-54h320l30 52h-380z', [-150, -90, -30, 30, 90, 150].map(x => f.flat(`M${x * .9 - 14} -54h28l${x * .1 + 5} 54h-28z`, C.cream, 'opacity=".55"')).join('') +
  f.flat(f.d.rect(-200, -40, 400, 12), C.cream, 'opacity=".5"') + f.flat(f.d.rect(-200, -17, 400, 13), C.cream, 'opacity=".5"')) + f.stitch('M-156-49h312l25 42h-362z', C.berry);
const lid = (f, open) => open
  ? f.at(-62, -74, f.path('M0 0l-24-42q-2-8 8-12l40-12q10 0 12 8l12 40z', C.woodL) + f.line('M-12-36l40-12', C.woodD, 4)) +
    f.at(62, -74, f.path('M0 0l24-42q2-8-8-12l-40-12q-10 0-12 8l-12 40z', C.woodL) + f.line('M12-36l-40-12', C.woodD, 4))
  : f.path('M-64-70q4-24 64-24t64 24z', C.woodL) + f.line('M0-94v24', C.woodD, 4);
const weave = (f, d) => f.path(d, C.wood) + f.clip(d, [-58, -42, -26, -10].map((y, i) => f.line(`M${-70 + (i % 2) * 8} ${y}h140`, f.lite(C.wood, .35), 8, 'stroke-dasharray="14 10"')).join(''));
const basket = open => f => f.shade(0, -3, 76, 10) + f.tube('M-44-76q44-78 88 0', C.woodD, 11) +
  (open ? lid(f, true) + f.oval(0, -72, 62, 14, f.dark(C.wood, .7)) + f.oval(-28, -80, 18, 17, C.red) + f.oval(22, -82, 22, 16, '#dca25e') + leaf(f, -24, -94, 40, C.moss, .4) + weave(f, 'M-64-72q64 24 128 0l-10 66q-2 6-10 6h-88q-8 0-10-6z') : weave(f, 'M-64-72h128l-10 66q-2 6-10 6h-88q-8 0-10-6z') + lid(f, false)) +
  f.path('M-66-72q66 22 132 0l-2 14q-64 22-128 0z', C.cream, 2) + f.heart(0, -36, 15, C.berry);
const basketFront = f => weave(f, 'M-64-72q64 24 128 0l-10 66q-2 6-10 6h-88q-8 0-10-6z') + f.path('M-66-72q66 22 132 0l-2 14q-64 22-128 0z', C.cream, 2) + f.heart(0, -36, 15, C.berry);
const sandwich = f => f.shade(0, -3, 56, 7) + f.path('M-56-6L-4-68q4-4 8 0l52 62q2 6-6 6h-100q-8 0-6-6z', C.woodL) + f.path('M-44-6L0-58l44 52z', C.cream) +
  f.path('M-52-20q8 10 18 0q10 10 20 0q10 10 20 0q10 10 20 0q8 8 24 2l-4 10h-96z', C.leaf, 1.6) + f.tube('M-40-12h80', C.red, 7) + f.tube('M-46-4h92', C.woodL, 6) +
  f.line('M-24-30l22-26', '#ffffff', 4);
const lemonade = f => f.shade(0, -3, 46, 8) + f.tube('M30-84q36-6 32 24q-4 26-32 26', C.silver, 9) + f.glass('M-38-108h66q8 6 14-2l-8 24q6 50-4 80q-2 6-10 6h-46q-8 0-10-6q-12-52-2-102z', { tint: '#cfe8ee', opacity: .4 }) +
  f.path('M-37-78h66q4 40-4 68q-2 6-8 6h-42q-6 0-8-6q-8-32-4-68z', '#f6d860', 0) + f.oval(-12, -52, 18, 18, C.yellow) + f.oval(-12, -52, 12, 12, '#fdf0a8') +
  f.line('M-12-64v24M-24-52h24M-20-60l16 16M-4-60l-16 16', C.yellow, 2.4) + f.line('M-28-96q-4 40 2 70', '#ffffff', 6, 'opacity=".8"') + f.line('M10-106l18-30', C.berry, 7);
const glass = f => f.shade(0, -3, 28, 6) + f.path('M-22-58h44l-6 52q-1 6-7 6h-18q-6 0-7-6z', '#f6d860', 0) + f.glass('M-26-72h52l-8 66q-1 6-8 6h-20q-7 0-8-6z', { tint: '#cfe8ee', opacity: .25 }) +
  f.line('M4-60l16-34', C.berry, 7) + f.oval(-20, -72, 13, 13, C.yellow) + f.oval(-20, -72, 8, 8, '#fdf0a8');
const melon = f => f.shade(0, -3, 56, 7) + f.path('M-62-60q62 24 124 0q-10 58-62 60q-52-2-62-60z', C.moss) + f.path('M-54-60q54 20 108 0q-10 48-54 50q-44-2-54-50z', C.cream, 0) +
  f.path('M-46-60q46 16 92 0q-10 38-46 40q-36-2-46-40z', C.rose, 0) + [[-22, -40], [0, -32], [22, -40], [-8, -46], [12, -46]].map(([x, y]) => f.oval(x, y, 3, 4.6, C.ink, { edge: 0 })).join('');
const pie = f => f.shade(0, -3, 66, 8) + f.path('M-64-30h128l-16 26q-4 4-10 4h-76q-6 0-10-4z', C.silver) + f.path('M-62-30q4-38 62-38t62 38z', C.woodL) +
  f.path('M-68-30q8-12 17-3q9-12 17-2q9-12 17-2q9-12 17-2q9-12 17-2q9-12 17-2q9-11 16 1q2 10-10 10h-116q-12 0-9 2z', '#e0b074') +
  f.line('M-34-44l20-16M-6-42l22-20M24-42l18-15M-34-58l16 14M-4-64l22 18M24-58l18 14', '#b03a57', 7) + f.oval(0, -68, 10, 9, C.red);

/* ---------- places to rest ---------- */
const bench = f => f.shade(0, -4, 176, 14) + f.tube('M-142-4v-92M142-4v-92M-142-96v-108M142-96v-108', C.plum, 14) +
  [-204, -162].map(y => f.wood(-160, y, 320, 32, 14, C.wood)).join('') + f.wood(-172, -106, 344, 30, 12, C.woodL) +
  f.tube('M-168-138h34q14 6 8 34M168-138h-34q-14 6-8 34', C.plum, 11) + f.heart(0, -188, 13, C.cream) + f.stitch('M-150-91h300', C.woodL);
const log = f => f.shade(0, -4, 130, 13) + f.rect(-118, -72, 228, 70, 30, C.woodD) + f.line('M-88-54q40-8 70 0M-30-24q40 8 90-2M10-50h40', f.dark(C.woodD, .72), 4) +
  f.oval(104, -37, 26, 35, C.woodL) + f.line('M104-52q14 4 12 18q-4 14-16 10q-10-6-4-16q6-8 12 0', C.wood, 4) + leaf(f, -70, -68, -30, C.moss, .7) + leaf(f, -54, -68, 30, C.leaf, .6);

/* ---------- camping ---------- */
const tentBack = f => f.shade(0, -6, 230, 20) + f.path('M-206 0L-22-290q22-22 44 0L206 0z', C.teal) + f.line('M0-296v-26', C.woodD, 7) + f.path('M2-324l44 12-44 16z', C.honey);
const tentSides = f => f.tube('M-206-4L-12-300', C.cream, 9) + f.tube('M206-4L12-300', C.cream, 9) + f.tube('M-206-6l-28 6M206-6l28 6', C.woodD, 7) +
  f.star(-130, -46, 16, C.honey) + f.heart(132, -46, 15, C.pink) + f.stitch('M-180-16L-6-286', C.teal) + f.stitch('M180-16L6-286', C.teal);
const tent = open => f => tentBack(f) + (open
  ? f.path('M-112 0L0-236L112 0z', f.dark(C.navy, .85)) + f.glow(0, -90, 90, '#ffd77a', .35) + f.path('M-90-2q10-30 90-30t90 30z', C.berry) + f.oval(-46, -30, 30, 14, C.cream) +
    f.path('M-112 0L0-236q-40 110-60 130q-20 30-62 106z', f.lite(C.teal, .2)) + f.path('M112 0L0-236q40 110 60 130q20 30 62 106z', f.lite(C.teal, .2)) + f.button(-62, -98, 9, C.honey) + f.button(62, -98, 9, C.honey)
  : f.path('M-112 0L0-236L112 0z', f.lite(C.teal, .2)) + f.line('M0-230V-4', C.cream, 6) + [-180, -130, -80, -34].map(y => f.button(0, y, 9, C.honey)).join('') + f.stitch('M-96-10L-6-204M96-10L6-204', C.teal)) + tentSides(f);
const bag = f => f.shade(0, -3, 180, 12) + f.rect(-172, -52, 344, 50, 24, C.lilac, 1) + f.rect(-164, -74, 92, 34, 17, C.cream, 1) +
  f.path('M-64-52q14 24 0 48h210q28-24 0-48z', C.navy) + f.stitch('M-48-28h180', C.navy) + [[-20, -38], [40, -20], [100, -36]].map(([x, y]) => f.star(x, y, 11, C.honey)).join('');
const lantern = lit => f => (lit ? f.glow(0, -60, 90, '#ffd77a', .9) : '') + f.shade(0, -3, 42, 8) + f.tube('M-24-116q24-44 48 0', C.plum, 7) +
  f.rect(-36, -122, 72, 18, 8, C.red) + f.glass('M-30-106h60q14 40 0 80h-60q-14-40 0-80z', { tint: lit ? '#ffe9a8' : '#cfe3ea', opacity: lit ? .7 : .35 }) +
  (lit ? f.path('M0-90q20 24 0 42q-20-18 0-42z', '#ffcf4f') + f.path('M0-72q9 12 0 22q-9-10 0-22z', '#fff3c0', 0) : f.path('M-6-50h12v-22h-12z', C.cream)) +
  f.line('M-12-102v72M12-102v72', C.red, 4) + f.rect(-40, -28, 80, 26, 10, C.red, 1);
const torch = lit => f => f.shade(0, -3, 56, 6) + (lit ? f.flat('M46-44L150-80v92L46-8z', f.gradient('beam', [[0, '#fff3c0', .85], [1, '#fff3c0', 0]], 1, 0)) : '') +
  f.rect(-60, -38, 82, 30, 12, C.blue, 1) + f.path('M18-40l30-8v50l-30-8z', C.honey) + f.oval(48, -23, 8, 25, lit ? '#fff6c8' : C.silver) + f.rect(-34, -46, 22, 11, 5, C.berry) + f.star(-6, -23, 9, C.cream);
const logs = f => [[-20, -22, 14], [20, -22, -14], [0, -18, 0]].map(([x, y, r]) => f.at(x, y, f.rect(-56, -11, 112, 22, 11, C.woodD) + f.oval(52, 0, 9, 11, C.woodL), { r })).join('');
const stones = f => [-72, -44, -14, 18, 48, 74].map((x, i) => f.oval(x, -10 - (i % 2) * 3, 19, 12, i % 2 ? C.grey : '#a79fae')).join('');
const fire = lit => f => (lit ? f.glow(0, -70, 120, '#ffb860', .85) : '') + f.shade(0, -4, 108, 14) + logs(f) +
  (lit ? f.path('M-50-28q-18-36 10-58q0 22 14 24q-6-42 30-78q-4 32 22 48q8-12 6-28q38 36 20 76q-6 18-26 20z', C.orange) +
    f.path('M-28-26q-10-24 8-40q4 14 14 14q-2-28 18-46q2 24 18 36q16 22-4 36z', C.yellow, 1.6) + f.path('M-10-26q-6-14 10-30q16 16 10 30z', '#fff3b0', 0) + face(f, 0, -44, .7) : '') +
  stones(f);
const mallow = (f, x, y, c, k = 1) => f.at(x, y, f.rect(-20, -34, 40, 34, 13, c) + f.line('M-11-27q10-4 18 0', '#ffffff', 4), { s: k });
const stick = f => f.shade(0, -3, 70, 5) + f.tube('M-72-8L68-26M20-20l18-16', C.wood, 9) + leaf(f, 40, -34, 50, C.moss, .45);
const bagOfMallows = f => f.shade(0, -3, 46, 7) + f.path('M-38-72q-6 40-4 66q2 6 10 6h64q8 0 10-6q2-26-4-66l8-22q-16 10-26-2q-10 14-22 0q-10 12-20 0q-10 10-16 24z', C.blue) +
  f.rect(-28, -64, 56, 46, 12, C.cream, 1) + mallow(f, -11, -27, C.white, .66) + mallow(f, 13, -23, C.pink, .66);
const mallowStick = c => f => f.shade(0, -3, 70, 5) + f.tube('M-74-10L44-30', C.wood, 8) + mallow(f, 52, -16, c, 1.15) + face(f, 52, -36, .6, { gap: 8 });

/* ---------- the treehouse ---------- */
const houseBack = lit => f => f.shade(0, -6, 210, 22) + canopy(f, [[-170, -520, 96], [170, -530, 94], [0, -640, 100], [-110, -620, 84], [118, -624, 86]], C.moss) +
  f.path('M-92 0q28-30 26-100v-240h112v230q0 80 34 110q-36-12-52 0q-30-14-58 0q-30-14-62 0z', C.woodD) + f.line('M-40-30q10-90 0-210M10-20v-120', f.dark(C.woodD, .75), 6) +
  f.tube('M-60-190L-186-296M40-190L140-296', C.woodD, 18) +
  f.wood(-190, -548, 300, 236, 12, C.woodL, { vertical: true }) + f.path('M-226-536L-40-676l188 140q-8 22-26 12l-162-118-162 118q-18 10-24-12z', C.berry) +
  f.path('M-196-540L-40-656l156 116z', C.berry, 0) + [-590, -555].map(y => f.line(`M${-40 - (y + 656) * 1.25} ${y}H${-40 + (y + 656) * 1.25}`, f.lite(C.berry, .3), 5, 'stroke-dasharray="22 8"')).join('') +
  f.path('M-156-312v-124q40-52 80 0v124z', C.plum) + f.button(-90, -374, 8, C.honey) +
  (lit ? f.glow(30, -450, 100, '#ffd77a', .8) : '') + f.oval(30, -450, 48, 48, C.blue) + f.oval(30, -450, 36, 36, lit ? '#ffe9a8' : '#cfe8ee') + f.line('M30-486v72M-6-450h72', C.blue, 8) +
  f.heart(-40, -590, 18, C.cream) + f.wood(-222, -322, 400, 34, 12, C.wood) +
  f.tube('M150-10L150-300M212-10L212-300', C.wood, 12) + [-50, -100, -150, -200, -250].map(y => f.tube(`M150 ${y}h62`, C.woodL, 10)).join('');
const rail = f => [-212, -152, -92, -32, 28, 88].map(x => f.rect(x, -360, 14, 46, 6, C.woodD)).join('') + f.rect(-226, -372, 338, 18, 9, C.wood) + f.wood(-222, -322, 400, 34, 12, C.wood) +
  [[-200, -296], [-120, -292], [0, -296], [100, -292]].map(([x, y], i) => leaf(f, x, y, 150 + i * 20, C.leaf, .7)).join('');
const treehouse = lit => f => houseBack(lit)(f) + rail(f);

export default [
  item('od_swing', 'Swing', [400, 496], swing, ['furniture'], { fixed: true, seat: [{ x: 0, y: -150, pose: 'sit' }], tap: { sound: 'whoosh' } }),
  item('od_slide', 'Slide', [464, 362], slide, ['furniture'], { fixed: true, seat: [{ x: -130, y: -270, pose: 'sit' }, { x: 160, y: -56, pose: 'sit' }], tap: { sound: 'whoosh' } }),
  item('od_sandbox', 'Sandbox', [460, 80], sandbox, ['furniture', 'sand'], { fixed: true, seat: [{ x: -110, y: -38, pose: 'sit' }, { x: 110, y: -38, pose: 'sit' }], surface: [[-180, 180, -36]], tap: { sound: 'rustle' } }, { layers: { front: sandRim } }),
  item('od_seesaw', 'Seesaw', [468, 156], seesaw, ['furniture'], { fixed: true, seat: [{ x: -195, y: -116, pose: 'sit' }, { x: 195, y: -116, pose: 'sit' }], tap: { sound: 'boing' } }),
  item('od_sand_pail', 'Sand pail', [76, 92], pail, ['toy', 'sand', 'container'], { wear: 'hand', weight: 'light' }),
  item('od_sand_spade', 'Sand spade', [132, 40], spade, ['toy', 'sand', 'tool'], { wear: 'hand', weight: 'light' }),
  item('od_sandcastle', 'Sandcastle', [180, 154], castle, ['toy', 'decoration'], { tap: { sound: 'rustle', effect: 'sparkle' } }),
  item('od_kite', 'Kite', [178, 332], kite, ['toy', 'hanging'], { wear: 'hand', weight: 'light', tap: { sound: 'whoosh' } }),
  item('od_fish_kite', 'Fish kite', [244, 180], fishKite, ['toy', 'hanging'], { wear: 'hand', weight: 'light', tap: { sound: 'whoosh' } }),
  item('od_pinwheel', 'Pinwheel', [128, 206], pinwheel, ['toy'], { wear: 'hand', weight: 'light', tap: { sound: 'whoosh', effect: 'sparkle' } }),
  item('od_jump_rope', 'Jump rope', [150, 54], rope, ['toy', 'sport'], { wear: 'neck', weight: 'light', tap: { sound: 'boing' } }),
  item('od_bicycle', 'Bicycle', [272, 176], bike, ['vehicle', 'toy'], { seat: [{ x: -32, y: -140, pose: 'sit' }], tap: { sound: 'bell' }, weight: 'heavy' }),
  item('od_wagon', 'Wagon', [268, 126], wagon, ['vehicle', 'toy', 'container'],
    { container: { slots: [[-56, -86], [0, -90], [56, -86]], accepts: null }, weight: 'heavy' }, { layers: { front: wagonBody } }),
  item('od_picnic_blanket', 'Picnic blanket', [384, 56], blanket, ['fabric', 'blanket', 'soft'], { surface: [[-150, 150, -28]] }),
  item('od_picnic_basket', 'Picnic basket', [136, 118], { base: basket(false), open: basket(true) }, ['container'],
    { container: { slots: [[-30, -58], [4, -64], [32, -56]], accepts: ['food', 'drink'], opens: true } }, { layers: { front: { open: basketFront } } }),
  item('od_sandwich', 'Sandwich', [114, 70], sandwich, ['food'], food(3)),
  item('od_lemonade', 'Lemonade jug', [104, 136], lemonade, ['drink', 'pourable'], { drink: true, tap: { sound: 'pour' } }),
  item('od_lemon_glass', 'Glass of lemonade', [66, 96], glass, ['drink', 'cup', 'dish'], { drink: true, weight: 'light' }),
  item('od_melon', 'Watermelon', [124, 62], melon, ['food', 'fruit', 'sweet'], food(3)),
  item('od_pie', 'Cherry pie', [138, 78], pie, ['food', 'sweet', 'baking'], food(3)),
  item('od_bench', 'Park bench', [350, 206], bench, ['furniture'], { fixed: true, seat: [{ x: -85, y: -102, pose: 'sit' }, { x: 85, y: -102, pose: 'sit' }] }),
  item('od_log_seat', 'Log seat', [250, 74], log, ['furniture'], { seat: [{ x: -55, y: -68, pose: 'sit' }, { x: 45, y: -68, pose: 'sit' }], surface: [[-100, 90, -70]], weight: 'heavy' }),
  item('od_tent', 'Tent', [470, 326], { base: tent(false), open: tent(true) }, ['furniture', 'container'],
    { fixed: true, container: { slots: [[-44, -22], [10, -16], [52, -26]], accepts: ['toy', 'soft', 'light', 'book', 'food'], opens: true }, tap: { sound: 'zip' } }),
  item('od_sleeping_bag', 'Sleeping bag', [346, 76], bag, ['furniture', 'soft', 'blanket'], { seat: [{ x: 0, y: -42, pose: 'lie' }] }),
  item('od_lantern', 'Lantern', [84, 150], { base: lantern(false), on: lantern(true) }, ['light'], { wear: 'hand', toggle: { on: 'on', light: [0, -65, 240, '#ffd27a'] } }),
  item('od_flashlight', 'Flashlight', [116, 48], { base: torch(false), on: torch(true) }, ['light', 'toy'], { wear: 'hand', weight: 'light', toggle: { on: 'on' } }, { pad: 120 }),
  item('od_campfire', 'Campfire', [188, 160], { base: fire(false), on: fire(true) }, ['fire', 'light'],
    { fixed: true, toggle: { on: 'on', light: [0, -60, 340, '#ff9a4a'] }, emits: 'warm', tap: { sound: 'crackle' } }),
  item('od_stick', 'Stick', [146, 44], stick, ['stick', 'garden'], { wear: 'hand', weight: 'light' }),
  item('od_mallow_bag', 'Marshmallows', [90, 100], bagOfMallows, ['container', 'sweet'], { source: { gives: 'od_marshmallow', max: 6 } }),
  item('od_marshmallow', 'Marshmallow', [48, 40], f => f.shade(0, -2, 24, 5) + mallow(f, 0, -2, C.white, 1.1), ['food', 'sweet', 'soft'], food(1)),
  item('od_mallow_stick', 'Marshmallow on a stick', [152, 58], mallowStick(C.white), ['food', 'sweet'], food(2)),
  item('od_toasty_stick', 'Toasted marshmallow', [152, 58], mallowStick('#d99a52'), ['food', 'sweet'], food(2)),
  item('od_treehouse', 'Treehouse', [540, 712], { base: treehouse(false), on: treehouse(true) }, ['furniture'],
    { fixed: true, seat: [{ x: -175, y: -318, pose: 'sit' }, { x: 40, y: -318, pose: 'sit' }], surface: [[-200, 90, -322]], toggle: { on: 'on', light: [30, -450, 240, '#ffd27a'] } }, { layers: { front: rail } }),
];
