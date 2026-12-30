// The toy shop (the store screen). Layout notes are in docs/UI_ART_NEEDED.md. No words, prices or coins.
import * as shop from './lib/shop.mjs';

// `sheet`: kept in its own sheets, loaded only while the store is open.
const gift = (name, art) => ({ sheet: 'store', name, size: [400, 460], scale: 1, art });

export default [
  { sheet: 'store', name: 'store_wall', size: [2400, 1200], scale: .6, art: shop.wall },
  { sheet: 'store', name: 'store_shelf', size: [1200, 90], scale: 1, art: shop.shelf },
  { sheet: 'store', name: 'store_counter', size: [600, 280], scale: 1.2, art: shop.counter },
  { sheet: 'store', name: 'store_keeper', size: [320, 400], scale: 1.2, pad: 70, art: shop.keeper },
  gift('gift_box', shop.box), gift('gift_box_ribbon', shop.boxRibbon),
  gift('gift_lid', shop.lid), gift('gift_lid_ribbon', shop.lidRibbon),
  gift('gift_open', shop.open), gift('gift_open_ribbon', shop.openRibbon),
];
