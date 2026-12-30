import type { PartKind } from '../types';

export default {
  key: 'container',
  order: 20,
  aim(game, item, target) {
    return game.putIn(target, item);
  },
  tap(game, inst, value, scene) {
    if (value.opens) {
      game.remember();
      inst.open = !inst.open;
      game.sound(game.partsOf(inst).tap?.sound ?? (inst.open ? 'open' : 'close'));
      return true;
    }
    if (!value.hidden) return false;
    const first = game.childrenOf(inst.uid).find((k) => k.at.k === 'slot');
    if (!first) return false;
    game.remember();
    first.at = game.beside(inst, scene);
    game.settle(first, scene);
    game.sound('pop');
    return true;
  },
} satisfies PartKind;
