// Home rules: kitchen, bath and bedtime. Mostly by tag, so things from other sets join in.
const on = id => ({ id });
const tag = t => ({ tag: t });
const doll = { doll: true };
const drop = (id, item, target, ...then) => ({ id: `home_${id}`, when: { do: 'drop', item, on: target }, then });
const cook = (id, item, target, make) => ({ id: `home_${id}`, when: { do: 'cook', item, on: target }, then: [{ make }, { consume: 'item' }] });
const sound = s => ({ sound: s }), effect = e => ({ effect: e }), react = r => ({ react: r });
/** Turn the thing being dropped (or the thing under it) into something else. */
const turn = (who, make) => [{ make }, { consume: who }];
/** Pour into a cup, whichever way round the child does it. */
const pour = (name, from, to) => [
  drop(`pour_${name}`, on(from), tag('cup'), { state: 'on', to }, sound('pour'), effect('drips')),
  drop(`fill_${name}`, tag('cup'), on(from), { state: 'item', to }, sound('pour'), effect('drips')),
];

export default [
  /* ---------- cooking ---------- */
  cook('bake_bread', on('dough'), tag('hot'), 'bread'),
  cook('toast_bread', on('bread'), on('home_toaster'), 'home_toast'),
  cook('fry_egg', on('egg'), on('frying_pan'), 'fried_egg'),
  cook('fry_egg_hob', on('egg'), tag('hot'), 'fried_egg'),
  cook('mix_batter', on('egg'), on('mixing_bowl'), 'home_cake_batter'),
  cook('bake_cake', on('home_cake_batter'), tag('hot'), 'home_cake'),
  cook('fry_pancakes', on('home_cake_batter'), on('frying_pan'), 'home_pancakes'),
  cook('mix_juice', tag('fruit'), on('mixing_bowl'), 'home_juice'),
  cook('make_soup', tag('vegetable'), on('home_soup_pot'), 'home_soup'),

  /* ---------- making snacks ---------- */
  drop('jam_on_bread', on('jam_jar'), on('bread'), ...turn('on', 'jam_toast'), sound('pop'), effect('sparkle')),
  drop('jam_on_toast', on('jam_jar'), on('home_toast'), ...turn('on', 'jam_toast'), sound('pop'), effect('sparkle')),
  drop('toast_in_jam', on('home_toast'), on('jam_jar'), ...turn('item', 'jam_toast'), sound('pop'), effect('sparkle')),
  drop('cheese_sandwich', on('cheese'), on('bread'), ...turn('on', 'home_sandwich'), { consume: 'item' }, sound('pop'), effect('sparkle')),
  drop('juice_freezes', on('home_juice'), on('fridge'), ...turn('item', 'home_ice_lolly'), sound('magic'), effect('snow')),
  drop('berry_on_cake', on('home_strawberry'), on('home_cake'), { consume: 'item' }, react('wow'), sound('chime'), effect('confetti')),

  /* ---------- cups and pans ---------- */
  ...pour('milk', 'milk', 'milky'),
  ...pour('tea', 'teapot', 'tea'),
  ...pour('kettle', 'home_kettle', 'tea'),
  ...pour('cocoa', 'home_cocoa_tin', 'cocoa'),
  drop('spoon_drum', tag('spoon'), on('home_drum'), sound('drum'), effect('notes'), react('happy')),
  drop('spoon_pot', tag('spoon'), tag('cooking'), sound('whisk'), effect('steam')),
  drop('spoon_dish', tag('spoon'), tag('dish'), sound('china'), effect('sparkle')),

  /* ---------- washing ---------- */
  drop('wash_dish', tag('dish'), tag('water'), { set: 'item', quality: 'soapy' }, sound('splash'), effect('bubbles')),
  drop('wash_messy', { quality: 'messy' }, tag('water'), { set: 'item', quality: 'messy', to: 0 }, sound('splash'), effect('sparkle')),
  drop('bubble_bath', tag('soap'), on('home_bathtub'), { state: 'on', to: 'bubbles' }, sound('bubble'), effect('bubbles'), react('wow')),
  drop('drain_bath', tag('towel'), on('home_bathtub'), { state: 'on', to: 'base' }, sound('whoosh'), effect('drips')),
  drop('toy_splash', tag('toy'), on('home_bathtub'), sound('splash'), effect('drips'), react('giggle')),
  drop('soap_doll', tag('soap'), doll, { set: 'on', quality: 'soapy' }, sound('bubble'), effect('bubbles'), react('giggle')),
  drop('sponge_doll', on('home_sponge'), doll, { set: 'on', quality: 'soapy' }, sound('squeak'), effect('bubbles'), react('giggle')),
  drop('towel_dry', tag('towel'), { quality: 'wet' }, { set: 'on', quality: 'wet', to: 0 }, sound('cloth'), effect('sparkle')),
  drop('paste_on_brush', on('home_toothpaste'), on('home_toothbrush'), { state: 'on', to: 'paste' }, sound('pop')),
  drop('brush_to_paste', on('home_toothbrush'), on('home_toothpaste'), { state: 'item', to: 'paste' }, sound('pop')),
  drop('brush_teeth', on('home_toothbrush'), doll, { state: 'item', to: 'base' }, sound('whisk'), effect('bubbles'), react('silly')),
  drop('comb_hair', on('home_comb'), doll, sound('rustle'), effect('sparkle'), react('happy')),
  drop('brush_hair', on('home_hair_brush'), doll, sound('rustle'), effect('sparkle'), react('wink')),
  cook('wash_sock', on('home_sock'), on('home_washing_machine'), 'home_sock_puppet'),
  { id: 'home_wash_cloth', when: { do: 'cook', item: tag('fabric'), on: on('home_washing_machine') }, then: [{ set: 'item', quality: 'messy', to: 0 }, { set: 'item', quality: 'soapy' }, effect('bubbles')] },
  { id: 'home_wash_toy', when: { do: 'cook', item: tag('toy'), on: on('home_washing_machine') }, then: [{ set: 'item', quality: 'soapy' }, effect('bubbles'), react('giggle')] },

  /* ---------- play and bedtime ---------- */
  drop('draw', on('home_crayons'), on('home_drawing'), { state: 'on', to: 'drawn' }, sound('rustle'), effect('sparkle'), react('wow')),
  drop('paper_under', on('home_drawing'), on('home_crayons'), { state: 'item', to: 'drawn' }, sound('rustle'), effect('sparkle')),
  drop('royal_horse', on('home_toy_crown'), on('home_rocking_horse'), sound('jingle'), effect('confetti'), react('giggle')),
  drop('feed_teddy', tag('food'), on('teddy'), { consume: 'item' }, sound('munch'), effect('hearts'), react('giggle')),
  drop('feed_bunny', tag('food'), on('home_bunny'), { consume: 'item' }, sound('munch'), effect('hearts'), react('giggle')),
  drop('hug_teddy', on('teddy'), doll, sound('squeak'), effect('hearts'), react('love')),
  drop('hug_bunny', on('home_bunny'), doll, sound('squeak'), effect('hearts'), react('love')),
  drop('pillow_yawn', on('home_pillow'), doll, sound('yawn'), react('sleepy')),
  drop('blanket_yawn', tag('blanket'), doll, sound('yawn'), react('sleepy')),
  drop('story_time', tag('book'), doll, sound('paper'), effect('sparkle'), react('wow')),
  drop('tune', tag('music'), doll, sound('music'), effect('notes'), react('happy')),
  drop('wake_up', on('home_alarm_clock'), doll, sound('bell'), effect('notes'), react('wow')),
];
