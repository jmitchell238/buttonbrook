import type { Effect } from './types';

export default { id: 'crumbs', count: 7, make: (_i, r) => ({ shape: 'dot', color: 0xd9a066, vx: (r() - 0.5) * 400, vy: -60 - r() * 200, gravity: 1200, size: 12, life: 0.6 }) } satisfies Effect;
