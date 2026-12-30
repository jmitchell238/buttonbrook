// Yarn hair, tinted with a yarn colour. `back` sits behind the body, `front` over the face, `detail` (ties) keeps its colour.
// The first eight styles are the approved sample's.
import { TINT_HAIR as C } from '../lib/felt.mjs';

const SHINE = '#ffffff', DEEP = '#948d8c';
const yarn = (f, x, y, a, b) => f.lobe(x, y, a, b, C);
const strands = f => f.line('M-58-336q20-30 56-32M-66-318q8-30 32-44M10-366q36 4 52 34M24-350q24 8 36 32', SHINE, 3, 'opacity=".8"') +
  f.line('M-44-340q18-22 44-24M8-354q28 4 44 28', DEEP, 2.5, 'opacity=".75"');
const cap = (f, d) => f.path(d, C) + strands(f);
const groove = (f, d) => f.line(d, DEEP, 3, 'opacity=".8"');
const gloss = (f, d, w = 4) => f.line(d, SHINE, w, 'opacity=".8"');
const tie = (f, x, y, c, r = 13) => f.oval(x, y, r, r, c, { edge: 2 });
const FRINGE = 'M-78-290q-8-84 78-86q86 2 78 86q-10-22-22-28q-4-24-20-24q-28 28-92 30q-16 6-22 22z';
const style = (id, name, layers) => ({ type: 'hair', id, name, layers });

