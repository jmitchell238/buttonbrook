/** A part that moves by itself. One file each; its name is the part's name. */
export interface Motion {
  id: string;
  /** Where it turns: 0 at its base, 1 at its top. */
  pivot: number;
  /** All the time, or only while a doll sits on it. */
  when: 'idle' | 'seated';
  apply(time: number, seed: number): { angle?: number; dy?: number };
}
