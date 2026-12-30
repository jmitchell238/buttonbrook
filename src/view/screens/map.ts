/** The town map: a quilt with one patch for each place the player has. */
import { h, svgIcon, virtualGrid, type VirtualList } from '../dom';
import { ALWAYS_SETS } from '../art';
import { Screen } from './screen';

export class MapScene extends Screen {
  private grid?: VirtualList;
  private hint: () => void = () => undefined;

  constructor() {
    super('map');
  }

  create(): void {
    this.setup('map');
    const game = this.app.game!;
    const fresh = (id: string): boolean => !game.world.visited.includes(id);
    // A new pack's places come first until they have been visited.
    const arrived = new Set(Object.values(game.content.packs).flatMap((p) => p.scenes).filter(fresh));
    const places = [...game.places()].sort((a, b) => Number(arrived.has(b.id)) - Number(arrived.has(a.id)));
    const cell = (): [number, number] => {
      const w = this.app.width;
      const across = w < 520 ? 2 : w < 900 ? 3 : 4;
      const side = Math.min(280, Math.floor((w - 24) / across), Math.max(130, this.app.height - 140));
      return [side, side];
    };
    const top = h('div', { class: 'hud top' }, this.button('back', 'Start screen', () => void this.app.close().then(() => this.app.show('start'))), h('span', { class: 'gap' }), this.button('sew', 'Sewing table', () => this.app.show('sew', { from: 'map' })), this.button('store', 'Store', () => this.app.show('store')));
    const holder = h('div', { class: 'quilt' });
    this.root.append(top, holder);
    void this.busy(async () => {
      await this.app.art.useSets(ALWAYS_SETS.filter((s) => this.app.art.art.setData[s]));
    }).then((ok) => {
      if (!ok) return;
      this.grid = virtualGrid({
        direction: 'y',
        cell,
        class: 'patches',
        make: (i) => {
          const scene = places[i]!;
          const side = cell()[0] - 16;
          const b = h('button', { type: 'button', class: `patch p${i % 6}`, 'aria-label': scene.name, 'data-scene': scene.id, onclick: () => {
            this.app.audio.play('rustle');
            this.app.show('play', { scene: scene.id });
          } });
          b.append(...this.placePicture(scene, side - 16));
          if (fresh(scene.id)) {
            const star = h('span', { class: 'new' });
            star.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 6l11 33 33 11-33 11-11 33-11-33-33-11 33-11z" fill="#ffe28a" stroke="#5b3a52" stroke-width="7" stroke-linejoin="round"/></svg>';
            b.append(star);
          }
          return h('div', { class: 'cell', style: `width:${cell()[0]}px;height:${cell()[1]}px` }, b);
        },
      });
      // A soft arrow while there are places further down.
      const more = h('span', { class: 'scroll-hint', 'aria-hidden': 'true' });
      more.innerHTML = svgIcon('go');
      const el = this.grid.el;
      this.hint = (): void => void (more.hidden = el.scrollTop + el.clientHeight >= el.scrollHeight - 12);
      el.addEventListener('scroll', this.hint, { passive: true });
      holder.append(el, more);
      this.grid.set(places.length);
      requestAnimationFrame(() => this.hint());
      this.root.dataset.ready = '1';
    });
  }

  override layout(): void {
    super.layout();
    this.grid?.refresh();
    this.hint();
  }
}
