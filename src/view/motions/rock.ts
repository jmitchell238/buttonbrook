import type { Motion } from './types';

export default { id: 'rock', pivot: 0, when: 'seated', apply: (time) => ({ angle: Math.sin(time * 3) * 5 }) } satisfies Motion;
