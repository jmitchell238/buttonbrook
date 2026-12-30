// Things to try on, sew with and buy.
import { C, item, face, glint } from './art.mjs';

/* ---------- clothes on hangers ---------- */
const hanger = f => f.line('M0-202q0-16 11-14q10 3 0 12', C.silver, 5) + f.tube('M-46-166L0-198L46-166', C.woodL, 8);
const hung = body => f => hanger(f) + body(f);
const frock = hung(f => f.path('M-34-176q34 18 68 0l18 22l-14 20l-10-10q-2 24-6 42q18 34 26 84q-68 22-136 0q8-50 26-84q-4-18-6-42l-10 10l-14-20z', C.pink) + [[-26, -60], [2, -44], [28, -62], [-8, -76], [14, -86], [-40, -32], [38, -34]].map(([x, y]) => f.dot(x, y, 5, C.cream)).join('') + f.tube('M-28-102q28 10 56 0', C.berry, 9) + f.heart(0, -146, 10, C.cream));
const dungarees = hung(f => f.path('M-34-174q34 16 68 0l14 30l-18 8q-6-10-6-20q-24 10-48 0q0 10-6 20l-18-8z', C.cream) + f.tube('M-24-168v60', C.blue, 9) + f.tube('M24-168v60', C.blue, 9) + f.path('M-30-122h60v26q14 4 14 22l6 70q0 6-6 6h-30l-14-52l-14 52h-30q-6 0-6-6l6-70q0-18 14-22z', C.blue) + f.button(-22, -114, 7, C.honey) + f.button(22, -114, 7, C.honey) + f.rect(-16, -102, 32, 24, 8, C.honey, 1));
const jumper = hung(f => f.path('M-30-176q30 16 60 0q22 6 26 26l12 74q2 8-8 10l-14 2l-6-42v78q-40 12-80 0v-78l-6 42l-14-2q-10-2-8-10l12-74q4-20 26-26z', C.moss) + [-108, -80].map((y, i) => f.line(`M-38 ${y}l9-10l10 10l9-10l10 10l9-10l10 10l9-10l10 10`, i ? C.honey : C.cream, 6)).join('') + f.tube('M-38-36q38 10 76 0', f.lite(C.moss, .3), 10) + f.tube('M-24-170q24 16 48 0', C.cream, 7));
const coat = hung(f => f.path('M-32-176q32 14 64 0q22 6 26 26l16 90q2 8-8 10l-12 2l-8-48q4 50 8 86q-46 14-92 0q4-36 8-86l-8 48l-12-2q-10-2-8-10l16-90q4-20 26-26z', C.gold) + f.path('M-22-176l22 34l22-34q-22 12-44 0z', C.cream, 1.6) + f.line('M0-142v124', f.dark(C.gold, .8), 3) + [-120, -88, -56].map(y => f.button(12, y, 7, C.woodD)).join('') + f.rect(-40, -62, 28, 22, 6, f.dark(C.gold, .9)));

