// More food, dishes and kitchen helpers.
import { item, food, face, C } from './util.mjs';

const banana = bitten => f => f.path(bitten ? 'M-52-38q8-6 16-2q30 24 66 8q18-8 24-26q10 0 8 12q-8 40-48 48q-44 8-66-24q-4-8 0-16z' : 'M-54-52q10-6 16 4q22 30 56 18q20-8 28-32q12-4 12 8q-2 46-44 58q-48 12-70-38q-6-12 2-18z', '#f2c84b') +
  f.line('M-38-30q26 30 70 14', '#fbe28a', 7) + (bitten ? f.path('M-52-38q8-6 16-2l-4 10l-8-2l-2 8z', '#fdf0c4', 1.5) : f.path('M-54-52l-4-10l12-2l4 10z', '#8d6a3c', 1.5)) + f.dot(52, -40, 4, '#8d6a3c');

const strawberry = f => f.path('M0-4q-38-22-36-48q4-18 36-14q32-4 36 14q2 26-36 48z', '#d94f5c') +
  [[-20, -44], [0, -48], [20, -44], [-10, -30], [12, -30], [0, -18]].map(([x, y]) => f.dot(x, y, 2.6, '#ffe9a8')).join('') +
  f.path('M0-62q-10-4-28 2q14 14 22 6q6 14 12 0q10 8 22-6q-18-6-28-2z', C.moss, 2) + f.tube('M0-64q0-8 8-12', C.moss, 5);

const pear = f => f.path('M0-86q18 0 18 24q0 10 14 20q18 18 6 30q-14 12-38 12t-38-12q-12-12 6-30q14-10 14-20q0-24 18-24z', '#b9c65a') +
  f.line('M-22-34q2-10 10-16', '#e2eaa0', 7) + f.tube('M0-86q0-12 8-18', C.woodD, 5) + f.path('M5-96q16-14 30-4q-14 14-30 4z', C.moss, 2) + f.blush(14, -24, 16, 12);

const batter = f => f.shade(0, -3, 62, 9) + f.path('M-60-46h120q-2 42-42 42h-36q-40 0-42-42z', C.cream) + f.line('M-52-26h104', C.blue, 7) + f.oval(0, -46, 60, 12, '#f6e2ae') +
  f.line('M-34-48q16-10 32 0t34-2', '#e9c877', 5) + f.tube('M14-46l30-40', C.woodL, 9) + f.oval(46, -90, 8, 8, C.woodL);

const cake = bitten => f => f.shade(0, -4, 72, 11) + f.oval(0, -10, 70, 11, '#e4eef0') +
  f.path(bitten ? 'M-56-70h60q-2 18 14 22q-4 16 16 20q8 4 22 0v36q0 6-8 6h-96q-8 0-8-6z' : 'M-56-70h112v58q0 6-8 6h-96q-8 0-8-6z', C.crust) +
  f.line(bitten ? 'M-54-40h66' : 'M-54-40h108', C.cream, 8) + f.path(bitten ? 'M-58-72q0-14 24-14h40q-8 16 10 22q-10 6-16 0q-6 10-14 2q-8 12-16 0q-10 8-14-2q-10 8-14-8z' : 'M-58-72q0-14 24-14h68q24 0 24 14q-4 18-14 6q-6 10-14 2q-8 12-16 0q-10 8-14-2q-8 12-16 0q-8 10-14-2q-6 6-8-4z', C.pink) +
  (bitten ? f.path('M-32-84q10-18 20 0z', C.berry, 2) : [-32, 0, 32].map(x => f.oval(x, -92, 9, 9, C.berry) + f.dot(x - 3, -95, 2.5, '#fff', 'opacity=".8"')).join('')) + f.dots(f.d.rect(-50, -34, 100, 22, 4), '#f6dcaa', { gap: 26, r: 3 });

const pancake = bitten => f => f.shade(0, -3, 60, 8) + f.oval(0, -10, 58, 10, '#f3e8d0') + (bitten ? [0, 1] : [0, 1, 2]).map(i => f.oval(i === 1 ? 4 : -2, -18 - i * 14, 48, 10, '#dd9f55') + f.oval(i === 1 ? 4 : -2, -21 - i * 14, 40, 6, '#eebd72', { edge: 0 })).join('') +
  (bitten ? f.path('M-20-34q18-12 40-2q4 6-6 8q-4 10-10 4q-10 8-24-10z', '#c97f2c', 1.5) : f.path('M-24-48q22-14 48-2q6 6-4 8q-2 16-10 8q-2-8-10-4q-12 6-24-10z', '#c97f2c', 1.5) + f.rect(-12, -64, 24, 14, 4, '#ffe58a'));

