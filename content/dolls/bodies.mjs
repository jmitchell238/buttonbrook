// Skin pieces (tinted) and heads, ported from the approved sample.
import { TINT as SKIN } from '../lib/felt.mjs';

const SOFT = 'M0-368C44-368 74-338 74-303C75-288 80-276 73-260C62-237 35-228 0-228C-35-228-62-237-73-260C-80-276-75-288-74-303C-74-338-44-368 0-368Z';
const ears = f => f.oval(-72, -292, 13, 16, SKIN) + f.oval(72, -292, 13, 16, SKIN);
const nose = f => f.line('M-4-279q4 4 8 0', '#8a6a66', 3, 'opacity=".45"');
const person = (id, name, d) => ({ type: 'head', id, name, kind: 'person', layers: { base: f => ears(f) + f.path(d(f), SKIN) + nose(f) } });
const whiskers = (f, c) => f.line('M-42-264l-26-4M-42-256l-24 4M42-264l26-4M42-256l24 4', c, 2);

const rabbit = {
  type: 'head', id: 'rabbit', name: 'Rabbit', kind: 'rabbit', color: '#fbefe3',
  layers: {
    base: f => [-1, 1].map(s => f.path(`M${s * 16}-356q${s * 2}-116 ${s * 42}-108q${s * 30} 14 ${-s * 2} 122z`, SKIN)).join('') +
      f.oval(0, -298, 75, 70, SKIN) + f.lobe(-12, -366, 17, 15, SKIN) + f.lobe(14, -368, 18, 16, SKIN),
    detail: f => [-1, 1].map(s => f.path(`M${s * 30}-376q${s * 4}-62 ${s * 22}-62q${s * 12} 8 ${-s * 4} 66z`, '#e8b4c4', 0)).join('') +
      f.oval(0, -266, 34, 24, '#fbf3e6') + f.path('M-7-280q7-4 14 0q-3 8-7 8t-7-8z', '#d9848f', 1.5) + whiskers(f, '#b8a590'),
  },
};

const badger = {
  type: 'head', id: 'badger', name: 'Badger', kind: 'badger', color: '#f1ecee',
  layers: {
    base: f => [-1, 1].map(s => f.oval(s * 58, -356, 24, 24, SKIN)).join('') + f.oval(0, -298, 75, 70, SKIN),
    detail: f => f.clip(f.d.oval(0, -298, 74, 69), [-1, 1].map(s => f.path(`M${s * 12}-376C${s * 30}-352 ${s * 16}-322 ${s * 14}-300C${s * 14}-280 ${s * 32}-270 ${s * 50}-274C${s * 66}-286 ${s * 52}-330 ${s * 44}-372Z`, '#8d7b94', 0)).join('')) +
      f.oval(-58, -357, 11, 11, '#9a879c', { edge: 1.5 }) + f.oval(58, -357, 11, 11, '#9a879c', { edge: 1.5 }) +
      f.oval(0, -264, 29, 23, '#fbf6f0') + f.path('M-12-283q12-8 24 0q-4 13-12 13t-12-13z', '#5b4660', 1.5),
  },
};

const otter = {
  type: 'head', id: 'otter', name: 'Otter', kind: 'otter', color: '#c28d68',
  layers: {
    base: f => [-1, 1].map(s => f.oval(s * 66, -342, 17, 17, SKIN)).join('') + f.path(SOFT, SKIN),
    detail: f => f.oval(-66, -342, 8, 8, '#8a5c48', { edge: 1.2 }) + f.oval(66, -342, 8, 8, '#8a5c48', { edge: 1.2 }) +
      f.path('M-54-268C-50-290-20-286 0-273C20-286 50-290 54-268C56-236 28-231 0-231C-28-231-56-236-54-268Z', '#f6e2c8', 2) +
      f.path('M-13-284q13-8 26 0q-4 13-13 13t-13-13z', '#6a4444', 1.5) + whiskers(f, '#7d584a') +
      [-1, 1].map(s => [0, 1, 2].map(i => f.dot(s * (24 + i * 8), -262 + (i % 2) * 6, 1.8, '#8a6450')).join('')).join(''),
  },
};

export default [
  {
    type: 'skin', id: 'body', name: 'Body',
    layers: {
      leg: f => f.rect(-41, -68, 28, 52, 12, SKIN) + f.oval(-29, -12, 19, 12, SKIN),
      body: f => f.rect(-17, -250, 34, 32, 10, SKIN) + f.path('M-36-230q36-10 72 0q16 8 18 32l6 96q0 14-14 16q-46 9-92 0q-14-2-14-16l6-96q2-24 18-32z', SKIN),
      // the sample's mitten hand, with a forearm that only shows under short sleeves
      arm: f => f.path('M-40-222q-18-2-26 14q-20 38-28 86q10 10 24 4q10-42 32-74q8-18-2-30z', SKIN, 2.4) + `<g transform="translate(-88 -112) scale(-1 1) rotate(-22)">${
        f.path('M-13-4h26q8 14 6 26q-2 17-19 17q-16 0-19-15q-1-8 2-14q-9 0-13-6q-3-9 6-10q7 0 11 6z', SKIN, 2.4)}${f.line('M-10 12q2 6 6 8', f.dark(SKIN, .8), 2.4)}</g>`,
    },
  },
  person('person_round', 'Round face', f => f.d.oval(0, -298, 75, 70)),
  person('person_soft', 'Soft face', () => SOFT),
  rabbit, badger, otter,
];
