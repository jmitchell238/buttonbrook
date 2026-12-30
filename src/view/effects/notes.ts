import type { Effect } from './types';

export default { id: 'notes', count: 4, make: (i, r) => ({ shape: 'note', color: [0xc8506b, 0x7e9b5b, 0x5b3a52, 0x4f8595][i % 4], x: (i - 1.5) * 45, y: -20, vx: (r() - 0.5) * 60, vy: -90 - r() * 50, size: 40, life: 1.6 }) } satisfies Effect;
