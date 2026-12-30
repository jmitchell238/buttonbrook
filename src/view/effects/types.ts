/** A burst of little felt bits. One file per effect; a new file is picked up by itself. */
export type Shape = 'dot' | 'ring' | 'heart' | 'note' | 'star' | 'flake' | 'drop' | 'rect' | 'puff';

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Units per second per second. */
  gravity: number;
  life: number;
  age: number;
  shape: Shape;
  color: number;
  size: number;
  grow: number;
  spin: number;
  alpha: number;
}

export interface Effect {
  id: string;
  /** How many particles in one burst. */
  count: number;
  make(i: number, random: () => number): Partial<Particle> & { shape: Shape };
  /** Plays by itself in scenes with this ambient, this many times a second, along the top of the view. */
  ambient?: { name: string; every: number };
}
