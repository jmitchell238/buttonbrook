// Winter clothes for the snowy square.
import { TINT as W } from '../../lib/felt.mjs';
import { TORSO, BELL } from '../../dolls/outfits.mjs';

const CREAM = '#fbf1de', GOLD = '#e9bd57', RED = '#c4453f', PINE = '#4f7d5c';
const BERRYHOOD = '#c8506b';
const SLEEVE = 'M-34-226q-22-6-32 14q-26 46-36 92q12 14 34 6q14-44 40-78q8-24-6-34z';
const BOOT = 'M-10-26q-18-10-34 0q-16 6-16 16q0 10 12 10h34q8 0 8-8z';
const LEG = 'M-44-72h34v52q-17 8-34 0z';
const cuff = (f, c = CREAM) => f.line('M-66-117q-18 12-36-4', f.dark(c, .85), 16) + f.line('M-66-117q-18 12-36-4', c, 11);
const outfit = (id, name, color, layers) => ({ type: 'outfit', id, name, color, layers });
const hat = (id, name, main, back) => ({ type: 'hat', id, name, layers: { main, ...(back ? { back } : {}) } });
const extra = (id, name, wear, layers, more = {}) => ({ type: 'extra', id, name, wear, layers, ...more });
const shoes = (id, name, art) => ({ type: 'shoes', id, name, layers: { shoe: art } });

