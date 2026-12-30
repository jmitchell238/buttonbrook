import type { Pose } from './types';

export default { id: 'carried', joints: ({ time, speed, calm }) => { if (calm) return { armL: 22, armR: 22 }; const sway = Math.max(-28, Math.min(28, speed * 0.05)); const wig = Math.sin(time * 7.7) * 7; return { armL: 22 + wig - sway * 0.4, armR: 22 - wig + sway * 0.4, legL: sway + Math.abs(wig) * 0.6 + 4, legR: -sway + Math.abs(wig) * 0.6 + 4, head: -sway * 0.2 }; } } satisfies Pose;
