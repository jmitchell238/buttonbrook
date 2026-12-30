import type { PartKind } from '../types';

export default {
  key: 'toggle',
  order: 10,
  tap(game, inst) {
    game.remember();
    inst.on = !inst.on;
    game.sound(game.partsOf(inst).tap?.sound ?? 'click');
    return true;
  },
} satisfies PartKind;