export default [
  outfit('xv_snowsuit', 'Puffy snowsuit', '#4f8fc0', {
    torso: f => f.path(TORSO, W),
    detail: f => [-196, -166].map(y => f.line(`M-52 ${y}q52 12 104 0`, '#fdfaf4', 4)).join('') + f.line('M-55-138q55 14 110 0', '#3d4a78', 12) + f.line('M0-226v120', CREAM, 6) + f.rect(-6, -206, 12, 18, 4, GOLD) + f.line('M-26-232q26 22 52 0', CREAM, 14),
    sleeve: f => f.path(SLEEVE, W), sleeveDetail: f => f.line('M-70-180q10 10 24 8', '#fdfaf4', 4) + cuff(f),
    leg: f => f.path(LEG, W), legDetail: f => f.line('M-44-26h34', CREAM, 10),
  }),
  outfit('xv_duffle_coat', 'Duffle coat', '#b8574a', {
    torso: f => f.path('M-40-232q40-12 80 0q18 8 20 34l10 122q-14 14-70 14t-70-14l10-122q2-26 20-34z', W),
    detail: f => f.line('M0-204v138', '#6a4638', 3) + [-190, -156, -122].map(y => f.line(`M-22 ${y}h36`, CREAM, 4) + f.rect(8, y - 6, 20, 12, 5, '#d3a173')).join('') +
      f.line('M-50-102h26M24-102h26', '#6a4638', 6) + f.path('M-30-234l30 28 30-28q-30 14-60 0z', CREAM, 2),
    sleeve: f => f.path(SLEEVE, W), sleeveDetail: f => cuff(f, '#d3a173'),
    leg: f => f.rect(-42, -68, 30, 50, 12, '#566aa0', { edge: 2 }),
  }),
  outfit('xv_skating_dress', 'Skating dress', '#a55a9a', {
    torso: f => f.path(BELL, W),
    detail: f => f.line('M-72-74q72 18 144 0', '#fdfaf4', 17) + f.line('M-28-230q28 22 56 0', '#fdfaf4', 12) + f.line('M-50-146q50 14 100 0', '#fdfaf4', 7) + [[-30, -186], [22, -176], [-18, -112], [30, -104]].map(([x, y]) => f.flake(x, y, 11)).join(''),
    sleeve: f => f.path(SLEEVE, W), sleeveDetail: f => cuff(f, '#fdfaf4'),
    leg: f => f.rect(-42, -68, 30, 50, 12, '#e9dcc4', { edge: 2 }),
  }),
  outfit('xv_snow_jumper', 'Snowflake jumper', '#4f8f74', {
    torso: f => f.path('M-42-232q42-12 84 0q18 8 20 34l8 92q-70 22-140 0l8-92q2-26 20-34z', W),
    detail: f => f.line('M-54-196q54 14 108 0M-58-130q58 16 116 0', CREAM, 6) + [-32, 0, 32].map(x => f.flake(x, -164, 13, CREAM)).join('') + f.line('M-22-231q22 20 44 0', CREAM, 9) +
      [-40, -20, 0, 20, 40].map(x => f.dot(x, -112, 4, RED)).join(''),
    sleeve: f => f.path(SLEEVE, W), sleeveDetail: f => f.line('M-66-184q8 11 22 10', CREAM, 6) + cuff(f),
    leg: f => f.path(LEG, '#7a5f8a', 2),
  }),

  hat('xv_earmuffs', 'Earmuffs', f => f.tube('M-80-300q-2-92 80-92t80 92', '#8a6fa8', 10) + [-1, 1].map(s => f.lobe(s * 82, -294, 23, 28, '#e7a3bd') + f.heart(s * 84, -294, 10, CREAM)).join('')),
  hat('xv_flap_hat', 'Earflap hat', f => f.path('M-76-328q-2-76 76-76t76 76l2 50q-14 16-28 0l-4-46q-46-16-92 0l-4 46q-14 16-28 0z', PINE) + f.line('M-66-352q66-22 132 0', CREAM, 9) + [-36, -12, 12, 36].map(x => f.dot(x, -374, 5, GOLD)).join('') +
    f.lobe(0, -408, 17, 17, RED) + f.tube('M-62-278l-4 34M62-278l4 34', PINE, 6) + f.lobe(-66, -240, 9, 9, RED) + f.lobe(66, -240, 9, 9, RED)),
  hat('xv_fur_hood', 'Fluffy hood', f => {
    let ring = '';
    for (let i = 0; i <= 12; i++) { const a = Math.PI * (1.02 + i * .08); ring += f.lobe(+(84 * Math.cos(a)).toFixed(1), +(-300 + 80 * Math.sin(a)).toFixed(1), 17, 17, '#f3ead8', i * 30); }
    return ring;
  }, f => f.path('M-98-292q-6-118 98-118t98 118q-4 56-34 68h-128q-30-12-34-68z', BERRYHOOD)),

  extra('xv_knit_scarf', 'Knitted scarf', 'neck', {
    front: f => f.path('M-34-214l26 2-6 74q-16 8-30-2z', RED) + f.path('M-50-236q50 22 100 0q8 22-6 30q-44 18-88 0q-14-8-6-30z', RED) + f.line('M-30-214q30 8 60 0', CREAM, 7) + f.line('M-38-176l26 2M-40-156l26 2', CREAM, 7) + f.line('M-40-138l-2 14M-30-136v14M-20-138l3 13', RED, 5),
  }),
  extra('xv_wool_mittens', 'Snowflake mittens', 'hands', {
    front: f => `<g transform="translate(-88 -112) scale(-1 1) rotate(-22)">${f.path('M-19-6h38q11 16 9 32q-3 21-27 21q-22 0-27-19q-1-9 2-16q-11 0-15-8q-3-12 9-13q9 0 12 8z', '#48578c')}${f.tube('M-18-2h36', CREAM, 13)}${f.flake(1, 22, 12, CREAM)}</g>`,
  }, { at: { front: { joint: 'armL', z: 56, pair: true } } }),

  shoes('xv_snow_boots', 'Snow boots', f => f.path('M-46-52h36l2 30q4 4 2 14q-2 8-10 8h-34q-12 0-10-12q2-10 14-14z', '#7a5a8a') + f.lobe(-37, -52, 11, 9, '#f3ead8') + f.lobe(-18, -52, 11, 9, '#f3ead8') + f.line('M-56-4h54', '#4a2f42', 7) + f.line('M-40-36l20 6M-42-26l20 6', CREAM, 3.5)),
  shoes('xv_ice_skates', 'Ice skates', f => f.tube('M-58 2h48q12 0 8-12M-44-8v10M-20-8v10', '#aab8c4', 5) + f.path('M-44-54h32l2 32q4 4 2 10q-2 6-10 6h-34q-12 0-10-10q2-10 16-14z', '#fdfaf4') + f.line('M-38-42l18 6M-38-30l18 6', RED, 4) + f.line('M-42-53h30', RED, 6)),
];