const cookie = bitten => f => f.path(bitten ? 'M0-68q14 0 22 8q-10 10 2 16q2 12 16 6q4 36-40 34q-34-2-34-32t34-32z' : 'M0-68q34 0 36 32q0 32-36 32t-36-32q2-32 36-32z', '#d89a55') +
  [[-16, -48], [6, -54], [-4, -34], [18, -26], [-20, -22], ...(bitten ? [] : [[22, -46]])].map(([x, y]) => f.oval(x, y, 6, 5, '#7a4a34', { edge: 1 })).join('') + f.line('M-24-36q2-14 14-20', '#f0c488', 5);

const sandwich = bitten => f => f.shade(0, -3, 60, 8) + f.path('M-56-10q-4-12 8-12h96q12 0 8 12q-4 8-12 8h-88q-8 0-12-8z', C.crust) + f.path('M-58-24q10-14 22-4q12-12 24 0q12-12 24 0q12-12 24 0q14-10 22 4z', '#8fab6b', 2) +
  f.rect(-52, -34, 104, 10, 4, C.berry) + f.path('M-50-34h100l-16 16l-14-14z', '#f4cf55', 1.5) +
  f.path(bitten ? 'M-54-34q-4-34 40-36q20-2 30 4q-10 8 4 12q-4 14 14 10q2 10 20 10z' : 'M-54-34q-4-34 54-36q58 2 54 36z', '#dca25e') + f.line('M-34-52q10-10 26-10', C.crumb, 6);

const toast = bitten => f => f.path(bitten ? 'M-40 0q-8 0-6-10l4-22q-14-8-6-20q10-14 30-8q10-8 20-6q-8 14 6 16q-4 16 14 14q0 12 14 8l-6 4l4 16q2 8-6 8z' : 'M-40 0q-8 0-6-10l4-22q-14-8-6-20q10-14 30-8q18-12 36 0q20-6 30 8q8 12-6 20l4 22q2 10-6 10z', '#b4702f') +
  f.path(bitten ? 'M-33-8l3-28q-10-6-4-14q8-8 22-2q6-4 12-4q0 12 12 16q0 14 16 14l-2 18z' : 'M-33-8l3-28q-10-6-4-14q8-8 22-2q14-10 26 0q14-6 22 2q6 8-4 14l3 28z', '#e9b566', 0) + f.line('M-18-40l20 24M-2-44l18 22', '#c98a48', 4);

const soup = f => f.shade(0, -3, 62, 9) + f.tube('M22-52l38-34', C.woodL, 9) + f.path('M-60-48h120q-4 44-46 44h-28q-42 0-46-44z', C.blue) + f.stitch('M-46-26q46 16 92 0', C.blue) + f.oval(0, -48, 60, 13, '#e58b45') + f.oval(0, -48, 60, 13, 'none', { fill: 'none', edgeColor: '#5c93a3', edge: 5 }) +
  [[-26, -50], [2, -44], [24, -50]].map(([x, y]) => f.oval(x, y, 8, 5, '#f7b96a', { edge: 1 })).join('') + f.path('M-10-50q4-12 14-8q-2 10-14 8z', C.moss, 1) +
  f.line('M-18-66q-10-12 2-24t2-22M10-66q-10-12 2-24t2-22', '#fff', 5, 'opacity=".75"');

const soupPot = f => f.shade(0, -3, 84, 11) + f.tube('M-66-70q-24 4-4 24M66-70q24 4 4 24', C.plum, 11) + f.path('M-68-84h136v60q0 22-24 22h-88q-24 0-24-22z', C.berry) + f.rect(-74, -92, 148, 18, 9, '#d9697f') + f.stitch('M-56-30q56 14 112 0', C.berry) +
  f.heart(0, -52, 14, C.cream) + f.line('M-52-66q0-6 8-8', '#f09aa9', 7);

