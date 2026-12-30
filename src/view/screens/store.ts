/**
 * The store: packs on shelves as wrapped boxes. Everything is free: there is no price, coin, advert or account
 * anywhere. A pack put away keeps all that was made in it.
 *
 * It is a little toy shop. Its pictures are placed by their frame boxes, all from an origin at the bottom centre, as
 * "Toy shop" in docs/UI_ART_NEEDED.md lays out; each has a drawn stand-in. Those pictures are only held while the
 * store is open.
 */
import { defaultLook } from '../../sim/game';
import type { ItemDef, PackDef } from '../../sim/types';
import { ALWAYS_SETS } from '../art';
import { h, svgIcon, virtualGrid, type VirtualList } from '../dom';
import { Screen } from './screen';

/** How many of a pack's things fly out when it is unwrapped. */
const FLYERS = 10;
const CONFETTI = 36;
const TINTS = ['#e25a79', '#7ebdd0', '#8fb066', '#9b7ebd', '#ffc454', '#ff8954'];
const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));

interface Plan {
  k: number;
  top: number;
  areaW: number;
  areaH: number;
  counter: { x: number; y: number; scale: number };
  keeper: { x: number; y: number; scale: number };
}

export class StoreScene extends Screen {
  private grid?: VirtualList;
  private detail?: HTMLElement;
  private shop!: HTMLElement;
  private packList: PackDef[] = [];
  private made = false;

  constructor() {
    super('store');
  }

  private packs(): PackDef[] {
    return Object.values(this.app.game!.content.packs).sort((a, b) => (a.season ?? '').localeCompare(b.season ?? '') || a.name.localeCompare(b.name));
  }

  create(data: { open?: string } = {}): void {
    this.setup('store');
    this.made = false;
    this.grid = undefined;
    this.detail = undefined;
    this.packList = this.packs();
    const top = h('div', { class: 'hud top' }, this.button('map', 'Town map', () => this.app.show('map')));
    this.shop = h('div', { class: 'toyroom' });
    this.root.append(this.shop, top);
    void this.busy(async () => {
      await this.app.art.useSets(ALWAYS_SETS.filter((s) => this.app.art.art.setData[s]));
    }).then((ok) => {
      if (!ok) return;
      this.made = true;
      this.furnish();
      this.root.dataset.ready = '1';
      const again = this.packList.find((p) => p.id === data.open);
      if (again) this.open(again);
    });
  }

  /* ------------------------------------------------------------ the room */

  private plan(): Plan {
    const W = this.app.width;
    const H = this.app.height;
    const k = Math.max(W / 2400, H / 1200);
    const btn = clamp(Math.min(W, H) * 0.085, H < 500 ? 46 : 52, 80);
    const top = Math.round(Math.max(btn + 16, 150 * k));
    if (W >= H) {
      const cw = clamp(0.24 * W, 180, 340);
      const scale = (1.04 * cw) / 600;
      const x = W - cw / 2 - 4;
      return { k, top, areaW: W - cw - 16, areaH: H - top, counter: { x, y: H, scale }, keeper: { x, y: H - 190 * scale + 4, scale: Math.min((0.82 * cw) / 320, (0.6 * (H - top)) / 400) } };
    }
    const surface = H - clamp(0.11 * H, 70, 140);
    const scale = W / 600;
    const keeper = { x: 0.73 * W, y: surface + 4, scale: clamp((0.19 * H) / 400, 0.2, 0.5) };
    return { k, top, areaW: W - 12, areaH: surface - 344 * keeper.scale - top, counter: { x: W / 2, y: surface + 190 * scale, scale }, keeper };
  }

  /** A shop picture with its origin at x, y, or null when the art has none. */
  private at(name: string, x: number, y: number, scale: number, tint?: string): HTMLElement | null {
    const picture = this.app.art.placed(`ui/${name}`, scale, tint);
    if (!picture) return null;
    return h('span', { class: `at ${name.replace(/_/g, '-')}`, style: `left:${x}px;top:${y}px` }, picture);
  }

