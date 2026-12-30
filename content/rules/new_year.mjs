// The New Year's party. Most rules go by tag, so things from other sets join in.
const drop = (id, item, on, then, priority) => ({ id, when: { do: 'drop', item, on }, then, ...(priority ? { priority } : {}) });
const near = (id, item, on, then) => ({ id, when: { do: 'near', item, on }, then });
const tap = (id, itemId, then) => ({ id, when: { do: 'tap', item: { id: itemId } }, then });
const doll = { doll: true };

export default [
  // The countdown: the child turns the clock on, one tap at a time, whenever they like.
  tap('ny_clock_soon', 'countdown_clock', [{ make: 'countdown_clock_soon' }, { consume: 'item' }, { sound: 'click' }]),
  tap('ny_clock_midnight', 'countdown_clock_soon', [{ make: 'countdown_clock_midnight' }, { consume: 'item' }, { sound: 'bell' }, { sound: 'cheer' },
    { effect: 'confetti' }, { effect: 'fireworks' }, { react: 'wow' }]),
  tap('ny_clock_again', 'countdown_clock_midnight', [{ make: 'countdown_clock' }, { consume: 'item' }, { sound: 'whoosh' }]),

  // Noise: it pops balloons, wakes the mouse, starts the mirror ball and makes people laugh.
  drop('ny_noise_pops_balloon', { tag: 'noisy' }, { tag: 'balloon' }, [{ state: 'on', to: 'popped' }, { sound: 'pop' }, { effect: 'confetti' }]),
  drop('ny_noise_wakes_mouse', { tag: 'noisy' }, { id: 'sleepy_mouse' }, [{ make: 'party_mouse' }, { consume: 'on' }, { sound: 'squeak' }, { effect: 'hearts' }]),
  near('ny_noise_near_mouse', { tag: 'noisy' }, { id: 'sleepy_mouse' }, [{ make: 'party_mouse' }, { consume: 'on' }, { sound: 'squeak' }]),
  drop('ny_noise_mirror_ball', { tag: 'noisy' }, { id: 'mirror_ball' }, [{ state: 'on', to: 'lit' }, { sound: 'magic' }, { effect: 'notes' }]),
  drop('ny_noise_doll', { tag: 'noisy' }, doll, [{ react: 'silly' }, { effect: 'notes' }]),
  drop('ny_blanket_mouse', { tag: 'blanket' }, { id: 'party_mouse' }, [{ make: 'sleepy_mouse' }, { consume: 'on' }, { sound: 'yawn' }]),

  // Wishes.
  drop('ny_ribbon_wish', { tag: 'ribbon' }, { id: 'wish_tree' }, [{ state: 'on', to: 'tied' }, { consume: 'item' }, { sound: 'chime' }, { effect: 'sparkle' }, { react: 'love' }]),
  drop('ny_flower_wish', { tag: 'flower' }, { id: 'wish_tree' }, [{ state: 'on', to: 'tied' }, { sound: 'magic' }, { effect: 'hearts' }]),
  drop('ny_ribbon_doll', { tag: 'ribbon' }, doll, [{ react: 'love' }, { effect: 'sparkle' }]),

  // Photos.
  drop('ny_camera_doll', { id: 'party_camera' }, doll, [{ make: 'instant_photo' }, { react: 'wink' }, { sound: 'camera' }, { effect: 'sparkle' }]),
  drop('ny_doll_photo_corner', { tag: 'doll' }, { id: 'photo_booth' }, [{ react: 'silly' }, { sound: 'camera' }, { effect: 'sparkle' }]),
  drop('ny_photo_doll', { tag: 'photo' }, doll, [{ react: 'wow' }, { sound: 'chime' }]),

  // Dancing.
  drop('ny_doll_dances', { tag: 'doll' }, { id: 'dance_tile' }, [{ state: 'on', to: 'on' }, { react: 'happy' }, { effect: 'notes' }, { sound: 'music' }]),
  drop('ny_toy_dances', { tag: 'animal' }, { id: 'dance_tile' }, [{ state: 'on', to: 'on' }, { effect: 'notes' }, { sound: 'xylophone' }]),

  // Magic hat.
  drop('ny_sparkle_magic_hat', { tag: 'sparkly' }, { id: 'magic_hat' }, [{ make: 'felt_bunny' }, { state: 'on', to: 'bunny' }, { sound: 'magic' }, { effect: 'sparkle' }]),

  // Sparkle, confetti, sweets and drinks.
  drop('ny_sparkle_doll', { tag: 'sparkly' }, doll, [{ react: 'wow' }, { sound: 'sparkle' }, { effect: 'sparkle' }]),
  drop('ny_confetti_doll', { tag: 'confetti' }, doll, [{ react: 'giggle' }, { effect: 'confetti' }, { sound: 'confetti' }]),
  drop('ny_balloon_doll', { tag: 'balloon' }, doll, [{ react: 'giggle' }, { sound: 'boing' }]),
  near('ny_balloons_squeak', { tag: 'balloon' }, { tag: 'balloon' }, [{ sound: 'squeak' }, { effect: 'hearts' }]),
  near('ny_cheers', { tag: 'cup' }, { tag: 'cup' }, [{ sound: 'glass' }, { effect: 'sparkle' }, { react: 'happy' }]),
  drop('ny_drink_punch', { tag: 'pourable' }, { id: 'punch_bowl' }, [{ sound: 'pour' }, { effect: 'bubbles' }]),
  drop('ny_sweet_cake_stand', { tag: 'sweet' }, { id: 'midnight_cake' }, [{ sound: 'chime' }, { effect: 'sparkle' }]),
];
