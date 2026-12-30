// Market rules, mostly by tag, so things from other places join in.
const drop = (id, item, on, then) => ({ id: `market_${id}`, when: { do: 'drop', item, on }, then });
const tap = (id, target, then) => ({ id: `market_tap_${id}`, when: { do: 'tap', item: { id: target } }, then });

export default [
  drop('wish', { tag: 'money' }, { tag: 'wishing_well' }, [{ sound: 'magic' }, { effect: 'sparkle' }, { consume: 'item' }, { react: 'wow' }]),
  drop('grow', { quality: 'wet' }, { id: 'seed_pot' }, [{ state: 'on', to: 'bloom' }, { sound: 'magic' }, { effect: 'sparkle' }, { react: 'wow' }]),
  drop('water_pot', { tag: 'water' }, { id: 'seed_pot' }, [{ state: 'on', to: 'bloom' }, { sound: 'pour' }, { effect: 'drips' }, { react: 'happy' }]),
  tap('slice', 'watermelon', [{ make: 'melon_slice' }, { consume: 'item' }, { sound: 'chop' }, { effect: 'drips' }, { react: 'wow' }]),
  drop('pot_to_water', { id: 'seed_pot' }, { tag: 'water' }, [{ state: 'item', to: 'bloom' }, { sound: 'pour' }, { effect: 'sparkle' }, { react: 'happy' }]),
  drop('bee_flower', { id: 'busy_bee' }, { tag: 'market_bloom' }, [{ sound: 'magic' }, { effect: 'hearts' }, { react: 'love' }]),
  drop('bee_honey', { id: 'busy_bee' }, { id: 'honey_stall' }, [{ make: 'honeycomb' }, { sound: 'magic' }, { effect: 'sparkle' }, { react: 'wow' }]),
  drop('cat_nap', { tag: 'soft' }, { id: 'market_cat' }, [{ state: 'on', to: 'sleep' }, { sound: 'lullaby' }, { effect: 'hearts' }, { react: 'calm' }]),
  drop('cat_cheese', { tag: 'food' }, { id: 'market_cat' }, [{ sound: 'meow' }, { effect: 'hearts' }, { react: 'giggle' }]),
  drop('bird_crumbs', { tag: 'baking' }, { id: 'pigeon' }, [{ consume: 'item' }, { sound: 'tweet' }, { effect: 'crumbs' }, { react: 'giggle' }]),
  drop('weigh', { tag: 'food' }, { id: 'market_scales' }, [{ sound: 'bell' }]),
  drop('drum_bounce', { tag: 'bouncy' }, { id: 'toy_drum' }, [{ sound: 'drum' }, { effect: 'notes' }, { react: 'silly' }]),
  drop('flower_gift', { tag: 'market_bloom' }, { doll: true }, [{ effect: 'hearts' }, { react: 'love' }]),
  drop('pumpkin_magic', { tag: 'light' }, { id: 'pumpkin' }, [{ sound: 'magic' }, { effect: 'fireworks' }, { react: 'wow' }]),
  drop('sticky', { id: 'honey_jar' }, { doll: true }, [{ set: 'on', quality: 'messy', to: 1 }, { sound: 'squeak' }, { react: 'silly' }]),
  tap('cat', 'market_cat', [{ state: 'item', to: 'base' }, { sound: 'meow' }, { effect: 'hearts' }]),
];
