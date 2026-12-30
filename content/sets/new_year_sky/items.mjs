// Sky things on the roof: soft felt fireworks, the telescope, lanterns, lights, bells and glow toys.
import { C, PARTY, twinkle, item, light, n, moon, dozy, awake, INK } from './art.mjs';

/* ---------- fireworks: felt tubes that send up a still, slow-fading picture in light. No flame, no flashing. ----------
 * The tube is the front layer of the "on" state, so the big bloom is a picture of its own and packs tightly. */
const BY = -540;
const P = (a, r) => [n(r * Math.cos(a)), n(BY + r * Math.sin(a))];
const ring = (count, fn) => Array.from({ length: count }, (_, i) => fn(i / count * Math.PI * 2 - Math.PI / 2, i)).join('');
const spark = (f, x, y, r, c) => f.dot(x, y, r, c) + f.dot(x, y, n(r * .42), '#ffffff');
const rays = (f, count, r1, r2, c, turn = 0) => ring(count, a => {
  const [x1, y1] = P(a + turn, r1), [x2, y2] = P(a + turn, r2);
  return f.line(`M${x1} ${y1}L${x2} ${y2}`, c, 8, 'stroke-dasharray="14 12"') + spark(f, x2, y2, 9, c);
});
const halo = (f, c, r = 215) => f.glow(0, BY, r, c, .75);
const outline = (f, d, c, w) => f.line(d, c, w + 16, 'opacity=".35"') + f.line(d, c, w) + f.line(d, '#fffdf2', w * .3);
const bloom = {
  heart: f => halo(f, '#ff6fae') + f.flat(f.d.heart(0, BY + 6, 118), '#ff6fae', 'opacity=".75"') + outline(f, f.d.heart(0, BY + 6, 118), '#ff3f8e', 13) +
    f.flat(f.d.heart(0, BY + 8, 62), '#ffc3da') + outline(f, f.d.heart(0, BY + 8, 62), '#ff86b8', 7) +
    [[-185, -90], [185, -90], [-170, 80], [170, 80], [0, -175], [0, 190]].map(([x, y], i) => f.heart(x, BY + y, i % 2 ? 19 : 25, i % 2 ? '#ff8fbd' : '#ff4f98', { edge: 0 })).join(''),
  star: f => halo(f, '#ffb52e') + rays(f, 5, 120, 200, '#ff9d1f') + f.flat(f.d.star(0, BY, 160, 5, .42), '#ffc93c') +
    outline(f, f.d.star(0, BY, 160, 5, .42), '#ff9d1f', 11) + f.flat(f.d.star(0, BY, 80, 5, .45), '#fff1a6') +
    ring(5, a => spark(f, ...P(a + .628, 140), 13, '#ffd23c') + spark(f, ...P(a + .628, 186), 8, '#ffd23c')) + twinkle(f, 0, BY, 30, '#ffffff'),
  flower: f => halo(f, '#b96bff') + ring(6, (a, i) => { const [x, y] = P(a, 118); return f.flat(f.d.oval(x, y, 62, 62), i % 2 ? '#e45cf0' : '#a95cff', 'opacity=".9"') + outline(f, f.d.oval(x, y, 62, 62), i % 2 ? '#c92fd8' : '#8a35f0', 8) + spark(f, x, y, 17, '#ffd9ff'); }) +
    f.flat(f.d.oval(0, BY, 70, 70), '#ffd23c') + outline(f, f.d.oval(0, BY, 70, 70), '#ff9d1f', 9) + ring(8, a => spark(f, ...P(a, 34), 10, '#fff3b0')) +
    ring(6, a => spark(f, ...P(a + .524, 190), 13, '#4fd68a') + spark(f, ...P(a + .524, 160), 8, '#4fd68a')),
  moon: f => {
    const d = `M40 ${BY - 160}A165 165 0 1 0 150 ${BY + 75}A130 130 0 0 1 40 ${BY - 160}Z`;
    return halo(f, '#4fc3ff') + f.flat(d, '#8fe0ff', 'opacity=".9"') + outline(f, d, '#1f9ff0', 11) + [[92, -92, 36], [152, -30, 22], [176, -138, 18], [-160, -130, 22], [-175, 110, 16]].map(([x, y, r]) => f.star(x, BY + y, r, '#ffe066', { edge: 0 })).join('') +
      twinkle(f, -70, BY + 40, 32, '#ffffff') + twinkle(f, -40, BY + 98, 18, '#ffffff');
  },
  rainbow: f => halo(f, '#ffb86a') + [['#ff4f6a', 185], ['#ff9d2e', 153], ['#ffd92e', 121], ['#3fcf6a', 89], ['#3fb4f0', 57]].map(([c, r]) => outline(f, `M${-r} ${BY + 70}A${r} ${r} 0 0 1 ${r} ${BY + 70}`, c, 22)).join('') +
    [-121, 121].map(x => [[-40, 88], [0, 100], [40, 88], [0, 78]].map(([dx, dy]) => f.dot(x + dx, BY + dy, 30, '#ffffff')).join('')).join('') + twinkle(f, 0, BY + 40, 28) + twinkle(f, -180, BY - 90, 24) + twinkle(f, 180, BY - 90, 24),
};
const trail = (f, c) => f.line('M0-132q-18-44 0-92t0-88', c, 9, 'stroke-dasharray="3 20"') + twinkle(f, 0, -320, 16, c);
const tube = (f, body, emblem) => f.shade(0, -3, 62, 9) + f.tube('M-30-30l-22 24M30-30l22 24', C.woodDark, 11) + f.path('M-36-124l6 112q30 12 60 0l6-112z', body) + f.oval(0, -124, 37, 11, C.gold) + f.oval(0, -125, 26, 6, C.plum) +
  f.line('M-33-96q33 10 66 0M-30-30q30 9 60 0', C.cream, 6) + emblem;
