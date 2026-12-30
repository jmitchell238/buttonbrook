// Clinic rules. Nothing here makes a new thing: every change swaps a thing for its other self, so tapping never floods.
const on = id => ({ id });
const tag = t => ({ tag: t });
const doll = { doll: true };
const drop = (id, item, target, ...then) => ({ id: `clinic_${id}`, when: { do: 'drop', item, on: target }, then });
const sound = s => ({ sound: s }), effect = e => ({ effect: e }), react = r => ({ react: r });

const friends = ['teddy', 'bunny', 'puppy', 'kitten', 'birdie', 'tortoise', 'robot', 'car', 'elephant'];
const joy = [sound('magic'), effect('hearts'), react('love')];
/** Anything that mends, brought to a waiting friend (or the friend carried to it). */
const mending = friends.flatMap(f => [
  drop(`mend_${f}`, tag('clinic_mend'), on(`clinic_sore_${f}`), { make: `clinic_${f}` }, { consume: 'on' }, ...joy),
  drop(`visit_${f}`, on(`clinic_sore_${f}`), tag('clinic_mend'), { make: `clinic_${f}` }, { consume: 'item' }, ...joy),
]);

/* The picture box: tap to look through the silly pictures, or hold something up to it. */
const screens = ['clinic_xray', 'clinic_xray_teddy', 'clinic_xray_fish', 'clinic_xray_robot', 'clinic_xray_sock'];
const look = screens.map((id, i) => ({ id: `clinic_look_${i}`, when: { do: 'tap', item: on(id) },
  then: [{ make: screens[(i + 1) % screens.length] }, { consume: 'item' }, sound(i === screens.length - 1 ? 'click' : 'camera'), ...(i === screens.length - 1 ? [] : [effect('sparkle'), react('giggle')])] }));
const picture = (name, t, screen, priority) => ({ ...drop(`peek_${name}`, tag(t), tag('clinic_xray'), { make: screen }, { consume: 'on' }, sound('camera'), effect('sparkle'), react('giggle')), priority });

export default [
  ...mending,
  ...look,
  picture('toy', 'toy', 'clinic_xray_teddy', 1),
  picture('animal', 'animal', 'clinic_xray_fish', 2),
  picture('fabric', 'fabric', 'clinic_xray_sock', 3),
  picture('vehicle', 'vehicle', 'clinic_xray_robot', 4),

  /* ---------- check-ups ---------- */
  drop('listen_animal', tag('clinic_listen'), tag('animal'), sound('drum'), effect('hearts'), react('happy')),
  drop('listen_toy', tag('clinic_listen'), tag('toy'), sound('drum'), effect('notes'), react('giggle')),
  drop('listen_doll', tag('clinic_listen'), doll, sound('drum'), effect('hearts'), react('wink')),
  drop('temperature', on('clinic_thermometer'), doll, { state: 'item', to: 'on' }, sound('ting'), effect('sparkle'), react('silly')),
  drop('tap_knee', on('clinic_mallet'), doll, sound('squeak'), effect('sparkle'), react('giggle')),
  drop('notes', tag('clinic_listen'), on('clinic_clipboard'), { state: 'on', to: 'drawn' }, sound('paper'), effect('sparkle')),
  drop('scribble', on('home_crayons'), on('clinic_clipboard'), { state: 'on', to: 'drawn' }, sound('rustle'), effect('sparkle'), react('wow')),
  drop('weigh_animal', tag('animal'), on('clinic_scale'), { state: 'on', to: 'on' }, sound('boing'), effect('sparkle'), react('wow')),
  drop('weigh_toy', tag('toy'), on('clinic_scale'), { state: 'on', to: 'on' }, sound('boing'), effect('notes'), react('giggle')),
  drop('weigh_food', tag('food'), on('clinic_scale'), { state: 'on', to: 'on' }, sound('ting'), effect('sparkle')),

  /* ---------- cheering up ---------- */
  drop('plaster_doll', on('clinic_plaster'), doll, sound('pop'), effect('sparkle'), react('happy')),
  drop('wrap_doll', on('clinic_bandage'), doll, sound('cloth'), effect('sparkle'), react('giggle')),
  drop('brave_star', on('clinic_sticker'), doll, sound('cheer'), effect('confetti'), react('love')),
  drop('sticker_friend', on('clinic_sticker'), tag('animal'), sound('pop'), effect('confetti'), react('happy')),
  drop('patch_friend', tag('clinic_mend'), tag('animal'), sound('pop'), effect('sparkle'), react('happy')),
  drop('patch_toy', tag('clinic_mend'), tag('toy'), sound('sew'), effect('sparkle'), react('happy')),
  drop('biscuit', on('clinic_treat'), tag('animal'), { consume: 'item' }, sound('munch'), effect('hearts'), react('giggle')),
  drop('drink', tag('animal'), on('clinic_water_bowl'), sound('sip'), effect('drips'), react('happy')),
  drop('feed_fish', tag('food'), on('clinic_fish_tank'), { consume: 'item' }, { state: 'on', to: 'feed' }, sound('bubble'), effect('bubbles'), react('wow')),
  drop('snug', tag('blanket'), tag('animal'), sound('lullaby'), effect('hearts'), react('sleepy')),
  drop('warm_tummy', on('clinic_hot_bottle'), tag('animal'), sound('lullaby'), effect('hearts'), react('calm')),
  drop('get_well', tag('gift'), tag('animal'), sound('chime'), effect('hearts'), react('love')),
  drop('flowers_doll', on('clinic_flowers'), doll, sound('chime'), effect('hearts'), react('love')),
  drop('card_doll', on('clinic_card'), doll, sound('paper'), effect('hearts'), react('love')),
];
