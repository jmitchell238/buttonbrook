/** The town at golden hour and one big way in. Save places sit behind the small person button. */
import Phaser from 'phaser';
import { goHub } from '../../platform/hub';
import { SLOTS, type Slot } from '../../platform/storage';
import { ALWAYS_SETS, SCREEN_SETS } from '../art';
import type { SlotState } from '../app';
import { h, holdable, svgIcon } from '../dom';
import { Fx } from '../fx';
import { grownUps } from '../grownups';
import { Screen } from './screen';

const SPACE = { w: 2400, h: 1200 };

interface Layer {
  img: Phaser.GameObjects.Image;
  drift: number;
  frameW: number;
  frameH: number;
}

export class StartScene extends Screen {
  private layers: Layer[] = [];
  private back!: Phaser.GameObjects.Graphics;
  private fx!: Fx;
  private clock = 0;
  private puff = 0;
  private slots!: HTMLElement;
  private places!: HTMLElement;
  private play!: HTMLButtonElement;
  private states: SlotState[] = [];
  private pointerX = 0;
  private drawn = false;

  constructor() {
    super('start');
  }

  create(): void {
    this.setup('start');
    this.layers = [];
    this.drawn = false;
    this.fx = new Fx(this, this.app.calm);
    this.back = this.add.graphics().setDepth(-10);

    const logo = h('div', { class: 'logo', role: 'img', 'aria-label': 'Buttonbrook' });
    this.slots = h('div', { class: 'saves' });
    this.states = [];
    const shut = this.button('cross', 'Close', () => void (this.places.hidden = true));
    this.places = h('div', { class: 'overlay places', role: 'dialog', 'aria-label': 'Save places' }, h('div', { class: 'card' }, this.slots, shut));
    this.places.hidden = true;
    const person = this.button('person', 'Save places', () => void (this.places.hidden = false), 'small');
    this.play = h('button', { type: 'button', class: 'play-btn', 'aria-label': 'Play', 'data-id': 'play', onclick: () => this.go() });
    this.play.innerHTML = svgIcon('go');
    const sound = this.button(this.app.audio.muted ? 'sound_off' : 'sound_on', 'Sound', () => {
      this.app.audio.setMuted(!this.app.audio.muted);
      this.setIcon(sound, this.app.audio.muted ? 'sound_off' : 'sound_on');
      sound.setAttribute('aria-pressed', String(!this.app.audio.muted));
    });
    sound.dataset.id = 'sound';
    sound.setAttribute('aria-pressed', String(!this.app.audio.muted));
    const gear = h('button', { type: 'button', class: 'btn gear', 'aria-label': 'For grown-ups: press and hold', 'data-id': 'gear' });
    this.setIcon(gear, 'gear');
    holdable(gear, 1500, () => this.root.append(grownUps(this.app, () => void this.refresh())));
    const corner = h('div', { class: 'hud top' }, this.app.fromHub && this.button('home', 'Back to the arcade', () => goHub()), h('span', { class: 'gap' }), person, sound, gear);
    this.root.append(corner, logo, this.play, this.places);

    void this.busy(async () => {
      await this.app.art.useSets([...ALWAYS_SETS.filter((s) => this.app.art.art.setData[s]), SCREEN_SETS[0]!]);
    }).then((ok) => {
      if (!ok) return;
      this.picture(logo);
      this.playPicture();
      this.buildTown();
      this.layout();
      void this.refresh();
    });
  }

  private picture(logo: HTMLElement): void {
    const stitched = (): void => void (logo.innerHTML = [...'Buttonbrook'].map((c, i) => `<span style="--i:${i}">${c}</span>`).join(''));
    if (!this.app.art.box('ui/logo')) return stitched();
    const box = this.app.art.box('ui/logo')!;
    const canvas = this.app.art.picture('ui/logo', 700, ['ui'], stitched);
    canvas.classList.add('logo-art');
    canvas.style.width = canvas.style.height = '';
    canvas.style.setProperty('--ratio', String(box.h / box.w));
    logo.replaceChildren(canvas);
  }

  private playPicture(): void {
    if (!this.app.art.box('ui/play')) return;
    const canvas = this.app.art.picture('ui/play', 240, ['ui']);
    const swap = (): void => {
      if (canvas.dataset.ready) {
        this.play.classList.add('drawn');
        this.play.replaceChildren(canvas);
      } else if (this.alive) setTimeout(swap, 60);
    };
    swap();
  }

  /** One save or none: straight to the map. More than one: choose whose town. */
  private go(): void {
    if (!this.root.dataset.ready) return;
    this.app.audio.play('click');
    const used = SLOTS.filter((_, i) => this.states[i]!.status !== 'empty');
    const only = used[0] ?? SLOTS[0]!;
    // A damaged save is shown, never opened or written over.
    if (used.length > 1 || (used.length === 1 && this.states[SLOTS.indexOf(only)]!.status !== 'ok')) this.places.hidden = false;
    else this.enter(only);
  }

  private enter(slot: Slot): void {
    this.app.audio.play('chime');
    void this.busy(async () => {
      if (!(await this.app.open(slot))) throw new Error('could not open');
    }).then((ok) => ok && this.app.show('map'));
  }

