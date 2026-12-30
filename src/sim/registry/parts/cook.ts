import { findRule } from '../../rules';
import type { PartKind } from '../types';

export default {
  key: 'cook',
  order: 15,
  aim(game, item, target) {
    const holds = !!game.partsOf(target).container;
    const known = !!findRule(game.content, 'cook', item, target);
    // Into it if it takes things, otherwise on top.
    if (!(holds && game.putIn(target, item)) && !((known || !holds) && game.putOnTop(target, item))) return false;
    game.startCooking(item, target);
    return true;
  },
} satisfies PartKind;
