/** A screen: a Phaser scene with a layer of buttons over it. */
import Phaser from 'phaser';
import type { App } from '../app';
import { bedsFor } from '../../platform/ambience';
import { soundPanel } from '../soundpanel';
import { h, svgIcon } from '../dom';

export abstract class Screen extends Phaser.Scene {
  app!: App;
  protected root!: HTMLDivElement;
  private cleanups: (() => void)[] = [];
  /** Set false when the screen has gone, so late loads do nothing. */
  protected alive = false;

  init(): void {
    this.app = this.registry.get('app') as App;
  }

  protected setup(name: string): void {
    this.alive = true;
    this.root = h('div', { class: `screen ${name}`, 'data-screen': name });
    this.app.ui.append(this.root);
    // Outside a place the songs follow the town's clock, and the birds are heard over the town itself.
    const time = this.app.game?.world.time ?? 'day';
    this.app.audio.setTime(time === 'night');
    this.app.audio.setBeds(name === 'start' || name === 'map' ? bedsFor(undefined, time) : []);
    const layout = (): void => this.layout();
    this.game.events.on('layout', layout);
    this.cleanups = [() => this.game.events.off('layout', layout)];
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.alive = false;
      for (const c of this.cleanups) c();
      this.cleanups = [];
      this.root.remove();
    });
    // World units are CSS pixels unless a screen says otherwise.
    this.cameras.main.setOrigin(0, 0);
    this.cameras.main.setZoom(this.app.ratio);
  }

  protected cleanup(fn: () => void): void {
    this.cleanups.push(fn);
  }

  protected listen<K extends keyof WindowEventMap>(name: K, fn: (e: WindowEventMap[K]) => void): void {
    addEventListener(name, fn);
    this.cleanup(() => removeEventListener(name, fn));
  }

  layout(): void {
    this.cameras.main.setZoom(this.app.ratio);
  }

  /** A button that is a picture, with a name for screen readers. */
  protected button(icon: string, label: string, onclick: () => void, cls = ''): HTMLButtonElement {
    const el = h('button', { type: 'button', class: `btn ${cls}`, 'aria-label': label, 'data-id': icon, onclick: () => { this.app.audio.play('click'); onclick(); } });
    this.setIcon(el, icon);
    return el;
  }

  /** Opens the sound panel; shows the crossed-out speaker when both switches are off. */
  protected soundButton(): HTMLButtonElement {
    const el = this.button('sound_on', 'Music and sounds', () => this.root.append(soundPanel(this.app, () => this.showSpeaker(el))));
    el.dataset.id = 'sound';
    this.showSpeaker(el);
    return el;
  }

  private showSpeaker(el: HTMLButtonElement): void {
    const any = this.app.audio.isOn('music') || this.app.audio.isOn('sounds');
    this.setIcon(el, any ? 'sound_on' : 'sound_off');
    el.setAttribute('aria-pressed', String(any));
  }

  protected setIcon(el: HTMLElement, icon: string): void {
    el.innerHTML = svgIcon(icon);
    const frame = `ui/${icon}`;
    if (this.app.art.box(frame)) {
      const picture = this.app.art.picture(frame, 72, ['ui']);
      const poll = (): void => {
        if (picture.dataset.ready) el.replaceChildren(picture);
        else if (this.alive) setTimeout(poll, 60);
      };
      poll();
    }
  }

  /** A place's own picture, else the patch its set drew, else the signpost with the name under it. */
  protected placePicture(scene: { id: string; name: string; sets: string[] }, px: number): HTMLElement[] {
    const stand = (): HTMLElement[] => {
      const s = h('span', { class: 'ph' });
      s.innerHTML = svgIcon('home');
      return [s, h('span', { class: 'patch-name' }, scene.name)];
    };
    const frame = [`ui/place_${scene.id}`, `patch/${scene.id}`, 'ui/place_new'].find((f) => this.app.art.box(f));
    if (!frame) return stand();
    const picture = this.app.art.picture(frame, px, frame.startsWith('patch/') ? scene.sets : ['ui'], () => picture.replaceWith(...stand()));
    return frame === 'ui/place_new' ? [picture, h('span', { class: 'patch-name over' }, scene.name)] : [picture];
  }

  /** Shown while something is fetched, with Try again if it fails. */
  protected async busy(work: () => Promise<void>): Promise<boolean> {
    const retry = h('button', { type: 'button', class: 'btn big', 'aria-label': 'Try again', 'data-id': 'retry' });
    // The drawn arrow stands until (and unless) the art's own picture can be loaded.
    this.setIcon(retry, 'retry');
    const cover = h('div', { class: 'busy', role: 'status', 'aria-label': 'Loading' }, h('div', { class: 'spool' }));
    this.app.ui.append(cover);
    this.cleanup(() => cover.remove());
    for (;;) {
      try {
        await work();
        cover.remove();
        return this.alive;
      } catch (err) {
        console.warn('load failed', err);
        if (!this.alive) return false;
        cover.classList.add('failed');
        cover.append(retry);
        await new Promise<void>((done) => retry.addEventListener('click', () => done(), { once: true }));
        retry.remove();
        cover.classList.remove('failed');
      }
    }
  }
}
