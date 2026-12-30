/** The town map: a quilt with one patch for each place the player has. */
import { h, svgIcon, virtualGrid, type VirtualList } from '../dom';
import { ALWAYS_SETS } from '../art';
import { Screen } from './screen';

export class MapScene extends Screen {
  private grid?: VirtualList;

  constructor() {
    super('map');
  }

  create(): void {
    this.setup('map');
    const places = this.app.game!.places();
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
          const stand = (): void => {
            const s = h('span', { class: 'ph' });
            s.innerHTML = svgIcon('home');
            // Color is not the only difference: each stand-in patch carries its own count of stitches.
            b.replaceChildren(s, h('span', { class: 'patch-name' }, scene.name));
          };
          // The place's own picture, else the patch its set drew, else the signpost with the name under it.
          const frame = [`ui/place_${scene.id}`, `patch/${scene.id}`, 'ui/place_new'].find((f) => this.app.art.box(f));
          if (!frame) stand();
          else {
            b.append(this.app.art.picture(frame, side - 16, frame.startsWith('patch/') ? scene.sets : ['ui'], stand));
            if (frame === 'ui/place_new') b.append(h('span', { class: 'patch-name over' }, scene.name));
          }
          return h('div', { class: 'cell', style: `width:${cell()[0]}px;height:${cell()[1]}px` }, b);
        },
      });
      holder.append(this.grid.el);
      this.grid.set(places.length);
      this.root.dataset.ready = '1';
    });
  }

  override layout(): void {
    super.layout();
    this.grid?.refresh();
  }
}
