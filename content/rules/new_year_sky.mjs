// The rooftop. Most rules go by tag, so things from other sets join in.
const drop = (id, item, on, then) => ({ id, when: { do: 'drop', item, on }, then });
const near = (id, item, on, then) => ({ id, when: { do: 'near', item, on }, then });
const tap = (id, itemId, then) => ({ id, when: { do: 'tap', item: { id: itemId } }, then });
const becomes = what => [{ make: what }, { consume: 'item' }];
const turns = what => [{ make: what }, { consume: 'on' }];
const doll = { doll: true };

export default [
  // The telescope shows the next picture each time it is tapped.
  tap('sky_look_moon', 'sky_telescope', [...becomes('sky_telescope_moon'), { sound: 'magic' }, { effect: 'sparkle' }]),
  tap('sky_look_planet', 'sky_telescope_moon', [...becomes('sky_telescope_planet'), { sound: 'sparkle' }, { effect: 'sparkle' }]),
  tap('sky_look_comet', 'sky_telescope_planet', [...becomes('sky_telescope_comet'), { sound: 'whoosh' }, { effect: 'sparkle' }]),
  tap('sky_look_away', 'sky_telescope_comet', [...becomes('sky_telescope'), { sound: 'click' }]),
  drop('sky_doll_peeks', { tag: 'doll' }, { tag: 'scope' }, [{ react: 'wow' }, { sound: 'magic' }, { effect: 'sparkle' }]),

  // Surprises: the cat wakes, the moonflower opens.
  drop('sky_snack_wakes_cat', { tag: 'food' }, { id: 'sky_cat' }, [...turns('sky_cat_awake'), { sound: 'meow' }, { effect: 'hearts' }]),
  drop('sky_noise_wakes_cat', { tag: 'noisy' }, { id: 'sky_cat' }, [...turns('sky_cat_awake'), { sound: 'meow' }, { effect: 'notes' }]),
  drop('sky_blanket_cat', { tag: 'blanket' }, { id: 'sky_cat_awake' }, [...turns('sky_cat'), { sound: 'lullaby' }, { effect: 'hearts' }]),
  drop('sky_water_moonflower', { tag: 'pourable' }, { id: 'sky_moonflower' }, [{ state: 'on', to: 'bloom' }, { sound: 'magic' }, { effect: 'sparkle' }]),
  drop('sky_drink_moonflower', { tag: 'drink' }, { id: 'sky_moonflower' }, [{ state: 'on', to: 'bloom' }, { sound: 'magic' }, { effect: 'sparkle' }]),
  drop('sky_glow_moonflower', { tag: 'glow' }, { id: 'sky_moonflower' }, [{ state: 'on', to: 'bloom' }, { sound: 'chime' }, { effect: 'sparkle' }]),

  // Noise and light set off the fireworks, lanterns and stars.
  drop('sky_noise_firework', { tag: 'noisy' }, { tag: 'firework' }, [{ state: 'on', to: 'on' }, { sound: 'whoosh' }, { effect: 'fireworks' }]),
  drop('sky_wand_firework', { tag: 'sparkly' }, { tag: 'firework' }, [{ state: 'on', to: 'on' }, { sound: 'magic' }, { effect: 'fireworks' }]),
  drop('sky_glow_lantern', { tag: 'glow' }, { tag: 'skylantern' }, [{ state: 'on', to: 'fly' }, { sound: 'chime' }, { effect: 'sparkle' }]),
  drop('sky_wish_lantern', { tag: 'resolution' }, { tag: 'skylantern' }, [{ state: 'on', to: 'fly' }, { sound: 'whoosh' }, { effect: 'hearts' }]),
  drop('sky_glow_projector', { tag: 'glow' }, { id: 'sky_star_projector' }, [{ state: 'on', to: 'on' }, { sound: 'lullaby' }, { effect: 'sparkle' }]),
  drop('sky_sparkle_calendar', { tag: 'sparkly' }, { id: 'sky_calendar' }, [{ state: 'on', to: 'new' }, { sound: 'chime' }, { effect: 'sparkle' }]),

  // Bells.
  drop('sky_doll_rings', { tag: 'doll' }, { id: 'sky_roof_bell' }, [{ react: 'happy' }, { sound: 'bell' }, { effect: 'notes' }]),
  drop('sky_toy_rings', { tag: 'toy' }, { id: 'sky_roof_bell' }, [{ sound: 'bell' }, { effect: 'notes' }]),

  // Cosy things make faces.
  drop('sky_doll_swings', { tag: 'doll' }, { id: 'sky_swing_bench' }, [{ react: 'happy' }, { sound: 'whoosh' }, { effect: 'hearts' }]),
  drop('sky_doll_hammock', { tag: 'doll' }, { id: 'sky_moon_hammock' }, [{ react: 'sleepy' }, { sound: 'lullaby' }]),
  drop('sky_doll_cushion', { tag: 'doll' }, { tag: 'cushion' }, [{ react: 'calm' }, { sound: 'cloth' }]),
  drop('sky_blanket_doll', { tag: 'blanket' }, doll, [{ react: 'calm' }, { effect: 'hearts' }]),
  drop('sky_cocoa_doll', { tag: 'cocoa' }, doll, [{ react: 'love' }, { effect: 'steam' }]),
  drop('sky_glow_doll', { tag: 'glow' }, doll, [{ react: 'wow' }, { sound: 'sparkle' }, { effect: 'sparkle' }]),
  drop('sky_wish_doll', { tag: 'resolution' }, doll, [{ react: 'love' }, { sound: 'chime' }, { effect: 'hearts' }]),
  near('sky_glows_meet', { tag: 'glow' }, { tag: 'glow' }, [{ sound: 'ting' }, { effect: 'sparkle' }]),
  near('sky_owl_moon', { id: 'sky_owl' }, { id: 'sky_moon_lamp' }, [{ sound: 'tweet' }, { effect: 'hearts' }]),
];
