// Outfits ported from the approved sample. torso/sleeve/leg are near-white and tinted; under and *Detail keep their colours.
// On a detail layer, white at part opacity reads as a lighter shade of the tint, plum at part opacity as a darker one.
import { TINT as W } from '../lib/felt.mjs';

const CREAM = '#fbf1de', SHIRT = '#f7ead0', PLUM = '#3d1f34';

export const BELL = 'M-40-232q40-12 80 0q16 6 20 30q4 74 26 132q4 12-10 16q-76 20-152 0q-14-4-10-16q22-58 26-132q4-24 20-30z';
export const TORSO = 'M-40-232q40-12 80 0q18 8 20 34l6 100q0 16-16 18q-50 10-100 0q-16-2-16-18l6-100q2-26 20-34z';
const BIB = 'M-36-166h72v36q26 4 28 30l2 38q-30 10-58 4l-8-18-8 18q-28 6-58-4l2-38q2-26 28-30z';
const SLEEVE = 'M-34-226q-22-6-32 14q-26 46-36 92q12 14 34 6q14-44 40-78q8-24-6-34z';
const CUFF = 'M-66-117q-18 12-36-4';

const light = (f, d, w, o = .5) => f.line(d, '#fff', w, `opacity="${o}"`);
const deep = (f, d, w, o = .22) => f.line(d, PLUM, w, `opacity="${o}"`);
const stitches = (f, d, o = .7) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="2.2" stroke-dasharray="7 6" stroke-linecap="round" opacity="${o}"/>`;
const collar = (f, c = CREAM) => f.path('M-3-222q-6 24-36 14q-8-12-2-24q18-4 38 10zM3-222q6 24 36 14q8-12 2-24q-18-4-38 10z', c, 2);
const dots = (f, ys, c = CREAM, x = 0, r = 6) => ys.map(y => f.button(x, y, r, c)).join('');
const sleeve = (f, c = W) => f.path(SLEEVE, c);
const cuff = (f, c = CREAM) => f.line(CUFF, f.dark(c, .85), 15) + f.line(CUFF, c, 10);
const leg = (f, c = W) => f.rect(-42, -68, 30, 50, 12, c);
const hem = f => stitches(f, 'M-76-72q76 18 152 0', .75);

const outfit = (id, name, color, layers) => ({ type: 'outfit', id, name, color, layers });

export default [
  outfit('overalls', 'Overalls', '#ffc454', {
    under: f => f.path(TORSO, SHIRT) + f.line('M-52-190h104M-56-168h112', '#e3c196', 5) + collar(f),
    torso: f => f.line('M-34-228l8 66M34-228l-8 66', f.dark(W, .76), 17) + f.line('M-34-228l8 66M34-228l-8 66', W, 13) + f.path(BIB, W),
    detail: f => f.button(-26, -158, 7.5, '#e8ae4a') + f.button(26, -158, 7.5, '#e8ae4a') + f.path(f.d.rect(-22, -128, 44, 30, 9), '#ffffff', { opacity: .18, edge: 0 }) +
      stitches(f, f.d.rect(-16, -122, 32, 18, 5)) + stitches(f, 'M-58-70q22 8 44 2M14-68q22 6 44-2'),
    sleeve: f => sleeve(f, SHIRT), sleeveDetail: f => cuff(f), leg: f => leg(f),
  }),
  outfit('dress', 'Dress', '#e25a79', {
    torso: f => f.path(BELL, W),
    detail: f => collar(f) + dots(f, [-190, -164]) + deep(f, 'M-58-134q58 16 116 0', 6) + hem(f) + [-44, -15, 15, 44].map(x => f.dot(x, -94 - Math.abs(x) / 9 + 5, 5, '#fff', 'opacity=".65"')).join(''),
    sleeve: f => sleeve(f), sleeveDetail: f => cuff(f),
  }),
  outfit('jumper_skirt', 'Jumper and skirt', '#8fb066', {
    torso: f => f.path('M-52-138h104q10 40 30 66q4 10-8 14q-74 18-148 0q-12-4-8-14q20-26 30-66z', f.mix(W, '#6f6a70', .42)) +
      f.path('M-40-232q40-12 80 0q18 8 20 34l4 70q-64 18-128 0l4-70q2-26 20-34z', W),
    detail: f => light(f, 'M-40-130l-16 64M-14-130l-5 70M14-130l5 70M40-130l16 64', 4, .22) + deep(f, 'M-60-134q60 16 120 0', 12) + light(f, 'M-44-138v8M-26-134v8M-8-132v8M10-132v8M28-134v8M46-138v8', 3, .45) +
      light(f, 'M-26-228q26 26 52 0', 9, .55) + f.heart(0, -178, 14, CREAM),
    sleeve: f => sleeve(f), sleeveDetail: f => cuff(f, '#e9dcc4'),
  }),
  outfit('apron', 'Apron dress', '#7ebdd0', {
    torso: f => f.path(BELL, W),
    detail: f => collar(f, SHIRT) + f.path('M-30-194h60l4 50q28 4 24 70q-58 20-116 0q-4-66 24-70z', CREAM) + f.line('M-28-194l-16-32M28-194l16-32M-36-144h72', CREAM, 8) +
      f.stitch('M-28-188h56', f.PAL.berry) + f.path('M-24-122h48q0 36-24 36t-24-36z', '#f4e3c4') + f.heart(0, -108, 10, f.PAL.berry),
    sleeve: f => sleeve(f), sleeveDetail: f => cuff(f),
  }),
  outfit('raincoat', 'Raincoat', '#ffc454', {
    torso: f => f.path(BELL, W),
    detail: f => deep(f, 'M0-214V-58', 4) + [-192, -152, -112].map(y => f.line(`M-16 ${y}h32`, '#8d5c3b', 5) + f.rect(6, y - 7, 18, 13, 6, CREAM)).join('') +
      f.path('M-3-222q-6 24-36 14q-8-12-2-24q18-4 38 10zM3-222q6 24 36 14q8-12 2-24q-18-4-38 10z', '#f6e3c5', 2) +
      [-62, 24].map(x => `<path d="M${x}-124h38v12q-4 24-19 24t-19-24z" fill="${PLUM}" opacity=".14"/>` + stitches(f, `M${x + 6}-118h26`)).join('') + hem(f) + light(f, 'M-54-184q-10 40-12 96', 7, .45),
    sleeve: f => sleeve(f), sleeveDetail: f => cuff(f, '#e9dcc4'),
  }),
  outfit('pajamas', 'Pajamas', '#9b7ebd', {
    torso: f => f.path(TORSO, W),
    detail: f => light(f, 'M0-214v128', 4, .45) + collar(f, '#efe6f6') + dots(f, [-182, -150, -118], CREAM, 10, 5) +
      [[-34, -184], [-30, -118], [36, -166], [38, -104], [-38, -150], [-14, -96]].map(([x, y], i) => i % 2 ? f.dot(x, y, 4.5, '#fff3cf') : f.flat(`M${x + 4} ${y - 8}a9 9 0 1 0 5 13a8 8 0 0 1-5-13z`, '#fff3cf')).join('') +
      light(f, 'M-58-90q58 14 116 0', 5, .45),
    sleeve: f => sleeve(f), sleeveDetail: f => cuff(f, '#efe6f6'), leg: f => leg(f),
    legDetail: f => f.line('M-41-34h28', CREAM, 7),
  }),
  outfit('tee_shorts', 'Tee and shorts', '#ff8954', {
    under: f => f.path('M-60-118q60 14 120 0l8 56q0 6-8 8q-22 4-48 0l-12-18-12 18q-26 4-48 0q-8-2-8-8z', '#566aa0') + f.stitch('M-56-64h38M18-64h38', '#566aa0'),
    torso: f => f.path('M-40-232q40-12 80 0q18 8 20 34l8 90q-68 20-136 0l8-90q2-26 20-34z', W),
    detail: f => f.line('M-22-231q22 20 44 0', CREAM, 8) + f.star(0, -164, 27, CREAM) + f.star(0, -163, 13, '#e8ae4a') + stitches(f, 'M-58-116q58 16 116 0'),
    sleeve: f => f.path('M-34-226q-22-6-32 14q-12 20-20 40q14 16 38 10q12-18 24-30q8-24-10-34z', W),
    sleeveDetail: f => f.line('M-84-171q14 14 34 8', CREAM, 7),
    leg: f => f.rect(-43, -68, 32, 20, 9, '#566aa0'),
  }),
  outfit('coat', 'Warm coat', '#479089', {
    torso: f => f.path('M-42-232q42-12 84 0q18 6 22 32q6 76 28 144q2 12-12 14q-80 22-160 0q-14-2-12-14q22-68 28-144q4-26 22-32z', W),
    detail: f => deep(f, 'M3-192V-48', 5) + f.path('M-38-236q-10 34 18 46l20-26 20 26q28-12 18-46q-38 24-76 0z', SHIRT) +
      [-166, -134, -102].map(y => dots(f, [y], '#e8ae4a', -15, 7) + dots(f, [y], '#e8ae4a', 21, 7)).join('') + deep(f, 'M-66-90l34-4M34-94l34 4', 7) + stitches(f, 'M-82-58q82 22 164 0'),
    sleeve: f => sleeve(f), sleeveDetail: f => cuff(f, SHIRT),
    leg: f => leg(f, SHIRT), legDetail: f => f.line('M-40-46h26M-40-36h26', f.PAL.berry, 4),
  }),
  outfit('doctor', 'Doctor', '#ffffff', {
    under: f => f.path(TORSO, '#8fc3c9'),
    torso: f => f.path('M-40-232q10-4 20-4l20 56 20-56q10 0 20 4q18 8 20 34q6 76 22 132q2 10-10 12q-22 6-52 4l-10-96-10 96q-30 2-52-4q-12-2-10-12q16-56 22-132q2-26 20-34z', W),
    detail: f => f.path('M-20-236l20 56-30-12-4-12-12-6z', '#eef5f6', 2) + f.path('M20-236l-20 56 30-12 4-12 12-6z', '#eef5f6', 2) +
      [-48, 48].map(x => f.path(`M${x - 18}-118h36v18q0 14-18 14t-18-14z`, '#eef5f6', 2) + f.stitch(`M${x - 12}-111h24`, '#8fc3c9')).join('') + f.line('M44-134v20M54-130v16', f.PAL.berry, 5) +
      f.tube('M-25-230q-22 58-2 78q18 12 16 28', f.PAL.plum, 5) + f.tube('M25-230q14 34 6 56', f.PAL.plum, 5) + f.oval(-11, -116, 13, 13, f.PAL.silver) + f.oval(31, -172, 7, 7, f.PAL.silver) +
      f.rect(-58, -178, 24, 13, 4, f.PAL.berry),
    sleeve: f => sleeve(f), sleeveDetail: f => cuff(f, '#d3e7ea'), leg: f => leg(f, '#8fc3c9'),
  }),
  outfit('baker', 'Baker', '#ffffff', {
    torso: f => f.path(TORSO, W),
    detail: f => f.path('M-52-136q52 12 104 0l12 72q-64 18-128 0z', SHIRT) + f.tube('M-58-138q58 14 116 0', '#a9714a', 8) + f.path('M-20-112h40q0 30-20 30t-20-30z', '#f4e3c4', 2) +
      f.path('M-32-234q32 16 64 0l-8 18-20 20q-4 3-8 0l-20-20z', f.PAL.berry) + f.oval(0, -212, 8, 8, f.PAL.berry) + dots(f, [-184, -160], '#d9c6a8', -22) + dots(f, [-184, -160], '#d9c6a8', 22),
    sleeve: f => sleeve(f), sleeveDetail: f => cuff(f),
    leg: f => leg(f, '#9a8d9e'), legDetail: f => f.line('M-40-52h26M-40-36h26M-32-64v42M-22-64v42', '#fbf1de', 3, 'opacity=".5"'),
  }),
];