const toasterBody = f => f.rect(-70, -86, 140, 76, 26, C.blue, 1) + f.line('M-54-68q4-10 16-10', '#bfe0e6', 8) + face(f, -6, -46, 1) + f.metal(f.d.rect(-64, -94, 128, 14, 7)) + f.line('M-52-90h40M14-90h40', C.plum, 5);
const toaster = f => f.shade(0, -3, 76, 10) + f.rect(-60, -16, 20, 14, 4, C.plum) + f.rect(40, -16, 20, 14, 4, C.plum) + f.tube('M66-62h18', C.plum, 8) + f.oval(86, -62, 10, 10, C.berry) + toasterBody(f);

const glassShape = 'M-32-100h64l-8 90q-1 8-10 8h-28q-9 0-10-8z';
const juice = (c, top, straw = true) => f => f.shade(0, -3, 34, 6) + (c ? f.path(`M-28-${top}h56l-6 ${top - 10}q-1 5-8 5h-28q-7 0-8-5z`, c, 0) + f.oval(0, -top, 27, 5, f.lite(c, .35), { edge: 0 }) : '') +
  (straw ? f.tube('M8-34L30-134', C.berry, 8) : '') + f.glass(glassShape, { opacity: c ? .28 : .6 }) + (c && c !== '#8fd0de' ? f.oval(-26, -102, 17, 17, '#f2a23c') + f.oval(-26, -102, 11, 11, '#ffd27a', { edge: 0 }) + f.line('M-26-112v20M-36-102h20', '#fff3cf', 2) : '');

const cocoaTin = f => f.shade(0, -3, 40, 7) + f.rect(-34, -92, 68, 90, 10, '#8a5a44', 1) + f.rect(-38, -104, 76, 18, 8, C.honey) + f.rect(-26, -74, 52, 50, 10, C.cream) +
  f.path('M-14-52h24q0 18-8 20h-8q-8-2-8-20z', C.berry, 1.5) + f.line('M11-48q10 2 0 12', C.berry, 4) + f.line('M-8-58q-5-6 0-11M4-58q-5-6 0-11', C.woodD, 3);

const cookieJar = f => f.shade(0, -3, 58, 9) + f.path('M-44-104q-10 8-10 26v58q0 18 18 18h72q18 0 18-18v-58q0-18-10-26z', '#f3e4c6') + f.rect(-36, -124, 72, 24, 10, C.berry, 1) + f.oval(0, -126, 14, 10, C.berry) +
  f.oval(0, -56, 30, 30, '#d89a55') + [[-10, -64], [10, -58], [-4, -44], [14, -72]].map(([x, y]) => f.oval(x, y, 5, 4, '#7a4a34', { edge: 1 })).join('') + f.line('M-42-78v40', '#fff', 7, 'opacity=".7"');

const fruitBowlBack = f => f.shade(0, -3, 74, 11) + f.oval(0, -66, 84, 13, f.dark(C.teal, .8));
const fruitBowlFront = f => f.path('M-42-14h84l10 12h-104z', C.teal) + f.path('M-86-66q86 24 172 0q-8 58-62 56h-48q-54 2-62-56z', C.teal) + f.stitch('M-70-40q70 22 140 0', C.teal) + [-36, 0, 36].map(x => f.heart(x, -28 + Math.abs(x) / 8 - 2, 9, C.cream)).join('');

const mitt = f => f.path('M-34-4v-54q-4-46 30-48q30 0 34 30q2 4 8-2q16-12 24 2q6 14-18 30q-10 8-14 14v28z', C.berry) + f.checks('M-30-8v-50q-2-40 26-42q26 0 28 34v14q-10 8-14 16v28z', '#fbf1de', { size: 13, opacity: .3 }) +
  f.rect(-40, -22, 62, 22, 10, C.cream, 1) + f.tube('M-32-18q-20 6-12 16', C.berry, 5);

const lolly = bitten => f => f.tube('M0-6v-40', C.woodL, 15) + f.path(bitten ? 'M-32-44v-54q0-24 22-28q-2 16 12 16q0 16 18 14q12 2 12-6v58q0 10-10 10h-44q-10 0-10-10z' : 'M-32-44v-54q0-30 32-30t32 30v54q0 10-10 10h-44q-10 0-10-10z', C.orange) +
  f.path('M-32-70h64v26q0 10-10 10h-44q-10 0-10-10z', C.berry, 1.5) + f.line('M-19-90v34', '#ffd9a8', 7) + (bitten ? '' : face(f, 2, -92, .85));

