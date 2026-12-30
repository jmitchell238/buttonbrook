/** Lies on the floor (a rug): drawn behind everything that stands there. See Game.depth. */
import type { PartKind } from '../types';

export default { key: 'flat', order: 95, marker: true } satisfies PartKind;
