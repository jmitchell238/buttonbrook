/**
 * Loads content data and picture sheets as they are needed and lets sheets go again.
 * Sheets used by the game canvas are textures; thumbnails for buttons are drawn into small canvases.
 */
import Phaser from 'phaser';
import { addData, emptyContent, sharedFiles, type Art, type FrameBox } from '../sim/content';
import type { Content, DollLook, DollPieceKind } from '../sim/types';
import { fetchImage, fetchJson, keep } from '../platform/files';

interface AtlasFrame {
  frame: { x: number; y: number; w: number; h: number };
  trimmed?: boolean;
  spriteSourceSize?: { x: number; y: number; w: number; h: number };
  sourceSize?: { w: number; h: number };
}
interface Loaded {
  image: HTMLImageElement;
  data: { frames: Record<string, AtlasFrame> };
}

/** Sheets that are always wanted while playing. */
export const ALWAYS_SETS = ['dolls', 'ui'];
/** Big screen art kept apart, so it is only in memory on its own screen. Listed by the ui set's data. */
export const SCREEN_SETS = ['ui_start', 'ui_store'];

export interface Layer {
  kind: DollPieceKind;
  layer: string;
  frame: string;
  joint: [number, number];
  z: number;
  pair: boolean;
  tint: number;
}

export const hex = (c: string): number => parseInt(c.replace('#', ''), 16) || 0xffffff;

export class ArtStore {
  readonly content: Content;
  readonly art: Art;
  private data = new Map<string, Promise<void>>();
  private sheets = new Map<string, Promise<Loaded>>();
  /** Images held only for thumbnails, least recently used first, and how many drawings are waiting on each. */
  private thumbsSheets: string[] = [];
  private waiting = new Map<string, number>();
  private atlases = new Map<string, Loaded>();
  private thumbs = new Map<string, HTMLCanvasElement>();
  private gpu = new Set<string>();
  textures!: Phaser.Textures.TextureManager;

  constructor(private index: unknown) {
    const made = emptyContent();
    this.content = made.content;
    this.art = made.art;
    addData(this.content, this.art, index);
  }

  /** What every screen needs: places, packs, and the doll and button pictures' lists. */
  async loadShared(): Promise<void> {
    for (const file of sharedFiles(this.index)) addData(this.content, this.art, await fetchJson(file));
    await this.loadSets(ALWAYS_SETS.filter((s) => this.art.setData[s]));
  }

  /** Load one set's data (items, rules, pictures list). Safe to ask again. */
  loadSet(set: string): Promise<void> {
    let p = this.data.get(set);
    if (!p) {
      const file = this.art.setData[set];
      p = file
        ? fetchJson(file).then((json) => addData(this.content, this.art, json, set))
        : Promise.resolve().then(() => void (this.content.loaded.includes(set) || this.content.loaded.push(set)));
      p = p.catch((err) => {
        this.data.delete(set);
        throw err;
      });
      this.data.set(set, p);
    }
    return p;
  }

  /** A place's starting things, backdrop and map patch. */
  async loadScene(id: string): Promise<void> {
    const file = this.art.sceneData[id];
    if (file && !this.content.loaded.includes(`scene:${id}`)) addData(this.content, this.art, await fetchJson(file));
    await this.loadSets(this.content.scenes[id]?.sets ?? []);
  }

  async loadSets(sets: Iterable<string>): Promise<void> {
    await Promise.all([...new Set(sets)].map((s) => this.loadSet(s)));
  }

  private sheet(name: string): Promise<Loaded> {
    let p = this.sheets.get(name);
    if (!p) {
      const files = this.art.sheetFiles[name] ?? { image: `${name}.webp`, data: `${name}.json` };
      p = Promise.all([fetchImage(files.image), fetchJson<Loaded['data']>(files.data)]).then(([image, data]) => {
        const loaded = { image, data };
        this.atlases.set(name, loaded);
        for (const frame of Object.keys(data.frames)) {
          const f = this.art.frames[frame];
          if (f && !f.sheet) f.sheet = name;
        }
        return loaded;
      });
      p.catch(() => this.sheets.delete(name));
      this.sheets.set(name, p);
    }
    return p;
  }

