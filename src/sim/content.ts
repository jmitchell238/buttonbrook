/**
 * What the game is made of, gathered piece by piece: a small index of what exists, then one data file
 * per set as it is needed. Nothing here (or anywhere in src/) names a particular pack, scene, set or item.
 *
 * Every data file has the same loose shape (items, rules, scenes, packs, pieces, cast, frames, sheets,
 * backdrops), so it does not matter how the art tools split things between files.
 */
import type { Content, DollLook, DollPieceKind, ItemDef, PackDef, PieceDef, RuleDef, SceneDef } from './types';

/** The newest content format this engine knows. Older content still loads. */
export const CONTENT_FORMAT = 1;

/** A picture's place: its rectangle in world units, measured from the picture's origin. */
export interface FrameBox {
  x: number;
  y: number;
  w: number;
  h: number;
  sheet: string;
}

export interface Tile {
  /** File name under art/, without folder. */
  file: string;
  x: number;
  w: number;
}

export interface RigLayer {
  joint: string;
  z: number;
  pair?: boolean;
  tint?: boolean;
}

export interface Rig {
  joints: Record<string, [number, number]>;
  sizes: Record<string, number>;
  layers: Record<string, Record<string, RigLayer>>;
  /** Tints for things and for dolls at each time of day. */
  light: Partial<Record<string, { things: string; dolls: string }>>;
}

export interface Sheet {
  /** Picture and frame list, file names under art/. */
  image: string;
  data: string;
}

export interface Art {
  frames: Record<string, FrameBox>;
  /** Sheet names each set needs. */
  sheets: Record<string, string[]>;
  sheetFiles: Record<string, Sheet>;
  backdrops: Record<string, Partial<Record<string, Tile[]>>>;
  rig: Rig;
  /** Pixels per unit the art was drawn at. */
  scale: number;
  /** Data file of each set and of each scene, under art/. */
  setData: Record<string, string>;
  sceneData: Record<string, string>;
}

export const PIECE_KINDS: DollPieceKind[] = ['skin', 'head', 'hair', 'face', 'outfit', 'shoes', 'hat', 'extra', 'fig'];

