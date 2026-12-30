import type { Pose } from './types';

export default { id: 'eat', joints: ({ time, calm }) => ({ armL: 55, armR: 55, head: calm ? 0 : Math.sin(time * 14) * 3 }) } satisfies Pose;
