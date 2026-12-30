// Party clothes: hats, things to wear on the face and neck, sparkly outfits and shoes.
import { TINT as W } from '../../lib/felt.mjs';
import { TORSO, BELL } from '../../dolls/outfits.mjs';
import { C, PARTY, twinkle } from './art.mjs';

const SLEEVE = 'M-34-226q-22-6-32 14q-26 46-36 92q12 14 34 6q14-44 40-78q8-24-6-34z';
const BOOT = 'M-10-26q-18-10-34 0q-16 6-16 16q0 10 12 10h34q8 0 8-8z';
const hat = (id, name, art) => ({ type: 'hat', id, name, layers: { main: art } });
const extra = (id, name, wear, art, z) => ({ type: 'extra', id, name, wear, layers: { front: art }, ...(z ? { at: { front: { joint: 'head', z, tint: false } } } : {}) });
const outfit = (id, name, color, layers) => ({ type: 'outfit', id, name, color, layers });
const glint = (f, list, c = '#fff6cf') => list.map(([x, y, r]) => twinkle(f, x, y, r, c)).join('');
const cuff = (f, c) => f.line('M-66-117q-18 12-36-4', f.dark(c, .85), 15) + f.line('M-66-117q-18 12-36-4', c, 10);

export default [
  hat('ny_top_hat', 'Sparkly top hat', f => f.path('M-52-352l-6-84q58-18 116 0l-6 84q-52-12-104 0z', C.navy) + f.path('M-54-378q54-14 108 0l-2 22q-52-12-104 0z', C.gold) + f.oval(0, -346, 90, 14, C.navy) + glint(f, [[-28, -416, 11], [24, -398, 8], [8, -424, 6]])),
  hat('ny_tiara', 'Tiara', f => f.path('M-66-348q6-20 14-30l16 18 14-40 22 26 22-26 14 40 16-18q8 10 14 30q-66-22-132 0z', C.silver) + f.tube('M-68-346q68-24 136 0', C.silver, 7) + f.oval(0, -372, 9, 11, C.pink) + f.oval(-34, -360, 6, 6, C.blue) + f.oval(34, -360, 6, 6, C.blue) + glint(f, [[-22, -404, 9], [42, -396, 7]])),
  hat('ny_cone_hat', 'Gold fringe hat', f => f.path('M-46-352L14-446l36 96q-48-14-96-2z', C.gold) + f.dots('M-46-352L14-446l36 96q-48-14-96-2z', C.berry, { gap: 26, r: 5 }) + f.line('M-48-352l-6 14M-30-358l-4 14M-12-360l-2 14M8-362v14M28-360l3 14M48-352l6 13', C.berry, 6) + [[14, -448], [2, -456], [26, -456], [14, -464]].map(([x, y], i) => f.oval(x, y, 9, 9, PARTY[i])).join('')),
  hat('ny_star_band', 'Star headband', f => f.tube('M-74-338q74-40 148 0', C.plum, 9) + [-1, 1].map(s => f.line(`M${s * 34}-366q${s * 2}-20 ${s * 14}-36`, C.silver, 5) + f.star(s * 50, -416, 27, C.gold) + twinkle(f, s * 50, -416, 9)).join('')),

  extra('ny_star_glasses', 'Star glasses', 'face', f => [-29, 29].map(x => f.path(f.d.star(x, -294, 33, 5, .62) + f.d.oval(x, -294, 15, 15).replace(/1 0/g, '1 1'), C.gold, 2)).join('') + [-29, 29].map(x => `<circle cx="${x}" cy="-294" r="15" fill="#fff" fill-opacity=".2" stroke="${C.berry}" stroke-width="3"/>`).join('') + f.line('M-12-298q12-8 24 0M-58-302l-18-6M58-302l18-6', C.berry, 5), 83),
  extra('ny_heart_glasses', 'Heart glasses', 'face', f => [-29, 29].map(x => `<path d="${f.d.heart(x, -293, 22)}" fill="#f6b9d0" fill-opacity=".35" stroke="${C.berry}" stroke-width="7" stroke-linejoin="round"/>`).join('') + f.line('M-10-300q10-7 20 0M-52-300l-24-4M52-300l24-4', C.berry, 5), 83),
  extra('ny_bow_tie', 'Bow tie', 'neck', f => f.path('M-6-216l-36-20q-8 20 0 40zM6-216l36-20q8 20 0 40z', C.berry) + f.oval(0, -216, 10, 11, C.plum) + f.dot(-28, -222, 3.5, C.cream) + f.dot(28, -210, 3.5, C.cream) + f.dot(-24, -208, 2.5, C.cream) + f.dot(26, -226, 2.5, C.cream)),
  extra('ny_boa', 'Feather wrap', 'neck', f => {
    // soft downy puffs round the neck and down each side, each with a few wisps curling out
    const spots = [[-42, -232], [-30, -218], [-15, -210], [0, -208], [15, -210], [30, -218], [42, -232], [-47, -216], [-50, -198], [-51, -180], [-50, -162], [47, -216], [50, -198], [51, -180]];
    const puff = (x, y) => { let d = `M${x + 13} ${y}`; for (let k = 1; k <= 7; k++) { const a = k * .898, m = a - .449; d += `Q${(x + 21 * Math.cos(m)).toFixed(1)} ${(y + 21 * Math.sin(m)).toFixed(1)} ${(x + 13 * Math.cos(a)).toFixed(1)} ${(y + 13 * Math.sin(a)).toFixed(1)}`; } return d + 'z'; };
    return spots.map(([x, y], i) => f.path(puff(x, y), i % 2 ? '#d5afe2' : C.lilac, 1.2) +
      f.line(`M${x - 7} ${y + 2}q2-10 11-9M${x - 2} ${y + 7}q9 1 10-8`, '#f0e0f6', 2.6, 'opacity=".85"') + f.line(`M${x - 13} ${y + 8}q-6 2-8 8M${x + 13} ${y + 7}q7 1 8 7`, i % 2 ? '#d5afe2' : C.lilac, 2.4)).join('');
  }),

  outfit('ny_sparkle_dress', 'Twinkle dress', '#6b63b0', {
    torso: f => f.path(BELL, W),
    detail: f => f.line('M-30-228q30 26 60 0', C.gold, 8) + f.tube('M-54-142q54 14 108 0', C.gold, 9) + f.star(0, -136, 13, C.cream) + glint(f, [[-24, -188, 9], [22, -170, 7], [-44, -108, 8], [8, -112, 11], [46, -88, 9], [-18, -76, 7], [-58, -74, 6], [28, -128, 5]]),
    sleeve: f => f.path(SLEEVE, W), sleeveDetail: f => cuff(f, C.gold),
  }),
  outfit('ny_party_suit', 'Party suit', '#3f8f96', {
    under: f => f.path(TORSO, '#fbf6ee'),
    torso: f => f.path('M-40-232q10-4 20-4l20 76 20-76q10 0 20 4q18 8 20 34l8 96q-30 10-68 4q-38 6-68-4l8-96q2-26 20-34z', W),
    detail: f => f.path('M-20-236l20 76-30-30-2-20-8-10z', C.gold, 2) + f.path('M20-236l-20 76 30-30 2-20 8-10z', C.gold, 2) + [-142, -120].map(y => f.button(0, y, 7, C.gold)).join('') + f.line('M-46-134h22M24-134h22', '#fff', 6, 'opacity=".6"') + glint(f, [[-38, -176, 8], [40, -164, 6]]),
    sleeve: f => f.path(SLEEVE, W), sleeveDetail: f => cuff(f, '#fbf6ee'),
    leg: f => f.rect(-42, -68, 30, 50, 12, W), legDetail: f => f.line('M-28-62v40', C.gold, 4),
  }),
  outfit('ny_disco_jumpsuit', 'Shiny jumpsuit', '#d9699c', {
    torso: f => f.path(TORSO, W),
    detail: f => f.path('M-18-234L0-196l18-38q-18 8-36 0z', '#fbf6ee', 2) + f.tube('M-54-138q54 14 108 0', C.plum, 10) + f.rect(-13, -140, 26, 18, 5, C.gold) + f.line('M0-196v52', '#fff', 4, 'opacity=".7"') + [[-30, -190], [30, -190], [-40, -166], [40, -166], [-22, -168], [22, -168]].map(([x, y], i) => f.oval(x, y, 6, 6, i % 2 ? C.silver : C.gold, { edge: 1 })).join('') + f.line('M-44-216q-12 30-12 66', '#fff', 8, 'opacity=".4"'),
    sleeve: f => f.path(SLEEVE, W), sleeveDetail: f => cuff(f, C.silver),
    leg: f => f.path('M-42-68h32l4 34q4 16-8 16h-30q-12 0-8-14z', W), legDetail: f => f.line('M-46-24h38', C.silver, 8),
  }),

  { type: 'shoes', id: 'ny_glitter_shoes', name: 'Glitter shoes', layers: { shoe: f => f.path(BOOT, C.gold) + f.tube('M-40-24q16-8 30-2', C.plum, 6) + f.star(-42, -14, 9, C.cream) + twinkle(f, -20, -10, 7) + twinkle(f, -52, -28, 8) } },
];
