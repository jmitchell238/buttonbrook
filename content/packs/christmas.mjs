// The Christmas pack: a free gift. Parlour and snowy square, with dressing-up clothes.
export default {
  id: 'christmas',
  name: 'Christmas',
  season: 'winter',
  cover: f => {
    let s = f.rect(0, 0, 600, 400, 0, '#39457c') + [[60, 60, 9], [150, 36, 6], [240, 90, 7], [330, 40, 5], [530, 70, 9], [560, 180, 6], [40, 190, 7], [284, 170, 5]].map(([x, y, r]) => f.flake(x, y, r, '#dfe9ff')).join('') +
      f.path('M0 318q150-50 300-14t300-18v114H0z', '#eef4fb', 0);
    // tree
    s += f.shade(150, 356, 100, 14) + f.rect(135, 318, 30, 36, 6, '#8d5c3b') +
      f.path('M150 196l98 130q-98 34-196 0z', '#4f7d5c') + f.path('M150 140l80 108q-80 30-160 0z', '#628f68') + f.path('M150 92l60 84q-60 24-120 0z', '#4f7d5c') + f.star(150, 88, 30, '#e9bd57') +
      [[132, 168, '#c4453f'], [176, 232, '#e9bd57'], [112, 236, '#6fa8b8'], [190, 302, '#c4453f'], [140, 292, '#e9bd57'], [96, 312, '#e58bb0']].map(([x, y, c]) => f.oval(x, y, 10, 10, c)).join('');
    // stable under its star
    s += f.glow(424, 92, 120, '#ffe9a8', .9) + f.path('M424 32l10 50 46 14-46 14-10 50-10-50-46-14 46-14z', '#f6cf63') +
      f.shade(424, 356, 140, 14) + f.rect(326, 226, 196, 126, 6, '#8d6248') + f.path('M326 230l98-62 98 62z', '#7a5240') + f.wood(312, 222, 22, 132, 8, '#b57c52') + f.wood(514, 222, 22, 132, 8, '#b57c52') +
      f.path('M292 232l126-76q6-4 12 0l126 76q4 16-20 14l-112-64-112 64q-24 2-20-14z', '#d9ae58') + f.glow(424, 310, 66, '#ffe9a8', .9) +
      // Mary, the baby in the manger, and Joseph
      f.path('M378 278q22 0 26 30l12 44h-70l10-44q4-30 22-30z', '#6fa8d0') + f.oval(380, 282, 17, 17, '#e6ae85') + f.path('M380 258q28 2 26 34l-8 16q6-40-18-40t-18 40l-8-16q-2-32 26-34z', '#6fa8d0') +
      f.path('M472 272q20 0 24 24l8 56h-64l8-56q4-24 24-24z', '#a9714a') + f.oval(472, 264, 18, 18, '#d2976e') + f.path('M452 262q0-24 20-24t20 24q-8-12-20-12t-20 12z', '#6a4638') + f.path('M458 272q2 22 14 22t14-22q-14 9-28 0z', '#6a4638') +
      f.line('M373 282q4 4 8 0M387 282q4 4 8 0M465 262q4 4 8 0M478 262q4 4 8 0', '#4a2f42', 2.6) +
      f.oval(424, 318, 22, 13, '#fdf6e8') + f.oval(410, 314, 10, 10, '#e6ae85') + f.line('M406 314q4 4 8 0', '#4a2f42', 2) + f.path('M392 322q32 8 64 0l-10 20h-44z', '#b57c52') + f.line('M404 342l40 14M444 342l-40 14', '#8d5c3b', 7);
    // a present
    return s + f.rect(226, 320, 68, 52, 8, '#c8506b', 1) + f.rect(253, 320, 14, 52, 2, '#e9bd57') + f.path('M260 320c-18-24-34-6-26 3q8 7 26-3q18 10 26 3q8-9-8-20z', '#e9bd57') +
      f.line('M12 12h576v376H12z', '#e9bd57', 6, 'opacity=".8"');
  },
  sets: ['christmas', 'christmas_village'],
  scenes: ['christmas_parlor', 'snowy_square'],
  dolls: {
    outfits: ['christmas_pajamas', 'reindeer_jumper', 'velvet_party_dress', 'angel_robe', 'shepherd_robe', 'xv_snowsuit', 'xv_duffle_coat', 'xv_skating_dress', 'xv_snow_jumper'],
    hats: ['reindeer_antlers', 'play_halo', 'pom_hat', 'holly_crown', 'elf_hat', 'shepherd_headcloth', 'xv_earmuffs', 'xv_flap_hat', 'xv_fur_hood'],
    extras: ['angel_wings', 'jingle_collar', 'xv_knit_scarf', 'xv_wool_mittens'],
    shoes: ['elf_slippers', 'xv_snow_boots', 'xv_ice_skates'],
  },
};
