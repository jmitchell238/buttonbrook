import type { Effect } from './types';

export default { id: 'hearts', count: 3, make: (_i, r) => ({ shape: 'heart', color: 0xc8506b, x: (r() - 0.5) * 80, y: r() * -30, vx: (r() - 0.5) * 60, vy: -110, size: 34, life: 1.1 }) } satisfies Effect;
