// Dress shop furniture and fittings.
import { C, item, face, glint } from './art.mjs';

/* ---------- changing booth ---------- */
const boothBack = f => f.shade(0, -3, 182, 18) + f.rect(-150, -590, 300, 560, 26, C.plum) + f.rect(-132, -570, 264, 530, 18, '#f3e1d0') +
  [-90, -30, 30, 90].map(x => f.flat(f.d.rect(x - 8, -560, 16, 510), '#e9ccc0')).join('') + f.oval(-70, -440, 40, 56, C.woodL) + f.oval(-70, -440, 29, 44, '#cfe5e6') + f.line('M-86-462q10-12 20-14', '#fff', 6) +
  f.wood(-70, -150, 140, 26, 11, C.wood) + f.tube('M-50-126L-60-26', C.woodD, 13) + f.tube('M50-126L60-26', C.woodD, 13) + f.wood(-156, -40, 312, 38, 14, C.woodD);
const boothRail = f => f.wood(-168, -606, 336, 34, 14, C.wood) + f.heart(0, -622, 22, C.honey) + f.oval(-168, -590, 15, 15, C.honey) + f.oval(168, -590, 15, 15, C.honey);
const boothOpen = f => f.path('M-150-576h76q6 130-30 240q-8 16 4 34q26 70 6 262q-28 16-56 0z', C.berry) +
  ['M-126-560q10 120-16 236q4 150 4 270', 'M-98-560q0 110-36 232q18 120 12 280'].map(d => f.line(d, f.dark(C.berry, .82), 7, 'opacity=".55"')).join('') + f.rect(-154, -340, 56, 24, 12, C.honey) + boothRail(f);
const boothShut = f => f.path('M-152-576h304l4 534q-26 18-52 0q-26 18-51 0q-26 18-52 0q-26 18-51 0q-26 18-51 0q-27 18-55 0z', C.berry) +
  [-102, -52, -1, 50, 101].map(x => f.line(`M${x} -566q10 250 0 512`, f.dark(C.berry, .82), 9, 'opacity=".55"') + f.line(`M${x + 16} -556q10 250 0 490`, f.lite(C.berry, .25), 5, 'opacity=".6"')).join('') +
  f.heart(0, -300, 34, C.cream, 1) + boothRail(f);

/* ---------- mirror, rail, hat stand ---------- */
const mirror = on => f => f.shade(0, -3, 96, 13) + f.tube('M-80-8q10-60 40-90', C.woodD, 16) + f.tube('M80-8q-10-60-40-90', C.woodD, 16) +
  f.tube('M-76-8V-290', C.wood, 15) + f.tube('M76-8V-290', C.wood, 15) + f.oval(0, -298, 94, 176, C.wood) + f.oval(0, -298, 74, 154, on ? '#dff2f4' : '#c4dfe4') +
  f.line('M-48-372q14-46 44-60M-52-328q2-14 6-22', '#fff', 11, 'opacity=".85"') + f.oval(-88, -290, 15, 15, C.honey) + f.oval(88, -290, 15, 15, C.honey) + f.heart(0, -478, 22, C.berry) +
  (on ? [[30, -370, 24], [-30, -240, 17], [38, -205, 12], [6, -300, 10]].map(([x, y, r]) => glint(f, x, y, r, '#ffffff') + glint(f, x, y, r * .55, '#ffe28a')).join('') : '');

const rail = f => f.shade(0, -3, 236, 16) + [-214, 214].map(x => f.tube(`M${x} -24V-440`, C.silver, 15) + f.tube(`M${x - 34} -16h68`, C.woodD, 17) + f.oval(x - 28, -10, 10, 10, C.plum) + f.oval(x + 28, -10, 10, 10, C.plum) + f.oval(x, -450, 17, 17, C.honey)).join('') +
  f.tube('M-214-430H214', C.silver, 14) + f.tube('M-214-44H214', C.woodD, 9);

const hatStand = f => f.shade(0, -3, 92, 13) + f.tube('M0-70L-70-12', C.woodD, 17) + f.tube('M0-70L70-12', C.woodD, 17) + f.tube('M0-40V-456', C.wood, 20) +
  [[-78, -396], [78, -396], [-86, -256], [86, -256], [-78, -122], [78, -122]].map(([x, y]) => f.tube(`M0 ${y + 26}Q${x * .5} ${y + 30} ${x} ${y + 8}`, C.wood, 12) + f.oval(x, y + 8, 10, 10, C.honey)).join('') + f.oval(0, -466, 22, 22, C.honey);