const kettle = f => f.shade(0, -3, 62, 10) + f.tube('M-42-84q42-56 84 0', C.plum, 12) + f.path('M38-52l34-30l12 10l-28 42z', C.honey) + f.path('M-54-12q-8-78 54-78t54 78q0 8-10 10h-88q-10-2-10-10z', C.honey) + f.oval(0, -90, 22, 9, C.woodD) +
  f.oval(0, -100, 10, 9, C.berry) + f.line('M-38-48q4-20 22-28', '#fbe0a0', 8) + face(f, 2, -40, 1.1);

export default [
  item('home_banana', 'Banana', [124, 66], { base: banana(false), bitten: banana(true) }, ['kitchen', 'food', 'fruit'], food(3)),
  item('home_strawberry', 'Strawberry', [76, 78], strawberry, ['kitchen', 'food', 'fruit', 'sweet', 'round'], food(1)),
  item('home_pear', 'Pear', [82, 108], pear, ['kitchen', 'food', 'fruit'], food(2)),
  item('home_cake_batter', 'Bowl of batter', [128, 100], batter, ['kitchen', 'baking', 'dish'], {}),
  item('home_cake', 'Cake', [144, 102], { base: cake(false), bitten: cake(true) }, ['kitchen', 'food', 'baking', 'sweet'], food(3)),
  item('home_pancakes', 'Pancakes', [120, 66], { base: pancake(false), bitten: pancake(true) }, ['kitchen', 'food', 'sweet'], food(3)),
  item('home_cookie', 'Cookie', [76, 70], { base: cookie(false), bitten: cookie(true) }, ['kitchen', 'food', 'sweet', 'baking', 'round'], food(2)),
  item('home_sandwich', 'Sandwich', [120, 72], { base: sandwich(false), bitten: sandwich(true) }, ['kitchen', 'food'], food(3)),
  item('home_toast', 'Toast', [104, 62], { base: toast(false), bitten: toast(true) }, ['kitchen', 'food', 'baking'], food(3)),
  item('home_soup', 'Bowl of soup', [124, 100], soup, ['kitchen', 'food', 'dish'], food(1), { pad: 130 }),
  item('home_soup_pot', 'Soup pot', [164, 96], soupPot, ['kitchen', 'dish', 'cooking', 'tool'], { cook: 'boil', surface: [[-40, 40, -90]] }),
  item('home_toaster', 'Toaster', [150, 102], toaster, ['kitchen', 'machine', 'cooking'],
    { cook: 'toast', container: { slots: [[-27, -70], [27, -70]], accepts: ['food', 'baking'] } }, { layers: { front: toasterBody } }),
  item('home_juice', 'Juice', [86, 134], juice('#f2a23c', 82), ['kitchen', 'drink', 'dish', 'sweet'], { drink: true, weight: 'light' }),
  item('home_cocoa_tin', 'Cocoa tin', [78, 136], cocoaTin, ['kitchen', 'sweet'], { tap: { sound: 'clink' }, weight: 'light' }),
  item('home_cookie_jar', 'Cookie jar', [110, 136], cookieJar, ['kitchen', 'container'], { source: { gives: 'home_cookie', max: 5 }, tap: { sound: 'china' } }),
  item('home_fruit_bowl', 'Fruit bowl', [174, 70], fruitBowlBack, ['kitchen', 'dish', 'container'],
    { container: { slots: [[-44, -30], [2, -36], [46, -30]], accepts: ['fruit', 'vegetable', 'food'] } }, { layers: { front: fruitBowlFront } }),
  item('home_oven_mitt', 'Oven glove', [106, 108], mitt, ['kitchen', 'fabric', 'wearable'], { wear: 'hand', weight: 'light' }),
  item('home_ice_lolly', 'Ice lolly', [66, 128], { base: lolly(false), bitten: lolly(true) }, ['kitchen', 'food', 'sweet', 'frozen'], food(3)),
  item('home_kettle', 'Kettle', [144, 116], kettle, ['kitchen', 'dish', 'pourable'], { cook: 'boil', tap: { sound: 'whistle', effect: 'steam' } }),
];
