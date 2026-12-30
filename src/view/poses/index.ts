import type { Joints, Pose } from './types';

const files = import.meta.glob(['./*.ts', '!./index.ts', '!./types.ts'], { eager: true, import: 'default' });
export const POSES: Record<string, Pose> = Object.fromEntries((Object.values(files) as Pose[]).map((p) => [p.id, p]));
export const REST: Joints = { armL: 0, armR: 0, legL: 0, legR: 0, head: 0, lift: 0 };
