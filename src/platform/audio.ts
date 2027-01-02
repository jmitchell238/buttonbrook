/**
 * Music, sounds and the outdoor bed. Music and Sounds have their own switches. Recorded effects (public/audio/sfx,
 * listed in src/audio/clips.json) are used where they have loaded; the synth recipes stand in otherwise.
 * Silent until the first touch.
 */
import clips from '../audio/clips.json';
import type { Bed } from './ambience';
import { createJukebox, type Jukebox } from './jukebox';
import { PLACES, songFiles } from './songs';
import type { Recipe } from './sounds/types';

const OLD_KEY = 'buttonbrook:muted';
const KEYS = { music: 'buttonbrook:music', sounds: 'buttonbrook:sounds' } as const;
export type Switch = keyof typeof KEYS;

export const SOUNDS: Record<string, Recipe> = Object.assign({}, ...Object.values(import.meta.glob(['./sounds/*.ts', '!./sounds/types.ts'], { eager: true, import: 'default' })));

interface Clip { files: string[]; gain: number; bend: number }
export const CLIPS: Record<string, Clip | undefined> = clips;

/** What the saved settings say. A save from when there was one mute button turns both off if it was muted. */
export function readSwitches(get: (key: string) => string | null): Record<Switch, boolean> {
  const muted = get(OLD_KEY) === '1';
  const read = (which: Switch): boolean => {
    const own = get(KEYS[which]);
    return own === null ? !muted : own !== '0';
  };
  return { music: read('music'), sounds: read('sounds') };
}

/** One of the takes that are ready, never the one just played unless it is the only one. */
export function pickTake(ready: readonly string[], last: string | undefined, random: number): string | null {
  const pool = ready.length > 1 ? ready.filter((f) => f !== last) : ready;
  return pool[Math.min(pool.length - 1, Math.floor(random * pool.length))] ?? null;
}

