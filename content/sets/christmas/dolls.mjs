// Christmas dressing up, including robes, wings and halo for a Christmas play.
import { TINT as W } from '../../lib/felt.mjs';
import { TORSO, BELL } from '../../dolls/outfits.mjs';

const CREAM = '#fbf1de', GOLD = '#e9bd57', RED = '#c4453f', PINE = '#4f7d5c';
const SLEEVE = 'M-34-226q-22-6-32 14q-26 46-36 92q12 14 34 6q14-44 40-78q8-24-6-34z';
const WIDE = 'M-34-226q-22-6-32 14q-30 44-48 98q22 18 54 4q10-42 32-80q8-24-6-36z';
const sleeve = (f, c = W) => f.path(SLEEVE, c);
const cuff = (f, c = CREAM) => f.line('M-66-117q-18 12-36-4', f.dark(c, .85), 15) + f.line('M-66-117q-18 12-36-4', c, 10);
const leg = f => f.rect(-42, -68, 30, 50, 12, W);
const LONG = 'M-40-232q40-12 80 0q16 6 20 30q6 90 30 164q4 12-10 16q-80 20-160 0q-14-4-10-16q24-74 30-164q4-24 20-30z';
const outfit = (id, name, color, layers) => ({ type: 'outfit', id, name, color, layers });
const hat = (id, name, main, back) => ({ type: 'hat', id, name, layers: { main, ...(back ? { back } : {}) } });

