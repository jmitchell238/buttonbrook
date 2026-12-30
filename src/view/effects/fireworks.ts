import type { Effect } from './types';

export default { id: 'fireworks', count: 36, make: (i, r) => { const a = (i / 36) * Math.PI * 2; const s = 180 + (i % 3) * 90; return { shape: 'star' as const, color: [0xffd23c, 0xff7ab0, 0x7ad8ff, 0xa8f08a][(i + Math.floor(r() * 2)) % 4]!, vx: Math.cos(a) * s, vy: Math.sin(a) * s, gravity: 140, size: 22, spin: 2, life: 1.4 }; } } satisfies Effect;
