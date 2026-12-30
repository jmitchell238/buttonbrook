/** Gives out things (a fruit bowl) or a quality (a tap gives 'wet'). */
import { isItem } from '../../geometry';
import type { PartKind } from '../types';

const effectFor = (quality: string): string => (quality === 'wet' ? 'drips' : 'sparkle');

export default {
  key: 'source',
  order: 30,
  aim(game, item, target, value) {
    if (!isItem(game.content, value.gives)) {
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
      game.settle(made, scene);
      game.sound(game.partsOf(inst).tap?.sound ?? 'pop');
      game.emit({ type: 'made', uid: made.uid });
      return true;
    }
    game.remember();
    const a = game.pos(inst);
    const [w, h] = game.size(inst);
    for (const o of game.inScene(scene)) {
      const b = game.pos(o);
      if (o.uid !== inst.uid && !game.isFixed(o) && !((value.gives === 'soapy' || value.gives === 'messy') && game.isQuiet(o)) && Math.abs(a.x - b.x) < w / 2 + 40 && b.y <= a.y + 20 && b.y > a.y - h - 40) game.setQuality(o, value.gives, 1);
    }
    game.sound(game.partsOf(inst).tap?.sound ?? 'splash');
    game.effect(effectFor(value.gives), inst);
    return true;
  },
} satisfies PartKind;
