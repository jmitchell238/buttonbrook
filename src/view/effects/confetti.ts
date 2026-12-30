import type { Effect } from './types';

export default { id: 'confetti', count: 24, make: (i, r) => ({ shape: 'rect', color: [0xc8506b, 0xe8ae4a, 0x6fa8b8, 0x7e9b5b, 0x8a6fa8][i % 5], x: (r() - 0.5) * 120, y: (r() - 0.5) * 40, vx: (r() - 0.5) * 500, vy: -200 - r() * 300, gravity: 500, spin: (r() - 0.5) * 12, size: 16, life: 2.2 }) } satisfies Effect;