  /** Wall, shelves, counter and keeper, laid out for the screen as it is now. */
  private furnish(): void {
    const W = this.app.width;
    const plan = this.plan();
    const portrait = this.app.height > W;
    const want = clamp(plan.areaH * (portrait ? 0.42 : 0.6), 140, 300);
    const cols = Math.max(2, Math.floor(plan.areaW / want));
    const cell = Math.floor(Math.min(plan.areaW / cols, 1.25 * want));
    const boxScale = Math.min(0.9 * cell, 0.72 * plan.areaH) / 400;
    const shelfScale = plan.areaW / 1200;
    const row = Math.round(450 * boxScale + 74 * shelfScale + 10);

    const wall = this.at('store_wall', W / 2, 1200 * plan.k, plan.k) ?? h('span', { class: 'plain-wall' });
    const shelves = h('div', { class: 'shelves', style: `top:${plan.top}px;width:${plan.areaW}px;height:${plan.areaH}px` });

    this.grid = virtualGrid({
      direction: 'y',
      cell: () => [cell, row],
      class: 'boxes',
      make: (i) => {
        const holder = h('div', { class: 'cell shelf' });
        if (i % cols === 0) {
          const x = (cols * cell) / 2;
          holder.append(this.at('store_shelf', x, row, shelfScale) ?? h('span', { class: 'plank', style: `left:${x - plan.areaW / 2}px;width:${plan.areaW}px` }));
        }
        const pack = this.packList[i];
        if (pack) holder.append(this.box(pack, i, cell / 2, row - 74 * shelfScale, boxScale));
        return holder;
      },
    });
    shelves.append(this.grid.el);

    const counter = this.at('store_counter', plan.counter.x, plan.counter.y, plan.counter.scale) ?? h('span', { class: 'plain-counter', style: `left:${plan.counter.x - 300 * plan.counter.scale}px;width:${600 * plan.counter.scale}px;top:${plan.counter.y - 190 * plan.counter.scale}px` });
    let keeper = this.at('store_keeper', plan.keeper.x, plan.keeper.y, plan.keeper.scale);
    if (!keeper) {
      const px = Math.round(400 * plan.keeper.scale);
      const doll = this.app.art.portrait(defaultLook(this.app.game!.content), px);
      keeper = h('span', { class: 'at store-keeper', style: `left:${plan.keeper.x - px / 2}px;top:${plan.keeper.y - px}px` }, doll);
    }
    // Keeper first: the counter stands in front.
    this.shop.replaceChildren(wall, shelves, keeper, counter);
    // Enough shelves to fill the wall even with a pack or two.
    this.grid.set(Math.max(this.packList.length, Math.ceil(plan.areaH / row) * cols));
  }

  /** One gift box standing with its origin at x, y. The whole box is the button. */
  private box(pack: PackDef, i: number, x: number, y: number, k: number): HTMLElement {
    const got = this.app.game!.has(pack.id);
    const drawn = !!this.app.art.box('ui/gift_box');
    const b = h('button', {
      type: 'button',
      class: `gift g${i % 4} ${got ? 'got' : ''} ${drawn ? 'drawn' : ''}`,
      'data-pack': pack.id,
      'aria-label': got ? `${pack.name}, got` : pack.name,
      style: `left:${x - 200 * k}px;top:${y - 445 * k}px;width:${400 * k}px;height:${450 * k}px`,
      onclick: () => this.open(pack),
    });
    if (drawn) b.append(...this.wrapped(pack, i, 200 * k, 445 * k, k));
    else b.append(this.cover(pack, 300 * k), h('span', { class: 'band' }), h('span', { class: 'bow' }));
    if (got) {
      const r = h('span', { class: 'rosette' });
      r.innerHTML = svgIcon('ribbon');
      b.append(r);
    }
    return b;
  }

  /** The five layers of a closed box; the last two are its lid. */
  private wrapped(pack: PackDef, i: number, x: number, y: number, k: number): HTMLElement[] {
    const tint = TINTS[i % TINTS.length];
    const window = h('span', { class: 'window', style: `left:${x - 150 * k}px;top:${y - 256 * k}px;width:${300 * k}px;height:${200 * k}px` }, this.cover(pack, 300 * k));
    const lid = h('span', { class: 'lid' }, this.at('gift_lid', x, y, k, tint), this.at('gift_lid_ribbon', x, y, k));
    return [this.at('gift_box', x, y, k, tint), window, this.at('gift_box_ribbon', x, y, k), lid].filter((e): e is HTMLElement => !!e);
  }

  private cover(pack: PackDef, px: number): HTMLElement {
    const holder = h('span', { class: 'cover' });
    const stand = (): void => {
      holder.innerHTML = svgIcon('store');
      holder.append(h('span', { class: 'patch-name' }, pack.name));
    };
    if (this.app.art.box(`cover/${pack.id}`)) holder.append(this.app.art.picture(`cover/${pack.id}`, Math.round(px), pack.sets, stand));
    else stand();
    return holder;
  }

