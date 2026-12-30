/** The sewing table: a full-screen doll maker. */
import { isDoll, sceneOf } from '../../sim/geometry';
import { defaultLook, MAX_SEWN } from '../../sim/game';
import type { DollLook, DollPieceKind, PieceDef } from '../../sim/types';
import { ALWAYS_SETS, hex } from '../art';
import { DollRig } from '../doll';
import { h, svgIcon, virtualGrid, type VirtualList } from '../dom';
import { Fx } from '../fx';
import { Screen } from './screen';

interface Tab {
  id: string;
  label: string;
  choices(): string[];
  has(value: string): boolean;
  pick(value: string): void;
  art(value: string, px: number): HTMLElement;
}

export class SewScene extends Screen {
  private look!: DollLook;
  private uid?: number;
  private rig?: DollRig;
  private stage!: HTMLElement;
  private grid!: VirtualList;
  private tabsEl!: HTMLElement;
  private tab!: Tab;
  private fx!: Fx;
  private clock = 0;
  private from = 'map';

  constructor() {
    super('sew');
  }

  create(data: { uid?: number; from?: string }): void {
    this.setup('sew');
    this.from = data.from ?? 'map';
    this.rig = undefined;
    this.fx = new Fx(this, this.app.calm);
    this.cameras.main.setBackgroundColor('#f6e3c5');
    const game = this.app.game!;
    const existing = data.uid !== undefined ? game.get(data.uid) : undefined;
    this.uid = existing && isDoll(existing) && !existing.look!.fig ? existing.uid : undefined;

    this.stage = h('div', { class: 'stage', role: 'img', 'aria-label': 'Your doll' });
    this.tabsEl = h('div', { class: 'tabs', role: 'tablist' });
    const holder = h('div', { class: 'choices' });
    const done = this.button('check', 'Done', () => this.done(), 'big done');
    done.dataset.id = 'done';
    const mix = this.button('mix', 'Surprise me', () => this.mix(), 'big');
    const more = this.button('plus', 'Another new doll', () => this.another(), 'big more');
    const basket = this.button('basket', 'Into the basket', () => this.done(true), 'big');
    const panel = h('div', { class: 'panel' }, this.tabsEl, holder, h('div', { class: 'row actions' }, mix, more, basket, done));
    this.root.append(h('div', { class: 'maker' }, this.stage, panel));

    void this.busy(async () => {
      // The wardrobe holds what comes with every set the player has.
      const sets = [...ALWAYS_SETS, ...game.ownedSets()].filter((s) => this.app.art.art.setData[s]);
      await this.app.art.loadSets(sets);
      const dressed = sets.filter((s) => ALWAYS_SETS.includes(s) || Object.values(game.content.pieces).some((kind) => Object.values(kind).some((p) => p.set === s)));
      await this.app.art.useSets(dressed);
      if (this.from !== 'map') await this.app.art.loadScene(this.from);
    }).then((ok) => {
      if (!ok) return;
      this.look = this.uid !== undefined ? { ...game.get(this.uid)!.look! } : this.random();
      const cell = (): [number, number] => {
        const side = Math.round(Math.max(72, Math.min(176, holder.clientWidth / (holder.clientWidth < 500 ? 4 : 4.02))));
        return [side, side];
      };
      this.grid = virtualGrid({
        direction: 'y',
        cell,
        make: (i) => {
          const tab = this.tab;
          const value = tab.choices()[i]!;
          const b = h('button', { type: 'button', class: 'choice', 'data-value': value, 'aria-label': `${tab.label}: ${value.startsWith('#') ? `color ${i + 1}` : value.replace(/_/g, ' ') || 'none'}`, 'aria-pressed': String(tab.has(value)), onclick: () => {
            tab.pick(value);
            this.changed();
          } }, tab.art(value, cell()[0] - 20));
          return h('div', { class: 'cell', style: `width:${cell()[0]}px;height:${cell()[1]}px` }, b);
        },
      });
      holder.append(this.grid.el);
      this.rig = new DollRig(this, this.app.art, this.look);
      this.buildTabs();
      this.more();
      this.layout();
      this.root.dataset.ready = '1';
    });
  }

  private pieces(kind: DollPieceKind): PieceDef[] {
    const game = this.app.game!;
    return Object.values(game.content.pieces[kind]).filter((p) => !p.pack || game.has(p.pack));
  }

