// Clothes for the people who mend: nurse, vet and scrubs, their hats and bits, and the two clinic people.
// (The plain doctor's coat is in the base outfits.)
import { TINT as W } from '../../lib/felt.mjs';
import { TORSO, BELL } from '../../dolls/outfits.mjs';
import { C } from './art.mjs';

const SLEEVE = 'M-34-226q-22-6-32 14q-26 46-36 92q12 14 34 6q14-44 40-78q8-24-6-34z';
const SHORT = 'M-34-226q-22-6-32 14q-12 20-20 40q14 16 38 10q12-18 24-30q8-24-10-34z';
const BOOT = 'M-10-26q-18-10-34 0q-16 6-16 16q0 10 12 10h34q8 0 8-8z';
const hat = (id, name, art) => ({ type: 'hat', id, name, layers: { main: art } });
const extra = (id, name, wear, art, z) => ({ type: 'extra', id, name, wear, layers: { front: art }, ...(z ? { at: { front: { joint: 'body', z, tint: false } } } : {}) });
const outfit = (id, name, color, layers) => ({ type: 'outfit', id, name, color, layers });
const paw = (f, x, y, s, c) => f.at(x, y, f.oval(0, 6, 10, 8, c, { edge: 1.2 }) + [[-12, -4], [-4, -12], [6, -12], [13, -4]].map(([a, b]) => f.oval(a, b, 4.5, 5, c, { edge: 1 })).join(''), { s });

