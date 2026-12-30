/** Passes a quality to what is in or on it, or (for things that can be picked up) touches it, while it is on. */
import { sceneOf } from '../../geometry';
import type { PartKind } from '../types';

export default {
  key: 'emits',
  order: 40,
  tick(game, inst, quality: string) {
    const parts = game.partsOf(inst);
    if (parts.toggle && !inst.on) return;
    // A cooker with no switch is only hot while something is cooking on it.
    if (parts.cook && !parts.toggle && !game.childrenOf(inst.uid).some((c) => c.cook)) return;
    const scene = sceneOf(game.world, inst);
    if (scene !== game.world.scene) return;
    for (const o of game.inScene(scene)) {
      if (o.uid === inst.uid || ((quality === 'soapy' || quality === 'messy') && game.isQuiet(o))) continue;
      // Furniture only reaches what is in it or on it: standing in front of a fridge is not touching it.
      const reached = game.isFixed(inst) ? 'of' in o.at && o.at.of === inst.uid : game.touching(o, inst);
      if (reached) game.setQuality(o, quality, 1, true);
    }
  },
} satisfies PartKind;