/* ---------- dress form ---------- */
const BODY = 'M-30-372q30-10 60 0q40 6 46 40q4 34-22 70q-10 16-6 34q18 36 22 78q-70 20-140 0q4-42 22-78q4-18-6-34q-26-36-22-70q6-34 46-40z';
const SKIRT = 'M-48-232q48 14 96 0q22 54 54 124q4 14-12 18q-90 22-180 0q-16-4-12-18q32-70 54-124z';
const stand = f => f.shade(0, -3, 86, 12) + f.tube('M0-60L-58-10', C.woodD, 15) + f.tube('M0-60L58-10', C.woodD, 15) + f.tube('M0-20V-190', C.woodD, 15);
const neck = f => f.rect(-20, -396, 40, 28, 9, C.woodL) + f.oval(0, -400, 26, 14, C.wood) + f.oval(0, -416, 11, 11, C.honey);
const form = dress => f => stand(f) + neck(f) + f.path(BODY, '#ead6bd') + (dress ? dress(f) : f.line('M0-366v196M-52-318q52 22 104 0', '#c9a87a', 3, 'stroke-dasharray="6 7"') + f.line('M-30-360q-6 40 18 66', C.honey, 7) + f.line('M-30-360q-6 40 18 66', C.ink, 2, 'stroke-dasharray="2 7"'));
const gown = (c, deco) => f => f.path('M-44-358q20 24 44 24t44-24q28 10 28 30q4 30-20 60q-14 22-4 40q-48 16-96 0q10-18-4-40q-24-30-20-60q0-20 28-30z', c) + f.path(SKIRT, c) + deco(f, c) + f.tube('M-48-232q48 14 96 0', f.lite(c, .55), 9);
const dots = [[-40, -190], [10, -200], [52, -170], [-62, -135], [-12, -150], [30, -120], [70, -122], [-32, -110], [-20, -310], [22, -290], [6, -260]];
const formArt = {
  base: form(),
  berry: form(gown(C.berry, f => dots.map(([x, y]) => f.dot(x, y, 7, C.cream)).join('') + f.heart(0, -232, 16, C.cream))),
  blue: form(gown(C.blue, (f, c) => [-70, -35, 0, 35, 70].map(x => f.line(`M${x * .5} -222q${x * .3} 60 ${x * .5} 124`, f.lite(c, .5), 9)).join('') + f.path('M-30-352l30 40l30-40q-30 16-60 0z', C.cream, 1.6) + f.button(0, -290, 7, C.honey) + f.button(0, -262, 7, C.honey))),
  gold: form(gown(C.gold, f => dots.map(([x, y], i) => i % 2 ? f.star(x, y, 9, C.cream) : glint(f, x, y, 12)).join('') + f.star(0, -300, 22, C.cream))),
};

/* ---------- counter, shelves, sewing desk ---------- */
const counter = f => f.shade(0, -3, 236, 18) + f.rect(-206, -238, 412, 234, 18, C.teal) + [-186, -60, 66].map(x => f.rect(x, -210, 120, 182, 14, '#63b0aa', 1)).join('') +
  [-126, 0, 126].map(x => f.heart(x, -118, 24, C.cream)).join('') + f.wood(-224, -264, 448, 32, 13, C.wood);
const shoeShelf = f => f.shade(0, -3, 150, 15) + f.wood(-132, -370, 20, 366, 9, C.woodD) + f.wood(112, -370, 20, 366, 9, C.woodD) + f.rect(-116, -360, 232, 330, 6, '#f1dfc2') +
  [-254, -142, -30].map(y => f.wood(-134, y, 268, 22, 9, C.wood)).join('') + f.wood(-144, -386, 288, 26, 11, C.woodL) + [-90, -30, 30, 90].map(x => f.oval(x, -373, 6, 6, C.berry)).join('');
const rollRack = f => [-112, 112].map(x => f.path(`M${x - 14} -270h28v250q-28-4-28-34z`, C.woodD)).join('') + [-302, -166, -30].map(y => f.wood(-154, y, 308, 24, 10, C.wood)).join('') + f.heart(0, -318, 16, C.berry);
const sewingDesk = f => f.shade(0, -3, 186, 17) + f.tube('M-132-12L-112-200', C.wood, 17) + f.tube('M132-12L112-200', C.wood, 17) + f.tube('M-124-60H124', C.woodD, 10) +
  f.rect(-124, -78, 70, 18, 8, C.plum) + f.wood(-168, -222, 336, 30, 13, C.woodL) + f.rect(-110, -196, 220, 50, 12, C.wood, 1) + f.oval(0, -172, 10, 10, C.honey) +
  f.rect(-122, -238, 150, 22, 9, '#6a4560') + f.path('M-4-232v-84q0-30-34-30h-58q-26 0-26 26v40h26v-24q0-12 12-12h32q16 0 16 16v68z', C.berry) + f.line('M-108-280v38', C.silver, 5) +
  f.oval(-4, -296, 15, 15, C.cream) + f.oval(-66, -322, 12, 9, C.honey) + f.tube('M-30-348v-18', C.woodD, 6) + f.oval(-30, -372, 13, 12, C.blue);

