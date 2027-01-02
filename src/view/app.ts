/** Holds what every screen shares, sizes the canvas, and keeps the save up to date. */
import Phaser from 'phaser';
import { Game, newWorld } from '../sim/game';
import { NewerSaveError, deserialize, repair, serialize } from '../sim/save';
import { sceneOf, isDoll } from '../sim/geometry';
import type { Audio } from '../platform/audio';
import type { SaveStore, Slot } from '../platform/storage';
import { ALWAYS_SETS, SCREEN_SETS, type ArtStore } from './art';
import { makeFxTextures } from './fx';
import { PerfMeter } from './perf';

const BIG = 2048 * 1536;
const SMALL = 1366 * 1024;

export type SlotState = { status: 'empty' } | { status: 'ok'; game: Game } | { status: 'broken' } | { status: 'newer' };

export class App {
  phaser!: Phaser.Game;
  game: Game | null = null;
  slot: Slot | null = null;
  readonly ui = document.getElementById('ui')!;
  readonly calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /** Canvas pixels per CSS pixel. */
  ratio = 1;
  width = 1;
  height = 1;
  private cap = BIG;
  private saved = -1;
  private saveTimer = 0;
  readonly perf: PerfMeter;
  private lastTouch = performance.now();
  private idle = false;

  constructor(
    readonly art: ArtStore,
    readonly audio: Audio,
    readonly store: SaveStore,
    readonly fromHub: boolean,
  ) {
    this.perf = new PerfMeter(this, new URLSearchParams(location.search).has('perf'));
  }

