// Extras. `wear` groups extras that cannot be worn together. Glasses, hearing aids, scarf, bow and cape are the sample's.
const extra = (id, name, wear, layers, more = {}) => ({ type: 'extra', id, name, wear, layers, ...more });
const head = z => ({ joint: 'head', z, tint: false });

export default [
  extra('glasses', 'Glasses', 'face', {
    front: f => `<g fill="#fff" fill-opacity=".18" stroke="#8d5c3b" stroke-width="4.5"><circle cx="-29" cy="-295" r="21"/><circle cx="29" cy="-295" r="21"/></g>` + f.line('M-8-297q8-7 16 0M-50-298l-24-4M50-298l24-4', '#8d5c3b', 4.5),
  }, { at: { front: head(83) } }),
  extra('hearing_aids', 'Hearing aids', 'ears', {
    front: f => [-1, 1].map(s => f.line(`M${s * 78}-296q${s * 14}-22 ${-s * 2}-28`, f.PAL.blue, 8) + f.oval(s * 84, -290, 9, 14, f.PAL.blue) + f.dot(s * 84, -294, 3, f.PAL.cream)).join(''),
  }, { at: { front: head(89) } }),
  extra('scarf', 'Scarf', 'neck', {
    front: f => f.path('M14-216l24 4 10 66q-14 8-30 2z', f.PAL.honey) + f.path('M-50-236q50 22 100 0q8 22-6 30q-44 18-88 0q-14-8-6-30z', f.PAL.honey) +
      f.line('M-30-214q30 8 60 0M22-180l22 4M24-166l22 4', f.PAL.cream, 3.5) + f.line('M22-146l-2 14M32-144v14M42-146l3 13', f.PAL.honey, 4),
  }),
  extra('bow', 'Hair bow', 'hair', {
    front: f => f.path('M-46-366q-36-30-40-2q0 30 40 10zM-46-366q28-38 40-14q6 28-40 24z', '#e58bb0') + f.oval(-46, -362, 11, 11, f.PAL.berry),
  }, { at: { front: head(92) } }),
  extra('cape', 'Cape', 'back', {
    back: f => f.path('M-52-232q52 26 104 0q48 72 78 156q-18 18-44 6q-22 20-50 2q-18 18-36 0q-18 18-36 0q-28 18-50-2q-26 12-44-6q30-84 78-156z', f.PAL.red) + f.line('M-100-130q-20 24-34 56M100-130q20 24 34 56', f.dark(f.PAL.red, .8), 6, 'opacity=".5"') + f.stitch('M-118-86q10 8 26 2M92-84q16 6 28-2', f.PAL.red) + f.star(-112, -108, 11, f.PAL.honey) + f.star(114, -106, 11, f.PAL.honey),
    front: f => f.tube('M-42-226q42 20 84 0', f.PAL.red, 12) + f.oval(0, -214, 13, 13, f.PAL.honey),
  }),
  extra('backpack', 'Backpack', 'back', {
    back: f => f.rect(-122, -216, 244, 138, 50, f.PAL.moss, 1) + [-1, 1].map(s => f.rect(s * 106 - 22, -160, 44, 62, 15, '#93ad6b') + f.button(s * 106, -146, 7, f.PAL.honey)).join('') + f.tube('M-28-216q28-26 56 0', f.PAL.moss, 10),
    front: f => [-1, 1].map(s => f.tube(`M${s * 30}-230Q${s * 50}-200 ${s * 46}-150`, '#6b8650', 13) + f.rect(s * 47 - 11, -182, 22, 17, 5, f.PAL.honey)).join(''),
  }, { at: { front: { joint: 'body', z: 58 } } }),
  extra('necklace', 'Button necklace', 'neck', {
    front: f => f.line('M-30-226Q-28-188 0-184Q28-188 30-226', '#8d5c3b', 2.6) + [[-27, -211, '#6fa8b8'], [-21, -198, '#e8ae4a'], [-11, -189, '#c8506b'], [11, -189, '#7e9b5b'], [21, -198, '#a58cc0'], [27, -211, '#e58b45']].map(([x, y, c]) => f.oval(x, y, 7, 7, c, { edge: 1.6 })).join('') + f.heart(0, -181, 12, f.PAL.berry),
  }),
  extra('mittens', 'Mittens', 'hands', {
    front: f => `<g transform="translate(-88 -112) scale(-1 1) rotate(-22)">${f.path('M-16-4h32q10 14 8 28q-3 19-23 19q-19 0-23-17q-1-8 2-14q-10 0-14-7q-3-11 8-12q8 0 11 7z', f.PAL.berry)}${f.tube('M-15 0h30', f.PAL.cream, 11)}${f.stitch('M-12 16q12 8 24 0', f.PAL.berry)}</g>`,
  }, { at: { front: { joint: 'armL', z: 56, pair: true } } }),
];