export default [
  style('bun', 'Bun', {
    back: f => yarn(f, 0, -392, 36, 30) + f.path('M-78-290q-8-88 78-90q86 2 78 90l-6 34q-72 26-144 0z', C),
    front: f => cap(f, 'M-78-292q-6-82 78-84q84 2 78 84q-16-46-44-52q-34 16-76 14q-26 6-36 38z'),
    detail: f => f.line('M-28-376q28 12 56 0', f.PAL.berry, 7),
  }),
  style('braids', 'Braids', {
    back: f => f.path('M-80-290q-8-88 80-90q88 2 80 90v24h-160z', C) + [-1, 1].map(s => yarn(f, s * 84, -262, 21, 22) + yarn(f, s * 90, -228, 19, 20) + yarn(f, s * 93, -197, 16, 18) +
      f.line(`M${s * 88}-170l-4 16M${s * 94}-169v18M${s * 100}-170l4 16`, C, 5)).join(''),
    front: f => cap(f, 'M-78-288q-10-86 78-88q88 2 78 88q-20-44-70-58q-4 22-86 58z'),
    detail: f => f.oval(-94, -176, 11, 8, f.PAL.honey) + f.oval(94, -176, 11, 8, f.PAL.honey),
  }),
  style('bob', 'Bob', {
    back: f => f.path('M-90-290q-6-92 90-94q96 2 90 94q0 46 10 64q-28 18-50-2h-100q-22 20-50 2q10-18 10-64z', C) + groove(f, 'M-80-290q0 36-8 56M80-290q0 36 8 56M-62-270v36M62-270v36'),
    front: f => cap(f, FRINGE),
  }),
  style('short', 'Short', {
    back: f => f.path('M-80-292q-6-86 80-88q86 2 80 88q-4 18-12 24h-136q-8-6-12-24z', C),
    front: f => cap(f, 'M-78-300q-4-76 78-78q82 2 78 78q-8-20-18-24l-8-10-14 8-12-14-16 10-14-12-16 14-14-6-12 14q-22 4-32 20z'),
  }),
  style('curls', 'Curls', {
    back: f => [[-70, -348], [-90, -308], [-86, -264], [-38, -378], [10, -388], [54, -372], [82, -334], [92, -290], [78, -250], [-62, -246]].map(([x, y]) => yarn(f, x, y, 29, 28)).join(''),
    front: f => [[-54, -346], [-20, -362], [18, -364], [52, -346]].map(([x, y]) => yarn(f, x, y, 22, 20)).join(''),
  }),
  style('ponytail', 'Ponytail', {
    back: f => f.path('M50-366q70-20 70 50q0 50 26 70q-30 20-56-10q-22-28-18-62q-4-20-24-26z', C) + gloss(f, 'M72-354q28 8 30 44q2 36 24 56') + f.path('M-78-290q-8-88 78-90q86 2 78 90l-8 30q-70 24-140 0z', C),
    front: f => cap(f, 'M-78-290q-10-86 78-86q88 0 78 86q-6-38-30-52q-48 30-102 18q-16 10-24 34z'),
    detail: f => tie(f, 56, -362, f.PAL.blue),
  }),
  style('puffs', 'Two puffs', {
    back: f => yarn(f, -76, -364, 42, 40) + yarn(f, 76, -364, 42, 40) + f.path('M-80-290q-8-88 80-90q88 2 80 90l-10 26q-70 22-140 0z', C),
    front: f => cap(f, 'M-78-296q-4-78 78-80q82 2 78 80q-18-40-40-46q-38 14-76 0q-24 8-40 46z'),
    detail: f => tie(f, -50, -362, f.PAL.berry, 9) + tie(f, 50, -362, f.PAL.berry, 9),
  }),
  style('long', 'Long', {
    back: f => f.path('M-86-294q-8-90 86-92q94 2 86 92q-4 50 16 92q6 34-22 46q-16 6-30-4q-20 10-34-2h-32q-14 12-34 2q-14 10-30 4q-28-12-22-46q20-42 16-92z', C) +
      gloss(f, 'M-76-280q4 60-14 110M76-280q-4 60 14 110M-52-250q0 50-10 80M52-250q0 50 10 80'),
    front: f => cap(f, FRINGE),
  }),
  style('swoop', 'Side sweep', {
    back: f => f.path('M-80-292q-6-86 80-88q86 2 80 88q4 34-8 48q-18 8-30-2h-84q-12 10-30 2q-12-14-8-48z', C),
    front: f => cap(f, 'M-80-288q-10-88 80-90q90 0 80 90q-8-18-18-30q-6-18-18-26q-26 36-112 30q-8 8-12 26z') + gloss(f, 'M40-352q-24 26-78 30', 3),
  }),
  style('pigtails', 'Pigtails', {
    back: f => [-1, 1].map(s => f.path(`M${s * 68}-338q${s * 58}-10 ${s * 58} 52q0 34 ${s * 10} 58q${-s * 34} 16 ${-s * 52}-16q${-s * 14}-26 ${-s * 4}-52z`, C) + gloss(f, `M${s * 86}-326q${s * 24} 8 ${s * 26} 46q0 24 ${s * 10} 42`)).join('') +
      f.path('M-80-290q-8-88 80-90q88 2 80 90l-8 28q-72 22-144 0z', C),
    front: f => cap(f, 'M-78-288q-10-86 78-88q88 2 78 88q-22-40-74-54l-4-10-4 10q-52 14-74 54z'),
    detail: f => tie(f, -80, -326, f.PAL.honey) + tie(f, 80, -326, f.PAL.honey),
  }),
  style('locs', 'Locs', {
    back: f => [-90, -74, -58, -42, 42, 58, 74, 90].map((x, i) => f.tube(`M${x * .6}-360Q${x * 1.18}-334 ${x * 1.12 + (i % 2) * 4}-${216 + (i % 3) * 14}`, C, 17)).join(''),
    front: f => cap(f, 'M-78-296q-6-80 78-82q84 2 78 82q-22-38-78-40q-56 2-78 40z') +
      [[-50, -84, -272], [-34, -66, -338], [34, 66, -338], [50, 84, -272]].map(([a, b, y]) => f.tube(`M${a * .6}-372Q${b}-${y < -300 ? 368 : 352} ${b}${y}`, C, 15)).join(''),
  }),
  style('crop', 'Close crop', {
    front: f => {
      const d = 'M-77-302C-82-352-50-375 0-375C50-375 82-352 77-302Q70-308 68-320C58-340 34-348 0-348C-34-348-58-340-68-320Q-70-308-77-302Z';
      let knots = '';
      for (let y = -370, r = 0; y < -304; y += 11, r++) for (let x = -76 + (r % 2) * 6; x < 80; x += 12) knots += f.line(`M${x} ${y}a3.6 3.6 0 1 1 4 4`, DEEP, 2.4) + f.line(`M${x - 1.4} ${y - 1.4}q2-3 5-1`, SHINE, 2);
      return f.path(d, C) + f.clip(d, knots);
    },
  }),
];
