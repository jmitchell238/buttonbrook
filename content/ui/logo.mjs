// "Buttonbrook" in stitched felt letters. Every letter is a drawn path, so no font is needed.
const PLUM = '#5b3a52', CREAM = '#fbf1de';
const W = 30; // thickness of a felt letter

// Letters on a baseline at 0: x-height 92, tall letters 142. Each: [advance width, path].
const GLYPH = {
  B: [86, 'M2 0V-142H36C86-142 86-78 36-76H2H42C98-76 98 0 42 0Z'],
  u: [66, 'M2-92V-34C2 12 64 12 64-34V-92V0'],
  t: [46, 'M14-130V-24Q14 2 42 0M0-90H40'],
  n: [66, 'M2 0V-92V-58C2-102 64-106 64-58V0'],
  b: [68, 'M2-142V0V-44C4-108 68-106 68-46C68 14 4 14 2-44'],
  r: [44, 'M2 0V-92V-54Q8-96 44-90'],
  k: [58, 'M2-142V0M52-92L4-44L56 0'],
};
const BUTTON_O = 80; // the letter o is a sewn-on button

function word(f) {
  const text = 'Buttonbrook', gap = 36;
  const widths = [...text].map(c => c === 'o' ? BUTTON_O : GLYPH[c][0]);
  const total = widths.reduce((a, b) => a + b, 0) + gap * (text.length - 1);
  let x = -total / 2, under = '', over = '';
  const colours = { B: '#c8506b', u: '#e58b45', t: '#4f8595', n: '#7e9b5b', b: '#c8506b', r: '#8a6fa8', k: '#4f8595' };
  const ring = ['#e8ae4a', '#c8506b', '#6fa8b8'];
  let os = 0;
  [...text].forEach((ch, i) => {
    const t = (x + widths[i] / 2) / (total / 2);
    const lift = -26 * (1 - t * t) + (i % 2 ? 7 : -3), turn = t * 7 + (i % 2 ? 2 : -2);
    const place = art => `<g transform="translate(${(x + widths[i] / 2).toFixed(1)} ${lift.toFixed(1)}) rotate(${turn.toFixed(1)}) translate(${-widths[i] / 2} 0)">${art}</g>`;
    if (ch === 'o') {
      const c = ring[os++ % 3], cx = BUTTON_O / 2, cy = -46, r = 52;
      under += place(f.dot(cx, cy + 9, r + 9, PLUM) + f.dot(cx, cy, r + 9, PLUM) + f.dot(cx, cy, r + 4, CREAM));
      over += place(f.oval(cx, cy, r, r, c, { edge: 3 }) + f.oval(cx, cy, r * .66, r * .66, f.dark(c, .9), { edge: 2.4 }) +
        f.stitch(f.d.oval(cx, cy, r * .83, r * .83), c) + f.line(`M${cx - 13} ${cy - 13}L${cx + 13} ${cy + 13}M${cx + 13} ${cy - 13}L${cx - 13} ${cy + 13}`, CREAM, 8) +
        [[-13, -13], [13, -13], [-13, 13], [13, 13]].map(([a, b]) => f.dot(cx + a, cy + b, 7, PLUM)).join(''));
    } else {
      const c = colours[ch], d = GLYPH[ch][1];
      under += place(f.line(d, PLUM, W + 22, 'transform="translate(0 9)"') + f.line(d, PLUM, W + 22) + f.line(d, CREAM, W + 12));
      over += place(f.line(d, f.dark(c, .72), W + 3) + f.line(d, c, W - 1) +
        f.line(d, f.lite(c, .22), W * .42, 'transform="translate(-3 -4)" opacity=".8"') +
        f.line(d, CREAM, 3.4, 'stroke-dasharray="9 9" style="stroke-linecap:butt" opacity=".95"'));
    }
    x += widths[i] + gap;
  });
  return under + over;
}

export default [{
  name: 'logo', size: [900, 320],
  art: f => {
    // a stitched banner behind the letters keeps them clear against any sky
    const banner = 'M-418-222C-300-286-150-300 0-300S300-286 418-222Q446-210 438-180L424-84Q420-56 392-58C260-92 130-100 0-100S-260-92-392-58Q-420-56-424-84L-438-180Q-446-210-418-222Z';
    const strand = 'M-300-52C-200-96-90-12 20-46S230-84 300-44';
    let s = f.path(banner, '#f7e6c6', { edgeColor: PLUM, edge: 9 }) +
      f.line('M-402-204C-290-264-150-278 0-278S290-264 402-204L390-86C270-116 140-124 0-124S-270-116-390-86Z', '#c99a68', 4, 'stroke-dasharray="14 11"');
    s += `<g transform="translate(0 -128) scale(.75 1.04)">${word(f)}</g>`;
    // a strand of yarn running to its ball
    s += f.yarn(strand, '#c8506b', 11) + f.yarn('M300-44q34 20 58-6', '#c8506b', 11);
    s += f.lobe(372, -58, 40, 38, '#c8506b', -20) + f.yarn('M340-70q34-18 66 8M344-44q30 14 60-12', '#e07d91', 7);
    s += f.button(-372, -66, 30, '#6fa8b8') + f.button(-322, -40, 19, '#e8ae4a') + f.heart(-276, -54, 15, '#7e9b5b');
    s += f.button(-420, -214, 16, '#e8ae4a') + f.button(420, -214, 16, '#7e9b5b');
    return s;
  },
}];