export default [
  hat('clinic_nurse_cap', 'Nurse cap', f => f.path('M-60-348l-8-48q68-34 136 0l-8 48q-60-18-120 0z', C.white) + f.line('M-62-390q62-30 124 0', C.blue, 6) + f.heart(0, -376, 17, C.berry)),
  hat('clinic_scrub_cap', 'Paw cap', f => { const d = 'M-78-336q-10-78 78-80q88 2 78 80q-78-26-156 0z'; return f.path(d, C.mint) + paw(f, -34, -376, .9, C.cream) + paw(f, 30, -388, .8, C.cream) + paw(f, 50, -354, .7, C.cream) + f.tube('M-76-340q76-24 152 0', '#6ca596', 9); }),
  hat('clinic_head_mirror', 'Round mirror band', f => f.tube('M-74-342q74-34 148 0', C.plum, 10) + f.oval(0, -372, 27, 27, C.silver) + f.oval(0, -372, 16, 16, '#e8f4f8') + f.line('M-9-378q5-7 13-8', '#fff', 5) + f.dot(0, -372, 4, C.plum)),

  extra('clinic_neck_listener', 'Heart listener', 'neck', f => f.tube('M-28-232q-22 58 0 80q16 14 18 32', C.plum, 6) + f.tube('M28-232q16 34 8 62', C.plum, 6) + f.oval(-10, -116, 15, 15, C.silver) + f.heart(-10, -115, 7, C.berry) + f.oval(36, -168, 8, 8, C.berry), 60),
  extra('clinic_name_badge', 'Flower badge', 'badge', f => f.path('M16-176h16l-2 30l-6-8l-6 8z', C.blue) + [0, 1, 2, 3, 4].map(i => f.oval(+(24 + 11 * Math.cos(i * 1.2566)).toFixed(1), +(-184 + 11 * Math.sin(i * 1.2566)).toFixed(1), 8, 8, C.pink)).join('') + f.oval(24, -184, 8, 8, C.honey), 62),

  outfit('clinic_nurse_tunic', 'Nurse tunic', '#6fa8b8', {
    torso: f => f.path(BELL, W),
    detail: f => f.path('M-28-236l28 30 28-30q-28-8-56 0z', C.cream) + f.tube('M-54-146q54 14 108 0', C.cream, 9) + f.path('M-44-124h34v26q-2 14-17 14t-17-14z', C.cream, 2) + f.path('M10-124h34v26q-2 14-17 14t-17-14z', C.cream, 2) +
      f.heart(-24, -184, 13, C.berry) + f.rect(-35, -136, 7, 18, 3, C.berry, { edge: 1 }) + f.rect(22, -136, 7, 18, 3, C.honey, { edge: 1 }) + f.line('M-70-72q70 18 140 0', '#fff', 5, 'opacity=".6"'),
    sleeve: f => f.path(SHORT, W), sleeveDetail: f => f.line('M-84-171q14 14 34 8', C.cream, 8),
    leg: f => f.rect(-42, -68, 30, 50, 12, C.white),
  }),
  outfit('clinic_vet_apron', 'Vet apron', '#e58b45', {
    under: f => f.path(TORSO, C.cream),
    torso: f => f.path('M-34-198h68l8 48q22 4 26 30l8 56q-76 20-152 0l8-56q4-26 26-30z', W),
    detail: f => f.line('M-30-196l-12-36M30-196l12-36', C.woodD, 9) + f.tube('M-50-146q50 12 100 0', C.woodD, 8) + paw(f, 0, -176, 1.2, C.cream) + f.path('M-36-118h72v24q-4 22-36 22t-36-22z', C.cream, 2) + f.stitch('M-28-108h56', C.woodD) +
      f.at(-14, -122, f.path('M-14-5q-7-6-8 2q-7 2 0 7q1 8 8 3h28q7 5 8-3q7-5 0-7q-1-8-8-2z', '#d99a58', 1.2), { r: -30 }) + f.line('M20-118v-22', C.berry, 6),
    sleeve: f => f.path(SLEEVE, C.cream), sleeveDetail: f => f.line('M-66-117q-18 12-36-4', f.dark(C.cream, .85), 15) + f.line('M-66-117q-18 12-36-4', C.mint, 10),
    leg: f => f.rect(-42, -68, 30, 50, 12, '#7a6a84'),
  }),
  outfit('clinic_scrubs', 'Scrubs', '#4f9a95', {
    torso: f => f.path(TORSO, W),
    detail: f => f.path('M-24-236l24 40 24-40q-24-7-48 0z', '#f7e3cf', 2) + f.line('M-26-234l26 44 26-44', '#fff', 6, 'opacity=".75"') + f.path('M14-172h30v30q-15 8-30 0z', '#ffffff', { opacity: .2, edge: 0 }) + f.stitch('M16-168h26', C.teal) + f.line('M32-174v-18', C.honey, 6) +
      f.line('M-58-118q58 14 116 0', '#3d1f34', 5, 'opacity=".22"') + paw(f, -30, -166, .9, C.cream),
    sleeve: f => f.path(SHORT, W), sleeveDetail: f => f.line('M-84-171q14 14 34 8', '#fff', 6, 'opacity=".75"'),
    leg: f => f.path('M-44-68h34l-3 50h-30z', W),
  }),

  { type: 'shoes', id: 'clinic_clogs', name: 'Clogs', layers: { shoe: f => f.path(BOOT, C.teal) + f.path('M-62-9h54q1 9-8 9h-38q-10 0-8-9z', C.woodL) + [[-44, -20], [-34, -23], [-24, -20]].map(([x, y]) => f.dot(x, y, 2.6, C.cream)).join('') } },

  { type: 'cast', id: 'clinic_clover', name: 'Doctor Clover', size: 'grownup', head: 'person_soft', skin: '#b98059', hair: 'bob', hairColor: '#3d343f', face: 'happy', outfit: 'doctor', outfitColor: '#ffffff', shoes: 'clinic_clogs', hat: 'clinic_head_mirror' },
  { type: 'cast', id: 'clinic_bramble', name: 'Nurse Bramble', size: 'grownup', head: 'badger', skin: '#f1ecee', face: 'happy', outfit: 'clinic_nurse_tunic', outfitColor: '#6fa8b8', shoes: 'clinic_clogs', hat: 'clinic_nurse_cap' },
];
