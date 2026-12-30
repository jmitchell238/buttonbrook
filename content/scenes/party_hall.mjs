// A warm hall dressed for New Year's Eve: tall windows over the town, bunting, streamers and a chequered dance floor.
import { C, PARTY } from '../sets/new_year/art.mjs';

const W = 2600, H = 1200;
const LIGHTS = [[1000, 450, 420, '#ffd27a'], [1850, 330, 380, '#ffc46a'], [420, 420, 360, '#ffd998'], [2280, 620, 340, '#ffb884']];
const flat = (f, x, y, w, h, c, extra = '') => f.flat(f.d.rect(x, y, w, h), c, extra);

function room(f) {
  let s = flat(f, 0, 0, W, 880, '#8d5f86');
  // wide soft wallpaper stripes, then little stars
  for (let x = 0; x < W; x += 130) s += flat(f, x, 0, 65, 640, '#956891');
  for (let i = 0; i < 80; i++) { const x = 40 + (i * 337) % (W - 80), y = 80 + (i * 173) % 530; s += f.flat(f.d.star(x, y, i % 3 ? 9 : 14, 4, .35), '#e9c98a', 'opacity=".45"'); }
  // panelled wall below
  s += flat(f, 0, 640, W, 240, '#6c466d') + flat(f, 0, 628, W, 22, '#e9d3b0') + flat(f, 0, 650, W, 6, '#4f3052', 'opacity=".4"');
  for (let x = 36; x < W; x += 214) s += f.line(f.d.rect(x, 680, 170, 138, 12), '#86608a', 7);
  s += flat(f, 0, 848, W, 26, '#e9d3b0');
  // floor boards
  for (let i = 0, y = 872; y < H; i++) {
    const h = 46 + i * 9;
    s += flat(f, 0, y, W, h, ['#c4925f', '#bc8a59', '#c89764', '#b88656'][i % 4]) + f.line(`M0 ${y}H${W}`, '#a5744a', 2.5);
    for (let x = (i * 211) % 420; x < W; x += 420) s += f.line(`M${x} ${y + 3}v${h - 6}`, '#a5744a', 2.5);
    y += h;
  }
  // the dance floor, a chequered square seen from the front
  const top = 900, bottom = 1160, x1 = 960, x2 = 1700, spread = 90, cols = 8, rows = 4;
  s += f.path(`M${x1 - 14} ${top - 10}H${x2 + 14}L${x2 + spread + 22} ${bottom + 12}H${x1 - spread - 22}z`, '#e9bd57', 0);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const at = (cc, rr) => { const t = rr / rows, l = x1 - spread * t, rgt = x2 + spread * t; return `${(l + (rgt - l) * cc / cols).toFixed(1)} ${(top + (bottom - top) * t).toFixed(1)}`; };
    s += f.flat(`M${at(c, r)}L${at(c + 1, r)}L${at(c + 1, r + 1)}L${at(c, r + 1)}z`, (r + c) % 2 ? '#f4e3c4' : ['#a58cc0', '#6fa8b8', '#d9748c', '#7e9b5b'][(c + r * 2) % 4]);
  }
  // round rugs where the children stand and by the sofa
  s += f.oval(430, 1092, 280, 62, '#5f8f9e', { edge: 0 }) + f.oval(430, 1088, 220, 46, '#a9cbd1', { edge: 0 }) + f.oval(430, 1086, 150, 28, '#f1dfbf', { edge: 0 });
  s += f.oval(2340, 1100, 250, 58, '#b9607a', { edge: 0 }) + f.oval(2340, 1096, 190, 42, '#e3b0a4', { edge: 0 });
  // streamers swooping from the ceiling and a line of bunting
  for (let i = 0, x = -60; x < W; x += 330, i++) s += f.line(`M${x} 0q165 150 330 0`, PARTY[i % 6], 13) + f.line(`M${x + 165} 0q165 96 330 0`, PARTY[(i + 2) % 6], 9);
  s += f.line(`M0 40Q${W / 2} 84 ${W} 40`, '#e9d3b0', 4);
  for (let x = 30, i = 0; x < W; x += 108, i++) { const t = x / W, y = 40 + 88 * t * (1 - t) * 1; s += f.path(`M${x} ${y.toFixed(0)}q36 8 72 2q-18 40-36 62q-20-22-36-64z`, PARTY[i % 6], 1.6); }
  return s;
}

