// Animals and toys that come to be mended. Each has a waiting picture (clinic_sore_*) and a mended one.
// The waiting ones are never upset: a loose stitch, a droopy ear, a hopeful little face.
import { item, face, C, plaster, wrap, bow } from './art.mjs';

const BEAR = '#c68a5a', BUN = '#c9b8d8', PUP = '#e3b377', CAT = '#9aa6b8', BIRD = '#6fa8b8';
const fluff = (f, x, y, s = 1) => f.at(x, y, [[-9, 0, 11], [7, 3, 10], [0, -9, 11]].map(([a, b, r]) => f.oval(a, b, r, r, C.white, { edge: 1.4 })).join(''), { s });
const joy = f => f.heart(48, -132, 12, C.berry) + f.star(-52, -122, 10, C.honey);

const teddy = w => f => f.shade(0, -3, 62, 9) + [-1, 1].map(s => f.oval(s * 34, -126, 17, 17, BEAR) + f.oval(s * 34, -126, 8, 8, '#e8bd93') + f.oval(s * 30, -14, 22, 15, BEAR) + f.oval(s * 30, -14, 11, 8, '#e8bd93')).join('') +
  f.oval(0, -44, 36, 36, BEAR, 1) + f.oval(-40, -54, 14, 22, BEAR) + f.oval(40, w ? -68 : -46, 14, 22, BEAR) + f.oval(0, -100, 44, 38, BEAR) + f.oval(0, -86, 20, 15, '#f0d3b0') + f.oval(0, -93, 8, 6, C.ink) + face(f, 0, -106, .95, w ? 'happy' : 'meh') +
  (w ? f.rect(-17, -52, 34, 32, 9, C.moss, 1) + f.heart(0, -36, 9, C.cream) + bow(f, 0, -62, C.berry, .8) + joy(f)
    : f.line('M-8-56q14 16 0 34', C.woodD, 3) + f.line('M-12-48l12 4M-8-34l13 2M-12-24l11-6', C.cream, 3) + fluff(f, 6, -38));

const bunny = w => f => f.shade(0, -3, 52, 8) + f.path('M-32-104q-20-60 4-62t18 62z', BUN) + f.line('M-21-116q-8-20-2-34', C.pink, 8) +
  (w ? f.path('M10-104q-6-60 18-62t4 62z', BUN) + f.line('M21-116q2-22 4-34', C.pink, 8) : f.path('M12-108q4-34 34-34q30 4 28 32q-2 16-16 12q-2-22-18-22q-12 2-12 18z', BUN) + f.line('M24-118q6-16 22-14', C.pink, 7)) +
  [-1, 1].map(s => f.oval(s * 24, -10, 20, 12, BUN)).join('') + f.path('M-32-10q-12-54 32-54t32 54q-32 12-64 0z', BUN) + f.oval(0, -28, 17, 18, '#ece4f4', 1) + f.oval(0, -82, 40, 33, BUN) + face(f, 0, -86, .95, w ? 'happy' : 'meh') + f.heart(0, -76, 5, C.pink) +
  (w ? wrap(f, 22, -126, 34, 17, -6) + bow(f, 32, -126, C.mint, .55) + joy(f) : '');

const puppy = w => f => f.shade(0, -3, 68, 9) + f.tube(w ? 'M34-30q34-6 34-46' : 'M34-22q30 4 40-10', PUP, 15) + f.path('M-36-8q-16-70 36-70t36 70q-36 12-72 0z', PUP) + f.oval(0, -30, 18, 24, '#f6e0bd', 1) +
  f.rect(-30, -34, 22, 32, 10, PUP) + (w ? f.rect(8, -34, 22, 32, 10, PUP) + wrap(f, 19, -18, 30, 20) + bow(f, 19, -20, C.berry, .5) : f.at(34, -36, f.rect(-10, -4, 22, 36, 10, PUP), { r: -50 }) + f.oval(52, -20, 11, 10, '#f2a9a0')) +
  f.oval(0, -96, 46, 38, PUP) + [-1, 1].map(s => f.path(`M${s * 30}-128q${s * 36} -2 ${s * 30} 46q${-s * 4} 18 ${-s * 20} 6q${-s * 2}-24 ${-s * 18}-36z`, C.woodD)).join('') + f.oval(0, -80, 24, 17, '#f6e0bd') + f.oval(0, -90, 10, 7, C.ink) + face(f, 0, -104, .95, w ? 'happy' : 'meh') +
  (w ? f.path('M-6-70q6 16 12 0z', C.pink, 1.5) + joy(f) : '');

