/** A doll built from pieces that turn about their joints: it breathes, blinks, dangles and glances. */
import Phaser from 'phaser';
import type { DollLook } from '../sim/types';
import type { ArtStore, Layer } from './art';
import { POSES, REST } from './poses';
import type { Joints } from './poses/types';

interface Part {
  img: Phaser.GameObjects.Image;
  layer: Layer;
  mirrored: boolean;
  baseX: number;
  baseY: number;
  sx: number;
  sy: number;
}

export function multiply(a: number, b: number): number {
  const ch = (s: number): number => Math.round((((a >> s) & 255) * ((b >> s) & 255)) / 255) << s;
  return ch(16) | ch(8) | ch(0);
}

export class DollRig {
  readonly box: Phaser.GameObjects.Container;
  private parts: Part[] = [];
  private joints: Joints = { ...REST };
  private key = '';
  private blink = 1 + Math.random() * 4;
  private shut = false;
  private expression = '';
  private expressionLeft = 0;
  private light = 0xffffff;
  pose = 'stand';
  /** Where the eyes look, in units from centre. */
  glance = { x: 0, y: 0 };

  constructor(
    private scene: Phaser.Scene,
    private art: ArtStore,
    public look: DollLook,
    private seed = Math.random() * 10,
  ) {
    this.box = scene.add.container(0, 0);
    this.rebuild();
  }

  react(face: string, seconds = 1.6): void {
    this.expression = face;
    this.expressionLeft = seconds;
    if (face === 'eat') this.pose = 'eat';
    this.rebuild();
  }

  setLook(look: DollLook): void {
    this.look = look;
    this.rebuild();
  }

  setLight(tint: number): void {
    if (tint === this.light) return;
    this.light = tint;
    for (const p of this.parts) p.img.setTint(multiply(p.layer.tint, tint));
  }

  private rebuild(): void {
    const layers = this.art.layers(this.look, this.expression || this.look.face, this.shut);
    const key = layers.map((l) => `${l.frame}:${l.tint}`).join('|');
    if (key === this.key) return;
    this.key = key;
    let n = 0;
    for (const layer of layers) {
      const texture = this.art.textureFor(layer.frame);
      const box = this.art.box(layer.frame);
      if (!texture || !box) continue;
      for (const mirrored of layer.pair ? [false, true] : [false]) {
        let part = this.parts[n];
        if (!part) {
          part = { img: this.scene.make.image({ key: texture, frame: layer.frame }, false), layer, mirrored, baseX: 0, baseY: 0, sx: 1, sy: 1 };
          this.parts.push(part);
          this.box.add(part.img);
        }
        const [jx, jy] = layer.joint;
        const img = part.img.setTexture(texture, layer.frame).setVisible(true);
        img.setOrigin((jx - box.x) / box.w, (jy - box.y) / box.h).setDisplaySize(box.w, box.h);
        Object.assign(part, { layer, mirrored, baseX: mirrored ? -jx : jx, baseY: jy, sx: img.scaleX * (mirrored ? -1 : 1), sy: img.scaleY });
        img.setScale(part.sx, part.sy).setPosition(part.baseX, part.baseY).setTint(multiply(layer.tint, this.light));
        n++;
      }
    }
    for (let i = n; i < this.parts.length; i++) this.parts[i]!.img.setVisible(false);
    this.apply(0);
  }

  update(dt: number, time: number, speed: number, calm: boolean): void {
    this.blink -= dt;
    const shut = this.blink < 0.13 && this.blink > 0;
    if (this.blink <= 0) this.blink = 1.8 + Math.random() * 3.8;
    if (this.expressionLeft > 0) {
      this.expressionLeft -= dt;
      if (this.expressionLeft <= 0) {
        this.expression = '';
        if (this.pose === 'eat') this.pose = 'stand';
        this.rebuild();
      }
    }
    if (shut !== this.shut) {
      this.shut = shut;
      this.rebuild();
    }
    const want: Joints = { ...REST, ...POSES[this.pose]?.joints({ time, speed, calm, seed: this.seed }) };
    const k = 1 - Math.exp(-dt / 0.11);
    for (const name of Object.keys(want) as (keyof Joints)[]) this.joints[name] += (want[name] - this.joints[name]) * k;
    this.apply(calm ? 0 : Math.sin(time * 1.6 + this.seed));
  }

  private apply(breath: number): void {
    const j = this.joints;
    for (const p of this.parts) {
      if (!p.img.visible) continue;
      const kind = p.layer.kind;
      const joint = this.art.art.rig.layers[kind]?.[p.layer.layer]?.joint ?? '';
      let x = p.baseX;
      let y = p.baseY - j.lift;
      let angle = 0;
      if (joint.startsWith('arm')) angle = p.mirrored ? -j.armR : j.armL;
      else if (joint.startsWith('leg')) angle = p.mirrored ? -j.legR : j.legL;
      else if (joint === 'head') {
        angle = j.head;
        y += breath * 1.4;
        if (kind === 'face' && p.layer.layer === 'open') {
          x += this.glance.x;
          y += this.glance.y;
        }
      } else if (joint === 'body') p.img.scaleY = p.sy * (1 + breath * 0.006);
      if (joint.startsWith('arm')) y += breath * 0.8;
      p.img.setPosition(x, y);
      p.img.angle = angle;
    }
  }

  destroy(): void {
    this.box.destroy(true);
  }
}