const list = (v: any): any[] => (Array.isArray(v) ? v : v && typeof v === 'object' ? Object.entries(v).map(([id, o]) => (typeof o === 'string' ? { id, file: o } : { id, ...(o as object) })) : []);
const bare = (file: string): string => file.replace(/^(\.?\/)?(public\/)?art\//, '');

export function emptyContent(): { content: Content; art: Art } {
  return {
    content: {
      items: {},
      rules: [],
      scenes: {},
      packs: {},
      people: {},
      pieces: Object.fromEntries(PIECE_KINDS.map((k) => [k, {}])) as Content['pieces'],
      colors: { skin: ['#efc097'], hair: ['#5a372c'], outfit: ['#6fa8b8'] },
      baseScenes: [],
      packPeople: {},
      loaded: [],
      retired: {},
    },
    art: { frames: {}, sheets: {}, sheetFiles: {}, backdrops: {}, rig: { joints: {}, sizes: {}, layers: {}, light: {} }, scale: 1.5, setData: {}, sceneData: {} },
  };
}

/** Data files the index says to read at the start (places, packs, doll pieces), in whatever way it names them. */
export function sharedFiles(index: any): string[] {
  const named = ['shared', 'files', 'scenes', 'packs', 'dolls'].flatMap((k) => (typeof index[k] === 'string' ? [index[k]] : Array.isArray(index[k]) ? index[k].filter((x: unknown) => typeof x === 'string' && x.endsWith('.json')) : []));
  return [...new Set(named.map(bare))];
}

/** Merge one file (the index, or a set's data) into what is already known. */
export function addData(content: Content, art: Art, json: any, set = ''): void {
  if ((json.format ?? json.version ?? 1) > CONTENT_FORMAT) throw new Error('This content needs a newer game');

  for (const s of list(json.sets)) {
    const id = typeof s === 'string' ? s : s.id;
    if (typeof s !== 'string') {
      const file = s.data ?? s.file;
      if (file) art.setData[id] = bare(file);
      if (s.sheets) art.sheets[id] = list(s.sheets).map((x) => addSheet(art, x));
    } else art.setData[id] ??= `data/${id}.json`;
  }
  for (const [id, sheets] of Object.entries<any>(json.sheets ?? {})) art.sheets[id] = sheets.map((x: any) => addSheet(art, x));
  if (set && json.sheets && Array.isArray(json.sheets)) art.sheets[set] = json.sheets.map((x: any) => addSheet(art, x));

  for (const i of list(json.items)) {
    const def: ItemDef = {
      id: i.id,
      name: i.name ?? i.id,
      set: i.set ?? set,
      size: i.size,
      tags: i.tags ?? [],
      parts: i.parts ?? {},
      states: Array.isArray(i.states) ? i.states : Array.isArray(i.art) ? i.art : Object.keys(i.art ?? { base: 1 }),
    };
    content.items[def.id] = def;
  }
  for (const r of list(json.rules) as RuleDef[]) if (!content.rules.some((x) => x.id === r.id)) content.rules.push({ set, ...r });

  for (const s of list(json.scenes)) {
    const old = content.scenes[s.id];
    content.scenes[s.id] = {
      id: s.id,
      name: s.name ?? old?.name ?? s.id,
      width: s.width ?? old?.width ?? 2400,
      sets: s.sets ?? old?.sets ?? [],
      theme: s.theme ?? old?.theme ?? 'day',
      place: s.place ?? old?.place ?? [],
      dolls: s.dolls ?? old?.dolls ?? [],
      board: s.board ?? old?.board ?? [],
      lights: s.lights ?? old?.lights ?? [],
      ambient: s.ambient ?? old?.ambient ?? 'indoor',
    } satisfies SceneDef;
    if (s.data) art.sceneData[s.id] = bare(s.data);
    if (s.place && !content.loaded.includes(`scene:${s.id}`)) content.loaded.push(`scene:${s.id}`);
    if (s.backdrop && typeof s.backdrop === 'object') art.backdrops[s.id] = tiles(s.backdrop);
  }
  for (const p of list(json.packs)) {
    content.packs[p.id] = {
      id: p.id,
      name: p.name ?? p.id,
      season: p.season,
      sets: p.sets ?? content.packs[p.id]?.sets ?? [],
      scenes: (p.scenes ?? content.packs[p.id]?.scenes ?? []).map((s: any) => (typeof s === 'string' ? s : s.id)),
      dolls: p.dolls ?? content.packs[p.id]?.dolls ?? {},
    } satisfies PackDef;
  }

  const dolls = Array.isArray(json.dolls) ? { pieces: json.dolls } : (json.dolls ?? {});
  const raw: any[] = [...list(dolls.pieces ?? json.pieces)];
  const packOf = (kind: string, id: string): string => Object.values(content.packs).find((p) => [p.dolls[kind], p.dolls[`${kind}s`]].some((l) => l?.includes(id)))?.id ?? '';
  for (const p of raw) {
    const kind = (p.type ?? p.kind) as DollPieceKind;
    if (!content.pieces[kind]) continue;
    const layers = Array.isArray(p.layers) ? p.layers : Object.keys(p.layers ?? {});
    content.pieces[kind][p.id] = { id: p.id, pack: p.pack ?? packOf(kind, p.id), layers, at: p.at, wear: p.wear, color: p.color, set: p.set ?? set } satisfies PieceDef;
  }
  for (const piece of PIECE_KINDS.flatMap((k) => Object.values(content.pieces[k]).map((p) => [k, p] as const))) piece[1].pack ||= packOf(piece[0], piece[1].id);

  const rig = json.rig ?? dolls.rig;
  if (rig) {
    Object.assign(art.rig.joints, rig.joints);
    Object.assign(art.rig.sizes, rig.sizes);
    Object.assign(art.rig.layers, rig.layers);
    Object.assign(art.rig.light, rig.light);
  }
  content.colors.skin = dolls.colors?.skin ?? rig?.skin ?? content.colors.skin;
  content.colors.hair = dolls.colors?.hair ?? dolls.colors?.yarn ?? rig?.yarn ?? content.colors.hair;
  content.colors.outfit = dolls.colors?.outfit ?? dolls.colors?.cloth ?? rig?.cloth ?? content.colors.outfit;

  const cast = [...list(dolls.people ?? dolls.cast ?? json.people ?? json.cast), ...raw.filter((r) => (r.type ?? r.kind) === 'cast')];
  const color = (v: unknown, palette: string[]): string => (typeof v === 'number' ? (palette[v % palette.length] ?? palette[0]!) : typeof v === 'string' ? v : palette[0]!);
  for (const p of cast) {
    const size = typeof p.size === 'string' ? (art.rig.sizes[p.size] ?? 0.78) : (p.size ?? 0.78);
    const head: string = p.head ?? '';
    const ownSkin = typeof p.skin === 'string' && p.skin.startsWith('#') ? p.skin : typeof p.skin === 'number' ? p.skin : undefined;
    content.people[p.id] = {
      name: p.name ?? p.id,
      size,
      skin: typeof p.skin === 'string' && !p.skin.startsWith('#') ? p.skin : '',
      skinColor: color(p.skinColor ?? ownSkin ?? content.pieces.head[head]?.color, content.colors.skin),
      head,
      hair: p.hair ?? '',
      hairColor: color(p.hairColor, content.colors.hair),
      face: p.face ?? '',
      outfit: p.outfit ?? '',
      outfitColor: color(p.outfitColor ?? p.color, content.colors.outfit),
      shoes: p.shoes ?? '',
      hat: p.hat ?? '',
      extras: p.extras ?? (p.extra ? [p.extra] : []),
      ...(p.fig ? { fig: true } : {}),
    } satisfies DollLook;
    const pack = p.pack ?? Object.values(content.packs).find((k) => k.dolls.people?.includes(p.id) || k.dolls.cast?.includes(p.id))?.id;
    if (pack && !(content.packPeople[pack] ??= []).includes(p.id)) content.packPeople[pack]!.push(p.id);
  }

  for (const [name, f] of Object.entries<any>(json.frames ?? {})) art.frames[name] = { x: f.x, y: f.y, w: f.w, h: f.h, sheet: f.sheet ?? '' };
  for (const [id, b] of Object.entries<any>(json.backdrops ?? {})) art.backdrops[id] = tiles(b);
  Object.assign(content.retired, json.retired);
  if (json.scale) art.scale = json.scale;

  const inPacks = new Set(Object.values(content.packs).flatMap((p) => p.scenes));
  const order: string[] = json.order ?? [];
  content.baseScenes = [...new Set([...content.baseScenes, ...order, ...Object.keys(content.scenes)])].filter((id) => content.scenes[id] && !inPacks.has(id));
  if (set && !content.loaded.includes(set)) content.loaded.push(set);
}

function addSheet(art: Art, sheet: any): string {
  if (typeof sheet === 'string') {
    const name = bare(sheet).replace(/\.(json|webp|png)$/, '');
    art.sheetFiles[name] ??= { image: `${name}.webp`, data: `${name}.json` };
    return name;
  }
  const image = bare(sheet.image ?? `${sheet.name}.webp`);
  const name = sheet.name ?? image.replace(/\.(webp|png)$/, '');
  art.sheetFiles[name] = { image, data: bare(sheet.data ?? sheet.json ?? `${name}.json`) };
  return name;
}

function tiles(backdrop: any): Partial<Record<string, Tile[]>> {
  const out: Partial<Record<string, Tile[]>> = {};
  for (const [time, value] of Object.entries<any>(backdrop)) out[time] = value.map((t: any) => ({ file: bare(t.file ?? t.image ?? `${t.key}.webp`), x: t.x, w: t.w }));
  return out;
}

/** Everything from one object at once: for tests. */
export function readContent(json: any): { content: Content; art: Art } {
  const out = emptyContent();
  addData(out.content, out.art, json);
  out.content.loaded = [...new Set([...out.content.loaded, ...Object.values(out.content.items).map((i) => i.set), ...Object.values(out.content.scenes).flatMap((s) => s.sets)])];
  return out;
}
