// Warm clothes for a night on the roof: capes, star pajamas, slippers and glow jewellery.
import { TINT as W } from '../../lib/felt.mjs';
import { TORSO, BELL } from '../../dolls/outfits.mjs';
import { C, twinkle, moon } from './art.mjs';

const SLEEVE = 'M-34-226q-22-6-32 14q-26 46-36 92q12 14 34 6q14-44 40-78q8-24-6-34z';
const BOOT = 'M-10-26q-18-10-34 0q-16 6-16 16q0 10 12 10h34q8 0 8-8z';
const hat = (id, name, art) => ({ type: 'hat', id, name, layers: { main: art } });
const extra = (id, name, wear, layers, more = {}) => ({ type: 'extra', id, name, wear, layers, ...more });
const outfit = (id, name, color, layers) => ({ type: 'outfit', id, name, color, layers });
const shoes = (id, name, art) => ({ type: 'shoes', id, name, layers: { shoe: art } });
const cuff = (f, c) => f.line('M-66-117q-18 12-36-4', f.dark(c, .85), 15) + f.line('M-66-117q-18 12-36-4', c, 10);
const CAPE = 'M-52-232q52 26 104 0q48 72 78 156q-64 24-130 0q-66 24-130 0q30-84 78-156z';

export default [
  extra('sky_glow_bracelets', 'Glow bracelets', 'hands', {
    front: f => f.glow(-88, -122, 30, '#8ff0a0', .8) + f.at(-86, -124, f.tube('M-17 -4q17 13 34 0', '#a8f8a0', 8) + f.tube('M-16 -15q16 12 32 0', '#ffa8d8', 7), { r: 34 }),
  }, { at: { front: { joint: 'armL', z: 56, pair: true } } }),
  extra('sky_glow_necklace', 'Glow necklace', 'neck', {
    front: f => f.glow(0, -190, 40, '#8fe0ff', .7) + f.tube('M-32-228Q-30-180 0-178Q30-180 32-228', '#a8ecff', 8) + f.line('M-30-206l10-3M-18-187l6-7M18-187l-6-7M30-206l-10-3', '#ff9ad0', 7) + f.star(0, -172, 14, '#fff0a0'),
  }),
  extra('sky_moon_cape', 'Moon and star cape', 'back', {
    back: f => f.path(CAPE, C.navy) + moon(f, -96, -112, 17) + f.star(98, -114, 14, C.honey) + f.star(-72, -172, 8, C.honey) + f.star(70, -168, 7, C.cream) + f.stitch('M-118-86q56 18 106 0M12-86q52 18 106 0', C.navy),
    front: f => f.tube('M-42-226q42 20 84 0', C.navy, 12) + f.star(0, -212, 15, C.honey),
  }),
  extra('sky_patch_cape', 'Patchwork blanket cape', 'back', {
    back: f => f.path(CAPE, C.berry) + f.clip(CAPE, [[-134, -130, C.honey], [-78, -188, C.teal], [-78, -84, C.moss], [-22, -140, C.lilac], [34, -188, C.honey], [34, -84, C.blue], [90, -130, C.moss]].map(([x, y, c]) => f.rect(x, y, 54, 54, 4, c, { edge: 1.4 }) + f.stitch(f.d.rect(x + 7, y + 7, 40, 40, 3), c)).join('')),
    front: f => f.tube('M-42-226q42 20 84 0', C.woodDark, 10) + f.button(-12, -214, 9, C.honey) + f.button(12, -214, 9, C.honey),
  }),

  hat('sky_moon_band', 'Moon headband', f => f.tube('M-74-338q74-40 148 0', C.navy, 9) + f.line('M36-366q4-18 16-28', C.silver, 5) + moon(f, 58, -412, 28) + f.star(-40, -372, 14, C.honey) + twinkle(f, -62, -404, 9)),
  hat('sky_earflap_hat', 'Snug star hat', f => f.path('M-76-334q-2-72 76-74q78 2 76 74z', C.teal) + [-1, 1].map(s => f.path(`M${s * 76}-340q${s * 10} 40${' '}${-s * 8} 56q${-s * 18} 6 ${-s * 20}-22l${s * 2}-34z`, C.teal) + f.tube(`M${s * 68}-286q${s * 8} 22 0 40`, C.cream, 5) + f.lobe(s * 68, -240, 10, 10, C.cream)).join('') + f.rect(-80, -348, 160, 26, 12, C.cream) + f.star(0, -376, 20, C.honey) + f.lobe(0, -412, 19, 19, C.cream)),

  outfit('sky_star_pajamas', 'Starry pajamas', '#5a64a8', {
    torso: f => f.path(TORSO, W),
    detail: f => f.path('M-3-222q-6 22-32 12q-8-12-2-22q16-4 34 10zM3-222q6 22 32 12q8-12 2-22q-16-4-34 10z', C.cream, 2) + [[-32, -186, 10], [24, -168, 13], [-24, -130, 12], [34, -116, 8], [-44, -100, 7], [6, -100, 9]].map(([x, y, r]) => f.star(x, y, r, '#ffe49a', { edge: 1 })).join('') + moon(f, 27, -198, 11) + f.button(0, -176, 5, C.cream) + f.button(0, -146, 5, C.cream),
    sleeve: f => f.path(SLEEVE, W), sleeveDetail: f => cuff(f, C.cream) + f.star(-66, -170, 8, '#ffe49a', { edge: 1 }),
    leg: f => f.rect(-42, -68, 30, 50, 12, W), legDetail: f => f.line('M-41-30h28', C.cream, 8) + f.star(-27, -50, 7, '#ffe49a', { edge: 1 }),
  }),
  outfit('sky_knit_poncho', 'Snuggle poncho', '#d9748c', {
    under: f => f.path(TORSO, '#8d6a9a'),
    torso: f => f.path('M-34-236q34-10 68 0q40 40 66 118q-6 16-26 8q-14 18-38 6q-18 16-36 2q-18 14-36-2q-24 12-38-6q-20 8-26-8q26-78 66-118z', W),
    detail: f => f.line('M-74-156q18 14 36 0t36 0t36 0t40 0', C.cream, 9) + f.line('M-90-128q16 12 32 0t32 0t32 0t32 0t32 0', C.honey, 7) + [-84, -50, -18, 18, 50, 84].map(x => f.line(`M${x}-108v20`, C.cream, 5)).join('') + f.tube('M-30-230q30 22 60 0', C.cream, 10) + f.lobe(-12, -194, 10, 10, C.cream) + f.lobe(12, -188, 10, 10, C.cream),
    sleeve: f => f.path(SLEEVE, W), sleeveDetail: f => cuff(f, C.cream),
    leg: f => f.rect(-42, -68, 30, 50, 12, W),
  }),

  shoes('sky_bunny_slippers', 'Bunny slippers', f => f.path(BOOT, '#f4eef6') + [-50, -36].map((x, i) => f.path(`M${x} -28q-12-30 2-32q14 2 8 32z`, '#f4eef6') + f.line(`M${x + 1}-34v-16`, C.pink, 4)).join('') + f.dot(-52, -16, 3.4, '#3d2a40') + f.dot(-38, -16, 3.4, '#3d2a40') + f.dot(-46, -8, 3, C.berry) + f.blush(-30, -9, 8, 5)),
  shoes('sky_star_boots', 'Star boots', f => f.path('M-44-60h30l4 38q6 6 6 14q0 8-10 8h-32q-14 0-12-10q2-10 14-14z', C.navy) + f.rect(-49, -68, 40, 15, 7, C.cream) + f.star(-30, -34, 11, C.honey) + f.line('M-52-7h52', C.silver, 5)),
];
