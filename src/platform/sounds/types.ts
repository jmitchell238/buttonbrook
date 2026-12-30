export interface Note {
  /** Start, seconds. */
  at?: number;
  f: number;
  /** Frequency to slide to. */
  to?: number;
  d: number;
  v?: number;
  type?: OscillatorType;
}
export interface Hiss {
  at?: number;
  d: number;
  v?: number;
  f: number;
  to?: number;
  q?: number;
  filter?: BiquadFilterType;
}
export interface Recipe {
  notes?: Note[];
  noise?: Hiss[];
}

export const seq = (freqs: number[], step: number, d: number, v = 0.12, type: OscillatorType = 'sine'): Note[] => freqs.map((f, i) => ({ at: i * step, f, d, v, type }));
export const times = (n: number, step: number, make: (i: number) => Note): Note[] => Array.from({ length: n }, (_, i) => ({ ...make(i), at: i * step }));
export const bursts = (n: number, step: number, make: (i: number) => Hiss): Hiss[] => Array.from({ length: n }, (_, i) => ({ ...make(i), at: i * step }));
