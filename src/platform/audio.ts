/** Plays the synthesized sounds. Silent until the first touch; mute is remembered. */
import type { Recipe } from './sounds/types';

const KEY = 'buttonbrook:muted';

export const SOUNDS: Record<string, Recipe> = Object.assign({}, ...Object.values(import.meta.glob(['./sounds/*.ts', '!./sounds/types.ts'], { eager: true, import: 'default' })));

export class Audio {
  private ctx: AudioContext | null = null;
  private out: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private last = new Map<string, number>();
  muted = false;
  /** Names asked for, newest last. For tests. */
  readonly played: string[] = [];

  constructor() {
    try {
      this.muted = localStorage.getItem(KEY) === '1';
    } catch {
      // private mode
    }
  }

  setMuted(value: boolean): void {
    this.muted = value;
    try {
      localStorage.setItem(KEY, value ? '1' : '0');
    } catch {
      // not remembered
    }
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
      }
      if (this.ctx.state !== 'running' && !document.hidden) void this.ctx.resume();
    } catch {
      this.ctx = null;
    }
  }

  sleep(hidden: boolean): void {
    if (this.ctx) void (hidden ? this.ctx.suspend() : this.ctx.resume()).catch(() => undefined);
  }

  play(id: string): void {
    this.played.push(id);
    if (this.played.length > 40) this.played.shift();
    const ctx = this.ctx;
    if (this.muted || !ctx || !this.out || ctx.state !== 'running') return;
    // A name nothing knows still makes a small noise.
    const recipe = SOUNDS[id] ?? SOUNDS.pop!;
    const now = ctx.currentTime;
    if (now - (this.last.get(id) ?? -1) < 0.08) return;
    this.last.set(id, now);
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