const launcher = (id, name, body, emblem, spray, c) => item(id, name, [120, 140], {
  base: f => tube(f, body, emblem(f)),
  on: spray,
}, ['firework', 'toy', 'machine', 'sparkly'], { toggle: { on: 'on', light: [0, BY, 330, c] }, tap: { sound: 'whoosh', effect: 'sparkle' } },
  { pad: 720, layers: { front: { on: f => trail(f, c) + tube(f, body, emblem(f)) } } });
const fireworks = [
  launcher('sky_heart_launcher', 'Heart firework', C.berry, f => f.heart(0, -64, 20, C.pink), bloom.heart, '#ff6fae'),
  launcher('sky_star_launcher', 'Star firework', C.navy, f => f.star(0, -63, 24, C.honey), bloom.star, '#ffb52e'),
  launcher('sky_flower_launcher', 'Flower firework', C.moss, f => [0, 1, 2, 3, 4].map(i => f.oval(n(13 * Math.cos(i * 1.257 - 1.57)), n(-62 + 13 * Math.sin(i * 1.257 - 1.57)), 10, 10, C.pink, { edge: 1.4 })).join('') + f.oval(0, -62, 8, 8, C.honey), bloom.flower, '#b96bff'),
  launcher('sky_moon_launcher', 'Moon firework', C.teal, f => moon(f, -3, -63, 21), bloom.moon, '#4fc3ff'),
  launcher('sky_rainbow_launcher', 'Rainbow firework', C.orange, f => [[C.berry, 24], [C.honey, 16], [C.blue, 8]].map(([c, r]) => f.tube(`M${-r}-52A${r} ${r} 0 0 1 ${r}-52`, c, 7)).join(''), bloom.rainbow, '#ffb86a'),
];

/* ---------- the telescope: each tap shows another picture of the sky ---------- */
const scope = f => f.shade(0, -3, 90, 10) + f.tube('M0-118l-62 112M0-118l62 112M0-118v108', C.woodDark, 13) + f.at(0, -138, f.rect(-92, -27, 150, 54, 24, C.navy) + f.rect(46, -34, 44, 68, 14, C.gold) + f.rect(-116, -15, 32, 30, 9, C.gold) + f.line('M-40-25v50M-20-25v50', C.honey, 7) + f.line('M-74-14h106', '#fff', 6, 'opacity=".4"'), { r: -26 }) + f.oval(0, -118, 17, 17, C.honey) + f.button(0, -118, 8, C.cream);
const view = (f, inner) => f.glow(0, -346, 150, '#bcd6ff', .7) + f.dot(54, -214, 9, '#e9e2ff') + f.dot(64, -238, 13, '#e9e2ff') + f.oval(0, -350, 100, 100, C.gold) + f.oval(0, -350, 86, 86, '#2b2f66') +
  [[-58, -388], [52, -402], [-44, -296], [62, -308], [-70, -340], [18, -420]].map(([x, y], i) => f.dot(x, y, i % 2 ? 3 : 4.5, '#fff2c4')).join('') + inner + f.line('M-70-396q22-30 56-36', '#fff', 7, 'opacity=".4"');