  /* ------------------------------------------------------------ looking inside, getting */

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
      if (scene) scenes.append(h('span', { class: 'mini', role: 'img', 'aria-label': scene.name }, ...this.placePicture(scene, 72)));
    }
    const state = (): void => {
      actions.replaceChildren();
      if (!game.has(pack.id)) actions.append(this.action('get', 'Get', 'get', () => this.get(pack, actions)));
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

  /* ------------------------------------------------------------ unwrapping */

  /** A few of the pack's things, taken from all through it: ones that can be picked up first. */
  private samples(pack: PackDef): ItemDef[] {
    const all = Object.values(this.app.game!.content.items).filter((i) => pack.sets.includes(i.set));
    const loose = all.filter((i) => !i.parts.fixed);
    const from = loose.length >= FLYERS ? loose : all;
    const count = Math.min(FLYERS, from.length);
    return Array.from({ length: count }, (_, n) => from[Math.floor((n * from.length) / count)]!);
  }

  /** The big moment: the lid pops, things fly out into a row, then the new places are there to tap. */
  private unwrap(pack: PackDef): void {
    this.app.audio.play('unwrap');
    const game = this.app.game!;
    const W = this.app.width;
    const H = this.app.height;
    const low = H < 500;
    const show = h('div', { class: 'overlay unwrap', role: 'dialog', 'aria-label': `${pack.name} unwrapped` });
    const k = Math.min((W * 0.55) / 400, (H * (low ? 0.27 : 0.32)) / 490, 0.7);
    const itemPx = Math.round(clamp((W - 40) / (W < 700 ? 5.4 : 11), low ? 44 : 52, 96));
    const placePx = Math.round(clamp(Math.min(W * 0.4, H * (low ? 0.3 : 0.24)), 88, 220));
    const index = this.packList.indexOf(pack);

    const box = h('div', { class: 'opened', style: `width:${400 * k}px;height:${490 * k}px` });
    const [x, y] = [200 * k, 480 * k];
    if (this.app.art.box('ui/gift_box') && this.app.art.box('ui/gift_open')) {
      const [body, cover, ribbon, lid] = this.wrapped(pack, index, x, y, k);
      // The pack's picture stays in the window of the opened box.
      const open = h('span', { class: 'after' }, this.at('gift_open', x, y, k, TINTS[index % TINTS.length]), cover!.cloneNode(false) as HTMLElement, this.at('gift_open_ribbon', x, y, k));
      (open.children[1] as HTMLElement).append(this.cover(pack, 300 * k));
      box.append(h('span', { class: 'before' }, body!, cover!, ribbon!), open, lid!);
    } else {
      box.classList.add('plain');
      box.append(this.cover(pack, 400 * k), h('span', { class: 'lid' }));
    }

    const row = h('div', { class: 'flyers' });
    for (const [n, item] of this.samples(pack).entries()) {
      row.append(h('span', { class: 'flyer', role: 'img', 'aria-label': item.name, style: `width:${itemPx}px;height:${itemPx}px;--i:${n}` }, this.app.art.picture(`item/${item.id}/base`, itemPx - 8, [item.set])));
    }

    const places = h('div', { class: 'places-new' });
    pack.scenes.forEach((id, n) => {
      const scene = game.content.scenes[id];
      if (!scene) return;
      const b = h('button', { type: 'button', class: `place p${n % 6}`, 'aria-label': scene.name, 'data-scene': id, 'data-id': n === 0 ? 'go' : `go-${n}`, style: `width:${placePx}px;height:${placePx}px`, onclick: () => {
        this.app.audio.play('rustle');
        this.app.show('play', { scene: id });
      } });
      b.append(...this.placePicture(scene, placePx - 12));
      places.append(b);
    });
    const later = this.button('check', 'Done', () => this.app.show('store'));
    later.dataset.id = 'done';
    show.append(box, row, places, later);
    this.detail?.remove();
    this.detail = show;
    this.root.append(show);

    // Each thing starts its flight inside the box.
    const from = box.getBoundingClientRect();
    for (const el of row.children as unknown as HTMLElement[]) {
      const to = el.getBoundingClientRect();
      el.style.setProperty('--dx', `${from.left + from.width / 2 - to.left - to.width / 2}px`);
      el.style.setProperty('--dy', `${from.top + from.height * 0.7 - to.top - to.height / 2}px`);
    }
    show.classList.add('go');
    if (this.app.calm) return;
    this.time.delayedCall(350, () => this.app.audio.play('pop'));
    // Felt confetti, in the overlay itself: the canvas is hidden behind the shop.
    for (let i = 0; i < CONFETTI; i++) {
      show.append(h('i', { class: 'bit', 'aria-hidden': 'true', style: `left:${Math.random() * 100}%;background:${TINTS[i % TINTS.length]};animation-delay:${1.3 + Math.random() * 0.6}s` }));
    }
    this.time.delayedCall(1500, () => this.app.audio.play('confetti'));
  }

  override layout(): void {
    super.layout();
    if (this.made) this.furnish();
  }

}