/* ---------- dressing up ---------- */
const crown = f => f.path('M-48-6l-8-56l28 24l28-38l28 38l28-24l-8 56q-48-14-96 0z', C.gold) + f.heart(0, -28, 12, C.berry) + f.oval(-28, -20, 7, 7, C.blue) + f.oval(28, -20, 7, 7, C.moss) + [[-56, -64], [0, -78], [56, -64]].map(([x, y]) => f.oval(x, y, 8, 8, C.cream)).join('');
const wand = f => f.tube('M-30-6L14-92', C.lilac, 9) + f.line('M-18-30q12-2 14-10M-4-56q12-2 14-10', C.cream, 4) + f.star(26, -110, 32, C.gold) + face(f, 26, -110, .55) + glint(f, 60, -134, 11) + glint(f, -6, -124, 9);
const mask = f => f.path('M-62-78l24 18q38-14 76 0l24-18q8 34-4 54q-8 22-30 20q-14-2-18-14h-20q-4 12-18 14q-22 2-30-20q-12-20-4-54z', C.orange) + f.oval(-27, -36, 15, 12, C.ink) + f.oval(27, -36, 15, 12, C.ink) + f.path('M-8-24h16l-8 10z', C.berry, 1.5) + f.line('M-44-22l-22-4M-44-14l-20 6M44-22l22-4M44-14l20 6', C.cream, 3) + f.flat('M-50-66l12 9l-12 6zM50-66l-12 9l12 6z', C.pink);
const wings = f => [-1, 1].map(s => f.at(0, 0, f.path('M6-62q30-56 68-46q28 14 2 46q-22 20-70 0z', '#bfe3ea') + f.path('M6-58q56-6 58 30q-6 36-32 24q-20-12-26-54z', '#d8c8ee') + f.line('M14-64q28-22 50-28M14-54q24 8 34 30', '#fff', 4), { sx: s })).join('') + f.tube('M0-84v60', C.pink, 11) + f.star(0, -60, 13, C.gold);
const boa = f => [[-60, -16], [-46, -40], [-26, -55], [0, -60], [26, -55], [46, -40], [60, -16]].map(([x, y], i) => [0, 1, 2, 3, 4, 5, 6, 7].map(k => f.oval(+(x + 13 * Math.cos(k * .785)).toFixed(1), +(y + 13 * Math.sin(k * .785)).toFixed(1), 9, 9, i % 2 ? '#c9b3e3' : C.lilac, { edge: 1.2 })).join('') + f.oval(x, y, 14, 14, i % 2 ? '#c9b3e3' : C.lilac, { edge: 0 }) + f.dot(x - 6, y - 6, 4, '#e8dbf5')).join('');
const beret = f => f.path('M-58-14q-10-44 56-48q70-4 62 34q-6 22-58 24q-48 2-60-10z', C.red) + f.tube('M-48-10q44 14 92-4', f.dark(C.red, .82), 10) + f.tube('M4-60q2-12 14-14', C.red, 9);
const boater = f => f.oval(0, -14, 70, 14, '#ecc97e', 1) + f.path('M-38-18l4-38q34-12 68 0l4 38q-38 10-76 0z', '#f0d18a') + f.tube('M-36-30q36 10 72 0', C.blue, 13) + f.path('M34-30l24 14l-6-18z', C.blue, 1.5);
const shades = f => [-30, 30].map(x => f.oval(x, -28, 27, 25, C.berry) + f.oval(x, -28, 18, 16, C.plum) + f.line(`M${x - 10} -34q4-6 11-6`, '#fff', 5, 'opacity=".8"')).join('') + f.tube('M-7-34q7-7 14 0', C.berry, 6) + f.tube('M-55-34l-10-12', C.berry, 6) + f.tube('M55-34l10-12', C.berry, 6);
const beads = f => f.line('M-44-70q-14 66 44 66t44-66', C.woodD, 3) + [[-46, -66, C.blue], [-44, -44, C.honey], [-34, -22, C.berry], [-18, -10, C.moss], [18, -10, C.lilac], [34, -22, C.orange], [44, -44, C.blue], [46, -66, C.honey]].map(([x, y, c]) => f.oval(x, y, 11, 11, c)).join('') + f.heart(0, -8, 17, C.berry);
const handbag = f => f.shade(0, -3, 58, 8) + f.tube('M-30-66q30-62 60 0', C.woodD, 10) + f.path('M-48-70h96q14 34 6 58q-4 10-16 10h-76q-12 0-16-10q-8-24 6-58z', C.teal) + f.path('M-48-70h96q2 36-48 36t-48-36z', '#63b0aa') + f.button(0, -40, 10, C.honey) + f.stitch('M-38-14q38 8 76 0', C.teal);

/* ---------- shoes ---------- */
const pair = one => f => f.shade(0, -3, 62, 8) + f.at(30, -10, one(f)) + f.at(-24, 0, one(f));
const redBoot = f => f.path('M-18-70h36l2 40q22 4 22 18q0 10-12 10h-40q-10 0-10-12z', C.red) + f.tube('M-16-66h32', C.cream, 11) + f.line('M-8-52v30', '#fff', 5, 'opacity=".4"') + f.line('M-20-4h48', f.dark(C.red, .7), 6);
const ballet = f => f.path('M-36-22q4-16 24-6q22 10 40 8q12 2 10 12q-4 8-20 8h-38q-20 0-16-22z', C.pink) + f.oval(-16, -24, 17, 7, '#8a4a66') + f.tube('M-30-28q10-30 34-14', C.pink, 5) + f.path('M-4-20l-12-8v14zM-4-20l12-8v14z', C.berry, 1.2);
const welly = f => f.path('M-18-76h36l2 46q22 2 22 18q0 10-12 10h-40q-10 0-10-12z', C.moss) + f.oval(-11, -76, 12, 12, C.moss) + f.oval(13, -76, 12, 12, C.moss) + f.dot(-11, -77, 6.5, C.white) + f.dot(13, -77, 6.5, C.white) + f.dot(-10, -76, 3.5, C.ink) + f.dot(12, -76, 3.5, C.ink) + f.line('M-9-46q10 10 20 0', C.ink, 3) + f.blush(-10, -48, 7, 5) + f.blush(14, -48, 7, 5) + f.line('M-20-4h48', C.woodD, 7);
const shoeBox = open => f => f.shade(0, -3, 76, 9) + (open ? f.path('M-70-62l-8-44q62-14 124 0l-6 44z', '#a58cc0') + f.rect(-66, -64, 132, 62, 8, C.lilac, 1) + f.oval(0, -62, 58, 8, C.plum) : f.rect(-66, -64, 132, 62, 8, C.lilac, 1) + f.rect(-74, -82, 148, 26, 9, '#8f70a8', 1)) + f.heart(0, -32, 17, C.cream);

