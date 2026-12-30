/** Dolls and animals. */
import { bursts, seq, times, type Recipe } from './types';

export default {
  hoot: { notes: [{ f: 390, to: 340, d: 0.25, v: 0.1 }, { at: 0.32, f: 390, to: 320, d: 0.4, v: 0.1 }] },
  croak: { notes: times(2, 0.2, () => ({ f: 140, to: 210, d: 0.14, v: 0.09, type: 'sawtooth' })) },
  giggle: { notes: times(4, 0.085, (i) => ({ f: [620, 760, 680, 860][i]!, to: [700, 880, 780, 990][i]!, d: 0.09, v: 0.09 })) },
  yawn: { notes: [{ f: 420, to: 560, d: 0.3, v: 0.07 }, { f: 560, to: 240, d: 0.5, v: 0.07, at: 0.3 }] },
  snore: { noise: [{ f: 160, to: 260, d: 0.5, v: 0.12, filter: 'lowpass' }] },
  sneeze: { notes: [{ f: 500, to: 800, d: 0.2, v: 0.06 }], noise: [{ at: 0.22, f: 2600, d: 0.14, v: 0.12 }] },
  kiss: { noise: [{ f: 1600, to: 3200, d: 0.07, v: 0.1, q: 4 }] },
  munch: { notes: times(3, 0.13, () => ({ f: 180, to: 120, d: 0.06, v: 0.08, type: 'square' })), noise: bursts(3, 0.13, () => ({ f: 1200, d: 0.05, v: 0.05 })) },
  sip: { notes: seq([300, 360, 430], 0.12, 0.1, 0.09) },
  meow: { notes: [{ f: 620, to: 880, d: 0.2, v: 0.08, type: 'triangle' }, { f: 880, to: 520, d: 0.3, v: 0.08, type: 'triangle', at: 0.2 }] },
  woof: { notes: [{ f: 320, to: 180, d: 0.1, v: 0.16, type: 'square' }, { f: 340, to: 190, d: 0.1, v: 0.14, type: 'square', at: 0.18 }] },
  tweet: { notes: times(3, 0.12, () => ({ f: 2200, to: 3100, d: 0.07, v: 0.05 })) },
  quack: { notes: times(2, 0.18, () => ({ f: 520, to: 360, d: 0.12, v: 0.06, type: 'sawtooth' })) },
  baa: { notes: [{ f: 440, to: 400, d: 0.4, v: 0.05, type: 'sawtooth' }] },
} satisfies Record<string, Recipe>;
