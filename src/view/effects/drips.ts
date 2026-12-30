import type { Effect } from './types';

export default { id: 'drips', count: 6, make: (_i, r) => ({ shape: 'drop', color: 0x6fc0d8, x: (r() - 0.5) * 90, y: (r() - 0.5) * 40, vy: 40, gravity: 900, size: 22, life: 0.6 }) } satisfies Effect;
