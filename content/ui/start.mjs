// The four layers of the start screen. They share one picture space (see lib/town.mjs). `scale` is pixels per unit:
// these pictures are so wide that they are stored smaller than other art, so that each fits a 2048 sheet.
import { sky, hills, town, front } from './lib/town.mjs';

export default [
  { sheet: 'start', name: 'start_sky', size: [2400, 1200], scale: .7, art: sky },
  { sheet: 'start', name: 'start_hills', size: [2400, 700], scale: .75, art: hills },
  { sheet: 'start', name: 'start_town', size: [2400, 660], scale: .85, art: town },
  { sheet: 'start', name: 'start_front', size: [2400, 320], scale: .85, art: front },
];