  private sheetsOf(sets: Iterable<string>): string[] {
    return [...new Set([...sets].flatMap((s) => this.art.sheets[s] ?? []))];
  }

  /** Make exactly these sets' sheets (and tiles) the textures in memory. */
  async useSets(sets: string[], extra: { key: string; file: string }[] = []): Promise<void> {
    await this.loadSets(sets);
    const wanted = this.sheetsOf(sets);
    const loaded = await Promise.all(wanted.map((n) => this.sheet(n)));
    const tiles = await Promise.all(extra.map(async (t) => ({ ...t, image: this.textures.exists(t.key) ? null : await fetchImage(t.file) })));
    const keepKeys = new Set([...wanted, ...extra.map((t) => t.key)]);
    for (const key of [...this.gpu]) if (!keepKeys.has(key)) this.dropTexture(key);
    wanted.forEach((name, i) => {
      if (this.textures.exists(name)) return;
      this.textures.addAtlas(name, loaded[i]!.image, loaded[i]!.data);
      this.gpu.add(name);
    });
    for (const t of tiles) {
      if (!t.image || this.textures.exists(t.key)) continue;
      this.textures.addImage(t.key, t.image);
      this.gpu.add(t.key);
    }
    // Let go of pictures nothing is using.
    for (const [name] of this.sheets) {
      if (!keepKeys.has(name) && !this.thumbsSheets.includes(name) && !this.waiting.get(name)) {
        this.sheets.delete(name);
        this.atlases.delete(name);
      }
    }
  }

  dropTexture(key: string): void {
    if (this.textures.exists(key)) this.textures.remove(key);
    this.gpu.delete(key);
  }

  /** Bytes of texture memory, counting every texture at four bytes a pixel. */
  textureBytes(): number {
    let sum = 0;
    for (const key of this.textures.getTextureKeys()) for (const src of this.textures.get(key).source) sum += src.width * src.height * 4;
    return sum;
  }
  get sheetCount(): number {
    return this.gpu.size;
  }

  box(frame: string): FrameBox | undefined {
    return this.art.frames[frame];
  }

  /** The texture holding a frame, if it is in memory. */
  textureFor(frame: string): string | undefined {
    const named = this.art.frames[frame]?.sheet;
    if (named && this.textures.exists(named)) return named;
    for (const key of this.gpu) if (this.textures.get(key).has(frame)) return key;
    return undefined;
  }

  private async sheetHolding(frame: string, sets: string[]): Promise<string | undefined> {
    const named = this.art.frames[frame]?.sheet;
    if (named) return named;
    await this.loadSets(sets);
    const again = this.art.frames[frame]?.sheet;
    if (again) return again;
    for (const name of this.sheetsOf(sets)) if ((await this.sheet(name)).data.frames[frame]) return name;
    return undefined;
  }

  private async atlasFor(frame: string, sets: string[]): Promise<{ loaded: Loaded; f: AtlasFrame } | undefined> {
    const name = await this.sheetHolding(frame, sets);
    if (!name) return undefined;
    this.waiting.set(name, (this.waiting.get(name) ?? 0) + 1);
    if (!this.gpu.has(name)) this.thumbsSheets = [...this.thumbsSheets.filter((n) => n !== name), name];
    try {
      const loaded = await this.sheet(name);
      const f = loaded.data.frames[frame];
      return f ? { loaded, f } : undefined;
    } finally {
      this.waiting.set(name, this.waiting.get(name)! - 1);
      // Whoever asked draws straight away, so the sheet is only let go a moment later.
      setTimeout(() => this.trimThumbSheets(), 500);
    }
  }

  private trimThumbSheets(): void {
    for (const name of [...this.thumbsSheets]) {
      if (this.thumbsSheets.length <= 3) return;
      if (this.waiting.get(name)) continue;
      this.thumbsSheets = this.thumbsSheets.filter((n) => n !== name);
      if (!this.gpu.has(name)) {
        this.sheets.delete(name);
        this.atlases.delete(name);
      }
    }
  }

