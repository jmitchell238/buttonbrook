/** Small helpers for the buttons and panels drawn over the game. */
export type Child = Node | string | null | undefined | false;

export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, ...children: Child[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') el.className = String(v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v as EventListener);
    else el.setAttribute(k, v === true ? '' : String(v));
  }
  for (const c of children) if (c) el.append(c);
  return el;
}

/** Drawn stand-ins for buttons until (or unless) the art has a `ui/<name>` picture. */
const stroke = 'fill="none" stroke="#5b3a52" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"';
export const ICONS: Record<string, string> = {
  map: `<path d="M18 26l20-8 24 10 20-8v54l-20 8-24-10-20 8z" fill="#e8ae4a"/><path d="M38 18v54M62 28v54" ${stroke}/>`,
  back: `<path d="M58 20L28 50l30 30" ${stroke}/>`,
  drawer: `<rect x="16" y="22" width="68" height="60" rx="8" fill="#b57c52"/><path d="M16 52h68M42 37h16M42 67h16" ${stroke}/>`,
  undo: `<path d="M20 46q2-26 28-26q24 0 26 24q12 30-24 34q-32 0-30-32z" fill="#6fa8b8"/><path d="M22 40l-14 6 15 7z" fill="#e8ae4a"/><circle cx="36" cy="40" r="5" fill="#4a2f42"/><path d="M82 24q-18-18-40-10M52 4L40 14l14 7" ${stroke}/>`,
  day: `<circle cx="50" cy="50" r="20" fill="#e8ae4a"/><path d="M50 10v12M50 78v12M10 50h12M78 50h12M22 22l9 9M69 69l9 9M22 78l9-9M69 31l9-9" ${stroke}/>`,
  dusk: `<path d="M22 66a28 28 0 0 1 56 0z" fill="#e58b45"/><path d="M12 66h76M24 80h52M50 20v10M20 34l8 8M80 34l-8 8" ${stroke}/>`,
  night: `<path d="M62 16a36 36 0 1 0 22 56a30 30 0 0 1-22-56z" fill="#48578c"/><circle cx="74" cy="30" r="5" fill="#e8ae4a"/><circle cx="56" cy="44" r="3" fill="#e8ae4a"/>`,
  hand: `<path d="M34 86q-20-22-18-32q6-6 14 6V26q6-8 12 0v-6q6-8 12 0v6q6-8 12 0v10q8-6 12 2v26q0 14-12 22z" fill="#f0c7a0" stroke="#5b3a52" stroke-width="5" stroke-linejoin="round"/>`,
  music_on: `<ellipse cx="32" cy="72" rx="13" ry="10" fill="#c8506b"/><ellipse cx="70" cy="64" rx="13" ry="10" fill="#c8506b"/><path d="M43 72V30l40-9v43" ${stroke}/>`,
  music_off: `<ellipse cx="32" cy="72" rx="13" ry="10" fill="#b9b3b8"/><ellipse cx="70" cy="64" rx="13" ry="10" fill="#b9b3b8"/><path d="M43 72V30l40-9v43" ${stroke}/><path d="M16 18l68 66" ${stroke}/>`,
  sound_on: `<path d="M18 40h16l20-18v56L34 60H18z" fill="#c8506b"/><path d="M66 36q12 14 0 28M76 26q22 24 0 48" ${stroke}/>`,
  sound_off: `<path d="M18 40h16l20-18v56L34 60H18z" fill="#b9b3b8"/><path d="M66 38l22 24M88 38L66 62" ${stroke}/>`,
  store: `<rect x="20" y="40" width="60" height="42" rx="6" fill="#c8506b"/><rect x="14" y="30" width="72" height="16" rx="5" fill="#d56b82"/><path d="M50 30v52" stroke="#e8ae4a" stroke-width="10"/><path d="M50 30q-26-24-20-2zM50 30q26-24 20-2z" fill="#e8ae4a"/>`,
  sew: `<path d="M22 78L70 30" ${stroke}/><circle cx="76" cy="24" r="9" ${stroke}/><path d="M30 24q30 4 20 24t26 30" fill="none" stroke="#c8506b" stroke-width="5" stroke-dasharray="9 7"/>`,
  gear: `<circle cx="50" cy="50" r="24" fill="#b9b3b8" stroke="#5b3a52" stroke-width="7"/><path d="M50 12v14M50 74v14M12 50h14M74 50h14M23 23l10 10M67 67l10 10M23 77l10-10M67 33l10-10" ${stroke}/><circle cx="50" cy="50" r="9" fill="#fbf1de"/>`,
  home: `<path d="M16 48L50 18l34 30v34H16z" fill="#7e9b5b"/><rect x="42" y="56" width="16" height="26" fill="#fbf1de"/><path d="M12 50L50 16l38 34" ${stroke}/>`,
  check: `<path d="M20 52l20 20 40-44" fill="none" stroke="#4f7d5c" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`,
  cross: `<path d="M28 28l44 44M72 28L28 72" fill="none" stroke="#c4453f" stroke-width="14" stroke-linecap="round"/>`,
  plus: `<path d="M50 22v56M22 50h56" ${stroke}/>`,
  mix: `<path d="M50 50L52 14q30 4 18 26zM50 50l36 2q-4 30-26 18zM50 50l-2 36q-30-4-18-26zM50 50l-36-2q4-30 26-18z" fill="#c8506b" stroke="#5b3a52" stroke-width="4" stroke-linejoin="round"/>`,
  basket: `<path d="M18 44h64l-10 38H28z" fill="#b57c52"/><path d="M30 44q2-28 20-28t20 28" ${stroke}/>`,
  retry: `<path d="M76 40a28 28 0 1 0 2 18M78 18v24H54" ${stroke}/>`,
  go: `<path d="M20 50h52M52 26l26 24-26 24" ${stroke}/>`,
  putaway: `<path d="M18 46h64v36H18z" fill="#d3a173"/><path d="M50 10v40M34 36l16 16 16-16" ${stroke}/>`,
  ribbon: `<circle cx="50" cy="40" r="26" fill="#e8ae4a" stroke="#5b3a52" stroke-width="5"/><path d="M36 60l-8 30 16-10 6 14 8-32M64 60l8 30-16-10" fill="#c8506b"/><path d="M38 40l9 9 17-18" ${stroke}/>`,
  broken: `<circle cx="50" cy="50" r="34" fill="#b9b3b8"/><path d="M36 36l8 8M44 36l-8 8M56 36l8 8M64 36l-8 8M34 66q16-12 32 0" ${stroke}/>`,
  person: `<circle cx="50" cy="34" r="18" fill="#d9c3a5"/><path d="M20 86q4-30 30-30t30 30z" fill="#d9c3a5"/>`,
};
export const svgIcon = (name: string): string => `<svg viewBox="0 0 100 100" aria-hidden="true">${ICONS[name] ?? ICONS.plus}</svg>`;

