/**
 * The store: packs on shelves as wrapped boxes. Everything is free: there is no price, coin, advert or account
 * anywhere. A pack put away keeps all that was made in it.
 */
import type { PackDef } from '../../sim/types';
import { ALWAYS_SETS } from '../art';
import { h, svgIcon, virtualGrid, type VirtualList } from '../dom';
import { Fx } from '../fx';
import { Screen } from './screen';

export class StoreScene extends Screen {
  private grid?: VirtualList;
  private fx!: Fx;
  private detail?: HTMLElement;

  constructor() {
    super('store');
  }

  private packs(): PackDef[] {
    return Object.values(this.app.game!.content.packs).sort((a, b) => (a.season ?? '').localeCompare(b.season ?? '') || a.name.localeCompare(b.name));
  }

  create(data: { open?: string } = {}): void {
    this.setup('store');
    this.fx = new Fx(this, this.app.calm);
    this.cameras.main.setBackgroundColor('#e9cfa9');
    const packs = this.packs();
    const cell = (): [number, number] => {
      const w = this.app.width;
      const side = Math.max(140, Math.min(300, Math.floor((w - 24) / (w < 700 ? 2 : 3)), this.app.height - 150));
      return [side, side];
    };
    const top = h('div', { class: 'hud top' }, this.button('map', 'Town map', () => this.app.show('map')));
    const shelves = h('div', { class: 'shelves' });
    this.root.append(top, shelves);
    void this.busy(async () => {
      await this.app.art.useSets(ALWAYS_SETS.filter((s) => this.app.art.art.setData[s]));
    }).then((ok) => {
      if (!ok) return;
      this.grid = virtualGrid({
        direction: 'y',
        cell,
        class: 'boxes',
        make: (i) => {
          const pack = packs[i]!;
          const side = cell()[0] - 24;
          const got = this.app.game!.has(pack.id);
          const box = h('button', { type: 'button', class: `gift g${i % 4} ${got ? 'got' : ''}`, 'data-pack': pack.id, 'aria-label': got ? `${pack.name}, got` : pack.name, onclick: () => this.open(pack) });
          box.append(this.cover(pack, side * 0.62), h('span', { class: 'band' }), h('span', { class: 'bow' }));
          if (got) {
            const r = h('span', { class: 'rosette' });
            r.innerHTML = svgIcon('ribbon');
            box.append(r);
          }
          return h('div', { class: 'cell', style: `width:${cell()[0]}px;height:${cell()[1]}px` }, box);
        },
      });
      shelves.append(this.grid.el);
      this.grid.set(packs.length);
      this.root.dataset.ready = '1';
      const again = packs.find((p) => p.id === data.open);
      if (again) this.open(again);
    });
  }

  private cover(pack: PackDef, px: number): HTMLElement {
    const holder = h('span', { class: 'cover' });
    const stand = (): void => {
      holder.innerHTML = svgIcon('store');
      holder.append(h('span', { class: 'patch-name' }, pack.name));
    };
    if (this.app.art.box(`cover/${pack.id}`)) holder.append(this.app.art.picture(`cover/${pack.id}`, px, pack.sets, stand));
    else stand();
    return holder;
  }