const VIEWS = {
  sky_telescope: null,
  sky_telescope_moon: f => f.oval(0, -348, 52, 52, '#f7e7b0') + [[-20, -368, 11], [22, -340, 14], [-10, -322, 8]].map(([x, y, r]) => f.oval(x, y, r, r, '#e3cd8c', { edge: 0 })).join('') + awake(f, 0, -356, 14),
  sky_telescope_planet: f => f.line('M-76-334q76 36 152-30', '#f4c982', 13) + f.oval(0, -350, 44, 44, C.orange) + f.line('M-38-366q38 12 76-2M-40-338q40 14 80 0', '#f7c48c', 8) + f.line('M-76-334q50 26 102-4', '#f4c982', 13) + f.star(52, -392, 11, C.honey),
  sky_telescope_comet: f => f.line('M-66-396q50 8 80 50M-68-372q38 10 60 40M-44-408q40 6 66 40', '#9fe0f0', 9, 'opacity=".8"') + f.oval(24, -326, 30, 30, '#cdf1fa') + awake(f, 24, -332, 10),
};
const telescopes = Object.entries(VIEWS).map(([id, seen]) => item(id, 'Telescope', [200, 300], f => (seen ? view(f, seen(f)) : '') + scope(f),
  ['scope', 'machine', 'furniture'], { fixed: true, tap: { sound: 'magic', effect: 'sparkle' } }, { pad: 300 }));

/* ---------- lights in the sky and on the roof ---------- */
const dome = (f, on) => (on ? f.glow(0, -200, 190, '#b9a8ff', .75) + [[-120, -200], [-70, -290], [8, -240], [86, -300], [124, -196], [-40, -176], [62, -168]].map(([x, y], i) => i % 3 === 1 ? moon(f, x, y, 17) : f.star(x, y, i % 2 ? 19 : 13, i % 2 ? '#ffe49a' : '#f6b9e0')).join('') + f.path('M-30-84L-150-300q150-80 300 0L30-84z', '#d9ccff', { opacity: .2, edge: 0 }) : '') +
  f.shade(0, -2, 54, 8) + f.rect(-48, -40, 96, 38, 14, C.plum, 1) + f.oval(0, -48, 40, 36, on ? '#c6b6ff' : C.lilac) + [[-18, -56], [8, -68], [20, -48]].map(([x, y]) => f.star(x, y, 9, on ? '#fff6c0' : C.cream)).join('') + f.button(0, -20, 8, C.honey);
const projector = item('sky_star_projector', 'Star projector', [110, 90], { base: f => dome(f, false), on: f => dome(f, true) }, ['light', 'machine', 'toy', 'sparkly'],
  { toggle: { on: 'on', light: [0, -200, 260, '#b9a8ff'] }, ...light, tap: { sound: 'lullaby', effect: 'sparkle' } }, { pad: 340 });
const moonLamp = (f, on) => (on ? f.glow(0, -82, 130, '#ffe9a8', .9) : '') + f.shade(0, -2, 46, 8) + f.path('M-34-22h68l8 20h-84z', C.woodDark) + f.oval(0, -82, 62, 62, on ? '#fff2bc' : '#dcd8e4') +
  [[-28, -108, 13], [30, -70, 16], [24, -114, 8]].map(([x, y, r]) => f.oval(x, y, r, r, on ? '#f5dc92' : '#c6c1d2', { edge: 0 })).join('') + dozy(f, -6, -80, 15);
const moonlight = item('sky_moon_lamp', 'Moon lamp', [130, 150], { base: f => moonLamp(f, false), on: f => moonLamp(f, true) }, ['light', 'decoration'],
  { toggle: { on: 'on', light: [0, -82, 240, '#ffe9a8'] }, ...light }, { pad: 110 });

const lanternBody = {
  round: (f, c, c2) => f.path('M-34-30q-34-40-26-78q10-44 60-44t60 44q8 38-26 78z', c) + f.line('M0-150v118M-30-138q-22 50 0 106M30-138q22 50 0 106', c2, 4),
  heart: (f, c, c2) => f.path('M0-28C-80-70-84-150-40-152Q-10-152 0-126Q10-152 40-152C84-150 80-70 0-28Z', c) + f.heart(0, -92, 24, c2),
};
const skyLantern = (id, name, shape, c, c2) => {
  const body = (f, up) => (up ? f.glow(0, -96, 130, '#ffcf7a', .9) : '') + lanternBody[shape](f, up ? f.lite(c, .25) : c, up ? '#fff0b8' : c2) +
    f.line('M-22-30l8 16M22-30l-8 16', '#8d6a7a', 3) + f.rect(-20, -16, 40, 15, 6, C.wood) + (up ? f.oval(0, -26, 17, 9, '#fff3c0', { edge: 0 }) : '');
  return item(id, name, [130, 160], {
    base: f => f.shade(0, -2, 34, 6) + body(f, false),
    fly: f => f.at(0, -150, body(f, true)) + f.line('M0-4q-20-40 0-74t0-74', '#c9b6d8', 3, 'stroke-dasharray="7 9"') + f.rect(-18, -12, 36, 11, 5, C.plum) + twinkle(f, -78, -290, 13) + twinkle(f, 76, -250, 10),
  }, ['skylantern', 'light', 'paper', 'decoration', 'hanging'], { toggle: { on: 'fly', light: [0, -246, 220, '#ffcf7a'] }, tap: { sound: 'whoosh', effect: 'sparkle' }, ...light }, { pad: 220 });
};
const lanterns = [skyLantern('sky_wish_lantern', 'Sky lantern', 'round', C.orange, '#f7c48c'), skyLantern('sky_heart_lantern', 'Heart sky lantern', 'heart', C.pink, C.berry)];

