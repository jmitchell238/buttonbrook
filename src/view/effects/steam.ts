import type { Effect } from './types';

export default { id: 'steam', count: 3, make: (_i, r) => ({ shape: 'dot', color: 0xffffff, alpha: 0.6, x: (r() - 0.5) * 50, y: r() * -20, vx: (r() - 0.5) * 40, vy: -80 - r() * 40, size: 34, grow: 1.2, life: 1.3 }) } satisfies Effect;
