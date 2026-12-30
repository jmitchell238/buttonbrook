// Shared felt drawing helpers and palette. Every helper returns an SVG string.
//
// Art functions receive `f`, one fresh toolbox per picture: `art: { base: f => f.rect(...) + f.oval(...) }`.
// Gradients, clips and patterns are collected inside `f` and written once into <defs> by the art tool.
// Coordinates are SVG units (1 unit = 1 world unit). y goes up as a negative number for items and dolls.
// Colours are hex strings ('#c8506b'). Light comes from the upper left. Nothing is ever outlined in black.
// Signatures are stable: change how a helper looks, not how it is called.

export const PAL = Object.freeze({
  cream: '#fbf1de', berry: '#c8506b', moss: '#7e9b5b', blue: '#6fa8b8', honey: '#e8ae4a', plum: '#5b3a52',
  ink: '#4a2f42', wood: '#b57c52', woodDark: '#8d5c3b', woodLight: '#d3a173', red: '#c4453f', pine: '#4f7d5c',
  sky: '#a9d8e6', pink: '#e7a3bd', lilac: '#a58cc0', teal: '#4f9a95', orange: '#e58b45', brown: '#8a5a44',
  white: '#fdfaf4', grey: '#b9b3b8', charcoal: '#6a5a66', silver: '#cbd5da', gold: '#e9bd57', navy: '#48578c',
  night: '#39356b', snow: '#f6f9fc', paper: '#f6ecd8',
});

/** Near-white used for anything the game tints (skin, clothes). Its gradient runs from pure white, so a tint keeps the light. */
export const TINT = '#e2dfde';
/** A deeper near-white for yarn hair, so white strands read as highlights after tinting. */
export const TINT_HAIR = '#d0cccb';
const TINTS = new Set([TINT, TINT_HAIR]);

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const hex = c => {
  if (typeof c !== 'string' || !/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c)) throw new Error(`felt: "${c}" is not a hex colour like #c8506b`);
  const s = c.length === 4 ? c.slice(1).replace(/./g, '$&$&') : c.slice(1);
  return [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16));
};
const toHex = a => '#' + a.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
/** dark('#c8506b', .8) - a deeper, slightly warmer shade. */
export const dark = (c, k = .8) => toHex(hex(c).map((v, i) => v * (k + [0, -.02, .02][i])));
/** lite('#c8506b', .45) - toward white. */
export const lite = (c, k = .45) => toHex(hex(c).map(v => v + (255 - v) * k));
/** mix('#c8506b', '#6fa8b8', .5) */
export const mix = (a, b, t = .5) => { const x = hex(a), y = hex(b); return toHex(x.map((v, i) => v + (y[i] - v) * t)); };

const n = v => +v.toFixed(2);

/** Path data builders, for helpers that take a `d`: f.knit(f.d.rect(-40,-60,80,60,12), '#c8506b'). */
export const D = Object.freeze({
  rect(x, y, w, h, r = 0) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    return `M${n(x + r)} ${n(y)}H${n(x + w - r)}` + (r ? `A${n(r)} ${n(r)} 0 0 1 ${n(x + w)} ${n(y + r)}` : '') +
      `V${n(y + h - r)}` + (r ? `A${n(r)} ${n(r)} 0 0 1 ${n(x + w - r)} ${n(y + h)}` : '') +
      `H${n(x + r)}` + (r ? `A${n(r)} ${n(r)} 0 0 1 ${n(x)} ${n(y + h - r)}` : '') +
      `V${n(y + r)}` + (r ? `A${n(r)} ${n(r)} 0 0 1 ${n(x + r)} ${n(y)}` : '') + 'Z';
  },
  oval: (cx, cy, rx, ry = rx) => `M${n(cx - rx)} ${n(cy)}a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0Z`,
  poly: pts => 'M' + pts.map(p => p.join(' ')).join('L') + 'Z',
  star(cx, cy, r, points = 5, inner = .5) {
    return D.poly(Array.from({ length: points * 2 }, (_, i) => {
      const a = -Math.PI / 2 + i * Math.PI / points, q = i % 2 ? r * inner : r;
      return [n(cx + q * Math.cos(a)), n(cy + q * Math.sin(a))];
    }));
  },
  heart: (cx, cy, r) => `M${n(cx)} ${n(cy + r)}C${n(cx - r * 1.6)} ${n(cy - r * .1)} ${n(cx - r * .9)} ${n(cy - r * 1.35)} ${n(cx)} ${n(cy - r * .45)}C${n(cx + r * .9)} ${n(cy - r * 1.35)} ${n(cx + r * 1.6)} ${n(cy - r * .1)} ${n(cx)} ${n(cy + r)}Z`,
});