  /** Layered so the near things can move more than the far ones. */
  private buildTown(): void {
    const names = ['start_sky', 'start_hills', 'start_town', 'start_front'];
    names.forEach((n, i) => {
      const frame = `ui/${n}`;
      const texture = this.app.art.textureFor(frame);
      const box = this.app.art.box(frame);
      if (!texture || !box) return;
      // Each layer is drawn where it sits in one shared picture space, origin at its bottom centre.
      const img = this.add.image(0, 0, texture, frame).setOrigin(-box.x / box.w, -box.y / box.h).setDepth(i - 5);
      this.layers.push({ img, drift: [0, 5, 10, 18][i]!, frameW: box.w, frameH: box.h });
    });
    this.drawn = true;
  }

  override layout(): void {
    super.layout();
    const W = this.app.width;
    const H = this.app.height;
    // Cover the screen with the shared space.
    const k = Math.max((W + 40) / SPACE.w, H / SPACE.h);
    for (const l of this.layers) l.img.setDisplaySize(l.frameW * k, l.frameH * k).setPosition(W / 2, H);
    this.drawBack();
  }

  /** Stand-in town, and the sky behind the art. */
  private drawBack(): void {
    const W = this.app.width;
    const H = this.app.height;
    const g = this.back.clear();
    g.fillGradientStyle(0xf4a978, 0xf4a978, 0xfbe3b8, 0xfbe3b8, 1).fillRect(0, 0, W, H);
    if (this.layers.length || !this.drawn) return;
    g.fillStyle(0xffe09a).fillCircle(W * 0.72, H * 0.3, H * 0.09);
    g.fillStyle(0xa8b878).fillEllipse(W * 0.2, H * 0.85, W * 0.9, H * 0.5).fillEllipse(W * 0.85, H * 0.9, W * 0.9, H * 0.55);
    const houses = [0xc8506b, 0x6fa8b8, 0xe8ae4a, 0x8a6fa8, 0x7e9b5b];
    for (let i = 0; i < 7; i++) {
      const x = (i + 0.5) * (W / 7);
      const hw = Math.min(90, W / 10);
      const y = H * (0.74 + (i % 3) * 0.03);
      g.fillStyle(houses[i % 5]!).fillRoundedRect(x - hw / 2, y - hw, hw, hw, 8);
      g.fillStyle(0x8d5c3b).fillTriangle(x - hw * 0.65, y - hw, x, y - hw * 1.6, x + hw * 0.65, y - hw);
      g.fillStyle(0xfff0b0).fillRoundedRect(x - hw * 0.14, y - hw * 0.62, hw * 0.28, hw * 0.3, 4);
    }
    g.fillStyle(0x7e9b5b).fillRect(0, H * 0.82, W, H * 0.18);
  }

  async refresh(): Promise<void> {
    if (!this.alive) return;
    let states: SlotState[] = [];
    const ok = await this.busy(async () => {
      states = await Promise.all(SLOTS.map((s) => this.app.peek(s)));
      // The dolls on the save places need their pieces.
      await this.app.art.loadSets(ALWAYS_SETS.filter((s) => this.app.art.art.setData[s]));
    });
    if (!ok) return;
    this.states = states;
    this.slots.replaceChildren(...SLOTS.map((slot, i) => this.slotButton(slot, states[i]!)));
    this.root.dataset.ready = '1';
  }

  private slotButton(slot: Slot, state: SlotState): HTMLElement {
    const px = Math.round(Math.max(72, Math.min(170, Math.min(this.app.width / 3.8, this.app.height / 3.6))));
    const label = { empty: 'new game', ok: 'play', broken: 'damaged, ask a grown-up', newer: 'needs the game updated, ask a grown-up' }[state.status];
    const el = h('button', { type: 'button', class: `save ${state.status}`, 'data-slot': slot, 'aria-label': `Save place ${slot}: ${label}` });
    const doll = state.status === 'ok' ? this.app.firstDoll(state.game) : undefined;
    if (doll?.look) el.append(this.app.art.portrait(doll.look, px, 'head'));
    else {
      const art = h('span', { class: 'ph' });
      art.innerHTML = svgIcon(state.status === 'ok' ? 'person' : state.status === 'empty' ? 'plus' : 'broken');
      el.append(art);
    }
    // One, two or three buttons: which place, without reading.
    el.append(h('span', { class: 'dots', 'aria-hidden': 'true' }, ...Array.from({ length: slot }, () => h('i'))));
    el.addEventListener('click', () => {
      if (state.status === 'broken' || state.status === 'newer') {
        this.app.audio.play('no');
        el.classList.add('shake');
        setTimeout(() => el.classList.remove('shake'), 500);
        return;
      }
      this.enter(slot);
    });
    return el;
  }

  override update(_t: number, deltaMs: number): void {
    const dt = Math.min(0.05, deltaMs / 1000);
    this.clock += dt;
    this.pointerX += ((this.input.activePointer?.x ?? 0) - this.pointerX) * 0.02;
    if (!this.app.calm) for (const l of this.layers) l.img.x = this.app.width / 2 + Math.sin(this.clock * 0.18) * l.drift;
    this.puff += dt;
    if (this.puff > 0.9 && !this.app.calm) {
      this.puff = 0;
      this.fx.burst('sparkle', Math.random() * this.app.width, Math.random() * this.app.height * 0.6);
    }
    this.fx.update(dt, '', 0, 0);
  }
}
