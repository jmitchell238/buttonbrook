// Outdoor rules. Mostly by tag, so things from other sets join in.
const rule = (id, doing, item, on, then, priority) => ({ id, when: { do: doing, item, ...(on ? { on } : {}) }, then, ...(priority ? { priority } : {}) });
const to = (id, which = 'on') => [{ make: id }, { consume: which }];

export default [
  /* growing: seeds on soil, then water */
  rule('od_plant_tulips', 'drop', { id: 'od_tulip_seeds' }, { id: 'od_bed_soil' }, [...to('od_bed_sprouts'), { sound: 'rustle' }, { effect: 'sparkle' }]),
  rule('od_plant_suns', 'drop', { id: 'od_sun_seeds' }, { id: 'od_bed_soil' }, [...to('od_bed_buds'), { sound: 'rustle' }, { effect: 'sparkle' }]),
  rule('od_grow_tulips', 'drop', { tag: 'water' }, { id: 'od_bed_sprouts' }, [...to('od_bed_tulips'), { sound: 'magic' }, { effect: 'sparkle' }, { react: 'wow' }]),
  rule('od_grow_suns', 'drop', { tag: 'water' }, { id: 'od_bed_buds' }, [...to('od_bed_sunflowers'), { sound: 'magic' }, { effect: 'sparkle' }, { react: 'wow' }]),
  rule('od_grow_tulips_wet', 'drop', { quality: 'wet' }, { id: 'od_bed_sprouts' }, [...to('od_bed_tulips'), { sound: 'magic' }, { effect: 'sparkle' }]),
  rule('od_grow_suns_wet', 'drop', { quality: 'wet' }, { id: 'od_bed_buds' }, [...to('od_bed_sunflowers'), { sound: 'magic' }, { effect: 'sparkle' }]),
  rule('od_water_plant', 'drop', { tag: 'water' }, { tag: 'plant' }, [{ sound: 'drip' }, { effect: 'drips' }]),

  /* surprises: a curious tap */
  rule('od_sunflower_visitor', 'tap', { id: 'od_bed_sunflowers' }, null, [{ make: 'od_butterfly' }, { sound: 'chime' }, { effect: 'sparkle' }]),
  rule('od_chick_out', 'tap', { id: 'od_birdhouse' }, null, [...to('od_birdhouse_bird', 'item'), { sound: 'tweet' }, { effect: 'hearts' }, { react: 'happy' }]),
  rule('od_chick_in', 'tap', { id: 'od_birdhouse_bird' }, null, [...to('od_birdhouse', 'item'), { sound: 'tweet' }, { effect: 'notes' }]),
  rule('od_hog_out', 'tap', { id: 'od_leaf_pile' }, null, [...to('od_leaf_pile_hog', 'item'), { sound: 'squeak' }, { effect: 'hearts' }, { react: 'giggle' }]),
  rule('od_hog_in', 'tap', { id: 'od_leaf_pile_hog' }, null, [...to('od_leaf_pile', 'item'), { sound: 'rustle' }]),
  rule('od_owl_wakes', 'tap', { id: 'od_owl_tree' }, null, [...to('od_owl_tree_owl', 'item'), { sound: 'magic' }, { effect: 'sparkle' }, { react: 'wow' }]),
  rule('od_owl_naps', 'tap', { id: 'od_owl_tree_owl' }, null, [...to('od_owl_tree', 'item'), { sound: 'yawn' }]),

  /* the pond */
  rule('od_fish_pond', 'drop', { id: 'od_fishing_rod' }, { id: 'od_pond' }, [{ make: 'od_fish_orange' }, { sound: 'splash' }, { effect: 'drips' }, { react: 'wow' }]),
  rule('od_fish_stones', 'drop', { id: 'od_fishing_rod' }, { id: 'od_stepping_stones' }, [{ make: 'od_fish_spotty' }, { sound: 'splash' }, { effect: 'drips' }]),
  rule('od_fish_lily', 'drop', { id: 'od_fishing_rod' }, { id: 'od_lily_pad' }, [{ make: 'od_boot' }, { sound: 'splash' }, { effect: 'drips' }, { react: 'giggle' }]),
  rule('od_fish_back', 'drop', { tag: 'fish' }, { tag: 'fishing' }, [{ consume: 'item' }, { sound: 'splash' }, { effect: 'bubbles' }, { react: 'happy' }]),
  rule('od_bread_to_mother', 'drop', { tag: 'food' }, { id: 'od_duck' }, [...to('od_duck_family'), { sound: 'quack' }, { effect: 'hearts' }, { react: 'love' }]),
  rule('od_feed_duck', 'drop', { tag: 'food' }, { tag: 'duck' }, [{ consume: 'item' }, { sound: 'quack' }, { effect: 'crumbs' }, { react: 'giggle' }]),
  rule('od_feed_critter', 'drop', { tag: 'food' }, { tag: 'critter' }, [{ consume: 'item' }, { sound: 'munch' }, { effect: 'hearts' }, { react: 'happy' }]),

  /* campfire */
  rule('od_thread_mallow', 'drop', { id: 'od_marshmallow' }, { tag: 'stick' }, [...to('od_mallow_stick', 'item'), { consume: 'on' }, { sound: 'pop' }]),
  rule('od_toast_mallow', 'drop', { id: 'od_mallow_stick' }, { tag: 'fire' }, [...to('od_toasty_stick', 'item'), { state: 'on', to: 'on' }, { sound: 'sizzle' }, { effect: 'steam' }, { react: 'love' }]),
  rule('od_douse_fire', 'drop', { tag: 'water' }, { tag: 'fire' }, [{ state: 'on', to: 'off' }, { sound: 'sizzle' }, { effect: 'steam' }]),
  rule('od_stick_fire', 'drop', { tag: 'stick' }, { tag: 'fire' }, [{ state: 'on', to: 'on' }, { sound: 'crackle' }, { effect: 'sparkle' }]),

  /* sand and play */
  rule('od_build_castle', 'drop', { id: 'od_sand_pail' }, { id: 'od_sandbox' }, [{ make: 'od_sandcastle' }, { sound: 'rustle' }, { effect: 'sparkle' }, { react: 'wow' }]),
  rule('od_dig', 'drop', { tag: 'sand' }, { tag: 'sand' }, [{ sound: 'rustle' }, { effect: 'crumbs' }, { react: 'happy' }]),
  rule('od_splash_sand', 'drop', { tag: 'water' }, { tag: 'sand' }, [{ set: 'on', quality: 'wet' }, { sound: 'splash' }, { effect: 'drips' }]),
  rule('od_catch_critter', 'drop', { id: 'od_net' }, { tag: 'critter' }, [{ sound: 'giggle' }, { effect: 'hearts' }, { react: 'giggle' }]),
];