export default [
  outfit('christmas_pajamas', 'Christmas pajamas', '#c4453f', {
    torso: f => f.path(TORSO, W),
    detail: f => [-200, -176, -122].map((y, i) => f.line(`M-52 ${y}q52 10 104 0`, CREAM, 8)).join('') + [-30, 0, 30].map(x => f.flake(x, -149, 10, CREAM)).join('') + f.line('M-22-231q22 18 44 0', PINE, 8),
    sleeve: f => sleeve(f), sleeveDetail: f => f.line('M-66-184q8 11 22 10M-84-153q9 11 24 9', CREAM, 7) + cuff(f, PINE),
    leg: f => leg(f), legDetail: f => f.line('M-41-52h28M-41-36h28', CREAM, 7),
  }),
  outfit('reindeer_jumper', 'Reindeer jumper', '#4f8f74', {
    under: f => f.path('M-60-118q60 14 120 0l8 56q0 6-8 8q-22 4-48 0l-12-18-12 18q-26 4-48 0q-8-2-8-8z', '#566aa0'),
    torso: f => f.path('M-42-232q42-12 84 0q18 8 20 34l8 92q-70 22-140 0l8-92q2-26 20-34z', W),
    detail: f => f.line('M-18-196q-20-6-20-24M-30-204l-12 0M18-196q20-6 20-24M30-204l12 0', '#8d5c3b', 6) + f.oval(-24, -176, 10, 6, '#b57c52') + f.oval(24, -176, 10, 6, '#b57c52') + f.oval(0, -166, 25, 27, '#b57c52') +
      f.flat(f.d.oval(-9, -173, 3, 4), '#4a2f42') + f.flat(f.d.oval(9, -173, 3, 4), '#4a2f42') + f.oval(0, -155, 9, 8, RED) + f.line('M-62-116q62 18 124 0', CREAM, 9) + f.line('M-22-231q22 20 44 0', CREAM, 8),
    sleeve: f => sleeve(f), sleeveDetail: f => cuff(f), leg: f => f.rect(-42, -68, 30, 50, 12, '#566aa0', { edge: 2 }),
  }),
  outfit('velvet_party_dress', 'Party dress', '#8a3f6a', {
    torso: f => f.path(BELL, W),
    detail: f => f.path('M-3-222q-6 24-36 14q-8-12-2-24q18-4 38 10zM3-222q6 24 36 14q8-12 2-24q-18-4-38 10z', CREAM, 2) + f.line('M-52-146q52 14 104 0', GOLD, 12) + f.path('M0-142c-16-20-32-4-24 4q8 6 24-4q16 10 24 4q8-8-8-18z', GOLD, 1.4) +
      f.line('M-6-138l-12 30M6-138l12 30', GOLD, 6) + [[-44, -94], [-18, -82], [12, -92], [42, -84], [-64, -70], [62, -68], [0, -66]].map(([x, y]) => f.star(x, y, 8, GOLD, { edge: 0 })).join(''),
    sleeve: f => f.path('M-34-226q-28-10-40 20q4 22 34 14q14-14 6-34z', W), sleeveDetail: f => f.line('M-72-204q10 14 32 10', CREAM, 6),
  }),
  outfit('angel_robe', 'Angel robe', '#fff6e2', {
    torso: f => f.path(LONG, W),
    detail: f => f.line('M-36-228q36 44 72 0', GOLD, 8) + f.line('M-52-146q52 16 104 0', GOLD, 9) + f.line('M-4-140l-8 42M4-140l8 42', GOLD, 6) + f.star(0, -184, 13, GOLD) + f.line('M-72-44q72 18 144 0', GOLD, 8),
    sleeve: f => f.path(WIDE, W), sleeveDetail: f => f.line('M-60-114q-24 16-52-2', GOLD, 8),
  }),
  outfit('shepherd_robe', 'Shepherd robe', '#c9a46a', {
    torso: f => f.path(LONG, W),
    detail: f => f.path('M-38-230q-14 80-28 186q12 6 26 8q4-90 14-190zM38-230q14 80 28 186q-12 6-26 8q-4-90-14-190z', '#7e8f5c') + f.tube('M-48-136q48 14 96 0', '#8d5c3b', 9) + f.line('M6-130l6 34M16-132l12 28', '#8d5c3b', 5) + f.stitch('M-56-48q56 14 112 0', '#8d5c3b'),
    sleeve: f => f.path(WIDE, W), sleeveDetail: f => f.line('M-60-114q-24 16-52-2', '#8d5c3b', 6),
  }),

  hat('reindeer_antlers', 'Reindeer antlers', f => [1, -1].map(s => `<g transform="scale(${s} 1)">` + f.tube('M34-362q8-40 40-62M50-394q-18-12-18-34M62-410q22 2 34-14', '#a9714a', 13) + '</g>').join('') +
    f.tube('M-74-328q4-48 74-48t74 48', '#8d5c3b', 9) + f.heart(-58, -356, 11, RED) + f.oval(58, -356, 8, 8, GOLD)),
  hat('play_halo', 'Halo', f => f.glow(0, -418, 66, '#ffe9a8', .7) + f.line('M0-372v-34', '#c9b06a', 4) + f.line(f.d.oval(0, -416, 52, 15), '#c99a3a', 14) + f.line(f.d.oval(0, -416, 52, 15), GOLD, 9) + f.line('M-42-422q20-10 48-10', '#fff3cf', 4)),
  hat('pom_hat', 'Red pom hat', f => f.path('M-72-344q4-74 72-74q50 0 88 40q18 22 30 44q-22 8-30-8q-8-18-24-26q18 24 8 34z', RED) + f.rect(-80, -354, 160, 28, 14, '#fdfaf4') + f.lobe(118, -326, 18, 18, '#fdfaf4')),
  hat('holly_crown', 'Holly crown', f => f.line('M-72-342q72-34 144 0', PINE, 10) + [[-64, -347, -40], [-38, -360, -20], [-10, -366, -6], [20, -366, 8], [48, -358, 22], [66, -346, 40]].map(([x, y, r]) => f.at(x, y, f.path('M-18 0q5-4 6-10q6 4 12-2q6 6 12 0l8 12q-8 4-10 12q-6-6-12 0q-6-6-12-2q-1-6-4-10z', PINE, 1.6), { r })).join('') +
    [[-24, -362], [-14, -356], [32, -362], [40, -354]].map(([x, y]) => f.dot(x, y, 7, RED) + f.dot(x - 2, y - 2, 2, '#fff')).join('')),
  hat('elf_hat', 'Elf hat', f => f.path('M-70-344q10-54 46-84q30-26 84-22q-16 12-10 32q18 34 22 74z', PINE) + f.line('M-48-382q48 14 100 0', CREAM, 7) + f.rect(-80, -352, 160, 24, 11, RED) + f.oval(62, -450, 13, 13, GOLD)),
  hat('shepherd_headcloth', 'Headcloth', f => f.path('M-82-320q-8-86 82-88q90 2 82 88q-30-32-82-36q-52 4-82 36z', '#e9dcc0') + f.line('M-72-366q72-32 144 0', '#8d5c3b', 10),
    f => f.path('M-80-350q-30 70-22 150q34 14 62-6l-6-120zM80-350q30 70 22 150q-34 14-62-6l6-120z', '#d9c8a4') + f.line('M-92-224q18 8 40 0M92-224q-18 8-40 0', '#8d5c3b', 5)),

  { type: 'extra', id: 'angel_wings', name: 'Angel wings', wear: 'back', layers: {
    back: f => [1, -1].map(s => `<g transform="scale(${s} 1)">` + f.path('M22-214q70-92 126-54q20 22-6 46q28 6 16 30q-12 20-42 10q12 30-18 38q-52 10-76-70z', '#fdfaf4') + f.line('M50-204q34-38 72-44M58-182q34-14 72-12M66-162q22 4 42 12', '#d8cfe0', 6) + '</g>').join(''),
    front: f => f.tube('M-34-228q10 24 4 44M34-228q-10 24-4 44', GOLD, 6),
  } },
  { type: 'extra', id: 'jingle_collar', name: 'Jingle collar', wear: 'neck', layers: {
    front: f => f.tube('M-44-230q44 34 88 0', PINE, 16) + [[-34, -210], [-12, -200], [12, -200], [34, -210]].map(([x, y]) => f.oval(x, y, 11, 11, GOLD) + f.line(`M${x - 6} ${y + 3}h12`, '#8d5c3b', 2.4) + f.dot(x, y + 7, 2.6, '#8d5c3b')).join(''),
  } },
  { type: 'shoes', id: 'elf_slippers', name: 'Curly slippers', layers: {
    shoe: f => f.path('M-10-26q-18-10-34 0q-14 4-18-2q-4-10 6-12q-18-4-20 10q-2 26 26 30h40q8 0 8-8z', PINE) + f.oval(-66, -38, 8, 8, GOLD) + f.line('M-38-25q14-6 28 0', RED, 7),
  } },
];