const ironBoard = f => f.shade(0, -3, 108, 11) + f.tube('M-60-8L40-152', C.silver, 12) + f.tube('M60-8L-40-152', C.silver, 12) + f.path('M-140-160q0-20 24-20h196q50 2 62 18q-12 18-62 20h-196q-24 0-24-18z', C.blue) + f.dots(f.d.rect(-134, -176, 220, 28, 12), C.cream, { gap: 30, r: 4 });

/* ---------- little things ---------- */
const till = open => f => f.shade(0, -3, 70, 9) + (open ? f.rect(-52, -30, 104, 30, 8, C.woodL) + [-28, 0, 28].map((x, i) => f.button(x, -20, 11, [C.honey, C.silver, C.honey][i])).join('') : '') +
  f.rect(-62, open ? -96 : -72, 124, open ? 62 : 68, 14, C.pink, 1) + f.rect(-44, open ? -130 : -106, 88, 42, 10, C.plum) + f.rect(-34, open ? -122 : -98, 68, 26, 6, '#cfe5e6') + f.heart(0, open ? -108 : -84, 9, C.berry) +
  [-36, -12, 12, 36].map((x, i) => f.oval(x, open ? -64 : -44, 8, 8, [C.cream, C.honey, C.blue, C.cream][i])).join('') + f.tube(`M62 ${open ? -60 : -38}h14v-22`, C.silver, 7) + f.oval(76, open ? -86 : -64, 10, 10, C.berry);
const bell = f => f.shade(0, -3, 42, 7) + f.rect(-40, -16, 80, 14, 7, C.woodD) + f.metal('M-30-16q0-42 30-42t30 42z', C.gold) + f.oval(0, -62, 9, 8, C.gold) + f.shine('M-18-28q2-16 14-20', 5);
const lamp = lit => f => (lit ? f.glow(0, -130, 130, '#ffe08a', .9) : '') + f.shade(0, -3, 48, 8) + f.oval(0, -12, 34, 11, C.woodD) + f.tube('M0-12q-26-30 0-56q20-22 0-40', C.gold, 10) +
  f.path('M-40-170q40-12 80 0l18 66q-58 18-116 0z', lit ? '#ffd9a0' : C.pink) + [-20, 0, 20].map(x => f.line(`M${x * .8} -168l${x * .5} 62`, f.lite(lit ? '#ffd9a0' : C.pink, .4), 4)).join('') + [-48, -24, 0, 24, 48].map(x => f.oval(x, -99 + (x === 0 ? 4 : Math.abs(x) === 24 ? 2 : 0), 8, 8, C.cream)).join('');
const radio = on => f => f.shade(0, -3, 76, 9) + f.tube('M-40-90q40-50 80 0', C.woodD, 9) + f.rect(-70, -94, 140, 90, 24, C.honey, 1) + f.oval(-28, -48, 28, 28, C.woodD) + f.oval(-28, -48, 19, 19, '#f3d9a8') + [-58, -46, -34].map(y => f.line(`M-42 ${y}h28`, C.woodD, 3)).join('') +
  f.oval(34, -60, 16, 16, on ? '#ffdf6b' : C.cream) + f.oval(20, -28, 9, 9, C.berry) + f.oval(48, -28, 9, 9, C.blue) +
  (on ? [[-58, -126], [48, -146]].map(([x, y]) => f.oval(x, y, 10, 8, C.berry) + f.line(`M${x + 8} ${y}v-30l14 8`, C.berry, 5)).join('') : '');