/* ---------- sewing things ---------- */
const roll = (c, motif) => f => f.shade(0, -3, 80, 9) + f.rect(-70, -76, 136, 72, 16, c) + motif(f) + f.tube('M-42-74v68', f.lite(c, .45), 8) + f.oval(66, -40, 17, 36, f.lite(c, .3)) + f.oval(66, -40, 9, 20, c) + f.oval(66, -40, 4, 8, C.woodL);
const rollBerry = roll(C.berry, f => [[-18, -56], [12, -30], [34, -60], [-12, -20], [40, -20]].map(([x, y]) => f.dot(x, y, 7, C.cream)).join(''));
const rollBlue = roll(C.blue, f => [-18, 8, 34].map(x => f.line(`M${x} -72v64`, C.cream, 9)).join(''));
const rollGold = roll(C.gold, f => [[-14, -52], [20, -28], [36, -58], [-10, -18]].map(([x, y]) => f.star(x, y, 10, C.cream)).join(''));
const bow = f => f.path('M-10-42q-50-40-58-4q-4 34 58 16z', C.berry) + f.path('M10-42q50-40 58-4q4 34-58 16z', C.berry) + f.path('M-8-30l-28 28l22-4l10-18zM8-30l28 28l-22-4l-10-18z', f.dark(C.berry, .9), 1.6) + f.oval(0, -36, 15, 16, C.pink) + f.line('M-52-44q10-8 22-2M52-44q-10-8-22-2', '#fff', 4, 'opacity=".6"');
const scissors = f => f.metal('M-6-52L58-14q6 6-4 8L-12-38z', C.silver) + f.metal('M-6-24L58-64q8-2 2 8L-10-12z', C.silver) + f.tube(f.d.oval(-34, -52, 19, 15), C.berry, 10) + f.tube(f.d.oval(-34, -18, 19, 15), C.berry, 10) + f.button(6, -38, 7, C.honey);
const tape = f => f.shade(0, -3, 60, 8) + f.tube('M14-8q60 6 40-22q-12-14 8-30', C.honey, 16) + f.line('M20-10v-9M34-10v-9M50-16l-8-5M52-34l10 3M54-50l10 6', C.ink, 2.5) + f.oval(-14, -34, 38, 33, C.moss, 1) + f.oval(-14, -34, 19, 17, C.cream) + face(f, -14, -36, .7);
const pins = f => f.shade(0, -3, 46, 7) + [[-24, -62, -36, -84, C.blue], [-4, -66, -2, -96, C.honey], [18, -64, 30, -90, C.moss], [32, -50, 54, -66, C.lilac]].map(([x1, y1, x2, y2, c]) => f.line(`M${x1} ${y1}L${x2} ${y2}`, C.silver, 3.5) + f.oval(x2, y2, 8, 8, c)).join('') + f.oval(0, -38, 44, 34, C.red) + [-22, 0, 22].map(x => f.line(`M0-70q${x * 1.6} 30 ${x * .4} 64`, f.dark(C.red, .8), 3)).join('') + f.path('M0-70l12-8l-2 10l12 4l-14 4l-8 6l-6-8l-12-4l12-4l-2-10z', C.moss, 1.5);
const threads = f => f.shade(0, -3, 76, 9) + [[-42, -52, C.blue], [-4, -60, C.berry], [36, -52, C.moss]].map(([x, y, c]) => f.rect(x - 20, y - 42, 40, 11, 5, C.woodL) + f.rect(x - 16, y - 32, 32, 38, 5, c) + [y - 22, y - 12, y - 2].map(v => f.line(`M${x - 12} ${v}q12 5 24 0`, f.dark(c, .8), 2.5)).join('') + f.rect(x - 20, y + 4, 40, 11, 5, C.woodL)).join('') + f.path('M-70-40h140l-12 36q-2 4-8 4h-100q-6 0-8-4z', '#c39468') + f.rect(-74, -46, 148, 16, 8, C.wood, 1);
const iron = f => f.shade(0, -3, 56, 7) + f.metal('M-56-8q10-26 40-30h58q14 2 14 30z', C.silver) + f.path('M-44-22q12-24 36-24h48q10 0 12 24z', C.teal) + f.tube('M-16-44q4-30 32-28q22 2 20 28', C.teal, 11) + f.line('M-52-8h106', f.dark(C.silver, .7), 6) + face(f, 6, -30, .55);
const jar = f => f.shade(0, -3, 46, 7) + [[-18, -20, C.berry], [8, -16, C.honey], [22, -34, C.blue], [-4, -40, C.moss], [-24, -48, C.lilac], [12, -58, C.orange], [-6, -68, C.blue]].map(([x, y, c]) => f.button(x, y, 13, c)).join('') + f.glass('M-36-84q-10 6-10 20v48q0 16 18 16h56q18 0 18-16v-48q0-14-10-20z', { opacity: .28 }) + f.rect(-34, -102, 68, 20, 8, C.wood, 1);
const button = f => f.oval(0, -30, 30, 30, C.blue) + f.oval(0, -30, 20, 20, f.lite(C.blue, .2)) + [[-7, -37], [7, -37], [-7, -23], [7, -23]].map(([x, y]) => f.dot(x, y, 4, C.ink)).join('') + f.line('M-7-37L7-23M7-37L-7-23', C.cream, 3);
const mouse = f => f.shade(0, -3, 46, 7) + f.tube('M30-12q36 4 28-30', C.pink, 6) + f.oval(-26, -74, 18, 18, C.lilac) + f.oval(26, -74, 18, 18, C.lilac) + f.dot(-26, -74, 9, C.pink) + f.dot(26, -74, 9, C.pink) + f.path('M-36-4q-12-44 14-60q22-14 44 0q26 16 14 60q-36 8-72 0z', C.lilac) + face(f, 0, -48, .9) + f.button(0, -20, 10, C.blue) + f.oval(0, -37, 4, 3, C.berry);
const purse = f => f.shade(0, -3, 46, 7) + f.path('M-38-58q-16 36 0 48q16 10 38 8q22 2 38-8q16-12 0-48q-38 12-76 0z', C.pink) + f.tube('M-40-60q40 14 80 0', C.gold, 8) + f.oval(-8, -68, 9, 9, C.gold) + f.oval(8, -68, 9, 9, C.gold) + f.star(0, -30, 15, C.gold);
const coin = f => f.oval(0, -28, 28, 28, C.gold) + f.oval(0, -28, 19, 19, '#f4d37c') + f.heart(0, -27, 11, C.gold);
const gift = f => f.shade(0, -3, 54, 8) + f.tube('M-24-98q0-30 24-30t24 30', C.woodL, 7) + f.path('M-44-100h88l8 96q0 4-6 4h-92q-6 0-6-4z', C.cream) + f.stripes('M-44-100h88l8 96h-104z', C.pink, { gap: 28, w: 12 }) + f.heart(0, -52, 24, C.berry);
const giftFront = f => f.path('M-48-70h96l4 66q0 4-6 4h-92q-6 0-6-4z', C.cream, 0) + f.stripes('M-48-70h96l4 70h-104z', C.pink, { gap: 28, w: 12 }) + f.heart(0, -38, 22, C.berry);