const archArt = (f, on) => {
  const bulbs = [[-176, -60], [-182, -150], [-176, -240], [-166, -330], [-138, -402], [-84, -454], [-28, -476], [28, -476], [84, -454], [138, -402], [166, -330], [176, -240], [182, -150], [176, -60]];
  return f.shade(-172, -3, 46, 9) + f.shade(172, -3, 46, 9) + f.tube('M-172-8V-300C-172-540 172-540 172-300V-8', C.wood, 20) + f.line('M-172-60q30-30 0-62t0-66q30-32 2-70M172-60q-30-30 0-62t0-66q-30-32-2-70', '#6f9160', 8) +
    [[-156, -96], [-184, -190], [-150, -268], [156, -110], [186, -204], [150, -286], [-120, -428], [118, -430]].map(([x, y]) => f.path(`M${x} ${y}q-22-4-24-24q22-2 24 24z`, C.moss, 1.4) + f.path(`M${x} ${y}q22-4 24-24q-22-2-24 24z`, '#8fb066', 1.4)).join('') +
    bulbs.map(([x, y], i) => (on ? f.glow(x, y, 34, PARTY[i % 6], .95) : '') + f.oval(x, y, 11, 13, on ? f.lite(PARTY[i % 6], .45) : PARTY[i % 6])).join('') + f.rect(-206, -30, 68, 28, 9, C.teal, 1) + f.rect(138, -30, 68, 28, 9, C.teal, 1);
};
const arch = item('sky_fairy_arch', 'Fairy light arch', [410, 500], { base: f => archArt(f, false), on: f => archArt(f, true) }, ['light', 'decoration', 'furniture', 'plant'],
  { fixed: true, toggle: { on: 'on', light: [0, -380, 320, '#ffd27a'] }, tap: { sound: 'chime', effect: 'sparkle' } }, { pad: 80 });

const chime = item('sky_wind_chime', 'Wind chime', [100, 190], f => f.line('M0-188v24', '#8d6a7a', 3.5) + f.path('M-48-148q48-34 96 0z', C.teal) + [-32, -11, 11, 32].map((x, i) => f.line(`M${x}-146v24`, '#8d6a7a', 2.5) + f.metal(f.d.rect(x - 7, -124, 14, [74, 100, 88, 62][i], 7), C.silver)).join('') + f.line('M0-146v110', '#8d6a7a', 2.5) + moon(f, -2, -22, 20, C.honey),
  ['music', 'noisy', 'decoration', 'hanging'], { tap: { sound: 'ting', effect: 'notes' }, ...light });
const vane = item('sky_weather_vane', 'Star weather vane', [160, 190], {
  base: f => f.shade(0, -2, 44, 8) + f.rect(-38, -18, 76, 16, 7, C.plum) + f.tube('M0-14v-140', C.charcoal || '#6a5a66', 9) + f.tube('M-52-60h104M0-84v44', '#6a5a66', 7) + f.oval(-54, -60, 8, 8, C.honey) + f.oval(54, -60, 8, 8, C.honey) + f.tube('M-60-140h112', C.gold, 8) + f.path('M50-156l28 16-28 16z', C.gold) + f.path('M-58-140l-20-20h24l14 20-14 20h-24z', C.berry) + f.star(0, -166, 24, C.honey),
  on: f => f.shade(0, -2, 44, 8) + f.rect(-38, -18, 76, 16, 7, C.plum) + f.tube('M0-14v-140', '#6a5a66', 9) + f.tube('M-52-60h104M0-84v44', '#6a5a66', 7) + f.oval(-54, -60, 8, 8, C.honey) + f.oval(54, -60, 8, 8, C.honey) + f.tube('M-52-140h112', C.gold, 8) + f.path('M-50-156l-28 16 28 16z', C.gold) + f.path('M58-140l20-20h-24l-14 20 14 20h24z', C.berry) + f.star(0, -166, 24, C.honey) + f.line('M-66-178q30-18 56-8M62-102q-26 20-52 12', '#e8f4ff', 5),
}, ['decoration', 'toy'], { toggle: { on: 'on' }, tap: { sound: 'whoosh', effect: 'sparkle' } });