  private random(): DollLook {
    const game = this.app.game!;
    const any = <T>(a: T[]): T | undefined => a[Math.floor(Math.random() * a.length)];
    const base = defaultLook(game.content);
    const colors = game.content.colors;
    const head = any(this.pieces('head'));
    return {
      ...base,
      size: any([0.6, 0.78, 0.78, 1])!,
      head: head?.id ?? '',
      skinColor: head?.color ?? any(colors.skin)!,
      hair: head?.color ? '' : (any(this.pieces('hair'))?.id ?? ''),
      hairColor: any(colors.hair)!,
      face: any(['happy', 'happy', 'happy', ...this.pieces('face').map((p) => p.id)])!,
      outfit: any(this.pieces('outfit'))?.id ?? '',
      outfitColor: any(colors.outfit)!,
      shoes: any(this.pieces('shoes'))?.id ?? '',
      hat: Math.random() < 0.3 ? (any(this.pieces('hat'))?.id ?? '') : '',
      extras: Math.random() < 0.3 ? [any(this.pieces('extra'))?.id ?? ''].filter(Boolean) : [],
      name: 'Doll',
    };
  }

  private tabs(): Tab[] {
    const game = this.app.game!;
    const art = this.app.art;
    const colors = game.content.colors;
    const none = (): HTMLElement => {
      const s = h('span', { class: 'ph' });
      s.innerHTML = svgIcon('cross');
      return s;
    };
    const swatch = (value: string, list: string[], px: number): HTMLElement => {
      // A number of stitches as well as a color, so color is never the only difference.
      const n = list.indexOf(value) + 1;
      return h('span', { class: 'swatch', style: `width:${px}px;height:${px}px;background:#${hex(value).toString(16).padStart(6, '0')}` }, ...Array.from({ length: ((n - 1) % 5) + 1 }, () => h('i')));
    };
    const piece = (id: string, label: string, key: 'head' | 'hair' | 'face' | 'outfit' | 'shoes' | 'hat', optional: boolean, crop: 'head' | 'full' | 'body' | 'feet'): Tab => ({
      id,
      label,
      choices: () => [...(optional ? [''] : []), ...this.pieces(key).map((p) => p.id)],
      has: (v) => this.look[key] === v,
      pick: (v) => {
        this.look[key] = v;
        if (key === 'head') {
          const color = game.content.pieces.head[v]?.color;
          if (color) {
            this.look.skinColor = color;
            this.look.hair = '';
          } else if (!colors.skin.includes(this.look.skinColor)) this.look.skinColor = colors.skin[2] ?? colors.skin[0]!;
        }
      },
      art: (v, px) => (v ? art.portrait({ ...this.look, [key]: v, face: key === 'face' ? v : 'happy', ...(key === 'head' && game.content.pieces.head[v]?.color ? { skinColor: game.content.pieces.head[v]!.color!, hair: '' } : {}), hat: key === 'hat' ? v : '' }, px, crop) : none()),
    });
    const colour = (id: string, label: string, list: string[], key: 'skinColor' | 'hairColor' | 'outfitColor'): Tab => ({
      id,
      label,
      choices: () => list,
      has: (v) => this.look[key] === v,
      pick: (v) => void (this.look[key] = v),
      art: (v, px) => swatch(v, list, px),
    });
    const sizes = [0.6, 0.78, 1];
    return [
      piece('head', 'Face shape', 'head', false, 'head'),
      {
        id: 'size',
        label: 'Size',
        choices: () => sizes.map(String),
        has: (v) => this.look.size === Number(v),
        pick: (v) => void (this.look.size = Number(v)),
        art: (v, px) => {
          const c = art.portrait(this.look, Math.round(px * (0.5 + Number(v) * 0.5)), 'full');
          return c;
        },
      },
      colour('skin', 'Skin', colors.skin, 'skinColor'),
      piece('hair', 'Hair', 'hair', true, 'head'),
      colour('haircolor', 'Hair color', colors.hair, 'hairColor'),
      piece('face', 'Feelings', 'face', false, 'head'),
      piece('outfit', 'Clothes', 'outfit', false, 'body'),
      colour('color', 'Clothes color', colors.outfit, 'outfitColor'),
      piece('shoes', 'Shoes', 'shoes', false, 'feet'),
      piece('hat', 'Hat', 'hat', true, 'head'),
      {
        id: 'extra',
        label: 'Extras',
        choices: () => ['', ...this.pieces('extra').map((p) => p.id)],
        has: (v) => (v ? this.look.extras.includes(v) : !this.look.extras.length),
        pick: (v) => {
          if (!v) this.look.extras = [];
          else if (this.look.extras.includes(v)) this.look.extras = this.look.extras.filter((e) => e !== v);
          else {
            const group = game.content.pieces.extra[v]?.wear;
            this.look.extras = [...this.look.extras.filter((e) => !group || game.content.pieces.extra[e]?.wear !== group), v];
          }
        },
        art: (v, px) => (v ? art.portrait({ ...this.look, extras: [v], hat: '', face: 'happy' }, px, 'full') : none()),
      },
    ];
  }

