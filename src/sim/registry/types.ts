/** The shape of a plug-in. Drop a file in parts/ or cooking/ and the engine picks it up. */
import type { Game } from '../game';
import type { Inst } from '../types';

export interface PartKind<V = any> {
  /** The name used in an item's `parts`. */
  key: string;
  /** Lower goes first when an item has several parts. */
  order: number;
  /** The engine reads this part itself: it has no behaviour of its own. */
  marker?: boolean;
  /** A tap on the thing. Return true when something happened. */
  tap?(game: Game, inst: Inst, value: V, scene: string): boolean;
  /** Something dropped straight onto the thing. Return true when it has found its place there. */
  aim?(game: Game, item: Inst, target: Inst, value: V): boolean;
  /** Time passing, a few times a second. */
  tick?(game: Game, inst: Inst, value: V, seconds: number): void;
}

export interface CookStyle {
  id: string;
  seconds: number;
  /** Sound as it starts and as it finishes. */
  start: string;
  done: string;
  effect: string;
  /** What happens to something no recipe knows. */
  quality: string;
}
