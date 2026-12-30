// Schoolroom rules. New things are always old ones changed, so nothing piles up.
const on = id => ({ id });
const tag = t => ({ tag: t });
const doll = { doll: true };
const drop = (id, item, target, ...then) => ({ id: `school_${id}`, when: { do: 'drop', item, on: target }, then });
const tap = (id, target, ...then) => ({ id: `school_tap_${id}`, when: { do: 'tap', item: on(target) }, then });
const sound = s => ({ sound: s }), effect = e => ({ effect: e }), react = r => ({ react: r });
const paint = (id, item, picture) => drop(id, item, on('sch_easel'), { state: 'on', to: picture }, sound('splash'), effect('drips'), react('wow'));

export default [
  // painting
  paint('paint_red', on('sch_paint_red'), 'apple'),
  paint('paint_blue', on('sch_paint_blue'), 'boat'),
  paint('paint_yellow', on('sch_paint_yellow'), 'sun'),
  paint('paint_rainbow', on('sch_brush'), 'rainbow'),
  paint('paint_palette', on('sch_palette'), 'rainbow'),
  drop('clean_easel', tag('towel'), on('sch_easel'), { state: 'on', to: 'base' }, sound('cloth'), effect('sparkle')),
  tap('new_paper', 'sch_easel', { state: 'item', to: 'base' }, sound('paper'), effect('sparkle')),
  drop('paint_paper', tag('sch_paint'), on('sch_sheet'), { state: 'on', to: 'painted' }, sound('splash'), effect('drips'), react('happy')),
  drop('paper_in_paint', on('sch_sheet'), tag('sch_paint'), { state: 'item', to: 'painted' }, sound('splash'), effect('drips')),
  drop('painty_doll', tag('sch_paint'), doll, { set: 'on', quality: 'messy' }, sound('squeak'), effect('drips'), react('silly')),
  drop('fold_plane', on('sch_sheet'), on('sch_glue'), { make: 'sch_plane' }, { consume: 'item' }, sound('paper'), effect('sparkle'), react('wow')),

  // chalk
  drop('draw_slate', on('sch_chalk'), on('sch_slate'), { state: 'on', to: 'drawn' }, sound('rustle'), effect('sparkle'), react('happy')),
  drop('wipe_slate', on('sch_eraser'), on('sch_slate'), { state: 'on', to: 'base' }, sound('cloth'), effect('sparkle')),

  // growing and looking
  drop('water_bean', tag('water'), on('sch_sprout'), { state: 'on', to: 'grown' }, sound('magic'), effect('hearts'), react('wow')),
  drop('wet_bean', { quality: 'wet' }, on('sch_sprout'), { state: 'on', to: 'grown' }, sound('magic'), effect('hearts'), react('wow')),
  drop('pour_bean', tag('pourable'), on('sch_sprout'), { state: 'on', to: 'grown' }, sound('pour'), effect('drips'), react('wow')),
  drop('rinse_easel', on('sch_water_cup'), on('sch_easel'), { state: 'on', to: 'base' }, sound('splash'), effect('drips')),
  drop('juice_bean', on('sch_carton'), on('sch_sprout'), { state: 'on', to: 'grown' }, sound('pour'), effect('drips'), react('giggle')),
  drop('peek_animal', on('sch_magnifier'), tag('animal'), sound('boing'), effect('hearts'), react('wow')),
  drop('peek_doll', on('sch_magnifier'), doll, sound('boing'), effect('sparkle'), react('silly')),
  drop('micro_peek', tag('plant'), on('sch_microscope'), sound('magic'), effect('bubbles'), react('wow')),

  // the class pets
  drop('feed_hamster', tag('food'), on('sch_hamster'), { consume: 'item' }, sound('munch'), effect('hearts'), react('giggle')),
  drop('run_hamster', on('sch_hamster'), on('sch_wheel'), { state: 'on', to: 'on' }, sound('squeak'), effect('notes'), react('giggle')),
  drop('feed_fish', tag('food'), on('sch_tank'), { consume: 'item' }, sound('bubble'), effect('bubbles'), react('happy')),

  // music, blocks and well done
  drop('spoon_drums', tag('spoon'), on('sch_bongos'), sound('drum'), effect('notes'), react('happy')),
  drop('spoon_chimes', tag('spoon'), on('sch_chimes'), sound('xylophone'), effect('notes'), react('happy')),
  drop('badge', on('sch_rosette'), doll, sound('cheer'), effect('confetti'), react('love')),
  drop('stick_doll', tag('sch_sticker'), doll, sound('pop'), effect('sparkle'), react('giggle')),
  drop('tower', on('sch_roof'), on('sch_block'), sound('cheer'), effect('confetti'), react('wow')),
];
