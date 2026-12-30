import type { CookStyle, PartKind } from './types';

const load = <T>(files: Record<string, unknown>): T[] => Object.values(files) as T[];

export const PARTS: PartKind[] = load<PartKind>(import.meta.glob('./parts/*.ts', { eager: true, import: 'default' })).sort((a, b) => a.order - b.order);
export const COOKING: Record<string, CookStyle> = Object.fromEntries(load<CookStyle>(import.meta.glob('./cooking/*.ts', { eager: true, import: 'default' })).map((c) => [c.id, c]));
export const DEFAULT_COOKING: CookStyle = { id: '', seconds: 3, start: 'bubble', done: 'bell', effect: 'steam', quality: 'warm' };
