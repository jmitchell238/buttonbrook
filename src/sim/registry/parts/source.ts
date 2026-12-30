/** Gives out things (a fruit bowl) or a quality (a tap gives 'wet'). */
import { isItem } from '../../geometry';
import type { PartKind } from '../types';

const effectFor = (quality: string): string => (quality === 'wet' ? 'drips' : 'sparkle');

export default {
  key: 'source',
  order: 30,
  aim(game, item, target, value) {
    // Water only reaches what is really under it, and only while it runs.
    const running = !game.partsOf(target).toggle || target.on;
    if (!isItem(game.content, value.gives) && running && game.touching(item, target)) {
      game.setQuality(item, value.gives, 1);
      game.effect(effectFor(value.gives), item);
      game.sound(game.partsOf(target).tap?.sound ?? 'splash');
    }
    // It still has to land somewhere.
    return false;
  },
  tap(game, inst, value, scene) {
    if (isItem(game.content, value.gives)) {
      if (!((inst.left ?? 0) > 0) || game.looseCount(scene) >= game.maxLoose) return false;
      game.remember();
      inst.left = (inst.left ?? 0) - 1;
      const made = game.add(value.gives, game.beside(inst, scene), { born: 'source', from: inst.uid, homeScene: scene });
      game.inFront(made, inst, scene);
      // A hot drink comes out steaming.
      if (game.content.items[made.def]?.tags.includes('cocoa')) game.setQuality(made, 'warm', 1);
      game.sound(game.partsOf(inst).tap?.sound ?? 'pop');
      game.emit({ type: 'made', uid: made.uid });
      return true;
    }
    // A tap that is turned off gives nothing.
    if (game.partsOf(inst).toggle && !inst.on) return false;
    game.remember();
    for (const o of game.inScene(scene)) {
      if (o.uid === inst.uid || game.isFixed(o) || ((value.gives === 'soapy' || value.gives === 'messy') && game.isQuiet(o))) continue;
      // Being near a sink does nothing: it has to be in it. A can or bucket in the hand wets what it touches.
      const reached = game.isFixed(inst) ? 'of' in o.at && o.at.of === inst.uid : game.touching(o, inst);
      if (reached) game.setQuality(o, value.gives, 1);
    }
    game.sound(game.partsOf(inst).tap?.sound ?? 'splash');
    game.effect(effectFor(value.gives), inst);
    return true;
  },
} satisfies PartKind;
