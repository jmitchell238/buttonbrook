// Dress shop rules. Nothing here makes more things than there were: new things are old ones changed.
const on = id => ({ id });
const tag = t => ({ tag: t });
const doll = { doll: true };
const drop = (id, item, target, ...then) => ({ id: `shop_${id}`, when: { do: 'drop', item, on: target }, then });
const sound = s => ({ sound: s }), effect = e => ({ effect: e }), react = r => ({ react: r });
const dress = (id, item, look) => drop(id, item, on('shop_form'), { state: 'on', to: look }, sound('cloth'), effect('sparkle'), react('wow'));

export default [
  // fabric on the dress stand makes a gown
  dress('gown_berry', on('shop_roll_berry'), 'berry'),
  dress('gown_blue', on('shop_roll_blue'), 'blue'),
  dress('gown_gold', on('shop_roll_gold'), 'gold'),
  dress('gown_blanket', tag('blanket'), 'blue'),

  // sewing
  drop('snip_bow', on('shop_scissors'), tag('shop_cloth'), { make: 'shop_bow' }, { consume: 'on' }, sound('snip'), effect('confetti'), react('wow')),
  drop('button_mouse', on('shop_button'), on('shop_sewing_desk'), { make: 'shop_button_mouse' }, { consume: 'item' }, sound('sew'), effect('hearts'), react('love')),
  drop('stitch', tag('fabric'), on('shop_sewing_desk'), sound('sew'), effect('sparkle'), react('happy')),
  drop('press', on('shop_iron'), tag('fabric'), { set: 'on', quality: 'warm' }, sound('sizzle'), effect('steam'), react('calm')),

  // trying things on
  drop('admire', tag('wearable'), on('shop_mirror'), { state: 'on', to: 'on' }, sound('chime'), effect('sparkle'), react('wow')),
  drop('admire_clothes', tag('clothing'), on('shop_mirror'), { state: 'on', to: 'on' }, sound('chime'), effect('sparkle'), react('love')),
  drop('new_clothes', tag('clothing'), doll, sound('rustle'), effect('hearts'), react('love')),
  drop('new_shoes', tag('shop_shoe'), doll, sound('boing'), effect('sparkle'), react('giggle')),
  drop('magic_wand', on('shop_wand'), doll, sound('magic'), effect('fireworks'), react('wow')),
  drop('smell_nice', on('shop_perfume'), doll, sound('whoosh'), effect('hearts'), react('giggle')),
  drop('measure', on('shop_tape'), doll, sound('zip'), effect('notes'), react('wink')),
  drop('pretend_snip', on('shop_scissors'), doll, sound('snip'), effect('sparkle'), react('silly')),

  // the till and the secret in the hat box
  drop('pay', tag('money'), on('shop_till'), { state: 'on', to: 'on' }, { consume: 'item' }, sound('ting'), effect('sparkle'), react('happy')),
  drop('abracadabra', on('shop_wand'), on('shop_hat_box'), { state: 'on', to: 'bunny' }, sound('magic'), effect('confetti'), react('wow')),

  // a tap tidies the surprise away again
  { id: 'shop_hide_bunny', when: { do: 'tap', item: on('shop_hat_box') }, then: [{ state: 'item', to: 'base' }, sound('pop')] },
  { id: 'shop_bare_form', when: { do: 'tap', item: on('shop_form') }, then: [{ state: 'item', to: 'base' }, sound('cloth'), effect('sparkle')] },
];
