/** How a doll holds itself. One file per pose; a new file is picked up by itself. */
export interface Joints {
  /** Degrees; positive swings the left arm/leg outward. */
  armL: number;
  armR: number;
  legL: number;
  legR: number;
  head: number;
  /** Units the whole body lifts. */
  lift: number;
}
export interface PoseContext {
  /** Seconds. */
  time: number;
  /** Sideways speed while carried, units per second. */
  speed: number;
  calm: boolean;
  /** A small number that differs between dolls. */
  seed: number;
}
export interface Pose {
  id: string;
  joints(ctx: PoseContext): Partial<Joints>;
}
