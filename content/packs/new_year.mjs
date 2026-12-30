// The New Year's pack: a free gift. A party hall now, and the rooftop when its set is ready.
import { C, PARTY, twinkle, bits } from '../sets/new_year/art.mjs';

export default {
  id: 'new_year',
  name: "New Year's",
  season: 'winter',
  cover: f => {
    let s = f.rect(0, 0, 600, 400, 0, '#39356b');
    for (const [x, y, c] of [[104, 96, C.pink], [500, 80, '#8fe0ee'], [396, 40, C.honey]]) {
      for (let i = 0; i < 10; i++) { const a = i * .628; s += f.line(`M${(x + 18 * Math.cos(a)).toFixed(0)} ${(y + 18 * Math.sin(a)).toFixed(0)}L${(x + 58 * Math.cos(a)).toFixed(0)} ${(y + 58 * Math.sin(a)).toFixed(0)}`, c, 5) + f.dot(+(x + 70 * Math.cos(a)).toFixed(0), +(y + 70 * Math.sin(a)).toFixed(0), 4, c); }
      s += f.star(x, y, 12, C.cream);
    }
    s += f.rect(0, 326, 600, 74, 0, '#6c466d');
    // the clock at midnight
    s += f.tube('M250 300l-18 40M350 300l18 40', C.woodDark, 14) + f.metal('M210 128q0-42 30-42t30 42q8 6 4 12h-68q-4-6 4-12z', C.gold) + f.metal('M330 128q0-42 30-42t30 42q8 6 4 12h-68q-4-6 4-12z', C.gold) +
      f.oval(300, 220, 104, 104, C.berry, 1) + f.oval(300, 220, 80, 80, C.cream) + [0, 3, 6, 9].map(i => f.dot(+(300 + 64 * Math.sin(i * .5236)).toFixed(0), +(220 - 64 * Math.cos(i * .5236)).toFixed(0), 6, C.plum)).join('') +
      f.tube('M300 220v-58', C.plum, 12) + f.tube('M300 220v-38', C.berry, 14) + f.oval(300, 220, 11, 11, C.honey);
    // balloons either side
    for (const [x, y, c] of [[88, 214, C.blue], [146, 248, C.honey], [462, 244, C.moss], [520, 206, C.berry]]) s += f.line(`M${x} ${y + 46}q-12 40 6 80`, C.cream, 3) + f.oval(x, y, 36, 44, c) + f.path(`M${x} ${y + 42}l-8 12h16z`, c, 2) + f.line(`M${x - 18} ${y - 10}q4-18 18-22`, '#fff', 6, 'opacity=".6"');
    s += bits(f, 20, 340, 560, 40, 36, 12, 16) + twinkle(f, 190, 60, 16) + twinkle(f, 560, 160, 14) + twinkle(f, 40, 150, 12) + twinkle(f, 420, 160, 10);
    return s;
  },
  sets: ['new_year', 'new_year_sky'],
  scenes: ['party_hall', 'rooftop'],
  dolls: {
    hats: ['ny_top_hat', 'ny_tiara', 'ny_cone_hat', 'ny_star_band', 'sky_moon_band', 'sky_earflap_hat'],
    extras: ['ny_star_glasses', 'ny_heart_glasses', 'ny_bow_tie', 'ny_boa', 'sky_glow_bracelets', 'sky_glow_necklace', 'sky_moon_cape', 'sky_patch_cape'],
    outfits: ['ny_sparkle_dress', 'ny_party_suit', 'ny_disco_jumpsuit', 'sky_star_pajamas', 'sky_knit_poncho'],
    shoes: ['ny_glitter_shoes', 'sky_bunny_slippers', 'sky_star_boots'],
  },
};
