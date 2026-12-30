import type { Pose } from './types';

export default { id: 'stand', joints: ({ time, seed, calm }) => (calm ? {} : { armL: Math.sin(time * 1.6 + seed) * 2, armR: Math.sin(time * 1.6 + seed) * 2, head: Math.sin(time * 0.7 + seed) * 1.5 }) } satisfies Pose;
