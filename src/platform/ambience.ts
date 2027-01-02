/** The soft bed under an outdoor place: birds by day, crickets at night, the brook where there is one. */
import type { SceneDef, Time } from '../sim/types';

export type Bed = 'birds' | 'brook' | 'crickets';

export function bedsFor(scene: Pick<SceneDef, 'ambient'> | undefined, time: Time): Bed[] {
  // Rooms, parties and snow are quiet. With no place (the town itself) it is outdoors.
  if (scene && scene.ambient !== 'garden' && scene.ambient !== 'brook') return [];
  const beds: Bed[] = [time === 'night' ? 'crickets' : 'birds'];
  if (scene?.ambient === 'brook') beds.push('brook');
  return beds;
}
