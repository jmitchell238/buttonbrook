import type { Effect } from './types';

export default { id: 'snow', count: 2, ambient: { name: 'snow', every: 9 }, make: (_i, r) => ({ shape: 'flake', color: 0xffffff, x: (r() - 0.5) * 300, y: r() * 20, vx: (r() - 0.5) * 50, vy: 90 + r() * 70, spin: (r() - 0.5) * 2, size: 14 + r() * 18, life: 9 }) } satisfies Effect;
