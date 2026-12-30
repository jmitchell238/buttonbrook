// The back garden: flower beds, a treehouse, a pear tree and a camping spot.
import { sky, hills, lawn, daisies, pavers, fence, bush, fireflies, pools, shader } from '../sets/outdoors/scenery.mjs';
import { flower } from '../sets/outdoors/draw.mjs';

const W = 2600, H = 1200;
const LIGHTS = [[2070, 950, 330, '#ff9a4a'], [290, 480, 220, '#ffd27a']];

export default {
  id: 'garden',
  name: 'Back garden',
  width: W,
  order: 4,
  sets: ['outdoors'],
  theme: 'day',
  ambient: 'garden',
  lights: LIGHTS,
  backdrop: (f, time) => {
    const c = shader(f, time);
    return sky(f, W, time, [620, 180], 1040) + hills(f, W, time) + lawn(f, W, time, 812) +
      fence(f, -20, W + 20, 846, time) +
      bush(f, time, 90, 872, .9) + bush(f, time, 560, 868, .7, '#fbf1de') + bush(f, time, 1620, 866, .75, '#a58cc0') + bush(f, time, 2560, 876, 1) +
      // a bed of soft earth along the back, and a path of round stones to the camp
      f.flat('M640 912q300-30 620-8q260 16 400-4q30 30-10 46q-300 30-620 10q-260-10-400 4q-40-22 10-48z', c('#9d7a52'), 'opacity=".55"') +
      pavers(f, time, [[880, 1186, 70], [1020, 1130, 62], [1180, 1092, 58], [1350, 1062, 54], [1520, 1048, 50], [1690, 1040, 46], [1840, 1052, 42]]) +
      f.oval(2090, 1045, 260, 62, c('#c6a374'), { edge: 0 }) + f.oval(2090, 1040, 200, 42, c('#d5b687'), { edge: 0 }) +
      daisies(f, W, time, [[140, 1010], [230, 1180], [520, 970], [660, 1150], [1100, 990], [1560, 1160], [1740, 960], [2250, 1170], [2520, 1000], [360, 1050], [1420, 1180]]) +
      pools(f, time, LIGHTS) +
      fireflies(f, time, [[430, 700], [760, 610], [980, 770], [1240, 560], [1660, 700], [1960, 640], [2480, 690], [150, 780], [2200, 520]]);
  },
  patch: f => f.rect(6, 6, 208, 208, 34, '#a9d8e6', 1) + f.oval(170, 48, 24, 24, '#ffd45e') + f.path('M14 130q50-46 100-10q50-40 92 0v64q0 22-22 22H36q-22 0-22-22z', '#8fb066') +
    f.rect(44, 160, 132, 30, 10, '#b57c52', 1) + [['#c8506b', 74, 108], ['#e8ae4a', 112, 84], ['#a58cc0', 150, 112]].map(([col, x, y]) =>
      f.tube(`M${x} 160V${y}`, '#4f7d5c', 7) + flower(f, x, y, 25, col, '#fbf1de')).join(''),
  place: [
    { item: 'od_treehouse', x: 290, y: 922, state: 'on' },
    { item: 'od_birdhouse', x: 672, y: 906 },
    { item: 'od_bed_soil', x: 894, y: 934 },
    { item: 'od_bed_sprouts', x: 1190, y: 930 },
    { item: 'od_bed_buds', x: 1486, y: 932 },
    { item: 'od_pear_tree', x: 1785, y: 906 },
    { item: 'od_tent', x: 2340, y: 948 },
    { item: 'od_campfire', x: 2060, y: 1012, state: 'on' },
    { item: 'od_string_lights', x: 2344, y: 450, state: 'on' },
    { item: 'od_butterfly', x: 1330, y: 640 },
    { item: 'od_wheelbarrow', x: 146, y: 1076 },
    { item: 'od_bucket', x: 718, y: 1012 },
    { item: 'od_tulip_seeds', x: 858, y: 1016 },
    { item: 'od_sun_seeds', x: 940, y: 1024 },
    { item: 'od_trowel', x: 1052, y: 1012 },
    { item: 'od_leaf_pile', x: 610, y: 1168 },
    { item: 'od_picnic_blanket', x: 1330, y: 1160 },
    { item: 'od_picnic_basket', x: 1196, y: 1132 }, { item: 'od_sandwich', x: 1330, y: 1132 }, { item: 'od_lemonade', x: 1450, y: 1132 },
    { item: 'od_toadstools', x: 1620, y: 1010 },
    { item: 'od_mallow_bag', x: 1900, y: 1088 },
    { item: 'od_stick', x: 1780, y: 1140 },
    { item: 'od_log_seat', x: 2110, y: 1140 },
    { item: 'od_sleeping_bag', x: 2420, y: 1120 },
    { item: 'od_snail', x: 790, y: 1150 },
    { item: 'od_ladybug', x: 1000, y: 1120 },
  ],
  dolls: ['nana_tansy'],
};