/* ---------- the hat box and its secret ---------- */
const hatBoxBody = f => f.shade(0, -3, 76, 10) + f.path('M-64-76h128v66q-64 18-128 0z', C.blue) + [-40, -8, 24].map(x => f.flat(f.d.rect(x, -74, 16, 72), f.lite(C.blue, .35))).join('');
const hatBoxLid = f => f.path('M-72-94q72-14 144 0v24q-72 14-144 0z', C.cream) + f.tube('M-20-98q20-36 40 0', C.berry, 8) + f.button(0, -96, 9, C.berry);
const bunny = f => hatBoxBody(f) + f.oval(0, -76, 62, 9, C.plum) + f.at(-70, -48, f.path('M-20-30q22-14 44 0v24q-22 14-44 0z', C.cream) + f.button(0, -24, 7, C.berry), { r: -68 }) +
  f.oval(-22, -168, 14, 40, C.white) + f.oval(22, -168, 14, 40, C.white) + f.oval(-22, -168, 6, 27, C.pink) + f.oval(22, -168, 6, 27, C.pink) + f.oval(0, -108, 46, 40, C.white) + face(f, 0, -114, 1) + f.oval(0, -106, 5, 4, C.berry) +
  f.oval(-30, -72, 15, 11, C.white) + f.oval(30, -72, 15, 11, C.white) + glint(f, -64, -130, 14, '#ffe28a') + glint(f, 62, -150, 12, '#ffe28a');

