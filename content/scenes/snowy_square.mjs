// A village square in the snow: little church, big tree, stalls, a skating pond and somewhere to build a snowman.
import { sky, shader, pools } from '../sets/outdoors/scenery.mjs';
import { fir } from '../sets/christmas_village/art.mjs';

const W = 2800;
const LIGHTS = [[720, 520, 260, '#ffd27a'], [1780, 520, 260, '#ffd27a']];

// Snow colours as they look at this time of day (gentler than the lawn's shading, so night snow stays readable).
const tone = (f, time) => c => time === 'day' ? c : time === 'dusk' ? f.mix(c, '#c9789a', .24) : f.mix(c, '#34448a', .48);

function house(f, c, time, x, y, wall, roof, k = 1) {
  const win = time === 'day' ? c('#bcd8e6') : '#ffdf8a';
  const s = f.flat(f.d.rect(34, -172, 24, 52, 4), c('#8d5c3b')) + f.path(f.d.rect(-70, -108, 140, 118, 10), c(wall), 0) +
    f.path('M-94-94L0-184 94-94q-6 16-22 8L0-152-72-86q-16 8-22-8z', c(roof), 0) + f.path('M-74-94L0-162 74-94z', c(wall), 0) +
    f.path('M-94-94L0-184 94-94q-8 4-18-2L0-168-76-96q-10 6-18 2z', c('#f4f8fd'), 0) +
    (time === 'day' ? '' : f.glow(-32, -56, 46, '#ffd77a', .8) + f.glow(32, -56, 46, '#ffd77a', .8)) +
    [-48, 18].map(a => f.flat(f.d.rect(a, -74, 30, 34, 6), win) + f.line(`M${a + 15}-74v34M${a}-57h30`, c(wall), 4)).join('') + f.flat(f.d.rect(-13, -30, 26, 40, 11), c('#8d5c3b'));
  return `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
}

export default {
  id: 'snowy_square',
  name: 'Snowy square',
  width: W,
  order: 12,
  sets: ['christmas_village'],
  theme: 'day',
  ambient: 'snow',
  lights: LIGHTS,
  backdrop: (f, time) => {
    const c = tone(f, time);
    let s = sky(f, W, time, [620, 180], 960);
    // far hills and woods
    s += f.path('M0 610q240-180 500-50q220-170 480-20q250-190 520-10q230-160 470-10q250-170 500-20q180-90 330 10V900H0z', { day: '#d3e2ee', dusk: '#c99bb4', night: '#3c4a82' }[time], 0);
    s += f.path('M0 700q320-110 660-10q330 80 660-30q300-80 580 20q280 80 560-30q200-50 340 0V900H0z', c('#e6eef7'), 0);
    for (let i = 0; i < 24; i++) {
      const x = 50 + i * 118 + (i * 53) % 61, y = 700 + (i * 37) % 40, h = 76 + (i * 29) % 46;
      s += f.flat(`M${x} ${y - h}l${h * .3} ${h * .42}h${-h * .12}l${h * .3} ${h * .42}h${-h * .96}l${h * .3} ${-h * .42}h${-h * .12}z`, c('#7fa596'));
    }
    s += house(f, c, time, 560, 772, '#e8c9a8', '#c8506b', .95) + house(f, c, time, 790, 752, '#c9dde6', '#8d5c3b', .8) +
      house(f, c, time, 1240, 766, '#f2dc9e', '#4f8595', .9) + house(f, c, time, 1770, 750, '#dcc6e0', '#8a4f5e', .85) +
      house(f, c, time, 2150, 770, '#c5ddc2', '#c4453f', .9) + house(f, c, time, 2620, 758, '#e8c9a8', '#48578c', .9);
    // the square's snow
    s += f.flat(`M0 800Q700 760 1400 790T${W} 778V1200H0z`, f.gradient('snowfield' + time, [[0, c('#f2f7fd')], [.5, c('#e8f0fa')], [1, c('#d3e0f0')]]));
    // a swept cobbled walk
    for (let i = 0; i < 26; i++) s += f.oval(40 + i * 110 + (i % 3) * 9, 968 + ((i * 31) % 34), 40, 12, c('#d5dbe8'), { edge: 0, opacity: .8 });
    // the skating pond
    s += f.oval(2130, 1092, 420, 98, c('#c2d3e6'), { edge: 0 }) + f.oval(2130, 1086, 392, 82, c('#a9d6ea'), { edge: 0 }) +
      f.line('M1830 1070q120-44 280-30M2040 1130q160 26 320-32M2230 1056q90 0 150 30', c('#e9f8ff'), 6, 'opacity=".85"') +
      f.line('M1900 1110q40-20 90-8M2250 1140q40-6 60-22', c('#8fc0da'), 4);
    // soft drifts, lumps and sparkles
    for (const [x, y, rx] of [[60, 830, 150], [690, 826, 130], [1240, 836, 110], [2160, 830, 170], [2780, 850, 140], [380, 1205, 230], [1420, 1208, 260], [2720, 1200, 190]])
      s += f.oval(x, y, rx, rx * .2, c('#f8fbff'), { edge: 0 });
    for (let i = 0; i < 90; i++) s += f.dot((i * 397) % W, 830 + (i * 151) % 360, 2 + (i % 3), '#ffffff', `opacity="${time === 'night' ? .55 : .9}"`);
    // a string of little flags over the stalls
    s += f.line('M1760 420q260 90 520 0q200 70 420 6', c('#8d5c3b'), 4);
    for (let i = 0; i < 17; i++) {
      const x = 1790 + i * 54, y = x < 2280 ? 420 + 180 * ((x - 1760) / 520) * (1 - (x - 1760) / 520) : 420 + 140 * ((x - 2280) / 420) * (1 - (x - 2280) / 420);
      s += f.flat(`M${x - 18} ${y}h36l-18 40z`, c(['#c4453f', '#4f7d5c', '#e9bd57', '#6fa8b8'][i % 4]));
    }
    s += fir(f, 2785, 850, 90, 150, true);
    s += pools(f, time, LIGHTS);
    // falling flakes, painted small so they stay behind everything you can touch
    for (let i = 0; i < 70; i++) s += f.flake((i * 433 + 90) % W, 60 + (i * 211) % 620, 5 + (i % 3) * 2, time === 'day' ? '#ffffff' : '#dfe9ff');
    return s;
  },
  patch: f => f.rect(6, 6, 208, 208, 34, '#48578c', 1) + f.path('M14 158q50-22 96-6t96-8v40q0 22-26 22H40q-26 0-26-22z', '#eef4fb', 0) +
    f.path(f.d.rect(52, 100, 66, 70, 6), '#e9dcc4') + f.path('M42 108l43-50 43 50z', '#8a4f5e') + f.line('M85 60V30M73 42h24', '#e9bd57', 7) + f.path('M74 170v-28a11 11 0 0 1 22 0v28z', '#8d5c3b') + f.oval(85, 118, 10, 10, '#ffe29a') +
    fir(f, 156, 178, 74, 112, true) + f.star(156, 62, 12, '#e9bd57') + [[40, 50, 9], [180, 44, 7], [132, 30, 5], [34, 120, 6]].map(([x, y, r]) => f.flake(x, y, r)).join(''),
  place: [
    { item: 'xv_shop', x: 225, y: 892 },
    { item: 'xv_village_tree', x: 1030, y: 935, state: 'on' },
    { item: 'xv_church', x: 1540, y: 908, state: 'on' },
    { item: 'xv_lamppost', x: 765, y: 902, state: 'on' },
    { item: 'xv_lamppost', x: 1815, y: 902, state: 'on' },
    { item: 'xv_cocoa_stall', x: 2040, y: 920 },
    { item: 'xv_cocoa_urn', x: 1970, y: 770 }, { item: 'xv_cocoa_cup', x: 2130, y: 770 },
    { item: 'xv_cookie_stall', x: 2400, y: 920 },
    { item: 'xv_cookie_tray', x: 2400, y: 770 },
    { item: 'xv_bell', x: 2685, y: 955 },
    { item: 'xv_brazier', x: 1395, y: 975, state: 'on' },
    { item: 'xv_chestnuts', x: 2530, y: 770 },
    { item: 'xv_mail_box', x: 850, y: 995 },
    { item: 'xv_snow_pile', x: 170, y: 1130 },
    { item: 'xv_snow_base', x: 940, y: 1150 },
    { item: 'xv_snow_middle', x: 940, y: 1032 },
    { item: 'xv_snow_head', x: 1100, y: 1160 },
    { item: 'xv_carrot', x: 850, y: 1185 },
    { item: 'xv_coal', x: 1190, y: 1180 },
    { item: 'xv_stick_arms', x: 1215, y: 1075 },
    { item: 'xv_sled', x: 1335, y: 1175 },
    { item: 'xv_song_stand', x: 1235, y: 975 },
    { item: 'xv_sleigh', x: 1600, y: 1115 },
    { item: 'xv_reindeer', x: 1860, y: 1080 },
    { item: 'xv_penguin', x: 2070, y: 1100 },
    { item: 'xv_saucer', x: 2270, y: 1140 },
    { item: 'xv_bird_feeder', x: 2460, y: 1150 },
    { item: 'xv_drift', x: 2660, y: 1165 },
    { item: 'xv_letter', x: 830, y: 1070 },
  ],
  dolls: ['wren', 'marlo'],
};
