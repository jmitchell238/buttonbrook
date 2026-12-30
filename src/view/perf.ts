/** `?perf`: frame time, objects, texture memory and sheet count, on screen. */
import type { App } from './app';
import { h } from './dom';

export class PerfMeter {
  private times: number[] = [];
  private el: HTMLElement | null = null;
  private since = 0;
  private draws = 0;
  private lastDraws = 0;
  private hooked = false;

  constructor(
    private app: App,
    private on: boolean,
  ) {}

  private hook(): void {
    const gl = (this.app.phaser.renderer as unknown as { gl?: Record<string, any> }).gl;
    if (!gl) return;
    this.hooked = true;
    for (const name of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) {
      const real = gl[name]?.bind(gl);
      if (real) gl[name] = (...args: unknown[]) => (this.draws++, real(...args));
    }
  }

  frame(delta: number): void {
    this.times.push(delta);
    if (this.times.length > 180) this.times.shift();
    if (this.on && !this.hooked) this.hook();
    this.lastDraws = this.draws;
    this.draws = 0;
    this.since += delta;
    if (!this.on || this.since < 500) return;
    this.since = 0;
    this.el ??= document.body.appendChild(h('pre', { class: 'perf' }));
    const s = this.stats();
    this.el.textContent = `frame ${s.average.toFixed(1)} ms (95% ${s.p95.toFixed(1)})\ndraw calls ${s.draws}\nobjects ${s.objects}\ntextures ${s.textureMB.toFixed(1)} MB\nsheets ${s.sheets}\n${this.app.phaser.scale.width}x${this.app.phaser.scale.height} ${this.app.quality}`;
  }

  stats() {
    const sorted = [...this.times].sort((a, b) => a - b);
    const average = sorted.reduce((a, b) => a + b, 0) / (sorted.length || 1);
    const objects = this.app.phaser.scene.getScenes(true).reduce((n, s) => n + s.children.length, 0);
    return { average, p95: sorted[Math.floor(sorted.length * 0.95)] ?? 0, draws: this.lastDraws, objects, textureMB: this.app.art.textureBytes() / 1048576, sheets: this.app.art.sheetCount };
  }
}