/** One toolbox per picture. */
export function createFelt() {
  const made = new Map();
  let count = 0;
  const def = (key, build) => {
    if (!made.has(key)) made.set(key, build(key));
    return `url(#${key})`;
  };
  const stops = l => l.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('');
  const linear = (key, list, x2 = .7, y2 = 1) => def(key, id => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops(list)}</linearGradient>`);
  const radial = (key, list, extra = '') => def(key, id => `<radialGradient id="${id}" ${extra}>${stops(list)}</radialGradient>`);
  const k = c => c.slice(1).toLowerCase();

  // The finish of the approved sample: a fill lit from the upper left and a tonal outline that turns light at the top left.
  const up = (c, t) => TINTS.has(c) ? mix(c, '#ffffff', Math.min(1, t * 2.4)) : lite(c, t);
  const fillG = c => linear('f' + k(c), [[0, up(c, .24)], [.45, c], [1, dark(c, .84)]], .75, 1);
  const edgeG = c => linear('e' + k(c), [[0, up(c, .65)], [.45, c], [1, dark(c, .68)]], .75, 1);
  const edgeC = c => dark(c, TINTS.has(c) ? .72 : .74);
  const clipId = d => {
    const id = 'c' + (++count);
    made.set(id, `<clipPath id="${id}"><path d="${d}"/></clipPath>`);
    return `url(#${id})`;
  };
  const fuzz = () => def('fuzz', id => {
    let s = 7, seg = '';
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 6; i++) { const x = 6 + r() * 52, y = 6 + r() * 52, a = r() * 6.3; seg += `M${n(x)} ${n(y)}l${n(Math.cos(a) * 7)} ${n(Math.sin(a) * 7)}`; }
    return `<pattern id="${id}" width="64" height="64" patternUnits="userSpaceOnUse"><path d="${seg}" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2" stroke-linecap="round"/></pattern>`;
  });

  const felt = (d, c, o = {}) => {
    const edge = o.edge ?? 2.8, op = o.opacity == null ? '' : ` opacity="${o.opacity}"`;
    const stroke = edge ? ` stroke="${o.edgeColor ?? edgeG(c)}" stroke-width="${edge}" stroke-linejoin="round" stroke-linecap="round"` : '';
    const shape = `<path d="${d}" fill="${o.fill ?? fillG(c)}"${stroke}${op}/>`;
    return o.fuzz ? shape + `<path d="${d}" fill="${fuzz()}"${op}/>` : shape;
  };
  const opts = o => (o === 1 || o === true) ? { stitch: true } : (o || {});

  const f = {
    PAL, TINT, D, d: D, dark, lite, mix,

    /** f.rect(x, y, w, h, r, color, {stitch:true}) - a felt rectangle with rounded corners. `true` as last argument also stitches. */
    rect(x, y, w, h, r, c, o) {
      o = opts(o);
      let s = felt(D.rect(x, y, w, h, r), c, o);
      if (o.stitch && w > 24 && h > 24) s += f.stitch(D.rect(x + 8, y + 8, w - 16, h - 16, Math.max(3, r - 6)), c);
      return s;
    },
    /** f.oval(cx, cy, rx, ry, color, {stitch:true}) */
    oval(cx, cy, rx, ry, c, o) {
      o = opts(o);
      let s = felt(D.oval(cx, cy, rx, ry), c, o);
      if (o.stitch && rx > 14 && ry > 14) s += f.stitch(D.oval(cx, cy, rx - 8, ry - 8), c);
      return s;
    },
    /** f.circle(cx, cy, r, color) */
    circle: (cx, cy, r, c, o) => f.oval(cx, cy, r, r, c, o),
    /** f.path('M0 0h40v-40z', color) - any felt shape. A number as third argument is the outline width. */
    path: (d, c, o) => felt(d, c, typeof o === 'number' ? { edge: o } : opts(o)),
    /** f.flat(d, color, 'opacity=".5"') - fill only: decals, shadows, painted details. */
    flat: (d, c, extra = '') => `<path d="${d}" fill="${c}" ${extra}/>`,
    /** f.line(d, color, width, extraAttributes) - a plain round-capped stroke. */
    line: (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`,
    /** f.dot(x, y, r, color) - a tiny flat circle (buttons holes, sprinkles). */
    dot: (x, y, r, c, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${extra}/>`,
    /** f.stitch(d, color) - fine running stitches along d, in a light shade of the felt under them. Only touchable things have stitches. */
    stitch: (d, c, o = .85) => `<path d="${d}" fill="none" stroke="${lite(c, .55)}" stroke-width="2.2" stroke-dasharray="7 6" stroke-linecap="round" opacity="${o}"/>`,
    /** f.tube('M0 0q20-40 40 0', color, 16) - a fat rounded felt strip: handles, straps, legs, stems. */
    tube: (d, c, w) => f.line(d, edgeC(c), w + 4) + f.line(d, c, w) + f.line(d, up(c, .35), n(w * .28), `transform="translate(${n(-w * .18)} ${n(-w * .18)})"`),
    /** f.fill(color) / f.edge(color) - the felt gradient and outline as "url(#...)", for shapes you write yourself. */
    fill: fillG,
    edge: edgeG,
    /** f.button(cx, cy, r, color) - a sewn-on button (never use as an eye). */
    button: (cx, cy, r, c) => f.oval(cx, cy, r, r, c, { edge: 1.8 }) +
      f.dot(cx - r * .28, cy, r * .14, dark(c, .55)) + f.dot(cx + r * .28, cy, r * .14, dark(c, .55)),

    /** f.shade(0, 0, 60, 12) - soft contact shadow on the ground or between pieces. */
    shade: (cx, cy, rx, ry, o = 1) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${radial('sh', [[0, '#3d2236', .42], [.55, '#3d2236', .24], [1, '#3d2236', 0]])}" opacity="${o}"/>`,
    /** f.drop(f.rect(...), {dx:4, dy:6, blur:5, o:.25}) - the given art with a soft shadow behind it. */
    drop(content, { dx = 3, dy = 5, blur = 4, o = .25 } = {}) {
      const key = `ds${dx}_${dy}_${blur}_${Math.round(o * 100)}`.replace(/[^a-z0-9_]/gi, 'm');
      const url = def(key, id => `<filter id="${id}" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="${blur}"/><feOffset dx="${dx}" dy="${dy}" result="b"/><feFlood flood-color="#3d2236" flood-opacity="${o}"/><feComposite in2="b" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>`);
      return `<g filter="${url}">${content}</g>`;
    },
    /** f.glow(cx, cy, 90, '#ffd77a', .9) - a soft round light. */
    glow: (cx, cy, r, c = '#ffd77a', o = 1) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${radial('gl' + k(c), [[0, lite(c, .4), .95], [.45, c, .4], [1, c, 0]])}" opacity="${o}"/>`,
    /** f.blush(cx, cy, rx, ry) - a soft pink cheek. */
    blush: (cx, cy, rx, ry, c = '#e0646a', o = 1) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${radial('bl' + k(c), [[0, c, .55], [1, c, 0]])}" opacity="${o}"/>`,

    /** f.clip(d, content) - content cut to the shape d. */
    clip: (d, content) => `<g clip-path="${clipId(d)}">${content}</g>`,
    /** f.at(x, y, content, {r:15, s:.5, sx:-1}) - move, turn, scale or mirror art. */
    at: (x, y, content, { r = 0, s = 1, sx = 1 } = {}) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${n(s * sx)} ${s})">${content}</g>`,
    /** f.gradient(key, [[0,'#fff'],[1,'#000', .5]], 0, 1) - your own linear gradient, returns "url(#...)". */
    gradient: (key, list, x2 = 0, y2 = 1) => linear('u_' + key, list, x2, y2),

    /** f.heart(cx, cy, r, color) */
    heart: (cx, cy, r, c, o) => f.path(D.heart(cx, cy, r), c, { edge: r > 10 ? 2.6 : 1.4, ...o }),
    /** f.star(cx, cy, r, color, {points:5}) */
    star: (cx, cy, r, c, o = {}) => f.path(D.star(cx, cy, r, o.points ?? 5, o.inner ?? .52), c, { edge: r > 10 ? 2.6 : 1.4, ...o }),

    /** f.yarn('M-40-20q40-30 80 0', color, 9) - a twisted strand of yarn. */
    yarn: (d, c, w = 8) => f.line(d, edgeC(c), w + 2.6) + f.line(d, c, w) +
      f.line(d, dark(c, .84), w, `stroke-dasharray="2.4 ${n(w * .8)}" style="stroke-linecap:butt"`) +
      f.line(d, lite(c, .42), w * .28, `opacity=".85" transform="translate(${n(-w * .18)} ${n(-w * .18)})"`),
    /** f.lobe(cx, cy, rx, ry, color) - a lobe of yarn with strands following it: hair, wool, pompoms. */
    lobe(cx, cy, rx, ry, c, turn = 0) {
      const top = `M${n(cx - rx * .62)} ${cy}q${n(rx * .3)} ${n(-ry * .75)} ${n(rx * 1.05)} ${n(-ry * .4)}M${n(cx - rx * .3)} ${n(cy + ry * .45)}q${n(rx * .55)} ${n(ry * .15)} ${n(rx * .8)} ${n(-ry * .45)}`;
      return felt(D.oval(cx, cy, rx, ry), c) + (turn ? `<g transform="rotate(${turn} ${cx} ${cy})">` : '<g>') +
        f.line(top, up(c, .3), n(Math.max(1.6, rx * .14))) +
        f.line(`M${n(cx - rx * .45)} ${n(cy + ry * .25)}q${n(rx * .3)} ${n(-ry * .7)} ${n(rx * .95)} ${n(-ry * .3)}`, dark(c, .78), n(Math.max(1.4, rx * .12)), 'opacity=".7"') + '</g>';
    },
    /** f.loop(cx, cy, r, color, turn) - a round wound puff of yarn. */
    loop: (cx, cy, r, c, turn = 0) => f.lobe(cx, cy, r, r, c, turn),
    /** f.knit(d, color, {size:14}) - knitted fabric: rows of little V stitches. */
    knit(d, c, { size = 14, edge } = {}) {
      const s = size, key = `kn${k(c)}_${s}`;
      const url = def(key, id => `<pattern id="${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse"><path d="M${s * .18} ${s * .12}q${s * .06} ${s * .55} ${s * .32} ${s * .72}q${s * .26}-${s * .17} ${s * .32}-${s * .72}" fill="none" stroke="${dark(c, .76)}" stroke-opacity=".55" stroke-width="${n(s * .16)}" stroke-linecap="round"/><path d="M${s * .1} ${s * .1}q${s * .06} ${s * .55} ${s * .32} ${s * .72}" fill="none" stroke="${lite(c, .5)}" stroke-opacity=".55" stroke-width="${n(s * .1)}" stroke-linecap="round"/></pattern>`);
      return felt(d, c, { edge }) + `<path d="${d}" fill="${url}"/>`;
    },
    /** f.wood(x, y, w, h, r, color, {vertical:true}) - a plank with grain. */
    wood(x, y, w, h, r = 8, c = PAL.wood, o = {}) {
      const vertical = o.vertical ?? h > w, len = vertical ? h : w, wid = vertical ? w : h;
      let grain = '', s = Math.abs(Math.round(x * 7 + y * 13 + w * 3 + h)) % 2147483646 + 1;
      const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
      const count2 = Math.max(2, Math.round(wid / 16));
      for (let i = 0; i < count2; i++) {
        const off = wid * (i + .5) / count2 + (rnd() - .5) * 5, a = rnd() * len * .3, l = len * (.35 + rnd() * .45), bend = (rnd() - .5) * 9;
        grain += vertical
          ? `M${n(x + off)} ${n(y + a)}q${n(bend)} ${n(l / 2)} 0 ${n(Math.min(l, len - a - 4))}`
          : `M${n(x + a)} ${n(y + off)}q${n(l / 2)} ${n(bend)} ${n(Math.min(l, len - a - 4))} 0`;
      }
      const d = D.rect(x, y, w, h, r);
      return felt(d, c, o) +
        f.clip(d, f.line(grain, dark(c, .78), 2.2, 'opacity=".55"') + f.line(grain, lite(c, .4), 1.4, 'opacity=".5" transform="translate(2 2)"'));
    },
    /** f.glass(d, {tint:'#bfe0e6', opacity:.55}) - see-through glass. Draw the contents first, then the glass. */
    glass(d, { tint = '#bfe3ea', opacity = .5, shine = true } = {}) {
      const clip = clipId(d);
      const g = linear('gs' + k(tint), [[0, lite(tint, .7), .75], [.4, tint, .45], [1, dark(tint, .85), .7]], 1, .35);
      return `<path d="${d}" fill="${g}" opacity="${n(Math.min(1, opacity * 2))}"/>` +
        (shine ? `<g clip-path="${clip}"><path d="${d}" fill="none" stroke="#fff" stroke-width="11" stroke-opacity=".6" transform="translate(5 3)" stroke-dasharray="46 400"/><path d="${d}" fill="none" stroke="#fff" stroke-width="6" stroke-opacity=".35" transform="translate(-4 -2)" stroke-dasharray="0 120 40 400"/></g>` : '') +
        `<path d="${d}" fill="none" stroke="${dark(tint, .68)}" stroke-width="2.6" stroke-linejoin="round"/>`;
    },
    /** f.metal(d, color) - shiny tin, brass or steel. d from f.d.rect / f.d.oval or your own. */
    metal(d, c = PAL.silver, o = {}) {
      const g = linear('mt' + k(c), [[0, lite(c, .5)], [.22, lite(c, .85)], [.4, c], [.7, dark(c, .8)], [.86, c], [1, dark(c, .84)]], 1, .25);
      return felt(d, c, { fill: g, ...o });
    },
    /** f.shine(d, width) - a white highlight stroke for anything glossy. */
    shine: (d, w = 5, o = .7) => f.line(d, '#fff', w, `opacity="${o}"`),
    /** f.paper(d, color) - a flat paper cut-out with a soft shadow: scenery, labels, cards, books. */
    paper(d, c, { shadow = true, edge = 1.6 } = {}) {
      const g = linear('pp' + k(c), [[0, lite(c, .14)], [1, dark(c, .94)]], .3, 1);
      const s = `<path d="${d}" fill="${g}" stroke="${dark(c, .8)}" stroke-width="${edge}" stroke-linejoin="round"/>`;
      return (shadow ? `<path d="${d}" fill="#3d2236" opacity=".13" transform="translate(3 4)"/>` : '') + s;
    },
    /** f.snow(x, y, w, depth) - a soft drift lying along a ledge at y, from x to x+w. */
    snow(x, y, w, depth = 16) {
      const bumps = Math.max(2, Math.round(w / (depth * 2.4))), step = w / bumps;
      let d = `M${x} ${y}`;
      for (let i = 0; i < bumps; i++) d += `q${n(step / 2)} ${n(-depth * (i % 2 ? 1.5 : 2.1))} ${n(step)} 0`;
      d += `q${n(depth * .5)} ${n(depth * .75)} ${n(-depth * .6)} ${n(depth * .7)}`;
      for (let i = bumps; i > 0; i--) d += `q${n(-(w - depth * .6) / bumps / 2)} ${n(i % 3 === 0 ? depth * .8 : -depth * .1)} ${n(-(w - depth * 1.2) / bumps)} 0`;
      d += `q${n(-depth * 1.1)} ${n(-depth * .1)} ${n(-depth * .6)} ${n(-depth * .7)}Z`;
      return felt(d, '#eef4fb', { edgeColor: '#a9bdd4', edge: 2, fill: linear('snowg', [[0, '#ffffff'], [.6, '#f2f7fd'], [1, '#ccdcef']], .2, 1) });
    },
    /** f.flake(cx, cy, r) - a snowflake. */
    flake(cx, cy, r, c = '#ffffff') {
      let d = '';
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3, x = Math.cos(a), y = Math.sin(a);
        d += `M${cx} ${cy}l${n(x * r)} ${n(y * r)}M${n(cx + x * r * .55)} ${n(cy + y * r * .55)}l${n(Math.cos(a + .8) * r * .3)} ${n(Math.sin(a + .8) * r * .3)}M${n(cx + x * r * .55)} ${n(cy + y * r * .55)}l${n(Math.cos(a - .8) * r * .3)} ${n(Math.sin(a - .8) * r * .3)}`;
      }
      return f.line(d, c, n(Math.max(1.4, r * .14)));
    },

    /** f.dots(d, color, {gap:22, r:4}) - polka dots inside a shape (draw the shape first). */
    dots(d, c, { gap = 22, r = 4, opacity = 1 } = {}) {
      const url = def(`dt${k(c)}_${gap}_${r}`, id => `<pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse"><circle cx="${gap * .25}" cy="${gap * .25}" r="${r}" fill="${c}"/><circle cx="${gap * .75}" cy="${gap * .75}" r="${r}" fill="${c}"/></pattern>`);
      return `<path d="${d}" fill="${url}" opacity="${opacity}"/>`;
    },
    /** f.stripes(d, color, {gap:20, w:8, angle:0}) - stripes inside a shape. angle 0 is vertical. */
    stripes(d, c, { gap = 20, w = 8, angle = 0, opacity = 1 } = {}) {
      const url = def(`st${k(c)}_${gap}_${w}_${angle}`.replace('-', 'm'), id => `<pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})"><rect width="${w}" height="${gap}" fill="${c}"/></pattern>`);
      return `<path d="${d}" fill="${url}" opacity="${opacity}"/>`;
    },
    /** f.checks(d, color, {size:18}) - gingham checks inside a shape. */
    checks: (d, c, { size = 18, opacity = .45 } = {}) => f.stripes(d, c, { gap: size * 2, w: size, angle: 0, opacity }) + f.stripes(d, c, { gap: size * 2, w: size, angle: 90, opacity }),

    /**
     * f.wash(width, height, time, lights) - the dusk or night light for a backdrop. Draw it after the room,
     * before windows and anything that glows. lights = [[x, y, radius, '#color'], ...] make warm pools.
     */
    wash(w, h, time, lights = []) {
      if (time === 'day') return '';
      const night = time === 'night';
      const all = (fill, mode) => `<rect width="${w}" height="${h}" fill="${fill}" style="mix-blend-mode:${mode}"/>`;
      // cool the whole room: multiply keeps the drawing crisp, unlike a flat see-through tint
      let s = all(night ? '#5c69b8' : '#f3b890', 'multiply');
      s += all(radial('corner' + time, [[0, '#ffffff'], [.5, '#ffffff'], [1, night ? '#474e94' : '#bd7d90']], 'cx=".5" cy=".55" r=".7"'), 'multiply');
      // warm pools: overlay brings the colour of things back, a small screen core adds the light itself
      for (const [x, y, r, c = '#ffcf7a'] of lights) {
        const pool = (key, o) => radial(key + time + k(c), [[0, c, o], [.5, c, o * .55], [1, c, 0]]);
        s += `<circle cx="${x}" cy="${y}" r="${n(r * 1.25)}" fill="${pool('lo', night ? 1 : .7)}" style="mix-blend-mode:overlay"/>`;
        s += `<circle cx="${x}" cy="${y}" r="${n(r * .75)}" fill="${pool('ls', night ? .42 : .26)}" style="mix-blend-mode:screen"/>`;
        s += `<ellipse cx="${x}" cy="1040" rx="${n(r * 1.1)}" ry="${n(r * .3)}" fill="${pool('lf', night ? .95 : .5)}" style="mix-blend-mode:overlay"/>`;
        s += `<ellipse cx="${x}" cy="1040" rx="${n(r * .7)}" ry="${n(r * .18)}" fill="${pool('lg', night ? .3 : .14)}" style="mix-blend-mode:screen"/>`;
      }
      return s;
    },

    /** Used by the art tool. */
    defs: () => [...made.values()].join(''),
  };
  return f;
}

export default createFelt;
