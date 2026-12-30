// The pictures on the round buttons. Each is 100 x 100, origin at the bottom centre (x -50..50, y -100..0); the engine
// draws the cream button and its plum ring. No words. Every one has its own shape, and a strong plum outline.
const PLUM = '#5b3a52', INK = '#4a2f42', CREAM = '#fbf1de', BERRY = '#c8506b', HONEY = '#e8ae4a', BLUE = '#6fa8b8',
  MOSS = '#7e9b5b', WOOD = '#b57c52', PINE = '#4f7d5c', RED = '#c4453f', NAVY = '#48578c';

const felt = (f, d, c, w = 4) => f.path(d, c, { edgeColor: PLUM, edge: w });
/** A fat stroke with a plum rim. */
const bar = (f, d, c, w = 12, rim = 4) => f.line(d, PLUM, w + rim * 2) + f.line(d, c, w) + f.line(d, f.lite(c, .4), w * .22, 'transform="translate(-1.6 -2)" opacity=".8"');
const oval = (f, x, y, rx, ry, c, w = 4) => felt(f, f.d.oval(x, y, rx, ry), c, w);
const rect = (f, x, y, w, h, r, c, e = 4) => felt(f, f.d.rect(x, y, w, h, r), c, e);
const icon = (name, art) => ({ name, size: [100, 100], art });

const horn = (f, c) => felt(f, 'M-42-64q0-6 6-6h14l22-19q8-5 8 4v70q0 9-8 4l-22-19h-14q-6 0-6-6z', c, 5);
const star = (f, x, y, r, c = HONEY) => felt(f, f.d.star(x, y, r, 5, .5), c, 3);
const sunFace = (f, x, y) => f.line(`M${x - 13} ${y - 4}q5-6 10 0M${x + 3} ${y - 4}q5-6 10 0M${x - 9} ${y + 7}q9 9 18 0`, INK, 3.6);

