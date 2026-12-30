import type { Effect } from './types';

/** Two small soft wisps that rise a little way and are gone within a second. */
export default { id: 'steam', count: 2, make: (_i, r) => ({ shape: 'puff', color: 0xffffff, alpha: 0.5, x: (r() - 0.5) * 24, y: r() * -6, vx: (r() - 0.5) * 12, vy: -30 - r() * 18, size: 18, grow: 0.8, life: 0.9 }) } satisfies Effect;
