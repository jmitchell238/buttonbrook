/** The picture of one thing in the world, easing toward where the game says it is. */
import Phaser from 'phaser';
import { artState, isDoll, isLying, sizeOf } from '../sim/geometry';
import type { Game } from '../sim/game';
import type { Inst } from '../sim/types';
import type { ArtStore } from './art';
import { DollRig } from './doll';

export interface Light {
  object: number;
  doll: number;
}

/** Most of the way from a tint to white. */
const paler = (tint: number): number => [16, 8, 0].reduce((out, shift) => out | (Math.round(((tint >> shift) & 255) * 0.25 + 255 * 0.75) << shift), 0);

export interface Sway {
  angle: number;
  px: number;
  py: number;
  dy: number;
}

export class ThingView {
  x = 0;
  y = 0;
  tx = 0;
  ty = 0;
  private vy = 0;
  private falling = false;
  private squash = 0;
  private hop = 0;
  private tilt = 0;
  private speed = 0;
  /** Held by a finger: the finger says where it goes. */
  held = false;
  private rig?: DollRig;
  private body?: Phaser.GameObjects.Image;
  private front?: Phaser.GameObjects.Image;
  private shadow: Phaser.GameObjects.Image;
  private artKey = '';
  private baseScale = { x: 1, y: 1, fx: 1, fy: 1 };
  private fresh = true;
  /** Where the shadow lies, or null for none. */
  ground: number | null = null;
  private lying = false;
  visible = true;
  /** Switched on and giving light: the night barely tints it. */
  private lit = false;
  /** A turn about a point, from a moving part under or around it. */
  sway: Sway | null = null;

  constructor(
      private scene: Phaser.Scene,
    private art: ArtStore,
    private game: Game,
    public inst: Inst,
  ) {
    this.shadow = scene.add.image(0, 0, 'fx-shadow');
    if (isDoll(inst)) this.rig = new DollRig(scene, art, inst.look!, inst.uid);
  }

  get doll(): DollRig | undefined {
    return this.rig;
  }

  private picture(inst: Inst): void {
    const def = this.game.content.items[inst.def];
    if (!def) return;
    const state = artState(def, inst);
    const key = `${inst.def}/${state}`;
    if (key === this.artKey) return;
    const make = (frame: string, old?: Phaser.GameObjects.Image): Phaser.GameObjects.Image | undefined => {
      const texture = this.art.textureFor(frame);
      if (!texture) {
        old?.destroy();
        return undefined;
      }
      const img = old ?? this.scene.add.image(0, 0, texture, frame);
      img.setTexture(texture, frame);
      const box = this.art.box(frame) ?? { x: -def.size[0] / 2, y: -def.size[1], w: def.size[0], h: def.size[1], sheet: '' };
      img.setOrigin(-box.x / box.w, -box.y / box.h).setDisplaySize(box.w, box.h);
      return img;
    };
    this.body = make(`item/${inst.def}/${state}`, this.body) ?? make(`item/${inst.def}/base`, this.body);
    const front = `item/${inst.def}/${state}/front`;
    this.front = make(this.art.textureFor(front) ? front : `item/${inst.def}/base/front`, this.front);
    this.baseScale = { x: this.body?.scaleX ?? 1, y: this.body?.scaleY ?? 1, fx: this.front?.scaleX ?? 1, fy: this.front?.scaleY ?? 1 };
    this.artKey = key;
  }

  /** Read the latest from the game. */
  sync(inst: Inst, visible: boolean): void {
    this.inst = inst;
    this.visible = visible;
    const def = isDoll(inst) ? undefined : this.game.content.items[inst.def];
    this.lit = !!def?.parts.toggle?.light && artState(def, inst) === def.parts.toggle.on;
    this.lying = isDoll(inst) && isLying(this.game.content, this.game.world, inst);
    const p = this.game.pos(inst);
    if (isDoll(inst)) {
      this.rig!.setLook(inst.look!);
      this.rig!.pose = this.held ? 'carried' : inst.at.k === 'seat' ? (this.lying ? 'lie' : 'sit') : this.game.childrenOf(inst.uid).some((c) => c.at.k === 'doll' && c.at.at.startsWith('hand')) ? 'hold' : 'stand';
    } else this.picture(inst);
    if (this.held) return;
    let x = p.x;
    let y = p.y;
    if (this.lying) {
      const h = sizeOf(this.game.content, inst)[1];
      x += h / 2;
      y -= 30 * inst.look!.size;
    }
    if (this.fresh) {
      this.x = x;
      this.y = y;
      this.fresh = false;
    } else if (y - this.y > 12) this.falling = true;
    this.tx = x;
    this.ty = y;
    this.ground = inst.at.k === 'scene' || inst.at.k === 'on' ? y : null;
  }