const kitten = w => f => f.shade(0, -3, 60, 9) + f.tube(w ? 'M32-16q42-4 26-60' : 'M32-14q30 8 36-8', CAT, 13) + f.path('M-34-6q-12-66 34-66t34 66q-34 10-68 0z', CAT) + f.oval(0, -26, 16, 22, '#e4e8f0', 1) + [-18, 18].map(x => f.oval(x, -10, 13, 10, CAT)).join('') +
  [-1, 1].map(s => f.path(`M${s * 42}-100l${-s * 4}-44q${-s * 18} 4 ${-s * 26} 20z`, CAT) + f.path(`M${s * 35}-110l${-s * 2}-22l${-s * 12} 11z`, C.pink, 1)).join('') + f.oval(0, -92, 45, 35, CAT) + face(f, 0, -96, .95, w ? 'happy' : 'meh') + f.heart(0, -86, 5, C.pink) +
  f.line('M-30-84l-22-4M-30-78l-21 4M30-84l22-4M30-78l21 4', '#e4e8f0', 2.4) +
  (w ? bow(f, 0, -58, C.honey, .9) + joy(f) : f.path('M-34-66q34 18 68 0q6 14-4 18q-30 12-60 0q-10-6-4-18z', C.berry) + f.rect(8, -56, 18, 36, 7, C.berry) + f.line('M-24-56q24 8 48 0M10-28h14', C.cream, 3));

const birdie = w => f => f.shade(0, -3, 46, 7) + f.tube('M-12-16v14M14-16v14', C.orange, 6) + f.path('M32-42q28-2 38-22q8 30-30 40z', f.dark(BIRD, .85)) + f.oval(0, -54, 44, 42, BIRD) + f.oval(-6, -36, 27, 22, '#cfe8ee', 1) + face(f, -10, -68, .8, w ? 'happy' : 'meh') + f.path('M-20-58l10-4l10 4l-10 12z', C.orange) +
  f.tube('M-4-94q-4-18-14-18M4-95q2-18 14-20', BIRD, 7) +
  (w ? f.path('M16-66q40-28 46-6q-8 26-42 22z', f.lite(BIRD, .2)) + f.line('M28-60q16-10 26-6', '#fff', 3) + joy(f) : f.path('M18-56q36 2 40 34l-12-4l-2 12l-10-10q-18-8-16-32z', f.lite(BIRD, .2)) + f.path('M52-6q18-22 28-6q-12 14-28 6z', f.lite(BIRD, .2), 1.6));

const tortoise = w => f => f.shade(0, -3, 84, 9) + [-44, 26].map(x => f.rect(x, -28, 28, 26, 11, C.leaf)).join('') + f.oval(68, -44, 30, 28, C.leaf) + face(f, 70, -50, .65, w ? 'happy' : 'meh') +
  f.path('M-72-22q0-84 66-84t66 84q-66 18-132 0z', C.woodD) + f.stitch('M-56-36q50 14 100 0', C.woodD) + [[-6, -74, 24], [-44, -50, 17], [34, -50, 17]].map(([x, y, r]) => f.oval(x, y, r, r * .85, C.wood)).join('') +
  (w ? f.at(-6, -74, f.rect(-23, -21, 46, 42, 9, C.berry, 1) + f.heart(0, 0, 11, C.cream), { r: -10 }) + f.star(-48, -108, 11, C.honey) + f.heart(30, -112, 11, C.berry)
    : f.line('M-8-100l8 16l-14 10l12 14l-6 14', C.cream, 5) + f.line('M-8-100l8 16l-14 10l12 14l-6 14', C.ink, 2));

