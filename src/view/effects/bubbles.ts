import type { Effect } from './types';

export default { id: 'bubbles', count: 8, make: (_i, r) => ({ shape: 'ring', color: 0x9fd4e0, x: (r() - 0.5) * 140, y: (r() - 0.5) * 60, vx: (r() - 0.5) * 80, vy: -70 - r() * 120, size: 22 + r() * 34, life: 1.6 }) } satisfies Effect;