/* ---------- trunk ---------- */
const trunkShell = f => f.shade(0, -3, 138, 15) + f.wood(-118, -118, 236, 114, 20, '#a0654a', { vertical: false }) + [-84, 70].map(x => f.rect(x, -116, 16, 110, 5, C.gold)).join('') + f.star(0, -62, 30, C.gold);
const trunkShut = f => trunkShell(f) + f.path('M-126-114q0-58 60-58h132q60 0 60 58q0 8-10 8h-232q-10 0-10-8z', C.plum) + [-84, 70].map(x => f.path(`M${x}-170h16v62h-16z`, C.gold)).join('') + f.rect(-18, -122, 36, 30, 9, C.gold);
const trunkOpen = f => f.path('M-124-116l10-92q4-16 20-16h188q16 0 20 16l10 92z', C.plum) + f.path('M-102-126l8-76h188l8 76z', C.pink) + f.star(-50, -170, 14, C.gold) + f.star(44, -160, 18, C.gold) + trunkShell(f) + f.oval(0, -118, 114, 14, '#6a3550');
const trunkFront = f => f.path('M-118-118q118 24 236 0v98q0 16-20 16h-196q-20 0-20-16z', '#a0654a') + [-84, 70].map(x => f.rect(x, -106, 16, 100, 5, C.gold)).join('') + f.star(0, -56, 28, C.gold) + f.stitch('M-102-92q102 18 204 0', '#a0654a');

const wear = w => ({ wear: w, weight: 'light' });