  private open(pack: PackDef): void {
    this.detail?.remove();
    this.app.audio.play('paper');
    const game = this.app.game!;
    const close = this.button('cross', 'Close', () => {
      this.detail?.remove();
      this.detail = undefined;
    }, 'close');
    const scenes = h('div', { class: 'row scenes' });
    const strip = h('div', { class: 'strip' });
    const actions = h('div', { class: 'row actions' });
    const card = h('div', { class: 'card pack' }, close, this.cover(pack, Math.min(320, this.app.width * 0.6, this.app.height * 0.3)), scenes, strip, actions);
    this.detail = h('div', { class: 'overlay', role: 'dialog', 'aria-label': pack.name }, card);
    this.root.append(this.detail);
    for (const id of pack.scenes) {
      const scene = game.content.scenes[id];
      if (!scene) continue;
      const tile = h('span', { class: 'mini', role: 'img', 'aria-label': scene.name });
      if (this.app.art.box(`patch/${id}`)) tile.append(this.app.art.picture(`patch/${id}`, 72, scene.sets));
      else tile.innerHTML = svgIcon('home');
      scenes.append(tile);
    }
    const state = (): void => {
      actions.replaceChildren();
      if (!game.has(pack.id)) actions.append(this.action('plus', 'Get', 'get', () => this.get(pack, actions)));
      else {
        actions.append(
          this.action('go', 'Go there', 'go', () => this.app.show('play', { scene: pack.scenes[0] })),
          this.action('putaway', 'Put this pack away', 'putaway', () => {
            game.putAwayPack(pack.id);
            this.app.audio.play('close');
            void this.app.save().then(() => this.app.show('store', { open: pack.id }));
          }),
        );
      }
    };
    state();
    // Everything inside, to scroll through before getting it.
    void this.busy(() => this.app.art.loadSets(pack.sets)).then((ok) => {
      if (!ok || !strip.isConnected) return;
      const items = Object.values(game.content.items).filter((i) => pack.sets.includes(i.set));
      const list = virtualGrid({
        direction: 'x',
        class: 'inside',
        cell: () => [84, 84],
        make: (i) => h('span', { class: 'item', role: 'img', 'aria-label': items[i]!.name }, this.app.art.picture(`item/${items[i]!.id}/base`, 72, [items[i]!.set])),
      });
      strip.append(list.el);
      list.set(items.length);
      strip.dataset.count = String(items.length);
    });
  }

  private action(icon: string, label: string, id: string, run: () => void): HTMLElement {
    const b = this.button(icon, label, run, `big wide ${id}`);
    b.dataset.id = id;
    b.append(h('span', { class: 'word' }, id === 'get' ? 'Get' : id === 'go' ? 'Go there' : 'Put away'));
    return b;
  }

  private get(pack: PackDef, actions: HTMLElement): void {
    const game = this.app.game!;
    actions.replaceChildren(h('div', { class: 'spool', role: 'status', 'aria-label': 'Fetching' }));
    void this.busy(async () => {
      // All of it comes down now, so it works with no connection later.
      for (const set of pack.sets) await this.app.art.keepSet(set);
      for (const scene of pack.scenes) await this.app.art.keepScene(scene);
    }).then((ok) => {
      if (!ok) return;
      game.getPack(pack.id);
      void this.app.save();
      this.unwrap(pack);
    });
  }

  private unwrap(pack: PackDef): void {
    this.app.audio.play('unwrap');
    const show = h('div', { class: 'overlay unwrap', role: 'dialog', 'aria-label': `${pack.name} unwrapped` });
    const go = this.action('go', 'Go there', 'go', () => this.app.show('play', { scene: pack.scenes[0] }));
    const later = this.button('check', 'Done', () => this.app.show('store'), 'big');
    later.dataset.id = 'done';
    show.append(h('div', { class: 'burst' }, h('span', { class: 'flap left' }), h('span', { class: 'flap right' }), h('span', { class: 'lid' }), this.cover(pack, Math.min(300, this.app.width * 0.7, this.app.height * 0.4))), h('div', { class: 'row' }, go, later));
    this.detail?.remove();
    this.detail = show;
    this.root.append(show);
    this.time.delayedCall(500, () => {
      this.app.audio.play('confetti');
      for (let i = 1; i < 4; i++) this.fx.burst('confetti', (this.app.width * i) / 4, this.app.height * 0.4);
    });
  }

  override layout(): void {
    super.layout();
    this.grid?.refresh();
  }

  override update(_t: number, delta: number): void {
    this.fx.update(Math.min(0.05, delta / 1000), '', 0, 0);
  }
}
