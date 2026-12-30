// Bakery rules. Toppings and baking work on anything with the right tag or name, from any set.
const drop = (id, item, on, then, more) => ({ id: `bakery_${id}`, when: { do: 'drop', item, on }, then, ...more });
const bake = (id, raw, made) => ({ id: `bakery_bake_${id}`, when: { do: 'cook', item: { id: raw } }, then: [{ make: made }, { consume: 'item' }, { effect: 'steam' }, { react: 'wow' }] });
const top = (id, item, state, extra = []) => drop(id, item, { tag: 'frostable' }, [{ state: 'on', to: state }, { effect: 'sparkle' }, { sound: 'pop' }, ...extra]);

export default [
  // bake
  bake('cake', 'cake_batter', 'sponge_cake'),
  bake('pie', 'raw_pie', 'berry_pie'),
  bake('muffins', 'muffin_tin', 'berry_muffin'),
  bake('cookies', 'cookie_tray', 'star_cookie'),
  bake('dough', 'dough_ball', 'braided_loaf'),
  bake('home_dough', 'dough', 'bread_roll'),
  bake('sheet', 'dough_sheet', 'bakery_pretzel'),
  // make
  drop('roll', { id: 'rolling_pin' }, { tag: 'dough_ball' }, [{ make: 'dough_sheet' }, { consume: 'on' }, { sound: 'wood' }]),
  drop('cut', { id: 'cookie_cutter' }, { id: 'dough_sheet' }, [{ make: 'cookie_tray' }, { consume: 'on' }, { sound: 'snip' }, { effect: 'sparkle' }]),
  // decorate
  top('icing', { id: 'piping_bag' }, 'iced'),
  top('sprinkles', { id: 'sprinkle_shaker' }, 'sprinkles', [{ effect: 'confetti' }]),
  top('chocolate', { id: 'chocolate_pot' }, 'choc'),
  top('berries', { id: 'strawberry' }, 'berry', [{ consume: 'item' }]),
  drop('birthday', { tag: 'candle' }, { id: 'sponge_cake' }, [{ make: 'birthday_cake' }, { consume: 'item' }, { consume: 'on' }, { sound: 'carol' }, { effect: 'party' }, { react: 'love' }]),
  // shop
  drop('pay', { tag: 'money' }, { tag: 'money_till' }, [{ state: 'on', to: 'on' }, { sound: 'bell' }, { effect: 'sparkle' }, { react: 'happy' }]),
  // surprises
  drop('shake', { tag: 'fruit' }, { id: 'stand_mixer' }, [{ make: 'pink_shake' }, { consume: 'item' }, { sound: 'whisk' }, { effect: 'bubbles' }, { react: 'wow' }]),
  drop('mouse_snack', { tag: 'food' }, { id: 'mouse_house' }, [{ state: 'on', to: 'out' }, { consume: 'item' }, { sound: 'munch' }, { effect: 'hearts' }, { react: 'love' }]),
  { id: 'bakery_sign_song', when: { do: 'tap', item: { id: 'pretzel_sign' } }, then: [{ sound: 'jingle' }, { effect: 'notes' }, { react: 'giggle' }] },
  drop('flour_puff', { tag: 'bouncy' }, { id: 'flour_sack' }, [{ sound: 'snow' }, { effect: 'snow' }, { react: 'silly' }]),
  drop('cafe_treat', { tag: 'drink' }, { id: 'cafe_table' }, [{ sound: 'china' }, { effect: 'hearts' }]),
  drop('wet_oven', { quality: 'wet' }, { id: 'bakery_oven' }, [{ sound: 'sizzle' }, { effect: 'steam' }]),
];
