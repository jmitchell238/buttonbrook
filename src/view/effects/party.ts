import type { Effect } from './types';

export default { id: 'party', count: 1, ambient: { name: 'party', every: 4 }, make: (_i, r) => ({ shape: 'rect', color: [0xc8506b, 0xe8ae4a, 0x6fa8b8, 0x7e9b5b][Math.floor(r() * 4)]!, x: (r() - 0.5) * 2200, vy: 70 + r() * 60, vx: (r() - 0.5) * 40, spin: (r() - 0.5) * 6, size: 14, life: 9 }) } satisfies Effect;