export default [
  // a folded quilt map with a path to a heart
  icon('map', f => {
    const d = 'M-44-82L-15-93L15-81L44-92V-18L15-7L-15-19L-44-8Z';
    return f.path(d, CREAM, 0) + f.flat('M-44-82L-15-93V-19L-44-8Z', MOSS) + f.flat('M-15-93L15-81V-7L-15-19Z', HONEY) + f.flat('M15-81L44-92V-18L15-7Z', BLUE) +
      f.line('M-15-93V-19M15-81V-7', PLUM, 3) + f.line('M-33-26q10-30 30-18t30-22', CREAM, 6, 'stroke-dasharray="7 9"') + f.heart(28, -66, 12, BERRY, { edgeColor: PLUM, edge: 3 }) +
      f.line(d, PLUM, 5);
  }),
  icon('back', f => bar(f, 'M-4-84L-38-50L-4-16M-34-50H38', BERRY, 17, 5)),
  // a little house with an arcade cabinet's joystick and buttons
  icon('home', f => felt(f, 'M-34-58V-12q0 6 6 6h56q6 0 6-6V-58L0-88Z', CREAM, 5) + bar(f, 'M-42-54L0-91L42-54', BERRY, 11) +
    rect(f, -24, -48, 48, 26, 6, NAVY, 3.5) + f.line('M-10-31v-11', CREAM, 4.5) + f.dot(-10, -43, 5.5, BERRY) + f.dot(6, -34, 5, HONEY) + f.dot(17, -39, 5, MOSS) +
    rect(f, -10, -20, 20, 14, 3, WOOD, 3)),
  // a chest with one drawer pulled out, things peeping from it
  icon('drawer', f => rect(f, -38, -90, 76, 64, 8, WOOD, 5) + rect(f, -28, -80, 56, 18, 5, '#d3a173', 3.5) + f.dot(0, -71, 5, PLUM) +
    oval(f, -22, -50, 13, 13, BERRY, 3.5) + star(f, 4, -54, 16) + rect(f, 17, -60, 17, 24, 5, BLUE, 3.5) +
    felt(f, 'M-42-46H42L46-14q0 6-6 6h-80q-6 0-6-6z', '#d3a173', 5) + rect(f, -13, -32, 26, 10, 5, HONEY, 3.5)),
  // a little bird looking back, and an arrow that curls back over it
  icon('undo', f => felt(f, 'M-20-52q30-12 46 8q18-2 20-16q4 16-8 26q-6 32-36 30q-28-2-30-24z', BLUE, 4.5) + felt(f, 'M2-32q18-12 30-2q-8 18-28 12z', '#4f8595', 3.5) +
    oval(f, -16, -46, 22, 22, BLUE, 4.5) + felt(f, 'M-35-52L-48-43L-33-37Z', HONEY, 3.5) + f.dot(-22, -50, 5, INK) + f.dot(-20.5, -52, 1.8, '#fff') +
    f.line('M-4-12v9M12-13v10', PLUM, 5) + bar(f, 'M36-66C28-96-12-100-28-78', BERRY, 9, 3.5) + felt(f, 'M-40-88L-37-63L-14-74Z', BERRY, 4)),
  // a whole sun
  icon('day', f => {
    let rays = '';
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; rays += `M${(Math.cos(a) * 33).toFixed(1)} ${(-50 + Math.sin(a) * 33).toFixed(1)}L${(Math.cos(a) * 43).toFixed(1)} ${(-50 + Math.sin(a) * 43).toFixed(1)}`; }
    return bar(f, rays, HONEY, 8, 3) + oval(f, 0, -50, 25, 25, '#ffd45e', 4.5) + sunFace(f, 0, -50);
  }),
  // half a sun sinking into the hills, under a pink evening sky
  icon('dusk', f => felt(f, 'M-44-36C-44-96 44-96 44-36Z', '#8f6f9f', 4) + f.flat('M-38-36C-36-74 36-74 38-36Z', '#e58b98') +
    felt(f, 'M-28-36a28 28 0 0 1 56 0z', '#ff9d4a', 4) + f.line('M-12-48q5-6 10 0M2-48q5-6 10 0', INK, 3.4) +
    felt(f, 'M-46-36q24-12 46 0t46 0v20q0 10-10 10h-72q-10 0-10-10z', MOSS, 4.5) + f.line('M-28-22q12-6 24 0M6-18q12-6 24 0', CREAM, 4.5)),
  icon('night', f => oval(f, 0, -50, 45, 45, '#39356b', 4) + felt(f, 'M-2-85C-30-78-42-48-28-28C-14-8 20-8 34-28C6-28-14-52-2-85Z', '#ffe9a8', 3) +
    f.line('M-22-42q4-5 8 0M-14-28q5 4 10 0', INK, 3) + star(f, 18, -67, 11, '#fff2c4') + star(f, 27, -45, 7, '#fff2c4')),
  icon('hand', f => felt(f, 'M-20-8C-30-20-46-38-46-46q2-11 13-6l9 11V-77q0-9 8-9t8 9v24v-32q0-9 8-9t8 9v32v-27q0-9 8-9t8 9v27v-14q0-9 8-9t8 9v36q0 22-14 33z', '#f0c29a', 4.5) +
    f.heart(5, -30, 12, BERRY, { edgeColor: PLUM, edge: 2.5 })),
  icon('sound_on', f => horn(f, BERRY) + bar(f, 'M17-64q12 14 0 28M31-76q22 26 0 52', HONEY, 8, 3)),
  icon('sound_off', f => horn(f, '#b9b3b8') + bar(f, 'M14-66L44-34M44-66L14-34', RED, 10, 3.5)),
  // a wrapped present
  icon('store', f => rect(f, -36, -58, 72, 52, 6, BERRY, 5) + rect(f, -43, -74, 86, 22, 7, '#d96c86', 5) + f.flat(f.d.rect(-9, -72, 18, 64, 0), HONEY) +
    felt(f, 'M0-74C-14-100-40-96-32-80q6 10 32 6z', HONEY, 4) + felt(f, 'M0-74C14-100 40-96 32-80q-6 10-32 6z', HONEY, 4) + oval(f, 0, -76, 9, 8, HONEY, 4)),
  // open this present: the lid flies off and stars burst out
  icon('get', f => rect(f, -32, -40, 64, 34, 6, BERRY, 5) + rect(f, -38, -52, 76, 16, 6, '#d96c86', 5) + f.flat(f.d.rect(-8, -50, 16, 42, 0), HONEY) +
    `<g transform="translate(-8 -76) rotate(-22)">${rect(f, -28, -7, 56, 15, 6, '#d96c86', 4.5) + felt(f, 'M0-7C-8-24-27-19-20-10q4 5 20 3ZM0-7C8-24 27-19 20-10q-4 5-20 3Z', HONEY, 3.5)}</g>` +
    star(f, 27, -76, 15) + star(f, -36, -63, 9, BLUE) + star(f, 40, -54, 8, MOSS)),
  // a needle with its thread through the eye, on a button
  icon('sew', f => oval(f, 18, -30, 26, 26, BLUE, 4.5) + [[10, -38], [26, -38], [10, -22], [26, -22]].map(([x, y]) => f.dot(x, y, 4.2, PLUM)).join('') +
    f.line('M25-77C50-70 36-52 18-30C-4-6-46-10-38-36C-30-60-4-40-14-66', PLUM, 10) + f.line('M25-77C50-70 36-52 18-30C-4-6-46-10-38-36C-30-60-4-40-14-66', BERRY, 5) +
    felt(f, 'M-45-37L22-86q11-8 18 1q6 10-6 16Z', '#cbd5da', 3.5) + f.line('M17-75L28-81', PLUM, 4)),
  // a button-like cog
  icon('gear', f => {
    let d = '';
    for (let i = 0; i < 8; i++) {
      const p = (a, r) => `${(Math.cos(a) * r).toFixed(1)} ${(-50 + Math.sin(a) * r).toFixed(1)}`, a = i * Math.PI / 4;
      d += `${i ? 'L' : 'M'}${p(a - .25, 33)}L${p(a - .17, 45)}L${p(a + .17, 45)}L${p(a + .25, 33)}`;
    }
    return felt(f, d + 'Z', '#a58cc0', 4.5) + oval(f, 0, -50, 21, 21, CREAM, 4) + [[-7, -57], [7, -57], [-7, -43], [7, -43]].map(([x, y]) => f.dot(x, y, 4.2, PLUM)).join('');
  }),
  icon('check', f => bar(f, 'M-34-50L-10-24L36-76', PINE, 19, 5)),
  icon('cross', f => bar(f, 'M-28-78L28-22M28-78L-28-22', RED, 19, 5)),
  icon('plus', f => bar(f, 'M0-84V-16M-34-50H34', MOSS, 19, 5)),
  // a pinwheel on its stick
  icon('mix', f => bar(f, 'M2-50L12-8', WOOD, 6, 3) + [BERRY, HONEY, BLUE, MOSS].map((c, i) => `<g transform="translate(0 -56) rotate(${i * 90})">${felt(f, 'M0 0V-38Q34-36 32-6Z', c, 4)}</g>`).join('') +
    oval(f, 0, -56, 8, 8, CREAM, 3.5)),
  icon('basket', f => bar(f, 'M-24-52C-26-102 26-102 24-52', '#8d5c3b', 9, 3.5) + felt(f, 'M-42-54H42L32-12q-2 6-9 6h-46q-7 0-9-6z', WOOD, 5) +
    f.line('M-36-38q18 8 36 0t36 0M-32-23q16 8 32 0t32 0M-20-48l4 38M0-48v40M20-48l-4 38', '#8d5c3b', 4) + rect(f, -46, -62, 92, 16, 8, '#d3a173', 4.5)),
  // a curly arrow going round again
  icon('retry', f => bar(f, 'M25-71A33 33 0 1 0 33-48', BLUE, 13, 4.5) + felt(f, 'M3-72L43-92L40-49Z', BLUE, 4.5)),
  icon('go', f => bar(f, 'M4-84L38-50L4-16M34-50H-38', PINE, 17, 5)),
  // an open box with an arrow going down into it
  icon('putaway', f => felt(f, 'M-34-50L-46-66L-20-70L-8-50ZM34-50L46-66L20-70L8-50Z', '#d3a173', 4) + bar(f, 'M0-91V-52', BERRY, 13, 4) + felt(f, 'M-24-57H24L0-30Z', BERRY, 4) +
    felt(f, 'M-36-48q18 12 36 0q18 12 36 0v36q0 6-6 6h-60q-6 0-6-6z', WOOD, 5) + f.flat(f.d.rect(-9, -38, 18, 32, 0), HONEY)),
  // an award rosette
  icon('ribbon', f => felt(f, 'M-20-42L-34-7L-18-13L-8-3L4-40ZM20-42L34-7L18-13L8-3L-4-40Z', BLUE, 4) +
    Array.from({ length: 12 }, (_, i) => oval(f, +(Math.cos(i * .5236) * 27).toFixed(1), +(-62 + Math.sin(i * .5236) * 27).toFixed(1), 10, 10, BERRY, 3)).join('') +
    oval(f, 0, -62, 25, 25, HONEY, 4) + star(f, 0, -61, 15, CREAM)),
  // a sorry face with a sewn-on patch
  icon('broken', f => oval(f, 0, -50, 43, 43, '#c9bfd0', 5) + f.path(f.d.rect(2, -86, 30, 28, 5), BLUE, { edgeColor: PLUM, edge: 3 }) + f.stitch(f.d.rect(7, -81, 20, 18, 3), BLUE) +
    f.dot(-17, -52, 6, INK) + f.dot(17, -52, 6, INK) + f.line('M-26-66l15-6M26-60l-14-5M-18-23q18-18 36 0', INK, 4.5) + f.blush(-26, -38, 11, 9) + f.blush(26, -38, 11, 9)),
  // a plain doll shape
  icon('person', f => felt(f, 'M-14-52q14-6 28 0l26 20q6 8-2 12t-20-6l4 26H-22l4-26q-12 10-20 6t-2-12z', '#d9c3a5', 4.5) + oval(f, 0, -72, 21, 21, '#d9c3a5', 4.5) +
    f.stitch('M0-44V-8', '#8d5c3b', 1)),

  // The big play button, a whole button in itself (cream disc, ring and all) with its picture inside. 200 x 200.
  { name: 'play', size: [200, 200], art: f => f.oval(0, -92, 92, 92, PLUM, { edge: 0, opacity: .35 }) + felt(f, f.d.oval(0, -102, 94, 94), MOSS, 7) +
    f.stitch(f.d.oval(0, -102, 80, 80), MOSS, 1) + oval(f, 0, -102, 66, 66, CREAM, 4) +
    felt(f, 'M-24-142q0-14 13-7l52 34q11 9 0 17l-52 35q-13 7-13-7z', BERRY, 6) + f.line('M-13-134v44', '#fff', 6, 'opacity=".45"') +
    f.button(-66, -168, 17, HONEY) + f.button(68, -38, 13, BLUE) },
];