/* ---------- bells ---------- */
const bell = item('sky_roof_bell', 'Rooftop bell', [200, 250], f => f.shade(0, -3, 104, 12) + f.wood(-92, -232, 22, 230, 8, C.wood) + f.wood(70, -232, 22, 230, 8, C.wood) + f.wood(-104, -246, 208, 28, 10, C.woodDark) + f.path('M-104-246L0-290l104 44z', C.berry) + f.oval(0, -212, 13, 13, C.charcoal || '#6a5a66') +
  f.metal('M-34-192q34-30 68 0q6 58 30 82q4 16-14 16h-100q-18 0-14-16q24-24 30-82z', C.gold) + f.oval(0, -88, 15, 14, C.woodDark) + f.line('M-52-116q52 12 104 0', '#fff', 5, 'opacity=".55"') + f.tube('M0-84q18 20 4 46', C.berry, 8) + f.oval(3, -32, 12, 12, C.berry),
  ['music', 'noisy', 'furniture'], { fixed: true, tap: { sound: 'bell', effect: 'notes' } });
const gong = item('sky_moon_gong', 'Little gong', [150, 160], f => f.shade(0, -2, 76, 9) + f.tube('M-60-6v-130q60-26 120 0v130', C.berry, 13) + f.tube('M-72-6h26M46-6h26', C.woodDark, 12) + f.line('M-30-138v24M30-138v24', '#8d6a7a', 3.5) + f.metal(f.d.oval(0, -72, 48, 48), C.gold) + f.oval(0, -72, 30, 30, '#f0cd74') + moon(f, -2, -72, 17, C.cream) + f.tube('M56-30l24-34', C.woodDark, 6) + f.oval(82, -68, 12, 12, C.berry),
  ['music', 'noisy', 'toy'], { tap: { sound: 'metal', effect: 'notes' } });

/* ---------- glow toys ---------- */
const GLOW = ['#8ff0a0', '#ff9ad0', '#8fe0ff'];
const stick = (f, on) => (on ? f.glow(-20, -26, 46, GLOW[0], .9) + f.glow(20, -26, 46, GLOW[0], .9) : '') + f.shade(0, -2, 56, 6) + f.tube('M-48-14L46-40', on ? '#c8ffc0' : '#8fbf86', 15) + f.tube('M-54-12l10-3M42-39l12-3', C.plum, 17);
const glowStick = item('sky_glow_stick', 'Glow stick', [120, 56], { base: f => stick(f, false), on: f => stick(f, true) }, ['glow', 'toy', 'light'],
  { wear: 'hand', toggle: { on: 'on', light: [0, -26, 90, GLOW[0]] }, tap: { sound: 'click', effect: 'sparkle' }, ...light }, { pad: 80 });
const glowJar = item('sky_glow_jar', 'Glow stick pot', [110, 160], f => f.shade(0, -2, 52, 8) + [[-30, -16, 0], [-10, -6, 1], [12, 6, 2], [32, 18, 0], [2, -2, 2]].map(([x, dx, i]) => f.tube(`M${x}-40l${dx} -${96 + (i * 11)}`, GLOW[i], 11)).join('') + f.path('M-48-84h96l-10 72q-2 12-14 12h-48q-12 0-14-12z', C.navy) + f.rect(-52, -94, 104, 20, 9, C.blue, 1) + f.star(0, -40, 20, C.honey),
  ['container', 'glow'], { source: { gives: 'sky_glow_stick', max: 6 }, weight: 'light' });
const hoop = (f, on) => (on ? f.glow(0, -66, 96, '#ff9ad0', .8) : '') + f.shade(0, -2, 52, 7) + [[0, C.berry], [1, C.honey], [2, C.blue], [3, C.moss]].map(([i, c]) => {
  const a = i * Math.PI / 2, b = a + Math.PI / 2, p = t => `${n(52 * Math.cos(t))} ${n(-66 + 52 * Math.sin(t))}`;
  return f.tube(`M${p(a)}A52 52 0 0 1 ${p(b)}`, on ? f.lite(c, .4) : c, 16);
}).join('') + [0, 1, 2, 3].map(i => f.oval(n(52 * Math.cos(i * 1.5708 + .79)), n(-66 + 52 * Math.sin(i * 1.5708 + .79)), 6, 6, C.cream)).join('');
const glowHoop = item('sky_glow_ring', 'Glow ring', [130, 130], { base: f => hoop(f, false), on: f => hoop(f, true) }, ['glow', 'toy', 'light'],
  { wear: 'hand', toggle: { on: 'on', light: [0, -66, 120, '#ff9ad0'] }, tap: { sound: 'sparkle', effect: 'sparkle' }, ...light }, { pad: 90 });
