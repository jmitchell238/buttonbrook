// The snowy square, mostly by tag so things from other sets join in. Rules that make something always use up what made it,
// so tapping or dropping again and again never fills the scene.
const rule = (id, how, item, on, then, priority) => ({ id, when: { do: how, item, ...(on ? { on } : {}) }, then, ...(priority ? { priority } : {}) });
const puff = { effect: 'snow' };

export default [
  // snowballs and snowmen
  rule('xv_snowball_puff', 'drop', { tag: 'snowball' }, { doll: true }, [{ consume: 'item' }, puff, { sound: 'snow' }, { react: 'giggle' }]),
  rule('xv_roll_middle', 'drop', { tag: 'snowball' }, { tag: 'snowball' }, [{ make: 'xv_snow_middle' }, { consume: 'item' }, { consume: 'on' }, puff, { sound: 'pop' }]),
  rule('xv_roll_bigger', 'drop', { tag: 'snowball' }, { tag: 'snow_middle' }, [{ make: 'xv_snow_head' }, { consume: 'item' }, puff, { sound: 'pop' }]),
  rule('xv_roll_base', 'drop', { tag: 'snow_middle' }, { tag: 'snow_middle' }, [{ make: 'xv_snow_base' }, { consume: 'item' }, { consume: 'on' }, puff, { sound: 'thud' }, { react: 'wow' }]),
  rule('xv_snow_face', 'drop', { tag: 'snow_eyes' }, { tag: 'snow_head' }, [{ state: 'on', to: 'face' }, { consume: 'item' }, { sound: 'chime' }, { effect: 'sparkle' }, { react: 'happy' }]),
  rule('xv_snow_nose', 'near', { tag: 'snow_nose' }, { tag: 'snow_head' }, [{ sound: 'boing' }, { react: 'giggle' }]),
  rule('xv_snow_arms', 'drop', { tag: 'snow_arms' }, { tag: 'snow_middle' }, [{ state: 'on', to: 'arms' }, { consume: 'item' }, { sound: 'wood' }, { effect: 'sparkle' }, { react: 'wow' }]),
  rule('xv_snow_button_up', 'drop', { tag: 'snow_buttons' }, { tag: 'snow_base' }, [{ state: 'on', to: 'buttons' }, { consume: 'item' }, { sound: 'click' }, { effect: 'sparkle' }, { react: 'happy' }]),
  rule('xv_snowball_melts', 'drop', { tag: 'snowball' }, { tag: 'hot' }, [{ consume: 'item' }, { sound: 'sizzle' }, { effect: 'steam' }, { react: 'giggle' }]),

  // warming up
  rule('xv_cozy_drink', 'drop', { tag: 'drink' }, { doll: true }, [{ react: 'happy' }, { effect: 'steam' }]),
  rule('xv_roast_chestnuts', 'cook', { tag: 'chestnut' }, { tag: 'hot' }, [{ set: 'item', quality: 'warm' }, { sound: 'crackle' }, { effect: 'steam' }, { react: 'happy' }]),
  rule('xv_warm_hands', 'drop', { quality: 'cold' }, { tag: 'hot' }, [{ set: 'item', quality: 'warm' }, { sound: 'crackle' }, { effect: 'sparkle' }, { react: 'happy' }]),

  // the church, the bells and the carols: warm and gentle
  rule('xv_carols_by_church', 'near', { tag: 'music' }, { id: 'xv_church' }, [{ sound: 'carol' }, { effect: 'notes' }, { react: 'calm' }]),
  rule('xv_bell_answers', 'near', { tag: 'music' }, { id: 'xv_bell' }, [{ sound: 'bell' }, { effect: 'notes' }, { react: 'love' }]),
  rule('xv_sing_carol', 'drop', { tag: 'carol' }, { doll: true }, [{ react: 'love' }, { sound: 'carol' }, { effect: 'notes' }]),
  rule('xv_carol_together', 'near', { tag: 'music' }, { tag: 'carol' }, [{ sound: 'carol' }, { effect: 'notes' }, { react: 'happy' }]),

  // the square
  rule('xv_trim_the_tree', 'near', { tag: 'ornament' }, { id: 'xv_village_tree' }, [{ sound: 'chime' }, { effect: 'sparkle' }, { react: 'happy' }]),
  rule('xv_trim_little_fir', 'near', { tag: 'ornament' }, { id: 'xv_little_fir' }, [{ state: 'on', to: 'on' }, { sound: 'chime' }, { effect: 'sparkle' }, { react: 'wow' }]),
  rule('xv_hang_wreath', 'near', { tag: 'wreath' }, { id: 'xv_shop' }, [{ sound: 'chime' }, { effect: 'sparkle' }, { react: 'happy' }]),
  rule('xv_load_sleigh', 'near', { tag: 'gift' }, { tag: 'sleigh' }, [{ sound: 'sleigh_bells' }, puff, { react: 'wow' }]),
  rule('xv_harness_up', 'near', { tag: 'music' }, { id: 'xv_reindeer' }, [{ sound: 'sleigh_bells' }, { effect: 'hearts' }, { react: 'giggle' }]),
  rule('xv_sled_ride', 'tap', { tag: 'sled' }, null, [{ sound: 'whoosh' }, puff, { react: 'giggle' }]),
  rule('xv_penguin_wave', 'drop', { tag: 'food' }, { id: 'xv_penguin' }, [{ sound: 'squeak' }, { effect: 'hearts' }, { react: 'giggle' }]),

  // surprises
  rule('xv_reindeer_glows', 'drop', { id: 'xv_carrot' }, { id: 'xv_reindeer' }, [{ consume: 'item' }, { state: 'on', to: 'glow' }, { sound: 'sleigh_bells' }, { effect: 'sparkle' }, { react: 'wow' }]),
  rule('xv_post_letter', 'drop', { tag: 'letter' }, { id: 'xv_mail_box' }, [{ consume: 'item' }, { state: 'on', to: 'flag' }, { sound: 'chime' }, { effect: 'hearts' }, { react: 'happy' }]),
  rule('xv_flag_down', 'tap', { id: 'xv_mail_box' }, null, [{ state: 'item', to: 'base' }, { sound: 'metal' }]),
  rule('xv_robin_visits', 'drop', { tag: 'cookie' }, { id: 'xv_bird_feeder' }, [{ consume: 'item' }, { state: 'on', to: 'robin' }, { sound: 'tweet' }, { effect: 'crumbs' }, { react: 'wow' }]),
  rule('xv_hare_peeks', 'tap', { id: 'xv_drift' }, null, [{ state: 'item', to: 'hare' }, puff, { sound: 'boing' }, { react: 'wow' }]),
  rule('xv_hare_hides', 'drop', { tag: 'snowball' }, { id: 'xv_drift' }, [{ consume: 'item' }, { state: 'on', to: 'base' }, puff, { sound: 'snow' }, { react: 'giggle' }]),
];
