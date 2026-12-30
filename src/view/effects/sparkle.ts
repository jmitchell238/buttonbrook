import type { Effect } from './types';

export default { id: 'sparkle', count: 8, make: (i, r) => ({ shape: 'star', color: [0xffe9a8, 0xffffff, 0xe8ae4a][i % 3], x: (r() - 0.5) * 120, y: (r() - 0.5) * 100, vy: -30, size: 18 + r() * 20, spin: 3, life: 0.8 }) } satisfies Effect;