const perfume = f => f.shade(0, -3, 34, 6) + f.glass('M-28-6q-8-34 8-52h40q16 18 8 52q-28 8-56 0z', { tint: '#e7a3bd', opacity: .7 }) + f.rect(-12, -72, 24, 16, 5, C.gold) + f.tube('M10-68q28-4 30 16', C.plum, 5) + f.oval(42, -40, 16, 18, C.berry) + f.heart(0, -32, 11, C.cream);
const plant = f => f.shade(0, -3, 58, 10) + [-64, -36, -10, 16, 42, 66].map((a, i) => f.at(a * .25, -64, f.path('M0 0q-24-28 0-74q24 46 0 74z', i % 2 ? C.moss : C.leaf, 2) + f.line('M0-8v-48', '#c4d6a0', 2), { r: a })).join('') +
  f.path('M-40-70h80l-10 66h-60z', '#c9704f') + f.rect(-46, -80, 92, 20, 8, '#d58060', 1) + face(f, 0, -44, .8);
const stool = f => f.shade(0, -3, 74, 11) + f.tube('M-38-10L-24-96', C.woodD, 13) + f.tube('M38-10L24-96', C.woodD, 13) + f.tube('M-30-48H30', C.woodD, 8) + f.oval(0, -106, 66, 22, C.lilac, 1) + f.button(0, -108, 9, C.cream);

export default [
  item('shop_booth', 'Changing booth', [336, 630], { base: boothBack, on: boothBack }, ['furniture'],
    { fixed: true, seat: [{ x: 0, y: -148, pose: 'sit' }], toggle: { on: 'on' }, tap: { sound: 'rustle' } }, { layers: { front: { base: boothOpen, on: boothShut } } }),
  item('shop_mirror', 'Tall mirror', [204, 500], { base: mirror(false), on: mirror(true) }, ['furniture'], { fixed: true, toggle: { on: 'on' }, tap: { sound: 'ting', effect: 'sparkle' } }),
  item('shop_rail', 'Clothes rail', [496, 468], rail, ['furniture'],
    { fixed: true, container: { slots: [[-156, -200], [-52, -200], [52, -200], [156, -200]], accepts: ['clothing'] }, tap: { sound: 'clink' } }),
  item('shop_hat_stand', 'Hat stand', [200, 488], hatStand, ['furniture'],
    { fixed: true, container: { slots: [[0, -468], [-82, -388], [82, -388], [-90, -248], [90, -248], [-82, -120], [82, -120]], accepts: ['wearable'] } }),
  item('shop_form', 'Dress stand', [204, 428], formArt, ['furniture'], { fixed: true, tap: { sound: 'cloth', effect: 'sparkle' } }),
  item('shop_counter', 'Shop counter', [448, 264], counter, ['furniture'], { fixed: true, surface: [[-214, 214, -262]] }),
  item('shop_shoe_shelf', 'Shoe shelf', [288, 386], shoeShelf, ['furniture'], { fixed: true, surface: [[-106, 106, -384], [-106, 106, -252], [-106, 106, -140], [-106, 106, -28]] }),
  item('shop_roll_rack', 'Fabric shelves', [308, 328], rollRack, ['furniture', 'wall'], { fixed: true, surface: [[-140, 140, -302], [-140, 140, -166], [-140, 140, -30]] }),
  item('shop_sewing_desk', 'Sewing machine table', [336, 384], sewingDesk, ['furniture', 'sewing'], { fixed: true, surface: [[40, 158, -222]], tap: { sound: 'sew', effect: 'sparkle' } }),
  item('shop_iron_board', 'Ironing board', [284, 182], ironBoard, ['furniture'], { surface: [[-120, 110, -178]], weight: 'heavy' }),
  item('shop_stool', 'Round stool', [134, 130], stool, ['furniture'], { surface: [[-56, 56, -122]], weight: 'heavy' }),

  item('shop_till', 'Play till', [150, 118], { base: till(false), on: till(true) }, ['toy', 'machine'], { toggle: { on: 'on' }, tap: { sound: 'ting' } }),
  item('shop_bell', 'Counter bell', [82, 72], bell, ['tool'], { tap: { sound: 'bell', effect: 'notes' }, weight: 'light' }),
  item('shop_lamp', 'Shop lamp', [126, 176], { base: lamp(false), on: lamp(true) }, ['light'], { toggle: { on: 'on', light: [0, -130, 260, '#ffd27a'] } }),
  item('shop_radio', 'Radio', [146, 130], { base: radio(false), on: radio(true) }, ['music', 'machine'], { toggle: { on: 'on' }, tap: { sound: 'music', effect: 'notes' } }),
  item('shop_perfume', 'Scent bottle', [94, 74], perfume, ['decoration'], { wear: 'hand', tap: { sound: 'whoosh', effect: 'hearts' }, weight: 'light' }),
  item('shop_plant', 'Smiling plant', [110, 150], plant, ['plant', 'decoration'], { tap: { sound: 'giggle' } }),
];