const robot = w => f => f.shade(0, -3, 56, 8) + [-22, 22].map(x => f.rect(x - 15, -28, 30, 26, 8, C.plum)).join('') + f.tube('M-38-76q-26 6-18 34', C.silver, 11) + (w ? f.tube('M38-76q28-6 22-40', C.silver, 11) + f.oval(60, -120, 10, 10, C.honey) : f.line('M40-72q12 0 4 8q14 0 4 10q14 2 2 12', C.grey, 5) + f.oval(52, -28, 10, 10, C.honey)) +
  f.rect(-40, -96, 80, 72, 15, C.teal, 1) + (w ? f.heart(0, -58, 18, C.berry) : f.rect(-18, -76, 36, 34, 7, C.plum) + f.line('M-8-60q16-12 8 2t10 4', C.silver, 4)) +
  f.tube(w ? 'M0-146v-16' : 'M0-146q0-12 16-10', C.silver, 6) + f.oval(w ? 0 : 20, w ? -166 : -154, 9, 9, w ? C.honey : C.grey) + f.rect(-35, -148, 70, 50, 17, C.silver) + face(f, 0, -128, .9, w ? 'happy' : 'meh') + (w ? f.star(-52, -140, 11, C.honey) : '');

const car = w => f => { const wheel = (x, y) => f.oval(x, y, 23, 23, C.plum) + f.oval(x, y, 9, 9, C.honey);
  const body = f.path('M-82-30q-6-36 28-38q10-40 52-40t48 40q40 4 38 38q0 10-12 10h-142q-10 0-12-10z', C.berry) + f.path('M-38-68q8-28 34-28v28zM8-96q26 2 32 28h-32z', '#cfe8ee') + face(f, 62, -54, .55, w ? 'happy' : 'meh') + f.oval(-70, -44, 8, 8, C.honey) + f.stitch('M-64-34h112', C.berry);
  return f.shade(0, -3, 92, 9) + (w ? body + wheel(-48, -24) + wheel(48, -24) + f.star(-66, -96, 11, C.honey) + f.heart(60, -98, 11, C.berry) : f.at(0, 0, f.at(0, 4, body, { r: -5 }) + wheel(48, -22), {}) + f.oval(-72, -14, 24, 13, C.plum) + f.oval(-72, -14, 9, 5, C.honey)); };

const elephant = w => { const G = '#8fa9c9'; return f => f.shade(0, -3, 66, 9) + [-1, 1].map(s => f.oval(s * 46, -94, 30, 36, G) + f.oval(s * 49, -94, 17, 22, C.pink)).join('') + [-26, 26].map(x => f.rect(x - 17, -34, 34, 32, 13, G)).join('') +
  f.oval(0, -48, 40, 34, G, 1) + f.oval(0, -100, 40, 36, G) + face(f, 0, -110, .9, w ? 'happy' : 'meh') +
  (w ? f.tube('M0-90q-2 40 20 38q16-4 14-20', G, 18) + f.at(-40, -92, f.rect(-13, -13, 26, 26, 6, C.honey, 1), { r: 12 }) + wrap(f, 4, -66, 27, 15) + joy(f)
    : f.tube('M0-90q-4 34 6 48', G, 18) + f.line('M-48-112l12 14l-10 10l10 14', C.ink, 2.6) + fluff(f, -38, -90, .8)); };

const friends = [
  ['teddy', 'Teddy', [128, 148], teddy, ['toy', 'soft'], 'squeak'],
  ['bunny', 'Bunny', [120, 170], bunny, ['toy', 'soft', 'animal'], 'squeak'],
  ['puppy', 'Puppy', [160, 140], puppy, ['animal', 'soft'], 'woof'],
  ['kitten', 'Kitten', [150, 148], kitten, ['animal', 'soft'], 'meow'],
  ['birdie', 'Bluebird', [150, 118], birdie, ['animal'], 'tweet'],
  ['tortoise', 'Tortoise', [200, 120], tortoise, ['animal'], 'wood'],
  ['robot', 'Wind-up robot', [132, 176], robot, ['toy'], 'click'],
  ['car', 'Toy car', [180, 112], car, ['toy', 'vehicle'], 'toot'],
  ['elephant', 'Rag elephant', [156, 140], elephant, ['toy', 'soft', 'animal'], 'horn'],
];

export default friends.flatMap(([id, name, size, draw, tags, sound]) => [
  item(`clinic_sore_${id}`, `${name} waiting to be mended`, size, draw(false), [...tags, 'clinic_sore'], { weight: 'light', tap: { sound: 'cloth' } }),
  item(`clinic_${id}`, `${name}, all mended`, size, draw(true), tags, { weight: 'light', tap: { sound, effect: 'hearts' } }),
]);
