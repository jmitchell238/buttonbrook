// Clothes from the dress shop, and Posy who looks after it.
import { TINT as W } from '../../lib/felt.mjs';
import { TORSO, BELL } from '../../dolls/outfits.mjs';
import { C, glint } from './art.mjs';

const SLEEVE = 'M-34-226q-22-6-32 14q-26 46-36 92q12 14 34 6q14-44 40-78q8-24-6-34z';
const PUFF = 'M-32-228q-30-8-42 16q-6 22 16 30q22 2 32-14q8-20-6-32z';
const BOOT = 'M-10-26q-18-10-34 0q-16 6-16 16q0 10 12 10h34q8 0 8-8z';
const hat = (id, name, art) => ({ type: 'hat', id, name, layers: { main: art } });
const extra = (id, name, wear, layers, more = {}) => ({ type: 'extra', id, name, wear, layers, ...more });
const outfit = (id, name, color, layers) => ({ type: 'outfit', id, name, color, layers });
const cuff = (f, c) => f.line('M-66-117q-18 12-36-4', f.dark(c, .85), 15) + f.line('M-66-117q-18 12-36-4', c, 10);

export default [
  { type: 'cast', id: 'posy', name: 'Posy', size: 'grownup', head: 'person_soft', skin: '#a26c4d', hair: 'puffs', hairColor: '#3b2a2c', face: 'happy', outfit: 'shop_pinafore', outfitColor: '#4f9a95', shoes: 'mary_janes' },

  hat('shop_feather_hat', 'Feather hat', f => f.oval(0, -346, 100, 18, C.plum, 1) + f.path('M-56-348q0-54 56-54t56 54z', C.plum) + f.tube('M-55-358q55 14 110 0', C.pink, 12) +
    f.path('M34-366q-4-60 54-86q10 54-40 90z', C.lilac) + f.line('M44-366q10-42 38-76', C.cream, 3) + f.oval(34, -360, 13, 13, C.honey)),
  hat('shop_big_bow', 'Big head bow', f => f.tube('M-70-336q70-46 140 0', C.teal, 9) + f.path('M-8-372q-58-46-70-6q-4 36 70 14zM8-372q58-46 70-6q4 36-70 14z', C.pink) + f.oval(0, -368, 16, 17, C.berry) + f.line('M-58-384q14-8 30 4M58-384q-14-8-30 4', '#fff', 4, 'opacity=".55"')),
  hat('shop_button_beret', 'Button beret', f => f.path('M-78-338q-14-52 66-60q96-8 96 34q-6 24-76 24q-64 0-86 2z', C.moss) + f.tube('M-66-336q62 -8 118-6', f.dark(C.moss, .82), 11) + f.button(-30, -374, 13, C.honey) + f.button(12, -382, 10, C.pink) + f.button(48, -368, 12, C.blue)),

  outfit('shop_pinafore', 'Pocket pinafore', '#4f9a95', {
    under: f => f.path(TORSO, C.cream),
    torso: f => f.path('M-34-200h68l4 52q14 28 36 82q4 12-10 16q-62 18-124 0q-14-4-10-16q22-54 36-82z', W),
    detail: f => f.line('M-30-198l-8-32M30-198l8-32', C.cream, 9) + f.button(-28, -192, 7, C.honey) + f.button(28, -192, 7, C.honey) + [-34, 34].map(x => `<path d="M${x - 17}-118h34v14q0 18-17 18t-17-18z" fill="#3d1f34" opacity=".16"/>`).join('') +
      f.line('M-42-120v-18M-32-120v-14', C.pink, 6) + f.line('M34-118v-20', C.honey, 6) + f.stitch('M-70-62q70 18 140 0', W),
    sleeve: f => f.path(SLEEVE, C.cream), sleeveDetail: f => cuff(f, C.pink),
  }),
  outfit('shop_tutu', 'Dancing tutu', '#f09ac0', {
    torso: f => f.path('M-40-232q40-12 80 0q14 6 17 28l-3 68h-108l-3-68q3-22 17-28z', W) + f.path('M-54-150h108l34 56q-9 16-20 4q-8 18-21 5q-9 19-22 4q-11 18-25 3q-14 16-25-3q-13 15-22-4q-13 13-21-5q-11 12-20-4z', W),
    detail: f => f.line('M-56-140q56 14 112 0', C.cream, 11) + f.heart(0, -136, 11, C.berry) + [-50, -26, 0, 26, 50].map(x => f.line(`M${x * .8} -132L${x * 1.35} -94`, '#fff', 4, 'opacity=".55"')).join('') + f.line('M-30-222q30 26 60 0', '#fff', 7, 'opacity=".6"') + glint(f, -34, -108, 8, '#fff') + glint(f, 40, -112, 8, '#fff'),
    sleeve: f => f.path(PUFF, W), sleeveDetail: f => f.line('M-72-194q14 14 32 2', C.cream, 6),
  }),
  outfit('shop_sailor', 'Sailor suit', '#5a74b8', {
    under: f => f.path('M-58-118q58 14 116 0l8 56q0 6-8 8q-22 4-46 0l-12-18-12 18q-24 4-46 0q-8-2-8-8z', C.cream),
    torso: f => f.path('M-40-232q40-12 80 0q18 8 20 34l8 90q-68 20-136 0l8-90q2-26 20-34z', W),
    detail: f => f.path('M-42-232l42 62l42-62q18 6 16 22l-58 66l-58-66q-2-16 16-22z', C.white, 2) + f.line('M-48-214l48 56l48-56', C.blue, 4) + f.path('M0-166l-22 30l18-4l4 18l4-18l18 4z', C.red, 1.8) + f.oval(0, -166, 9, 9, C.red) + f.line('M-62-122q62 18 124 0', C.white, 7),
    sleeve: f => f.path(SLEEVE, W), sleeveDetail: f => cuff(f, C.white),
    leg: f => f.rect(-43, -68, 32, 20, 9, C.cream), legDetail: f => f.line('M-41-30h28', C.blue, 7),
  }),
  outfit('shop_patchwork', 'Patchwork dress', '#e0a14a', {
    torso: f => f.path(BELL, W),
    detail: f => f.path('M-56-134h40v40h-40z', C.berry, 1.6) + f.stitch('M-52-130h32v32h-32z', C.berry) + f.path('M10-122h38l4 40h-40z', C.blue, 1.6) + f.stitch('M15-117h29l2 30h-30z', C.blue) + f.path('M-22-188h34v32h-34z', C.moss, 1.6) + f.stitch('M-18-184h26v24h-26z', C.moss) +
      f.button(24, -170, 8, C.cream) + f.button(-4, -100, 8, C.plum) + f.tube('M-24-228q24 20 48 0', C.cream, 8) + f.line('M-74-70q74 20 148 0', C.cream, 6, 'stroke-dasharray="10 9"'),
    sleeve: f => f.path(SLEEVE, W), sleeveDetail: f => cuff(f, C.cream) + f.button(-60, -168, 9, C.pink),
  }),
  outfit('shop_star_gown', 'Starry gown', '#7a68b8', {
    torso: f => f.path('M-40-232q40-12 80 0q16 6 20 30q4 74 34 168q4 12-12 16q-82 20-164 0q-16-4-12-16q30-94 34-168q4-24 20-30z', W),
    detail: f => f.tube('M-46-150q46 16 92 0', C.gold, 11) + f.star(0, -144, 16, C.gold) + [[-42, -100, 11], [34, -112, 9], [0, -74, 13], [-62, -52, 9], [56, -58, 11], [24, -186, 8], [-24, -198, 7]].map(([x, y, r]) => f.star(x, y, r, '#ffeaa0')).join('') + glint(f, -20, -116, 9) + glint(f, 48, -90, 8) + f.tube('M-30-230q30 24 60 0', C.gold, 7),
    sleeve: f => f.path(PUFF, W), sleeveDetail: f => f.line('M-72-194q14 14 32 2', C.gold, 7),
  }),

  { type: 'shoes', id: 'shop_ballet', name: 'Ballet shoes', layers: { shoe: f => f.path('M-12-20q-16-6-30 0q-16 4-16 12q0 8 12 8h32q8 0 8-8z', '#f09ac0') + f.tube('M-34-20q14-22 26-22', '#f09ac0', 4) + f.tube('M-14-20q-12-20-24-22', '#f09ac0', 4) + f.path('M-36-17l-9-6v11zM-36-17l9-6v11z', C.berry, 1) } },
  { type: 'shoes', id: 'shop_star_boots', name: 'Star boots', layers: { shoe: f => f.path('M-42-56h32l2 34v14q0 8-8 8h-36q-12 0-10-10q2-14 20-18z', C.lilac) + f.tube('M-40-54h29', C.gold, 9) + f.star(-27, -30, 9, '#ffeaa0') + f.line('M-52-4h40', C.plum, 5) } },

  extra('shop_fairy_wings', 'Fairy wings', 'back', {
    back: f => [-1, 1].map(s => f.at(0, 0, f.path('M20-200q50-110 138-96q50 30-4 96q-60 36-134 0z', '#bfe3ea') + f.path('M22-190q112-20 122 56q-12 64-66 46q-42-22-56-102z', '#d8c8ee') + f.line('M40-204q52-58 104-70M40-182q50 16 72 68', '#fff', 6, 'opacity=".85"') + f.dot(120, -252, 8, '#fff') + f.dot(96, -144, 6, '#fff'), { sx: s })).join(''),
    front: f => f.tube('M-36-228q-8 34 2 60M36-228q8 34-2 60', C.pink, 8),
  }),
  extra('shop_tape_scarf', 'Tailor\'s tape', 'neck', {
    front: f => f.tube('M-46-236q10 40 14 126', C.honey, 14) + f.tube('M46-236q-8 34-6 104', C.honey, 14) + f.tube('M-46-236q46 30 92 0', C.honey, 14) +
      [-204, -188, -172, -156, -140, -124].map(y => f.line(`M${-40 + (y + 204) / 9} ${y}h7`, C.ink, 2)).join('') + [-204, -188, -172, -156].map(y => f.line(`M35 ${y}h7`, C.ink, 2)).join(''),
  }),
];
