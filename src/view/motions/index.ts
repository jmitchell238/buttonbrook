import type { Motion } from './types';

const files = import.meta.glob(['./*.ts', '!./index.ts', '!./types.ts'], { eager: true, import: 'default' });
export const MOTIONS = Object.values(files) as Motion[];