  attach(phaser: Phaser.Game): void {
    this.phaser = phaser;
    this.art.textures = phaser.textures;
    makeFxTextures(phaser.textures);
    this.resize();
    addEventListener('resize', () => this.resize());
    addEventListener('orientationchange', () => setTimeout(() => this.resize(), 250));
    new ResizeObserver(() => this.resize()).observe(document.getElementById('game')!);
    const wake = (): void => {
      this.audio.unlock();
      this.lastTouch = performance.now();
      this.setIdle(false);
    };
    for (const name of ['pointerdown', 'pointerup', 'touchend', 'keydown']) addEventListener(name, wake, { capture: true, passive: true });
    document.addEventListener('visibilitychange', () => {
      this.audio.sleep(document.hidden);
      if (document.hidden) void this.save();
      else wake();
    });
    addEventListener('pagehide', () => void this.save());
    addEventListener('contextmenu', (e) => e.preventDefault());
    // A lost picture (iPads do this in the background) is drawn again from scratch.
    phaser.canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      void this.save();
    });
    phaser.canvas.addEventListener('webglcontextrestored', () => setTimeout(() => this.restart(), 50));
    this.audio.jukebox.listen();
    phaser.events.on(Phaser.Core.Events.POST_STEP, (_t: number, delta: number) => this.frame(delta));
  }

  /** Draw at the screen's sharpness, but never more pixels than the old iPad can fill. */
  resize(): void {
    const host = document.getElementById('game')!;
    const width = host.clientWidth || innerWidth;
    const height = host.clientHeight || innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, Math.sqrt(this.cap / (width * height)), 2048 / Math.max(width, height));
    if (width === this.width && height === this.height && ratio === this.ratio) return;
    this.width = width;
    this.height = height;
    this.ratio = ratio;
    this.phaser.scale.resize(Math.round(width * ratio), Math.round(height * ratio));
    const style = this.phaser.canvas.style;
    style.width = `${width}px`;
    style.height = `${height}px`;
    this.phaser.events.emit('layout');
  }

  get quality(): 'full' | 'reduced' {
    return this.cap === BIG ? 'full' : 'reduced';
  }

  private slow = 0;
  private frame(delta: number): void {
    this.perf.frame(delta);
    // Drop to the smaller drawing size after a few slow seconds, never back and forth.
    if (!this.idle && !document.hidden && delta > 24 && delta < 500) this.slow += delta;
    else this.slow = Math.max(0, this.slow - delta);
    if (this.slow > 3000 && this.cap === BIG) {
      this.cap = SMALL;
      this.ratio = 0;
      this.resize();
    }
    if (performance.now() - this.lastTouch > 20_000) this.setIdle(true);
    if (this.game && this.slot && this.game.revision !== this.saved && !this.saveTimer) this.saveTimer = window.setTimeout(() => void this.save(), 1000);
  }

  /** With nobody touching, half as many frames are enough for breathing and blinking. */
  private setIdle(idle: boolean): void {
    if (idle === this.idle) return;
    this.idle = idle;
    this.phaser.loop.setFPSLimit(idle ? 30 : 0);
  }

  async save(): Promise<void> {
    clearTimeout(this.saveTimer);
    this.saveTimer = 0;
    const game = this.game;
    if (!game || !this.slot || game.revision === this.saved) return;
    const revision = game.revision;
    try {
      await this.store.save(this.slot, serialize(game.world));
      this.saved = revision;
      document.documentElement.dataset.saved = String(revision);
    } catch (err) {
      console.warn('not saved', err);
      // Try again after the next change.
      this.saved = revision;
    }
  }

  /** Read a save place without opening it. Throws when storage itself fails. */
  async peek(slot: Slot): Promise<SlotState> {
    const loaded = await this.store.load(slot);
    if (loaded.status !== 'ok') return loaded;
    try {
      const world = deserialize(loaded.text, this.art.content);
      return { status: 'ok', game: new Game(this.art.content, world) };
    } catch (err) {
      return { status: err instanceof NewerSaveError ? 'newer' : 'broken' };
    }
  }

  /** The sets a game needs data for: what it has, and what its things are made of. */
  setsFor(game: Game): string[] {
    const sets = new Set(ALWAYS_SETS.filter((s) => this.art.art.setData[s]));
    for (const i of game.all()) {
      if (i.set) sets.add(i.set);
      for (const s of i.uses ?? []) sets.add(s);
    }
    for (const s of game.places().find((p) => p.id === game.world.scene)?.sets ?? []) sets.add(s);
    return [...sets];
  }

  /** Where each place was last looked at, for as long as this town stays open. */
  readonly looks = new Map<string, { x: number; bottom: number }>();

  async open(slot: Slot): Promise<boolean> {
    const state = await this.peek(slot);
    if (state.status === 'broken' || state.status === 'newer') return false;
    const game = state.status === 'ok' ? state.game : new Game(this.art.content, newWorld(this.art.content));
    await this.art.loadSets(this.setsFor(game));
    await this.art.loadScene(game.places().some((p) => p.id === game.world.scene) ? game.world.scene : game.homeScene);
    // Loading data may have brought replacements for retired ids.
    if (state.status === 'ok') {
      repair(game.world, this.art.content);
    }
    if (!game.places().some((p) => p.id === game.world.scene)) game.world.scene = game.homeScene;
    this.looks.clear();
    this.game = game;
    this.slot = slot;
    this.saved = state.status === 'ok' ? game.revision : -1;
    this.prefetch();
    return true;
  }

  async close(): Promise<void> {
    await this.save();
    this.game = null;
    this.slot = null;
  }

  private prefetched = new Set<string>();
  /** Quietly fetch everything the player has, so it all works on a car trip. */
  prefetch(): void {
    const game = this.game;
    if (!game) return;
    const places = game.places().map((p) => p.id);
    const sets = [...ALWAYS_SETS, ...SCREEN_SETS, ...game.ownedSets()];
    void (async () => {
      for (const s of sets) if (!this.prefetched.has(s)) await this.art.keepSet(s).then(() => this.prefetched.add(s));
      for (const s of places) if (!this.prefetched.has(`scene:${s}`)) await this.art.keepScene(s).then(() => this.prefetched.add(`scene:${s}`));
      document.documentElement.dataset.offline = 'ready';
    })().catch(() => undefined);
  }

  /** The pictures of the dolls shown on a save place. */
  firstDoll(game: Game) {
    const dolls = game.dolls();
    return dolls.find((d) => d.born === 'sewn') ?? dolls.find((d) => isDoll(d) && sceneOf(game.world, d) === game.world.scene) ?? dolls[0];
  }

  show(screen: string, data: object = {}): void {
    void this.save();
    for (const s of this.phaser.scene.getScenes(true)) this.phaser.scene.stop(s.scene.key);
    this.phaser.scene.start(screen, data);
    this.current = { screen, data };
  }
  private current = { screen: 'start', data: {} as object };

  private restart(): void {
    this.show(this.current.screen, this.current.data);
  }
}
