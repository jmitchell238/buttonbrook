// Christmas rules, mostly by tag so things from other sets join in. A drop rule on a container would stop things going
// in, so those reactions are 'near' rules. Nativity rules are quiet and loving, and there are no surprises in them.
const rule = (id, how, item, on, then, priority) => ({ id, when: { do: how, item, ...(on ? { on } : {}) }, then, ...(priority ? { priority } : {}) });

export default [
  // warm drinks
  rule('xmas_pour_cocoa', 'drop', { tag: 'cocoa' }, { tag: 'cup' }, [{ state: 'on', to: 'cocoa' }, { set: 'on', quality: 'warm' }, { sound: 'pour' }, { effect: 'steam' }]),
  rule('xmas_marshmallow_in_mug', 'drop', { tag: 'marshmallow' }, { id: 'xmas_mug' }, [{ consume: 'item' }, { state: 'on', to: 'marsh' }, { sound: 'splash' }, { effect: 'steam' }, { react: 'happy' }]),
  rule('xmas_marshmallow_in_cup', 'drop', { tag: 'marshmallow' }, { tag: 'cup' }, [{ consume: 'item' }, { set: 'on', quality: 'warm' }, { sound: 'splash' }, { effect: 'steam' }]),
  rule('xmas_stir_with_cane', 'drop', { id: 'candy_cane' }, { tag: 'cup' }, [{ set: 'on', quality: 'warm' }, { sound: 'china' }, { effect: 'sparkle' }, { react: 'giggle' }]),
  rule('xmas_dunk_cookie', 'drop', { tag: 'cookie' }, { tag: 'cup' }, [{ sound: 'drip' }, { effect: 'drips' }, { react: 'giggle' }]),

  // baking
  rule('xmas_bake_gingerbread', 'cook', { id: 'gingerbread_dough' }, { tag: 'hot' }, [{ make: 'gingerbread_man' }, { consume: 'item' }, { react: 'wow' }, { effect: 'sparkle' }]),
  rule('xmas_toast_marshmallow', 'cook', { tag: 'marshmallow' }, { tag: 'hot' }, [{ set: 'item', quality: 'warm' }, { effect: 'steam' }, { react: 'happy' }]),
  rule('xmas_decorate', 'near', { tag: 'topping' }, { id: 'gingerbread_house' }, [{ sound: 'pop' }, { effect: 'sparkle' }, { react: 'happy' }]),

  // the tree and the hearth
  rule('xmas_star_on_top', 'drop', { tag: 'topper' }, { tag: 'tree' }, [{ state: 'on', to: 'on' }, { sound: 'magic' }, { effect: 'sparkle' }, { react: 'wow' }]),
  rule('xmas_water_on_fire', 'drop', { quality: 'wet' }, { id: 'parlor_fireplace' }, [{ set: 'item', quality: 'wet', to: 0 }, { sound: 'sizzle' }, { effect: 'steam' }]),
  rule('xmas_snowy_thaws', 'drop', { quality: 'cold' }, { tag: 'blanket' }, [{ set: 'item', quality: 'warm' }, { sound: 'cloth' }, { react: 'happy' }]),

  // music
  rule('xmas_play_piano', 'tap', { id: 'parlor_piano' }, null, [{ sound: 'carol' }, { effect: 'notes' }, { react: 'love' }]),
  rule('xmas_song_on_piano', 'drop', { tag: 'book' }, { id: 'parlor_piano' }, [{ sound: 'carol' }, { effect: 'notes' }, { react: 'happy' }]),
  rule('xmas_music_to_doll', 'drop', { tag: 'music' }, { doll: true }, [{ sound: 'music' }, { effect: 'notes' }, { react: 'giggle' }]),

  // cuddles, wrapping and dressing up
  rule('xmas_hug_toy', 'drop', { tag: 'toy' }, { doll: true }, [{ react: 'love' }, { effect: 'hearts' }]),
  rule('xmas_tuck_in', 'drop', { tag: 'blanket' }, { doll: true }, [{ react: 'sleepy' }, { sound: 'lullaby' }]),
  rule('xmas_present_for_you', 'drop', { tag: 'gift' }, { doll: true }, [{ react: 'wow' }, { sound: 'cheer' }, { effect: 'confetti' }]),
  rule('xmas_wrap_it', 'drop', { tag: 'wrapping' }, { tag: 'gift' }, [{ sound: 'paper' }, { effect: 'confetti' }, { react: 'happy' }]),
  rule('xmas_bow_on_toy', 'drop', { tag: 'bow' }, { tag: 'toy' }, [{ sound: 'chime' }, { effect: 'sparkle' }, { react: 'giggle' }]),
  rule('xmas_all_aboard', 'near', { tag: 'vehicle' }, { id: 'toy_engine' }, [{ sound: 'toot' }, { effect: 'steam' }]),

  // the nativity: calm, gentle, loving
  rule('xmas_baby_in_manger', 'near', { tag: 'nativity_baby' }, { id: 'nativity_manger' }, [{ sound: 'lullaby' }, { effect: 'sparkle' }, { react: 'love' }]),
  rule('xmas_hold_the_baby', 'drop', { tag: 'nativity_baby' }, { doll: true }, [{ react: 'love' }, { sound: 'lullaby' }, { effect: 'hearts' }]),
  rule('xmas_angel_sings', 'near', { id: 'nativity_angel' }, { tag: 'nativity' }, [{ sound: 'chime' }, { effect: 'sparkle' }, { react: 'calm' }]),
  rule('xmas_star_shines', 'near', { id: 'nativity_star' }, { tag: 'nativity' }, [{ sound: 'chime' }, { effect: 'sparkle' }, { react: 'wow' }]),

  // three surprises (never the nativity)
  rule('xmas_robin_in_wreath', 'tap', { id: 'door_wreath' }, null, [{ state: 'item', to: 'robin' }, { sound: 'tweet' }, { effect: 'hearts' }, { react: 'wow' }]),
  rule('xmas_mouse_in_red_stocking', 'drop', { tag: 'cookie' }, { id: 'christmas_stocking' }, [{ consume: 'item' }, { state: 'on', to: 'mouse' }, { sound: 'crunch' }, { effect: 'crumbs' }, { react: 'giggle' }]),
  rule('xmas_mouse_in_green_stocking', 'drop', { tag: 'cookie' }, { id: 'stocking_green' }, [{ consume: 'item' }, { state: 'on', to: 'mouse' }, { sound: 'crunch' }, { effect: 'crumbs' }, { react: 'giggle' }]),
  rule('xmas_reindeer_in_globe', 'drop', { tag: 'bow' }, { id: 'snow_globe' }, [{ consume: 'item' }, { state: 'on', to: 'reindeer' }, { sound: 'sleigh_bells' }, { effect: 'sparkle' }, { react: 'wow' }]),
];
