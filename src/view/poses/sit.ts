import type { Pose } from './types';

export default { id: 'sit', joints: () => ({ legL: 24, legR: 24, armL: -8, armR: -8 }) } satisfies Pose;
