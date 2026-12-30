// Shoes: drawn for the left foot (toe points outward), mirrored for the right. The boot is the approved sample's.
const BOOT = 'M-10-26q-18-10-34 0q-16 6-16 16q0 10 12 10h34q8 0 8-8z';
const shoe = (id, name, art) => ({ type: 'shoes', id, name, layers: { shoe: art } });

export default [
  shoe('boots', 'Boots', f => f.path(BOOT, '#8d5c3b') + f.stitch('M-14-23q-16-6-28 0', '#8d5c3b')),
  shoe('wellies', 'Wellies', f => f.path('M-46-62h32l2 36q4 6 4 18q0 8-10 8h-30q-14 0-12-10q2-12 14-16z', '#c4453f') + f.tube('M-45-60h30', '#e58b45', 8) + f.line('M-38-50v18M-52-14q6-8 16-8', '#fff', 4, 'opacity=".45"')),
  shoe('mary_janes', 'Strap shoes', f => f.rect(-41, -38, 28, 20, 8, '#fbf6ee') + f.path(BOOT, '#7a4f6e') + f.tube('M-44-24q18-10 32-2', '#5b3a52', 6) + f.oval(-16, -26, 5, 5, '#e8ae4a') + f.line('M-52-9q4-8 14-9', '#fff', 3.5, 'opacity=".5"')),
  shoe('sneakers', 'Sneakers', f => f.path(BOOT, '#6fa8b8') + f.path('M-60-11h52q2 11-8 11h-34q-12 0-10-11z', '#fbf6ee') + f.line('M-38-24l12 7M-26-26l-12 9', '#fbf6ee', 3.4) + f.line('M-55-6h43', '#c8506b', 2.6)),
  shoe('slippers', 'Slippers', f => f.path(BOOT, '#e7a3bd') + f.tube('M-38-25q14-6 28 0', '#fbf6ee', 9) + f.lobe(-48, -24, 11, 10, '#fbf6ee') + f.stitch('M-52-8q18 6 38 0', '#e7a3bd')),
  shoe('sandals', 'Sandals', f => f.tube('M-52-4h38', '#a9714a', 7) + f.tube('M-52-15q18-14 38-4', '#e8ae4a', 8) + f.tube('M-42-8q12-22 26-18', '#e8ae4a', 8) + f.button(-31, -21, 6, '#c8506b')),
];