function stored(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

const BASE = import.meta.env.BASE_URL;
/** Seconds the ends of a brook or cricket recording overlap, so it never seems to start again. */
const OVERLAP = 2;

export class Audio {
  private ctx: AudioContext | null = null;
  private out: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private last = new Map<string, number>();
  private lastTake = new Map<string, string>();
  private buffers = new Map<string, AudioBuffer>();
  private switches = readSwitches(stored);
  private beds: Bed[] = [];
  private running = new Map<Bed, () => void>();
  readonly jukebox: Jukebox = createJukebox({ game: 'buttonbrook', files: songFiles(BASE), places: PLACES, enabled: () => this.switches.music });
  /** Names asked for, newest last. For tests. */
  readonly played: string[] = [];

  isOn(which: Switch): boolean {
    return this.switches[which];
  }

  setOn(which: Switch, value: boolean): void {
    this.switches[which] = value;
    try {
      localStorage.setItem(KEYS[which], value ? '1' : '0');
    } catch {
      // not remembered
    }
    if (which === 'music') this.jukebox.refresh();
    else this.syncBeds();
  }

  /** Browsers only allow sound after a touch or key press. */
  unlock(): void {
    try {
      if (!this.ctx) {
        const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        this.ctx = new Ctor();
        this.out = this.ctx.createGain();
        this.out.gain.value = 0.8;
        this.out.connect(this.ctx.destination);
        const n = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate);
        const data = n.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        this.noise = n;
        void this.loadClips(this.ctx);
      }
      if (this.ctx.state !== 'running' && !document.hidden) void this.ctx.resume().then(() => this.syncBeds());
    } catch {
      this.ctx = null;
    }
  }

  private async loadClips(ctx: AudioContext): Promise<void> {
    await Promise.all(Object.values(CLIPS).flatMap((c) => c!.files).map(async (file) => {
      try {
        const response = await fetch(BASE + file);
        if (!response.ok) return;
        this.buffers.set(file, await ctx.decodeAudioData(await response.arrayBuffer()));
        this.syncBeds();
      } catch {
        // the synth stands in
      }
    }));
  }

  sleep(hidden: boolean): void {
    if (this.ctx) void (hidden ? this.ctx.suspend() : this.ctx.resume()).catch(() => undefined);
  }

  /** The time of day picks the songs. */
  setTime(night: boolean): void {
    this.jukebox.setPlace(night ? 'night' : 'day');
  }

  setBeds(beds: Bed[]): void {
    this.beds = beds;
    this.syncBeds();
  }

  /** Start the beds that should be heard and stop the ones that should not. */
  private syncBeds(): void {
    const want = this.switches.sounds ? this.beds : [];
    for (const [bed, stop] of this.running) {
      if (want.includes(bed)) continue;
      stop();
      this.running.delete(bed);
    }
    for (const bed of want) {
      if (this.running.has(bed)) continue;
      const stop = bed === 'birds' ? this.startBirds() : this.startBed(bed);
      if (stop) this.running.set(bed, stop);
    }
  }

  /** A chirp now and then. */
  private startBirds(): (() => void) | null {
    if (!this.ctx || !CLIPS.tweet?.files.some((f) => this.buffers.has(f))) return null;
    let timer = 0;
    const next = (): void => {
      timer = window.setTimeout(() => {
        if (this.ctx?.state === 'running') this.playClip('tweet', this.ctx.currentTime);
        next();
      }, 5000 + Math.random() * 9000);
    };
    next();
    return () => clearTimeout(timer);
  }

  /** A steady recording, each round fading in over the end of the one before. */
  private startBed(name: 'brook' | 'crickets'): (() => void) | null {
    const ctx = this.ctx;
    const clip = CLIPS[name];
    const buffer = clip && this.buffers.get(clip.files[0]!);
    if (!ctx || !this.out || !buffer) return null;
    const master = ctx.createGain();
    master.gain.value = clip.gain;
    master.connect(this.out);
    const sources = new Set<AudioBufferSourceNode>();
    let next = ctx.currentTime;
    const schedule = (): void => {
      // A suspended context stands still, so nothing piles up while the page is hidden.
      while (next < ctx.currentTime + 3) {
        const at = Math.max(next, ctx.currentTime);
        const source = ctx.createBufferSource();
        const fade = ctx.createGain();
        source.buffer = buffer;
        fade.gain.setValueAtTime(0, at);
        fade.gain.linearRampToValueAtTime(1, at + OVERLAP);
        fade.gain.setValueAtTime(1, at + buffer.duration - OVERLAP);
        fade.gain.linearRampToValueAtTime(0, at + buffer.duration);
        source.connect(fade).connect(master);
        source.onended = () => {
          sources.delete(source);
          fade.disconnect();
        };
        sources.add(source);
        source.start(at);
        next = at + buffer.duration - OVERLAP;
      }
    };
    schedule();
    const timer = setInterval(schedule, 1000);
    return () => {
      clearInterval(timer);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5);
      for (const s of sources) s.stop(ctx.currentTime + 0.6);
    };
  }

  /** A recording of `id`, if one is loaded: a take not just heard, a little higher or lower and louder or softer. */
  private playClip(id: string, at: number): boolean {
    const ctx = this.ctx;
    const clip = CLIPS[id];
    if (!ctx || !this.out || !clip) return false;
    const take = pickTake(clip.files.filter((f) => this.buffers.has(f)), this.lastTake.get(id), Math.random());
    if (!take) return false;
    this.lastTake.set(id, take);
    const source = ctx.createBufferSource();
    const amp = ctx.createGain();
    source.buffer = this.buffers.get(take)!;
    source.playbackRate.value = 1 + (Math.random() * 2 - 1) * clip.bend;
    amp.gain.value = clip.gain * (0.9 + Math.random() * 0.2);
    source.connect(amp).connect(this.out);
    source.start(at);
    return true;
  }

  play(id: string): void {
    this.played.push(id);
    if (this.played.length > 40) this.played.shift();
    const ctx = this.ctx;
    if (!this.switches.sounds || !ctx || !this.out || ctx.state !== 'running') return;
    // A name nothing knows still makes a small noise.
    const name = SOUNDS[id] ? id : 'pop';
    const recipe = SOUNDS[name]!;
    const now = ctx.currentTime;
    if (now - (this.last.get(id) ?? -1) < 0.08) return;
    this.last.set(id, now);
    if (this.playClip(name, now)) return;
    const envelope = (at: number, d: number, v: number): GainNode => {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(v, at + Math.min(0.012, d / 4));
      g.gain.exponentialRampToValueAtTime(0.0001, at + d);
      g.connect(this.out!);
      return g;
    };
    try {
      for (const n of recipe.notes ?? []) {
        const at = now + (n.at ?? 0);
        const osc = ctx.createOscillator();
        osc.type = n.type ?? 'sine';
        osc.frequency.setValueAtTime(n.f, at);
        if (n.to) osc.frequency.exponentialRampToValueAtTime(n.to, at + n.d);
        osc.connect(envelope(at, n.d, n.v ?? 0.1));
        osc.start(at);
        osc.stop(at + n.d + 0.02);
      }
      for (const h of recipe.noise ?? []) {
        const at = now + (h.at ?? 0);
        const src = ctx.createBufferSource();
        src.buffer = this.noise;
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = h.filter ?? 'bandpass';
        filter.frequency.setValueAtTime(h.f, at);
        if (h.to) filter.frequency.exponentialRampToValueAtTime(h.to, at + h.d);
        filter.Q.value = h.q ?? 0.7;
        src.connect(filter).connect(envelope(at, h.d, h.v ?? 0.1));
        src.start(at);
        src.stop(at + h.d + 0.02);
      }
    } catch {
      // A refused sound must not stop the game.
    }
  }
}
