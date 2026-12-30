import type { Pose } from './types';

export default { id: 'dance', joints: ({ time, calm, seed }) => (calm ? { armL: 60, armR: 60 } : { armL: 70 + Math.sin(time * 6 + seed) * 40, armR: 70 - Math.sin(time * 6 + seed) * 40, legL: Math.max(0, Math.sin(time * 6)) * 16, legR: Math.max(0, -Math.sin(time * 6)) * 16, lift: Math.abs(Math.sin(time * 6 + seed)) * 18, head: Math.sin(time * 3) * 5 }) } satisfies Pose;
