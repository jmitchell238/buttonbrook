import type { Motion } from './types';

export default { id: 'bob', pivot: 0, when: 'idle', apply: (time, seed) => ({ dy: Math.sin(time * 1.8 + seed) * 9, angle: Math.sin(time * 1.1 + seed) * 2.5 }) } satisfies Motion;
