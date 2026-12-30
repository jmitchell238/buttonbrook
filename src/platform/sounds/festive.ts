/** Bells, music and parties. */
import { bursts, seq, times, type Recipe } from './types';

export default {
  ting: { notes: [{ f: 2350, d: 0.35, v: 0.08 }] },
  popup: { noise: [{ f: 900, d: 0.04, v: 0.1 }], notes: [{ at: 0.08, f: 1760, d: 0.45, v: 0.08 }] },
  music_box: { notes: seq([1319, 1047, 1175, 784, 880, 1047, 784], 0.22, 0.4, 0.06) },
  bell: { notes: [{ f: 1318, d: 0.6, v: 0.1 }, { f: 2637, d: 0.3, v: 0.03 }] },
  chime: { notes: seq([784, 988, 1319], 0.12, 0.45, 0.08) },
  done: { notes: seq([523, 659, 784], 0.11, 0.3, 0.11) },
  magic: { notes: seq([659, 880, 1047, 1319, 1760], 0.06, 0.25, 0.06) },
  sparkle: { notes: seq([1568, 2093, 2637], 0.05, 0.16, 0.05) },
  unwrap: { noise: bursts(5, 0.11, () => ({ f: 3000, d: 0.09, v: 0.09, q: 0.8 })), notes: [{ at: 0.6, f: 659, d: 0.4, v: 0.1 }, { at: 0.72, f: 988, d: 0.5, v: 0.1 }] },
  horn: { notes: [{ f: 392, d: 0.25, v: 0.07, type: 'sawtooth' }, { f: 494, d: 0.25, v: 0.05, type: 'sawtooth' }] },
  toot: { notes: [{ f: 520, to: 660, d: 0.3, v: 0.09, type: 'square' }] },
  whistle: { notes: [{ f: 1200, to: 1700, d: 0.18, v: 0.07 }, { f: 1700, to: 1300, d: 0.2, v: 0.07, at: 0.2 }] },
  drum: { notes: [{ f: 130, to: 70, d: 0.15, v: 0.24 }], noise: [{ f: 1800, d: 0.06, v: 0.05 }] },
  xylophone: { notes: seq([784, 880, 988, 1175], 0.1, 0.16, 0.1, 'triangle') },
  music: { notes: seq([523, 659, 784, 659, 880, 784, 659, 523], 0.17, 0.2, 0.09, 'triangle') },
  lullaby: { notes: seq([659, 659, 784, 659, 659, 784], 0.3, 0.35, 0.07) },
  jingle: { notes: seq([659, 659, 659, 659, 659, 659, 659, 784, 523, 587, 659], 0.16, 0.14, 0.07, 'triangle') },
  sleigh_bells: { noise: bursts(8, 0.09, (i) => ({ f: i % 2 ? 6200 : 7400, d: 0.07, v: 0.08, q: 6 })), notes: times(8, 0.09, (i) => ({ f: i % 2 ? 3100 : 3600, d: 0.05, v: 0.02 })) },
  carol: { notes: seq([784, 880, 784, 659, 784, 880, 784, 659], 0.22, 0.3, 0.07) },
  crackle: { noise: bursts(9, 0.06, (i) => ({ f: 1500 + ((i * 1237) % 3000), d: 0.02, v: 0.05 + (i % 3) * 0.04, q: 2 })) },
  fireworks: { notes: [{ f: 300, to: 1600, d: 0.45, v: 0.05 }], noise: [{ at: 0.5, f: 900, to: 200, d: 0.5, v: 0.14, filter: 'lowpass' }, ...bursts(6, 0.07, () => ({ f: 4000, d: 0.04, v: 0.05 })).map((h) => ({ ...h, at: h.at! + 0.65 }))] },
  confetti: { noise: bursts(5, 0.04, () => ({ f: 3800, d: 0.06, v: 0.05, filter: 'highpass' })), notes: seq([1047, 1319, 1568], 0.06, 0.15, 0.05) },
  cheer: { notes: seq([523, 659, 784, 1047], 0.09, 0.3, 0.09, 'triangle') },
  snow: { noise: [{ f: 900, d: 0.18, v: 0.07, filter: 'lowpass' }] },
} satisfies Record<string, Recipe>;