  private buildTabs(): void {
    const tabs = this.tabs().filter((t) => t.choices().length > 1);
    this.tabsEl.replaceChildren(
      ...tabs.map((t) => {
        const sample = t.id === 'skin' || t.id === 'haircolor' || t.id === 'color' ? t.art(t.choices()[t.id === 'haircolor' ? 3 : 1] ?? t.choices()[0]!, 40) : t.art(t.choices().find((c) => c) ?? '', 72);
        const b = h('button', { type: 'button', class: `tab ${t.id}`, role: 'tab', 'aria-label': t.label, 'data-tab': t.id, onclick: () => this.show(t) }, sample);
        if (t.id === 'haircolor') b.append(h('span', { class: 'badge', 'aria-hidden': 'true' }, '~'));
        return b;
      }),
    );
    const want = tabs.find((t) => t.id === this.tab?.id) ?? tabs.find((t) => t.id === 'hair') ?? tabs[0]!;
    this.show(want);
  }

  private show(tab: Tab): void {
    this.tab = tab;
    for (const b of this.tabsEl.children) b.setAttribute('aria-selected', String((b as HTMLElement).dataset.tab === tab.id));
    this.grid.set(tab.choices().length);
  }

  private changed(): void {
    this.app.audio.play('sew');
    this.rig?.setLook({ ...this.look });
    this.rig?.react('giggle', 1);
    const top = this.grid.el.scrollTop;
    this.grid.refresh();
    this.grid.el.scrollTop = top;
    this.layout();
  }

  private mix(): void {
    this.look = this.random();
    this.changed();
    this.app.audio.play('magic');
  }

  private more(): void {
    const full = this.app.game!.sewnCount() + (this.uid === undefined ? 1 : 0) >= MAX_SEWN;
    this.root.querySelector<HTMLButtonElement>('.btn.more')!.disabled = full;
  }

  /** Keep the doll on the table and start another. */
  private keep(): number | null {
    const game = this.app.game!;
    const here = this.from === 'map' ? game.world.scene : this.from;
    game.ensureScene(here);
    const uid = game.sew({ ...this.look }, this.uid, here);
    if (uid !== null) this.uid = uid;
    return uid;
  }

  private another(): void {
    if (this.keep() === null) return this.app.audio.play('no');
    this.app.audio.play('done');
    this.uid = undefined;
    this.look = this.random();
    this.changed();
    this.more();
  }

  private done(basket = false): void {
    if (!this.rig) return;
    const uid = this.keep();
    const game = this.app.game!;
    if (uid === null) {
      this.app.audio.play('no');
    } else if (basket && !game.toBasket(uid)) {
      this.app.audio.play('no');
      return;
    } else this.app.audio.play('done');
    void this.app.save();
    if (this.from === 'map') this.app.show('map');
    else this.app.show('play', { scene: (uid !== null && sceneOf(game.world, game.get(uid)!)) || this.from });
  }

  override layout(): void {
    super.layout();
    if (!this.rig || !this.stage) return;
    const r = this.stage.getBoundingClientRect();
    const s = Math.min(r.height / 500, r.width / 340);
    const k = s * this.look.size ** 0.35;
    this.rig.box.setPosition(r.left + r.width / 2, r.top + r.height * 0.93).setScale(k);
    this.grid?.refresh();
  }

  override update(_t: number, deltaMs: number): void {
    const dt = Math.min(0.05, deltaMs / 1000);
    this.clock += dt;
    this.rig?.update(dt, this.clock, 0, this.app.calm);
    this.fx.update(dt, '', 0, 0);
  }
}