export default [
  item('shop_frock', 'Dotty frock', [136, 218], frock, ['clothing', 'fabric'], { ...wear('hand'), dress: { kind: 'outfit', piece: 'dress', color: 0 } }),
  item('shop_dungarees', 'Dungarees', [100, 218], dungarees, ['clothing', 'fabric'], { ...wear('hand'), dress: { kind: 'outfit', piece: 'overalls', color: 2 } }),
  item('shop_jumper', 'Zigzag jumper', [116, 218], jumper, ['clothing', 'fabric'], { ...wear('hand'), dress: { kind: 'outfit', piece: 'jumper_skirt', color: 1 } }),
  item('shop_coat', 'Yellow coat', [120, 218], coat, ['clothing', 'fabric'], { ...wear('hand'), dress: { kind: 'outfit', piece: 'coat', color: 3 } }),

  item('shop_crown', 'Dress-up crown', [128, 86], crown, ['wearable', 'toy'], wear('hat')),
  item('shop_wand', 'Star wand', [116, 144], wand, ['wearable', 'toy'], { ...wear('hand'), tap: { sound: 'magic', effect: 'sparkle' } }),
  item('shop_mask', 'Fox mask', [134, 80], mask, ['wearable', 'toy'], wear('face')),
  item('shop_wings', 'Dress-up wings', [178, 114], wings, ['wearable', 'toy'], { ...wear('back'), tap: { sound: 'whoosh', effect: 'sparkle' } }),
  item('shop_boa', 'Fluffy boa', [152, 82], boa, ['wearable', 'soft'], wear('neck')),
  item('shop_beret', 'Red beret', [120, 78], beret, ['wearable', 'clothing'], wear('hat')),
  item('shop_boater', 'Boating hat', [144, 68], boater, ['wearable', 'clothing'], wear('hat')),
  item('shop_shades', 'Big sunglasses', [136, 54], shades, ['wearable'], wear('face')),
  item('shop_beads', 'Bead necklace', [112, 84], beads, ['wearable', 'decoration'], wear('neck')),
  item('shop_handbag', 'Handbag', [112, 118], handbag, ['wearable', 'container'], { wear: 'hand', container: { slots: [[-16, -46], [18, -48]], accepts: null } },
    { layers: { front: f => f.path('M-48-70h96q14 34 6 58q-4 10-16 10h-76q-12 0-16-10q-8-24 6-58z', C.teal) + f.path('M-48-70h96q2 36-48 36t-48-36z', '#63b0aa') + f.button(0, -40, 10, C.honey) + f.stitch('M-38-14q38 8 76 0', C.teal) } }),

  item('shop_red_boots', 'Red boots', [124, 82], pair(redBoot), ['wearable', 'shop_shoe'], { ...wear('hand'), dress: { kind: 'shoes', piece: 'boots' } }),
  item('shop_ballet_shoes', 'Ballet shoes', [118, 52], pair(ballet), ['wearable', 'shop_shoe'], { ...wear('hand'), dress: { kind: 'shoes', piece: 'shop_ballet' } }),
  item('shop_frog_boots', 'Frog wellies', [124, 88], pair(welly), ['wearable', 'shop_shoe'], { ...wear('hand'), dress: { kind: 'shoes', piece: 'wellies' } }),
  item('shop_shoe_box', 'Shoe box', [150, 108], { base: shoeBox(false), open: shoeBox(true) }, ['container'],
    { container: { slots: [[0, -30]], accepts: ['shop_shoe'], opens: true }, weight: 'light' }, { layers: { front: { open: f => f.rect(-66, -64, 132, 62, 8, C.lilac, 1) + f.heart(0, -32, 17, C.cream) } } }),

  item('shop_roll_berry', 'Spotty fabric', [156, 80], rollBerry, ['fabric', 'shop_cloth', 'soft'], {}),
  item('shop_roll_blue', 'Stripy fabric', [156, 80], rollBlue, ['fabric', 'shop_cloth', 'soft'], {}),
  item('shop_roll_gold', 'Starry fabric', [156, 80], rollGold, ['fabric', 'shop_cloth', 'soft'], {}),
  item('shop_bow', 'Ribbon bow', [138, 62], bow, ['wearable', 'fabric', 'decoration'], wear('neck')),
  item('shop_scissors', 'Play scissors', [126, 72], scissors, ['tool'], { tap: { sound: 'snip' }, wear: 'hand', weight: 'light' }),
  item('shop_tape', 'Measuring tape', [118, 70], tape, ['tool'], { tap: { sound: 'zip' }, wear: 'hand', weight: 'light' }),
  item('shop_pins', 'Pin cushion', [100, 104], pins, ['tool', 'soft'], { tap: { sound: 'pop' }, weight: 'light' }),
  item('shop_threads', 'Thread basket', [150, 108], threads, ['fabric', 'container'], { tap: { sound: 'sew' } }),
  item('shop_iron', 'Toy iron', [112, 76], iron, ['tool'], { tap: { sound: 'sizzle', effect: 'steam' }, wear: 'hand' }),
  item('shop_button_jar', 'Button jar', [94, 104], jar, ['container'], { source: { gives: 'shop_button', max: 6 }, tap: { sound: 'clink' } }),
  item('shop_button', 'Big button', [62, 62], button, ['round'], { weight: 'light', tap: { sound: 'ting' } }),
  item('shop_button_mouse', 'Button mouse', [110, 94], mouse, ['toy', 'soft', 'animal'], { tap: { sound: 'squeak', effect: 'hearts' }, wear: 'hand' }),
  item('shop_purse', 'Coin purse', [92, 80], purse, ['container'], { source: { gives: 'shop_coin', max: 5 }, tap: { sound: 'clink' }, wear: 'hand' }),
  item('shop_coin', 'Play coin', [58, 58], coin, ['money', 'round', 'toy'], { weight: 'light', tap: { sound: 'ting' } }),
  item('shop_gift_bag', 'Stripy bag', [108, 130], gift, ['container', 'gift'], { container: { slots: [[-18, -60], [20, -62]], accepts: null }, wear: 'hand' }, { layers: { front: giftFront } }),
  item('shop_hat_box', 'Hat box', [160, 118], { base: f => hatBoxBody(f) + hatBoxLid(f), bunny }, ['container', 'gift'], { surface: [[-60, 60, -102]], tap: { sound: 'wood' } }),
  item('shop_trunk', 'Dressing-up trunk', [254, 176], { base: trunkShut, open: trunkOpen }, ['container', 'furniture'],
    { container: { slots: [[-70, -84], [0, -90], [70, -84], [-36, -66], [38, -66]], accepts: null, opens: true }, weight: 'heavy' }, { layers: { front: { open: trunkFront } } }),
];
