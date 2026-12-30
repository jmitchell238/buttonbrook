import type { Motion } from './types';

export default { id: 'swing', pivot: 1, when: 'seated', apply: (time) => ({ angle: Math.sin(time * 2.6) * 9 }) } satisfies Motion;