const wand = (f, on) => (on ? f.glow(0, -112, 74, '#ffe08a', .95) : '') + f.shade(0, -2, 22, 5) + f.tube('M0-6v-84', C.lilac, 10) + f.line('M-5-24l10-6M-5-44l10-6M-5-64l10-6', C.cream, 3.5) + f.tube('M-4-84q-26 8-20 30M4-84q26 8 20 30', C.pink, 5) + f.star(0, -112, 36, on ? '#ffe27a' : C.honey) + f.dot(0, -112, 7, C.cream) + (on ? twinkle(f, 38, -146, 12) + twinkle(f, -40, -90, 9) : '');
const starWand = item('sky_star_wand', 'Wishing wand', [90, 150], { base: f => wand(f, false), on: f => wand(f, true) }, ['glow', 'toy', 'sparkly'],
  { wear: 'hand', toggle: { on: 'on', light: [0, -112, 120, '#ffe08a'] }, tap: { sound: 'magic', effect: 'sparkle' }, ...light }, { pad: 80 });

/* ---------- friends of the night ---------- */
const owl = f => f.shade(0, -2, 40, 7) + f.path('M-38-44q-6-60 6-70l14 10q18-8 36 0l14-10q12 10 6 70q-4 40-38 40t-38-40z', '#a9785a') + f.oval(0, -34, 23, 27, C.cream) + f.line('M-10-42q5 5 10 0t10 0M-10-28q5 5 10 0t10 0', C.woodDark, 2.4) +
  f.path('M-36-58q-14 30 8 44q6-24 2-42zM36-58q14 30-8 44q-6-24-2-42z', C.woodDark) + f.oval(-15, -80, 16, 16, C.cream) + f.oval(15, -80, 16, 16, C.cream) + awake(f, 0, -81, 15).replace(/<path[^>]*stroke="#3d2a40"[^>]*\/>/, '') + f.path('M-7-71h14l-7 13z', C.honey, 1.4) + f.path('M-22-6h14l-7 8zM8-6h14l-7 8z', C.honey, 1.2);
const feltOwl = item('sky_owl', 'Little felt owl', [90, 120], owl, ['animal', 'toy', 'soft'], { wear: 'hand', tap: { sound: 'tweet', effect: 'hearts' }, ...light });
const house = (f, open) => f.shade(0, -2, 66, 9) + f.rect(-56, -130, 112, 128, 14, C.teal, 1) + f.path('M-74-122L0-182l74 60q-6 12-18 6L0-160l-56 44q-12 6-18-6z', C.berry) + f.path('M-56-124L0-170l56 46z', C.teal, 0) +
  (open ? f.rect(-38, -112, 76, 100, 30, '#4a3350') : f.rect(-38, -112, 76, 100, 30, C.wood, 1) + f.button(22, -60, 7, C.honey) + moon(f, -6, -76, 16));
const owlHouse = item('sky_owl_house', 'Owl house', [150, 184], { base: f => house(f, false), open: f => house(f, true) + f.at(52, 0, f.rect(-10, -112, 22, 100, 9, C.wood, 1)) + twinkle(f, -72, -150, 11) },
  ['container', 'toy'], { container: { slots: [[-2, -13]], accepts: ['animal'], opens: true }, tap: { sound: 'door', effect: 'sparkle' }, weight: 'heavy' });
const catBody = (f, up) => f.shade(0, -2, 82, 10) + f.oval(0, -20, 84, 22, C.navy) + f.stitch('M-60-22q60 16 120 0', C.navy) + (up
  ? f.tube('M42-40q40-6 26-60', '#8f8a99', 16) + f.oval(16, -58, 40, 40, '#a9a3b3') + f.oval(4, -32, 11, 9, C.cream) + f.oval(34, -32, 11, 9, C.cream) + f.path('M-52-108l-6-38 28 22zM-6-124l28-22-4 40z', '#a9a3b3') + f.oval(-24, -94, 38, 33, '#a9a3b3') + f.line('M-32-124v12M-22-126v12', '#8f8a99', 5) + awake(f, -24, -100, 15) + f.line('M-48-88h-22M-48-82l-20 8M0-88h22M0-82l20 8', '#f4f0f8', 2) + f.heart(-24, -62, 9, C.berry)
  : f.oval(14, -54, 56, 32, '#a9a3b3') + f.line('M14-84v16M34-80l-4 14', '#8f8a99', 7) + f.path('M-66-66l-6-34 28 20zM-22-86l24-18-2 36z', '#a9a3b3') + f.oval(-36, -58, 36, 30, '#b9b3c2') + dozy(f, -36, -62, 14) + f.tube('M66-46q18 24-20 26q-30 2-54-6', '#8f8a99', 15) + f.line('M2-108h14l-14 14h14M26-134h11l-11 11h11', '#8f74ad', 4));
