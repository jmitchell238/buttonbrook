import { sceneOf } from '../../geometry';
import type { PartKind } from '../types';

const REACH = 220;

export default {
  key: 'emits',
  order: 40,
  tick(game, inst, quality: string) {
    if (game.partsOf(inst).toggle && !inst.on) return;
    const scene = sceneOf(game.world, inst);
    if (scene !== game.world.scene) return;
    const p = game.pos(inst);
    for (const o of game.inScene(scene)) {
      if (o.uid === inst.uid || ((quality === 'soapy' || quality === 'messy') && game.isQuiet(o))) continue;
      const q = game.pos(o);
      if (Math.hypot(q.x - p.x, q.y - p.y) < REACH) game.setQuality(o, quality, 1);
    }
  },
} satisfies PartKind;
