// Fig, a small dog made from an odd sock (approved sample). Own picture space: origin at his feet, about 260 x 180.
const C = '#8a6fa8', D = '#715b8a', CR = '#f7ead0', INK = '#4a2f42';
const cheeks = f => f.blush(-110, -108, 11, 11) + f.blush(-46, -108, 11, 11);
const eye = (f, x) => f.dot(x, -124, 7, INK) + f.dot(x + 2.5, -127, 2.5, '#fff');

export default [{
  type: 'fig', id: 'fig', name: 'Fig', size: 1, hitSize: [260, 180],
  layers: {
    tail: f => f.tube('M62-68q48-14 36-62', C, 18) + f.oval(98, -132, 12, 12, CR),
    body: f => f.rect(-56, -44, 30, 44, 13, D) + f.rect(40, -44, 30, 44, 13, D) + f.path('M-70-92q60-22 130 0q30 14 22 44q-10 24-46 24h-78q-34-2-40-30q-2-26 12-38z', C) +
      f.line('M-20-98q-6 34 0 70M16-99q-6 36 0 72', CR, 12) + f.oval(62, -52, 19, 22, '#e2a08f', 1) + f.rect(-72, -32, 30, 32, 13, C) + f.rect(24, -32, 30, 32, 13, C) +
      f.line('M-62-4v-8M-52-4v-8M34-4v-8M44-4v-8', f.dark(C, .7), 2.5),
    head: f => f.path('M-116-156q-42 2-34 56q6 30 30 20q10-36 24-58z', D) + f.oval(-78, -116, 52, 47, C) + f.path('M-52-158q38-4 34 52q-4 30-30 18q-4-34-22-56z', D) +
      f.oval(-80, -96, 29, 22, CR) + f.oval(-78, -105, 9, 7, INK),
    open: f => eye(f, -94) + eye(f, -62) + cheeks(f),
    closed: f => f.line('M-102-120q8-12 16 0M-70-120q8-12 16 0', INK, 4.5) + cheeks(f),
    mouth: f => f.line('M-91-91q6 8 13 0q7 8 13 0', INK, 3.5),
  },
}];
