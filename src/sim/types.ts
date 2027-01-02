/** Content (ships with the game) and state (the save). Plain data only: no Phaser, no browser. */

export type Time = 'day' | 'dusk' | 'night';
export type CookKind = 'fry' | 'bake' | 'mix' | 'boil';
export type WearSlot = 'hat' | 'face' | 'neck' | 'back' | 'hand';
export type DollSlot = 'hat' | 'face' | 'neck' | 'back' | 'handL' | 'handR';

export interface Parts {
  fixed?: boolean;
  surface?: [number, number, number][];
  container?: { slots: [number, number][]; accepts?: string[] | null; opens?: boolean; hidden?: boolean };
  seat?: { x: number; y: number; pose: 'sit' | 'lie' }[];
  wear?: WearSlot;
  toggle?: { on: string; light?: [number, number, number, string] | null };
  cook?: CookKind;
  source?: { gives: string; max: number };
  food?: { bites: number };
  drink?: boolean;
  /** Clothes a doll can be dropped into: a doll piece, and for outfits which of the outfit colors. */
  dress?: { kind: 'outfit' | 'shoes' | 'hat' | 'extra'; piece: string; color?: number };
  emits?: string;
  bounce?: boolean;
  tap?: { sound?: string; effect?: string; anim?: string };
  weight?: 'light' | 'heavy';
  /** Parts added by a plug-in file. */
  [key: string]: any;
}

export interface ItemDef {
  id: string;
  name: string;
  set: string;
  size: [number, number];
  tags: string[];
  parts: Parts;
  /** Art state names, e.g. ['base', 'open']. */
  states: string[];
}

export interface Match {
  id?: string;
  tag?: string;
  quality?: string;
  doll?: boolean;
}

export interface Outcome {
  make?: string;
  set?: 'item' | 'on';
  quality?: string;
  /** With set and quality: it does not fade. */
  stays?: boolean;
  /** A quality level, or an art state. */
  to?: number | string;
  state?: 'item' | 'on';
  consume?: 'item' | 'on';
  react?: string;
  /** With react: every doll in the place, not just the nearest. */
  all?: boolean;
  /** With make: no more than this many of it in a place (3 unless said). */
  max?: number;
  sound?: string;
  effect?: string;
}

export interface RuleDef {
  id: string;
  /** `itemState` and `onState` ask for an art state: 'base', 'open', or any other the thing has. */
  when: { do: 'drop' | 'tap' | 'cook' | 'near'; item?: Match; on?: Match; itemState?: string; onState?: string };
  then: Outcome[];
  priority?: number;
  /** The set whose file the rule came from. */
  set?: string;
}

export interface Placement {
  item: string;
  x: number;
  y: number;
  has?: string[];
  /** The art state it starts in. */
  state?: string;
}

export interface SceneDef {
  id: string;
  name: string;
  width: number;
  sets: string[];
  theme: string;
  place: Placement[];
  /** A cast id, or one with the spot it starts at. */
  dolls: (string | { id: string; x: number; y: number })[];
  /** Wall areas [x1, y1, x2, y2] where wall things stay wherever they are let go. */
  board?: [number, number, number, number][];
  lights: [number, number, number, string][];
  ambient: 'indoor' | 'garden' | 'brook' | 'snow' | 'party';
}

export interface DollLook {
  name: string;
  size: number;
  skin: string;
  skinColor: string;
  head: string;
  hair: string;
  hairColor: string;
  face: string;
  outfit: string;
  outfitColor: string;
  shoes: string;
  hat: string;
  extras: string[];
  /** Fig the sock dog is drawn whole, not from pieces. */
  fig?: boolean;
}

export type DollPieceKind = 'skin' | 'head' | 'hair' | 'face' | 'outfit' | 'shoes' | 'hat' | 'extra' | 'fig';

export interface PieceDef {
  id: string;
  /** Pack that must be owned before the sewing table offers it, or '' for always. */
  pack: string;
  /** Layer names present, e.g. ['back','front'] or ['torso','sleeve','leg','detail']. */
  layers: string[];
  /** Joint and draw order where a piece differs from the rig. */
  at?: Record<string, { joint?: string; z?: number; tint?: boolean }>;
  /** Extras of one group cannot be worn together. */
  wear?: string;
  /** The colour it suits, or the colour a head comes in. */
  color?: string;
  /** The set whose pictures it is in. */
  set?: string;
}

export interface PackDef {
  id: string;
  name: string;
  /** Only helps sort the store. */
  season?: string;
  sets: string[];
  scenes: string[];
  dolls: Partial<Record<string, string[]>>;
}

export interface Content {
  items: Record<string, ItemDef>;
  rules: RuleDef[];
  scenes: Record<string, SceneDef>;
  packs: Record<string, PackDef>;
  people: Record<string, DollLook>;
  pieces: Record<DollPieceKind, Record<string, PieceDef>>;
  colors: { skin: string[]; hair: string[]; outfit: string[] };
  /** Scene ids that need no pack, in map order. */
  baseScenes: string[];
  /** Ids of named dolls that come with a pack. */
  packPeople: Record<string, string[]>;
  /** Sets whose data has been loaded. */
  loaded: string[];
  /** Old id to the id that replaced it. */
  retired: Record<string, string>;
}

export type Place =
  | { k: 'scene'; scene: string; x: number; y: number }
  | { k: 'on'; of: number; dx: number; dy: number }
  | { k: 'slot'; of: number; slot: number }
  | { k: 'seat'; of: number; seat: number }
  | { k: 'doll'; of: number; at: DollSlot }
  | { k: 'basket'; slot: number }
  | { k: 'box' };

export interface Inst {
  uid: number;
  /** Item id, or 'doll'. */
  def: string;
  at: Place;
  /** The set its item comes from, so it can be kept and loaded even while unknown. */
  set?: string;
  /** Where it began. Things with a home go back there when used up or when a scene is put back. */
  home?: Place;
  homeScene?: string;
  /** The item it was before a rule turned it into something else. */
  was?: string;
  /** 'drawer' and 'made' things may be removed again; 'source' things return into their source. */
  born?: 'drawer' | 'made' | 'sewn' | 'source';
  from?: number;
  open?: boolean;
  on?: boolean;
  /** An art state a rule chose, other than open or on. */
  art?: string;
  /** How it started, for putting a scene back. */
  start?: { open?: boolean; on?: boolean; art?: string };
  /** For dolls: the sets their pieces come from. */
  uses?: string[];
  /** Qualities that do not fade. */
  kept?: string[];
  bites?: number;
  left?: number;
  q?: Record<string, number>;
  cook?: { left: number; rule: string; by: number };
  look?: DollLook;
}

export interface World {
  nextUid: number;
  things: Record<number, Inst>;
  visited: string[];
  packs: Record<string, 'got' | 'away'>;
  /** Scene the player was last in. */
  scene: string;
  time: Time;
}

export type GameEvent =
  | { type: 'sound'; id: string }
  | { type: 'effect'; id: string; x: number; y: number; scene: string }
  | { type: 'react'; uid: number; face: string }
  | { type: 'wobble'; uid: number }
  | { type: 'landed'; uid: number }
  | { type: 'made'; uid: number }
  | { type: 'returned'; uid: number }
  | { type: 'removed'; uid: number }
  | { type: 'sew'; uid: number };
