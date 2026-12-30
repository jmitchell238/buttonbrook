/** A fixed pool of particle pictures, shared by every effect. */
import Phaser from 'phaser';
import type { Effect, Particle, Shape } from './effects/types';

export const EFFECTS: Record<string, Effect> = Object.fromEntries(
  (Object.values(import.meta.glob(['./effects/*.ts', '!./effects/types.ts'], { eager: true, import: 'default' })) as Effect[]).map((e) => [e.id, e]),
);

const POOL = 160;
const SIZE = 64;

const SHAPES: Record<Exclude<Shape, 'puff'>, (g: CanvasRenderingContext2D) => void> = {
  dot: (g) => g.arc(32, 32, 30, 0, Math.PI * 2),
  ring: (g) => {
    g.arc(32, 32, 30, 0, Math.PI * 2);
    g.arc(32, 32, 23, 0, Math.PI * 2, true);
    g.moveTo(27, 22);
    g.arc(21, 22, 6, 0, Math.PI * 2);
  },
  heart: (g) => {
    g.moveTo(32, 58);
    g.bezierCurveTo(-14, 26, 12, -6, 32, 18);
    g.bezierCurveTo(52, -6, 78, 26, 32, 58);
  },
  note: (g) => {
    g.ellipse(22, 48, 14, 11, 0, 0, Math.PI * 2);
    g.rect(31, 6, 7, 42);
    g.rect(31, 6, 24, 10);
  },
  star: (g) => {
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 13 : 31;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      g.lineTo(32 + r * Math.cos(a), 32 + r * Math.sin(a));
    }
  },
  flake: (g) => {
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI) / 3;
      const c = Math.cos(a) * 30;
      const s = Math.sin(a) * 30;
      const px = -Math.sin(a) * 4;
      const py = Math.cos(a) * 4;
      g.moveTo(32 - c + px, 32 - s + py);
      g.lineTo(32 + c + px, 32 + s + py);
      g.lineTo(32 + c - px, 32 + s - py);
      g.lineTo(32 - c - px, 32 - s - py);
    }
  },
  drop: (g) => {
    g.moveTo(32, 4);
    g.bezierCurveTo(60, 40, 52, 60, 32, 60);
    g.bezierCurveTo(12, 60, 4, 40, 32, 4);
  },
  rect: (g) => g.rect(10, 20, 44, 24),
};

export function makeFxTextures(textures: Phaser.Textures.TextureManager): void {
  for (const [name, path] of Object.entries(SHAPES)) {
    const key = `fx-${name}`;
    if (textures.exists(key)) continue;
    const t = textures.createCanvas(key, SIZE, SIZE)!;
    const g = t.context;
    g.fillStyle = '#fff';
    g.beginPath();
    path(g);
    g.fill('nonzero');
    t.refresh();
  }
  for (const [key, inner, outer] of [['fx-glow', 'rgba(255,255,255,0.9)', 'rgba(255,255,255,0)'], ['fx-shadow', 'rgba(61,34,54,0.42)', 'rgba(61,34,54,0)'], ['fx-puff', 'rgba(255,255,255,0.95)', 'rgba(255,255,255,0)']] as const) {
    if (textures.exists(key)) continue;
    const t = textures.createCanvas(key, 128, 128)!;
    const g = t.context;
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, inner);
    grad.addColorStop(0.55, inner.replace(/[\d.]+\)$/, '0.3)'));
    grad.addColorStop(1, outer);
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    t.refresh();
  }
}

export class Fx {
  private live: { p: Particle; img: Phaser.GameObjects.Image; follow?: { x: number; y: number }; fx: number; fy: number }[] = [];
  private free: Phaser.GameObjects.Image[] = [];
  private clock: Record<string, number> = {};

  constructor(
    private scene: Phaser.Scene,
    private calm: boolean,
  ) {}

  get count(): number {
    return this.live.length;
  }

  /** `follow`: particles move along with whatever they are coming from. */
  burst(id: string, x: number, y: number, follow?: { x: number; y: number }): void {
    const effect = EFFECTS[id] ?? EFFECTS.sparkle!;
    const count = this.calm ? Math.ceil(effect.count / 4) : effect.count;
    for (let i = 0; i < count; i++) {
      if (this.live.length >= POOL) return;
      const made = effect.make(i, Math.random);
      const p: Particle = { vx: 0, vy: 0, gravity: 0, life: 1, age: 0, color: 0xffffff, size: 20, grow: 0, spin: 0, alpha: 1, ...made, x: x + (made.x ?? 0), y: y + (made.y ?? 0) };
      const img = this.free.pop() ?? this.scene.add.image(0, 0, `fx-${p.shape}`);
      img.setTexture(`fx-${p.shape}`).setVisible(true).setTint(p.color).setDepth(9e6).setRotation(0).setPosition(p.x, p.y).setDisplaySize(p.size, p.size);
      this.live.push({ p, img, follow, fx: follow?.x ?? 0, fy: follow?.y ?? 0 });
    }
  }

  /** `top` and the view's middle: where ambient things fall from. */
  update(seconds: number, ambient: string, x: number, top: number): void {
    if (!this.calm) {
      for (const e of Object.values(EFFECTS)) {
        if (e.ambient?.name !== ambient) continue;
        this.clock[e.id] = (this.clock[e.id] ?? 0) + seconds * e.ambient.every;
        while (this.clock[e.id]! >= 1) {
          this.clock[e.id]! -= 1;
          this.burst(e.id, x + (Math.random() - 0.5) * 2000, top - 20);
        }
      }
    }
    for (let i = this.live.length - 1; i >= 0; i--) {
      const { p, img } = this.live[i]!;
      p.age += seconds;
      if (p.age >= p.life || p.y > 1210) {
        img.setVisible(false);
        this.free.push(img);
        this.live.splice(i, 1);
        continue;
      }
      p.vy += p.gravity * seconds;
      p.x += p.vx * seconds;
      p.y += p.vy * seconds;
      const one = this.live[i]!;
      if (one.follow) {
        p.x += one.follow.x - one.fx;
        p.y += one.follow.y - one.fy;
        one.fx = one.follow.x;
        one.fy = one.follow.y;
      }
      const size = p.size * (1 + p.grow * p.age);
      img.setPosition(p.x, p.y).setDisplaySize(size, size);
      img.rotation += p.spin * seconds;
      img.setAlpha(p.alpha * Math.min(1, (p.life - p.age) / 0.35));
    }
  }
}