const catSleep = item('sky_cat', 'Sleepy roof cat', [180, 110], f => catBody(f, false), ['animal', 'soft'], { emits: 'sleepy', tap: { sound: 'meow', effect: 'hearts' } }, { pad: 110 });
const catUp = item('sky_cat_awake', 'Roof cat', [180, 150], f => catBody(f, true), ['animal', 'soft'], { tap: { sound: 'meow', effect: 'hearts' } });

const flowerPot = f => f.shade(0, -2, 50, 8) + f.path('M-38-58h76l-10 54q-28 8-56 0z', C.orange) + f.rect(-44, -70, 88, 18, 7, C.orange, 1) + moon(f, -4, -32, 12, C.cream) + f.tube('M0-70q-8-40 4-76', '#6f9160', 8) + f.path('M-2-92q-34 2-42-28q34-6 42 28zM2-108q32-2 40-32q-34-4-40 32z', C.moss);
const moonflower = item('sky_moonflower', 'Moonflower pot', [120, 190], {
  base: f => flowerPot(f) + f.path('M4-142q-24-10-4-50q22 40 4 50z', '#d9d2f0') + f.line('M2-146v-34', '#b8addc', 3),
  bloom: f => f.glow(2, -160, 90, '#e6e0ff', .9) + flowerPot(f) + [0, 1, 2, 3, 4, 5].map(i => f.oval(n(2 + 30 * Math.cos(i * 1.047)), n(-160 + 30 * Math.sin(i * 1.047)), 22, 22, '#f4f0ff', { edge: 1.6 })).join('') + f.oval(2, -160, 24, 24, '#ffe9a0') + awake(f, 2, -165, 9) + twinkle(f, -52, -188, 12) + twinkle(f, 56, -134, 10),
}, ['plant', 'flower'], { tap: { sound: 'rustle', effect: 'sparkle' }, ...light }, { pad: 110 });

/* ---------- space toys ---------- */
const rocketBody = f => f.path('M-30-52q-30 14-28 50l30-16zM30-52q30 14 28 50l-30-16z', C.berry) + f.path('M-32-24q-12-84 32-124q44 40 32 124q-32 10-64 0z', C.cream) + f.path('M-22-120q8-18 22-28q14 10 22 28q-22 8-44 0z', C.berry) + f.oval(0, -80, 19, 19, C.blue) + f.line('M-9-88q6-6 14-4', '#fff', 4) + f.line('M-28-40q28 8 56 0', C.honey, 8);
const rocket = item('sky_toy_rocket', 'Felt rocket', [120, 160], {
  base: f => f.shade(0, -2, 52, 8) + rocketBody(f),
  fly: f => f.shade(0, -2, 34, 6, .6) + [[0, -40, 26], [-22, -22, 20], [20, -18, 18], [2, -12, 16]].map(([x, y, r]) => f.oval(x, y, r, r * .8, '#f4eef8', { edge: 1.4 })).join('') + f.at(0, -82, rocketBody(f), { r: 8 }) + twinkle(f, -60, -200, 13) + twinkle(f, 62, -130, 10),
}, ['toy', 'vehicle'], { toggle: { on: 'fly' }, tap: { sound: 'whistle', effect: 'sparkle' }, ...light }, { pad: 140 });
const astronaut = item('sky_astronaut', 'Little astronaut', [96, 140], f => f.shade(0, -2, 40, 7) + f.rect(-30, -28, 24, 28, 10, '#e9e6ef', 1) + f.rect(6, -28, 24, 28, 10, '#e9e6ef', 1) + f.tube('M-28-62q-20 6-20 24M28-62q22-8 18-30', '#e9e6ef', 15) + f.rect(-32, -74, 64, 54, 20, '#f4f2f8', 1) + f.rect(-13, -56, 26, 18, 5, C.blue) + f.dot(-5, -47, 3, C.honey) + f.dot(6, -47, 3, C.berry) +
  f.oval(0, -102, 40, 37, '#f4f2f8') + f.oval(0, -101, 29, 26, '#6a5a86') + f.oval(0, -99, 24, 22, '#f8c59a') + awake(f, 0, -103, 9) + f.line('M-22-116q10-12 24-10', '#fff', 5, 'opacity=".75"'),
  ['toy', 'soft'], { wear: 'hand', tap: { sound: 'giggle', effect: 'sparkle' }, ...light });