  /** Appear at a place without travelling there (lifted out of the basket or shelf). */
  place(x: number, y: number): void {
    this.x = this.tx = x;
    this.y = this.ty = y;
    this.fresh = false;
  }

  wobble(): void {
    this.squash = 1;
    if (this.rig || this.game.content.items[this.inst.def]?.parts.bounce) this.hop = 0.7;
  }

  setVisible(v: boolean): void {
    this.visible = v;
  }

  update(dt: number, time: number, depth: number, light: Light, calm: boolean): void {
    const before = this.x;
    if (this.held || calm) {
      const k = calm ? 1 : 1 - Math.exp(-dt / 0.028);
      this.x += (this.tx - this.x) * k;
      this.y += (this.ty - this.y) * k;
    } else if (this.falling) {
      this.vy += 8600 * dt;
      this.x += (this.tx - this.x) * (1 - Math.exp(-dt / 0.055));
      const step = this.vy * dt;
      if (this.ty - this.y > step) this.y += step;
      else {
        this.y = this.ty;
        this.x = this.tx;
        this.squash = 1;
        // Bouncy things come back up a few times before they rest.
        const bouncy = !!this.game.content.items[this.inst.def]?.parts.bounce;
        if (bouncy && this.vy > 500) this.vy *= -0.55;
        else {
          this.falling = false;
          this.vy = 0;
        }
      }
    } else {
      const k = 1 - Math.exp(-dt / 0.05);
      this.x += (this.tx - this.x) * k;
      this.y += (this.ty - this.y) * k;
    }
    this.speed = this.speed * 0.7 + (dt > 0 ? (this.x - before) / dt : 0) * 0.3;
    this.squash = Math.max(0, this.squash - dt / 0.3);
    let up = 0;
    if (this.hop > 0) {
      this.hop = Math.max(0, this.hop - dt);
      if (!calm) up = Math.abs(Math.sin(this.hop * 9)) * 26;
    }
    const wob = calm ? 0 : Math.sin(this.squash * Math.PI * 3) * this.squash * 0.11;
    const big = this.held && !calm ? 1.07 : 1;
    const want = this.held && !calm ? Math.max(-14, Math.min(14, this.speed * 0.012)) : 0;
    this.tilt += (want - this.tilt) * (1 - Math.exp(-dt / 0.09));
    const show = this.visible;
    let px = this.x;
    let py = this.y - up;
    let turn = 0;
    const sway = this.held ? null : this.sway;
    if (sway) {
      const r = (sway.angle * Math.PI) / 180;
      const dx = px - sway.px;
      const dy = py - sway.py;
      px = sway.px + dx * Math.cos(r) - dy * Math.sin(r);
      py = sway.py + dx * Math.sin(r) + dy * Math.cos(r) + sway.dy;
      turn = sway.angle;
    }
    if (this.rig) {
      const s = this.inst.look!.size;
      this.rig.update(dt, time, this.speed, calm);
      this.rig.box.setVisible(show).setPosition(px, py).setScale(s * big * (1 + wob), s * big * (1 - wob)).setDepth(depth);
      this.rig.box.angle = (this.lying && !this.held ? -90 : this.tilt) + turn;
      this.rig.setLight(light.doll);
    }
    for (const [img, sx, sy, d] of [
      [this.body, this.baseScale.x, this.baseScale.y, depth],
      [this.front, this.baseScale.fx, this.baseScale.fy, depth + 15],
    ] as const) {
      if (!img) continue;
      img.setVisible(show).setPosition(px, py).setScale(sx * big * (1 + wob), sy * big * (1 - wob)).setDepth(d).setTint(this.lit ? paler(light.object) : light.object);
      img.angle = this.tilt + turn;
    }
    this.shade(show, up);
  }

  private shade(show: boolean, up: number): void {
    const fixedOnWall = this.ground !== null && this.ground < 700 && !this.held;
    if (!show || this.ground === null || fixedOnWall) {
      this.shadow.setVisible(false);
      return;
    }
    const [w] = sizeOf(this.game.content, this.inst);
    const gap = Math.max(0, this.ground - this.y + up);
    const f = 1 / (1 + gap / 220);
    const width = w * (this.lying ? 2 : 1.15) * (0.45 + 0.55 * f);
    this.shadow
      .setVisible(true)
      .setPosition(this.x, this.ground - 2)
      .setDisplaySize(width, width * 0.24 + 6)
      .setAlpha(f * f * 0.9 + 0.1)
      .setDepth(this.held ? this.ground * 100 : this.game.depth(this.inst) - 5);
  }

  destroy(): void {
    this.rig?.destroy();
    this.body?.destroy();
    this.front?.destroy();
    this.shadow.destroy();
  }
}
