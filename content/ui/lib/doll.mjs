// Puts a doll together for screen pictures, the way the game does: layers by draw order, each at its joint,
// pairs mirrored for the right side, tinted layers multiplied by their colour.
import rig from '../../dolls/rig.mjs';
import bodies from '../../dolls/bodies.mjs';
import hair from '../../dolls/hair.mjs';
import faces from '../../dolls/faces.mjs';
import outfits from '../../dolls/outfits.mjs';
import shoes from '../../dolls/shoes.mjs';
import hats from '../../dolls/hats.mjs';
import extras from '../../dolls/extras.mjs';
import cast from '../../dolls/cast.mjs';
import fig from '../../dolls/fig.mjs';

const pieces = new Map([...bodies, ...hair, ...faces, ...outfits, ...shoes, ...hats, ...extras].map(p => [`${p.type}/${p.id}`, p]));
const people = new Map(cast.map(c => [c.id, c]));

function tint(svg, colour) {
  if (!colour || colour.toLowerCase() === '#ffffff') return svg;
  const id = 'tint' + colour.slice(1).toLowerCase();
  const [r, g, b] = [1, 3, 5].map(i => (parseInt(colour.slice(i, i + 2), 16) / 255).toFixed(4));
  return `<defs><filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${r} 0 0 0 0 0 ${g} 0 0 0 0 0 ${b} 0 0 0 0 0 1 0"/></filter></defs><g filter="url(#${id})">${svg}</g>`;
}

/**
 * person(f, 'wren', x, y, scale, { armL: 120, armR: 0, face: 'giggle', flip: false, extras: [] })
 * x, y is where the feet stand. A positive arm angle lifts that arm away from the body.
 */
export function person(f, who, x, y, scale, o = {}) {
  const look = { head: 'person_round', face: 'happy', outfit: 'dress', shoes: 'boots', skin: '#ffd9b8', hairColor: '#5c3a34', extras: [], ...people.get(who), ...o };
  const size = typeof look.size === 'string' ? rig.sizes[look.size] : 1;
  const layers = [];
  const use = (type, id, colour, only) => {
    const p = pieces.get(`${type}/${id}`);
    if (!p) return;
    for (const [name, draw] of Object.entries(p.layers)) {
      if (only && !only.includes(name)) continue;
      const l = { ...rig.layers[type][name], ...p.at?.[name] };
      layers.push({ ...l, draw, colour: l.tint && p.tint !== false ? colour : null });
    }
  };
  use('skin', 'body', look.skin);
  use('head', look.head, look.skin);
  use('face', look.face, null, ['open', 'mouth']);
  if (look.hair) use('hair', look.hair, look.hairColor);
  use('outfit', look.outfit, look.outfitColor ?? pieces.get(`outfit/${look.outfit}`)?.color);
  use('shoes', look.shoes);
  if (look.hat) use('hat', look.hat);
  for (const e of look.extras) use('extra', e);
  layers.sort((a, b) => a.z - b.z);
  let body = '';
  for (const l of layers) {
    const joint = rig.joints[l.joint];
    const one = tint(l.draw(f), l.colour);
    const turned = angle => angle ? `<g transform="rotate(${angle} ${joint[0]} ${joint[1]})">${one}</g>` : one;
    if (l.pair) {
      const arm = l.joint.startsWith('arm');
      body += turned(arm ? o.armL : 0) + `<g transform="scale(-1 1)">${turned(arm ? o.armR : 0)}</g>`;
    } else body += one;
  }
  const k = scale * size;
  return `<g transform="translate(${x} ${y}) scale(${o.flip ? -k : k} ${k})">${body}</g>`;
}

/** Fig the sock dog, feet at x, y. */
export const dog = (f, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${['tail', 'body', 'head', 'open', 'mouth'].map(n => fig[0].layers[n](f)).join('')}</g>`;