const planetBall = item('sky_planet_ball', 'Planet ball', [140, 100], f => f.shade(0, -2, 48, 7) + f.line('M-66-40q66 8 132-34', '#f4c982', 11) + f.oval(0, -52, 46, 46, C.lilac) + f.clip(f.d.oval(0, -52, 45, 45), f.line('M-50-72q50 18 100-4M-50-38q50 20 100 0', '#c9b0dd', 11)) + f.line('M-66-40q48 34 132-34', '#f4c982', 11) + awake(f, -4, -56, 13),
  ['toy', 'round', 'bouncy'], { bounce: true, tap: { sound: 'boing' }, ...light });
const radio = (f, on) => f.shade(0, -2, 76, 9) + f.tube('M44-92l30-42', C.silver, 5) + f.tube('M-44-92q44-34 88 0', C.woodDark, 9) + f.rect(-72, -96, 144, 94, 22, C.berry, 1) + f.oval(-26, -48, 30, 30, C.cream) + f.line('M-44-58h36M-48-48h44M-44-38h36', C.plum, 3.5) + f.rect(16, -74, 42, 20, 7, on ? '#ffe9a0' : '#e6d6c0') + f.line('M30-70v12', C.berry, 3.5) + f.button(24, -32, 9, C.honey) + f.button(50, -32, 9, C.blue) +
  (on ? [[-66, -122, C.plum], [-18, -140, C.teal], [22, -128, C.honey]].map(([x, y, c]) => f.oval(x, y + 22, 10, 8, c) + f.line(`M${x + 9} ${y + 22}v-28q10 4 14 12`, c, 5)).join('') : '');
const skyRadio = item('sky_radio', 'Rooftop radio', [160, 130], { base: f => radio(f, false), on: f => radio(f, true) }, ['machine', 'music'],
  { toggle: { on: 'on' }, tap: { sound: 'carol', effect: 'notes' }, ...light }, { pad: 100 });
const binoculars = item('sky_binoculars', 'Binoculars', [110, 80], f => f.shade(0, -2, 52, 7) + f.tube('M-30-64q30-36 60 0', C.wood, 6) + [-28, 28].map(x => f.path(`M${x - 17}-66h34l7 52q-24 14-48 0z`, C.teal) + f.oval(x, -16, 24, 14, C.gold) + f.oval(x, -16, 16, 9, '#bfe3ea') + f.dot(x - 6, -19, 3.5, '#fff') + f.rect(x - 13, -76, 26, 14, 6, C.plum)).join('') + f.rect(-10, -54, 20, 22, 7, C.plum),
  ['tool', 'toy'], { wear: 'face', tap: { sound: 'camera', effect: 'sparkle' }, ...light });
const starMap = item('sky_star_map', 'Star map', [150, 110], {
  base: f => f.shade(0, -2, 66, 7) + f.rect(-60, -52, 120, 50, 22, '#f6e3c5') + f.oval(-60, -27, 14, 25, C.woodDark) + f.oval(60, -27, 14, 25, C.woodDark) + f.tube('M-14-52q4 30 0 50M14-52q4 30 0 50', C.berry, 7) + f.heart(0, -30, 11, C.berry),
  open: f => f.shade(0, -2, 76, 8) + f.paper(f.d.rect(-66, -106, 132, 102, 8), '#3b4278') + f.rect(-78, -112, 18, 112, 9, C.wood) + f.rect(60, -112, 18, 112, 9, C.wood) + f.line('M-44-32L-24-70 4-58 24-88 46-76', '#fff2c4', 3) + [[-44, -32], [-24, -70], [4, -58], [24, -88], [46, -76]].map(([x, y]) => f.star(x, y, 9, C.honey)).join('') + moon(f, -34, -88, 10) + f.dot(32, -34, 9, C.blue) + f.dot(-4, -22, 3, '#fff2c4') + f.dot(46, -50, 3, '#fff2c4'),
}, ['paper', 'book'], { toggle: { on: 'open' }, tap: { sound: 'paper', effect: 'sparkle' }, ...light });

export default [
  ...fireworks, ...telescopes, projector, moonlight, ...lanterns, arch, chime, vane, bell, gong, glowStick, glowJar, glowHoop, starWand,
  feltOwl, owlHouse, catSleep, catUp, moonflower, rocket, astronaut, planetBall, skyRadio, binoculars, starMap,
];