/** Call `done` after the button has been held this long. A short press calls `tap`. Keyboard: Enter taps, "h" holds. */
export function holdable(el: HTMLElement, ms: number, done: () => void, tap?: () => void): void {
  let timer = 0;
  let id: number | null = null;
  el.style.setProperty('--hold', `${ms}ms`);
  const end = (): void => {
    clearTimeout(timer);
    timer = 0;
    id = null;
    el.classList.remove('holding');
  };
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (id !== null) return;
    id = e.pointerId;
    el.classList.add('holding');
    timer = window.setTimeout(() => {
      timer = 0;
      el.classList.remove('holding');
      done();
    }, ms);
  });
  el.addEventListener('pointerup', (e) => {
    if (e.pointerId !== id) return;
    const short = timer !== 0;
    end();
    if (short) tap?.();
  });
  el.addEventListener('pointercancel', (e) => e.pointerId === id && end());
  el.addEventListener('pointerleave', (e) => e.pointerId === id && end());
  el.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      (tap ?? done)();
    } else if (e.key === 'h') done();
  });
}

export interface VirtualList {
  el: HTMLElement;
  refresh(): void;
  set(count: number): void;
}

/**
 * A scrolling grid that only builds the cells in view, so 3,000 things scroll like 30.
 * `direction` 'x' fills `lanes` rows and scrolls sideways; 'y' fills as many columns as fit and scrolls down.
 */
export function virtualGrid(o: { direction: 'x' | 'y'; cell: () => [number, number]; lanes?: number; make: (i: number) => HTMLElement; class?: string }): VirtualList {
  const space = h('div', { class: 'vspace' });
  const el = h('div', { class: `vgrid ${o.direction} ${o.class ?? ''}` }, space);
  let count = 0;
  const live = new Map<number, HTMLElement>();
  let layout = '';
  const draw = (): void => {
    const [cw, ch] = o.cell();
    const horizontal = o.direction === 'x';
    const lanes = horizontal ? (o.lanes ?? 1) : Math.max(1, Math.floor(el.clientWidth / cw));
    const lines = Math.ceil(count / lanes);
    const key = `${lanes},${cw},${ch},${count}`;
    if (key !== layout) {
      layout = key;
      for (const c of live.values()) c.remove();
      live.clear();
      // Fewer things than columns sit in the middle, not against one side.
      space.style.width = horizontal ? `${lines * cw}px` : `${Math.max(1, Math.min(lanes, count)) * cw}px`;
      space.style.height = horizontal ? `${lanes * ch}px` : `${lines * ch}px`;
    }
    const step = horizontal ? cw : ch;
    const pos = horizontal ? el.scrollLeft : el.scrollTop;
    const size = (horizontal ? el.clientWidth : el.clientHeight) || window.innerWidth;
    const first = Math.max(0, Math.floor(pos / step) - 2) * lanes;
    const last = Math.min(count, (Math.ceil((pos + size) / step) + 2) * lanes);
    for (const [i, c] of live) if (i < first || i >= last) {
      c.remove();
      live.delete(i);
    }
    // What can be seen is made first, so its pictures are asked for first.
    const seen = Math.max(0, Math.floor(pos / step)) * lanes;
    const order = Array.from({ length: Math.max(0, last - first) }, (_, n) => first + n).sort((a, b) => Number(a < seen) - Number(b < seen) || a - b);
    for (const i of order) {
      if (live.has(i)) continue;
      const c = o.make(i);
      const line = Math.floor(i / lanes);
      const lane = i % lanes;
      c.style.position = 'absolute';
      c.style.width = `${cw}px`;
      c.style.height = `${ch}px`;
      c.style.left = `${(horizontal ? line : lane) * cw}px`;
      c.style.top = `${(horizontal ? lane : line) * ch}px`;
      c.dataset.i = String(i);
      live.set(i, c);
      space.append(c);
    }
  };
  el.addEventListener('scroll', () => draw(), { passive: true });
  const observer = new ResizeObserver(() => draw());
  observer.observe(el);
  return {
    el,
    refresh() {
      layout = '';
      draw();
    },
    set(n: number) {
      count = n;
      layout = '';
      el.scrollLeft = 0;
      el.scrollTop = 0;
      draw();
    },
  };
}