// Tall arched windows, drawn after the night wash so the sky stays clear.
function windows(f, time) {
  const t = ['day', 'dusk', 'night'].indexOf(time);
  const dim = c => t === 0 ? c : f.mix(c, t === 1 ? '#8a3a4a' : '#232a66', t === 1 ? .14 : .34);
  const sky = ['#a9d8e6', '#ef9f7c', '#262a66'][t];
  const one = (x, seed) => {
    const d = `M${x} 560V330Q${x} 190 ${x + 160} 190T${x + 320} 330V560z`;
    let out = f.flat(d, sky);
    let view = '';
    if (t === 2) for (let i = 0; i < 16; i++) view += f.dot(x + 20 + (i * 97 + seed) % 280, 205 + (i * 59) % 200, i % 3 ? 3 : 5, '#ffe9a8');
    else view += f.flat(f.d.oval(x + 90 + seed % 90, 290, 54, 20) + f.d.oval(x + 130 + seed % 90, 275, 40, 26), t ? '#f8c9a0' : '#ffffff');
    if (t === 2) view += f.line(`M${x + 210} 262v-30M${x + 210} 262v30M${x + 210} 262h-30M${x + 210} 262h30M${x + 188} 240l44 44M${x + 232} 240l-44 44`, seed % 2 ? '#ff9ac4' : '#8fe0ee', 5, 'stroke-dasharray="4 9"');
    // the town across the way
    const roofs = [[0, 80, 90], [70, 110, 70], [130, 70, 90], [205, 130, 60], [255, 90, 80]];
    for (const [dx, h, w] of roofs) {
      view += flat(f, x + dx, 560 - h, w, h, ['#6d8f8a', '#8a5a6a', '#2f3460'][t]) + f.flat(`M${x + dx - 8} ${560 - h}l${w / 2 + 8}-34l${w / 2 + 8} 34z`, ['#c8704f', '#6c3f55', '#1f2450'][t]);
      for (let k = 0; k < 2; k++) view += flat(f, x + dx + 12 + k * (w - 44), 578 - h, 18, 22, t === 0 ? '#f4efe0' : '#ffd77a');
    }
    out += f.clip(d, view);
    out += f.line(d, dim('#f1dfbf'), 22) + f.line(`M${x + 160} 192V560M${x} 360H${x + 320}`, dim('#f1dfbf'), 12) + f.rect(x - 24, 552, 368, 30, 12, dim('#f1dfbf'));
    return out;
  };
  return one(560, 13) + one(1590, 42);
}

// a garland of warm bulbs under the windows, glowing at night
const bulbs = (f, time) => {
  let s = f.line('M0 148q325 90 650 0t650 0t650 0t650 0', '#5b3a52', 4);
  for (let x = 40; x < W; x += 92) {
    const t = (x % 650) / 650, y = 148 + 180 * t * (1 - t);
    if (time !== 'day') s += f.glow(x, y + 14, 36, '#ffd77a', .8);
    s += f.flat(f.d.oval(x, y + 14, 9, 13), time === 'day' ? '#f4d99a' : '#fff0b8');
  }
  return s;
};

export default {
  id: 'party_hall',
  name: 'Party hall',
  width: W,
  sets: ['new_year'],
  theme: 'night',
  ambient: 'party',
  lights: LIGHTS,
  backdrop: (f, time) => room(f) + f.wash(W, H, time, LIGHTS) + windows(f, time) + bulbs(f, time),
  patch: f => f.rect(6, 6, 208, 208, 34, '#8d5f86', 1) + f.rect(22, 164, 176, 34, 12, '#c4925f') + f.line('M26 30q42 42 84 0t84 0', C.honey, 8) +
    f.oval(110, 118, 58, 58, C.berry, 1) + f.oval(110, 118, 44, 44, C.cream) + f.tube('M110 118V84', C.plum, 8) + f.tube('M110 118L92 102', C.berry, 9) + f.oval(110, 118, 7, 7, C.honey) +
    f.path('M62 76q-4-26 16-26t16 26zM126 76q-4-26 16-26t16 26z', C.gold) + f.oval(42, 108, 18, 22, C.blue) + f.oval(180, 106, 18, 22, C.moss) + f.line('M42 130q-8 20 4 36M180 128q8 20-4 38', C.cream, 3),
  place: [
    // photo corner
    { item: 'photo_booth', x: 300, y: 934 },
    { item: 'party_camera', x: 196, y: 996 },
    { item: 'prop_heart', x: 60, y: 1070 }, { item: 'prop_frame', x: 262, y: 1152 },
    { item: 'round_balloon', x: 46, y: 960 }, { item: 'heart_balloon', x: 500, y: 966 },
    // the wish tree
    { item: 'wish_tree', x: 930, y: 930 }, { item: 'ribbon_basket', x: 900, y: 1132 },
    // the clock and the dance floor
    { item: 'countdown_clock', x: 1040, y: 610 },
    { item: 'mirror_ball', x: 1420, y: 330 },
    { item: 'dance_tile', x: 1180, y: 1010 }, { item: 'dance_tile', x: 1360, y: 1090 }, { item: 'dance_tile', x: 1540, y: 1010 },
    { item: 'party_side_table', x: 1330, y: 894 }, { item: 'record_player', x: 1330, y: 710 },
    { item: 'spot_lamp', x: 1140, y: 940, state: 'on' },
    // drinks and the buffet
    { item: 'party_side_table', x: 1640, y: 950 }, { item: 'punch_bowl', x: 1640, y: 766 },
    { item: 'buffet_table', x: 2010, y: 980 },
    { item: 'juice_tower', x: 1862, y: 742 }, { item: 'midnight_cake', x: 2054, y: 742 }, { item: 'cupcake_stand', x: 2222, y: 742 },
    // the sofa, the mouse and the memory wall
    { item: 'velvet_sofa', x: 2390, y: 1030 }, { item: 'sleepy_mouse', x: 2344, y: 926 }, { item: 'ny_pretzel_bowl', x: 2470, y: 926 },
    { item: 'memory_wall', x: 2390, y: 590, has: ['instant_photo', 'wish_drawing', 'greeting_card'] },
    // things to grab
    { item: 'surprise_box', x: 120, y: 1152, has: ['party_blower'] }, { item: 'magic_hat', x: 1010, y: 1150 }, { item: 'party_drum', x: 1800, y: 1120 },
    { item: 'confetti_jar', x: 2080, y: 1100 }, { item: 'balloon_pup', x: 2200, y: 1152 }, { item: 'star_balloon', x: 1930, y: 1140 },
    { item: 'paper_lantern', x: 190, y: 300 }, { item: 'star_lantern', x: 1665, y: 340 }, { item: 'balloon_drop', x: 2010, y: 270 },
  ],
  dolls: ['wren', 'marlo'],
};