  /** Draw a frame, whole (untrimmed), fitted and centred into a canvas. */
  private paint(ctx: CanvasRenderingContext2D, loaded: Loaded, f: AtlasFrame, x: number, y: number, w: number, h: number): void {
    const source = f.sourceSize ?? f.frame;
    const at = f.spriteSourceSize ?? { x: 0, y: 0, w: f.frame.w, h: f.frame.h };
    const kx = w / source.w;
    const ky = h / source.h;
    ctx.drawImage(loaded.image, f.frame.x, f.frame.y, f.frame.w, f.frame.h, x + at.x * kx, y + at.y * ky, f.frame.w * kx, f.frame.h * ky);
  }

  /** A canvas showing one picture, at most `px` CSS pixels. It is filled in when the picture arrives. */
  picture(frame: string, px: number, sets: string[], fallback?: () => void): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    canvas.className = 'pic';
    const size = Math.round(px * Math.min(2, window.devicePixelRatio || 1));
    canvas.width = canvas.height = size;
    canvas.style.width = canvas.style.height = `${px}px`;
    canvas.dataset.frame = frame;
    const key = `${frame}@${size}`;
    const draw = (from: HTMLCanvasElement): void => void canvas.getContext('2d')!.drawImage(from, 0, 0);
    const cached = this.thumbs.get(key);
    if (cached) {
      draw(cached);
      canvas.dataset.ready = '1';
    } else {
      // A soft pulsing patch stands there until the picture arrives.
      canvas.classList.add('wait');
      const none = (): void => {
        canvas.classList.remove('wait');
        fallback?.();
      };
      void this.atlasFor(frame, sets)
        .then((found) => {
          if (!found) return none();
          const small = document.createElement('canvas');
          small.width = small.height = size;
          const src = found.f.sourceSize ?? found.f.frame;
          const k = Math.min(size / src.w, size / src.h);
          this.paint(small.getContext('2d')!, found.loaded, found.f, (size - src.w * k) / 2, (size - src.h * k) / 2, src.w * k, src.h * k);
          this.thumbs.set(key, small);
          if (this.thumbs.size > 500) this.thumbs.delete(this.thumbs.keys().next().value!);
          draw(small);
          canvas.dataset.ready = '1';
          canvas.classList.remove('wait');
        })
        .catch(none);
    }
    return canvas;
  }

  /** The layers that make up a doll, back to front. */
  layers(look: DollLook, face: string, eyesShut: boolean): Layer[] {
    const out: Layer[] = [];
    const add = (kind: DollPieceKind, id: string, tint: (layer: string) => string | null): void => {
      const piece = this.content.pieces[kind][id];
      if (!piece) return;
      for (const layer of piece.layers) {
        if (kind === 'face' && (layer === 'open') === eyesShut && layer !== 'mouth') continue;
        if (kind === 'fig' && ((layer === 'open' && eyesShut) || (layer === 'closed' && !eyesShut))) continue;
        const rig: { joint: string; z: number; tint?: boolean; pair?: boolean } = Object.assign({ joint: 'origin', z: 50 }, this.art.rig.layers[kind]?.[layer], piece.at?.[layer]);
        const colour = rig.tint ? tint(layer) : null;
        out.push({
          kind,
          layer,
          frame: `doll/${kind}/${id}/${layer}`,
          joint: this.art.rig.joints[rig.joint] ?? [0, 0],
          z: rig.z,
          pair: !!rig.pair,
          tint: colour ? hex(colour) : 0xffffff,
        });
      }
    };
    if (look.fig) add('fig', Object.keys(this.content.pieces.fig)[0] ?? 'fig', () => null);
    else {
      add('skin', look.skin || Object.keys(this.content.pieces.skin)[0]!, () => look.skinColor);
      add('head', look.head, () => look.skinColor);
      add('face', this.content.pieces.face[face] ? face : look.face, () => null);
      add('hair', look.hair, () => look.hairColor);
      add('outfit', look.outfit, () => look.outfitColor);
      add('shoes', look.shoes, () => look.outfitColor);
      add('hat', look.hat, () => look.outfitColor);
      for (const e of look.extras) add('extra', e, () => look.outfitColor);
    }
    return out.sort((a, b) => a.z - b.z);
  }

  /** A still doll on a 2D canvas, for baskets, save places and sewing choices. */
  portrait(look: DollLook, px: number, crop: 'full' | 'head' | 'body' | 'feet' = 'full'): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    canvas.className = 'pic';
    const size = Math.round(px * Math.min(2, window.devicePixelRatio || 1));
    canvas.width = canvas.height = size;
    canvas.style.width = canvas.style.height = `${px}px`;
    const views = { full: { x: -225, y: -450, s: 460 }, head: { x: -120, y: -440, s: 240 }, body: { x: -125, y: -260, s: 250 }, feet: { x: -75, y: -115, s: 150 } };
    const view = look.fig ? { x: -150, y: -215, s: 280 } : views[crop];
    const layers = this.layers(look, look.face, false);
    canvas.classList.add('wait');
    void Promise.all(layers.map((l) => this.atlasFor(l.frame, ALWAYS_SETS).catch(() => undefined))).then((found) => {
      const ctx = canvas.getContext('2d')!;
      const k = size / view.s;
      const work = document.createElement('canvas');
      work.width = work.height = size;
      const w = work.getContext('2d')!;
      layers.forEach((l, i) => {
        const hit = found[i];
        const box = this.box(l.frame);
        if (!hit || !box) return;
        for (const mirror of l.pair ? [false, true] : [false]) {
          const draw = (): void => {
            w.save();
            w.translate(-view.x * k, -view.y * k);
            if (mirror) w.scale(-1, 1);
            this.paint(w, hit.loaded, hit.f, box.x * k, box.y * k, box.w * k, box.h * k);
            w.restore();
          };
          w.globalCompositeOperation = 'source-over';
          w.clearRect(0, 0, size, size);
          draw();
          if (l.tint !== 0xffffff) {
            w.globalCompositeOperation = 'multiply';
            w.fillStyle = `#${l.tint.toString(16).padStart(6, '0')}`;
            w.fillRect(0, 0, size, size);
            w.globalCompositeOperation = 'destination-in';
            draw();
          }
          ctx.drawImage(work, 0, 0);
        }
      });
      canvas.dataset.ready = '1';
      canvas.classList.remove('wait');
    });
    return canvas;
  }

  /**
   * A screen picture placed by its frame box: a canvas sized and offset so that putting it at a point puts the art's
   * origin there, `scale` CSS pixels to a unit. `tint` colors a near-white picture. Null when the art has none.
   */
  placed(frame: string, scale: number, tint?: string): HTMLCanvasElement | null {
    const box = this.box(frame);
    if (!box) return null;
    const canvas = document.createElement('canvas');
    canvas.className = 'placed';
    canvas.dataset.frame = frame;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.max(1, Math.round(box.w * scale * dpr));
    canvas.height = Math.max(1, Math.round(box.h * scale * dpr));
    canvas.style.cssText = `left:${box.x * scale}px;top:${box.y * scale}px;width:${box.w * scale}px;height:${box.h * scale}px`;
    void this.atlasFor(frame, ['ui'])
      .then((found) => {
        if (!found) return;
        const ctx = canvas.getContext('2d')!;
        const draw = (): void => this.paint(ctx, found.loaded, found.f, 0, 0, canvas.width, canvas.height);
        draw();
        if (tint) {
          ctx.globalCompositeOperation = 'multiply';
          ctx.fillStyle = tint;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.globalCompositeOperation = 'destination-in';
          draw();
        }
        canvas.dataset.ready = '1';
      })
      .catch(() => undefined);
    return canvas;
  }

  /** Fetch everything a set needs so it works with no connection. */
  async keepSet(set: string): Promise<void> {
    await this.loadSet(set);
    const files = (this.art.sheets[set] ?? []).flatMap((n) => {
      const f = this.art.sheetFiles[n];
      return f ? [f.image, f.data] : [];
    });
    await Promise.all(files.map(keep));
  }

  async keepScene(scene: string): Promise<void> {
    await this.loadScene(scene);
    const tiles = Object.values(this.art.backdrops[scene] ?? {}).flatMap((t) => t ?? []);
    await Promise.all(tiles.map((t) => keep(t.file)));
  }
}
