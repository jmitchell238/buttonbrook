/** `cycle: ['base', 'a', 'b']`: each tap shows the next art state. */
import { artState } from '../../geometry';
import type { PartKind } from '../types';

export default {
  key: 'cycle',
  order: 5,
  tap(game, inst, states: string[]) {
    const def = game.content.items[inst.def]!;
    const next = states[(states.indexOf(artState(def, inst)) + 1) % states.length]!;
    game.remember();
    if (next === 'base') delete inst.art;
    else inst.art = next;
    game.sound(def.parts.tap?.sound ?? 'pop');
    return true;
  },
} satisfies PartKind<string[]>;
