// Somewhere soft to sit, the cocoa cart, New Year's morning breakfast, the calendar and wish pictures.
import { C, PARTY, twinkle, item, light, n, moon, dozy, awake, INK } from './art.mjs';

const eat = bites => ({ food: { bites }, weight: 'light' });
const furn = (id, name, size, art, parts, tags = [], more = {}) => item(id, name, size, art, ['furniture', ...tags], { fixed: true, ...parts }, more);

/* ---------- places to sit ---------- */
const swing = furn('sky_swing_bench', 'Swing bench', [330, 330], f => f.shade(0, -3, 168, 14) + f.tube('M-150-6l26-320M150-6l-26-320', C.woodDark, 16) + f.tube('M-134-322h268', C.woodDark, 18) + f.line('M-110-318v222M110-318v222', '#8d6a7a', 5, 'stroke-dasharray="3 8"') +
  f.wood(-120, -206, 240, 40, 16, C.wood) + f.wood(-120, -158, 240, 34, 14, C.wood) + f.rect(-134, -102, 268, 42, 19, C.berry, 1) + f.rect(-138, -132, 30, 52, 14, C.wood, 1) + f.rect(108, -132, 30, 52, 14, C.wood, 1) + f.heart(0, -184, 15, C.cream),
  { seat: [{ x: -58, y: -98, pose: 'sit' }, { x: 58, y: -98, pose: 'sit' }] });
const hammock = furn('sky_moon_hammock', 'Moon hammock', [380, 250], f => f.shade(0, -3, 190, 14) + f.tube('M-150-8q150 34 300 0', C.woodDark, 18) + f.tube('M-150-8l-34-210M150-8l34-210', C.woodDark, 16) + f.line('M-182-206l46 82M182-206l-46 82', '#8d6a7a', 5) +
  f.path('M-142-130q142 46 284 0q-20 90-142 92q-122-2-142-92z', C.teal) + f.line('M-126-106q126 46 252 0M-102-74q102 36 204 0', C.cream, 9) + f.stitch('M-134-122q134 46 268 0', C.teal) + moon(f, -184, -230, 24) + f.star(184, -230, 24, C.honey),
  { seat: [{ x: 130, y: -90, pose: 'lie' }] });
const moonCushion = item('sky_moon_cushion', 'Moon cushion', [160, 120], f => f.shade(0, -2, 74, 9) + f.path('M28-116A62 62 0 1 0 72-22q-4-24-30-22a44 44 0 0 1-14-72z', C.honey) + f.stitch('M10-100a48 48 0 1 0 40 76', C.honey) + dozy(f, -26, -62, 11),
  ['cushion', 'soft'], { seat: [{ x: 0, y: -36, pose: 'sit' }], weight: 'light' });
const starCushion = item('sky_star_cushion', 'Star cushion', [160, 140], f => f.shade(0, -2, 70, 9) + f.path(f.d.star(0, -68, 80, 5, .62), C.lilac) + f.stitch(f.d.star(0, -68, 58, 5, .62), C.lilac) + awake(f, 0, -72, 14),
  ['cushion', 'soft'], { seat: [{ x: 0, y: -36, pose: 'sit' }], weight: 'light' });
const beanbag = item('sky_beanbag', 'Beanbag', [210, 140], f => f.shade(0, -3, 108, 13) + f.path('M-102-30q-8-66 44-74q20-40 62-34q46 6 56 46q52 14 42 62q-6 28-60 28h-86q-52 0-58-28z', C.moss) + f.dots('M-102-30q-8-66 44-74q20-40 62-34q46 6 56 46q52 14 42 62q-6 28-60 28h-86q-52 0-58-28z', C.cream, { gap: 44, r: 5, opacity: .8 }) + f.line('M-66-70q62 34 124-4', f.dark(C.moss, .75), 6, 'opacity=".6"') + f.stitch('M-86-24q86 24 172 0', C.moss),
  ['cushion', 'soft'], { seat: [{ x: 0, y: -48, pose: 'sit' }], weight: 'heavy' });
const quilt = item('sky_star_quilt', 'Rolled star blanket', [170, 90], f => f.shade(0, -2, 82, 8) + f.rect(-72, -78, 144, 76, 34, C.navy, 1) + [[-34, -52], [8, -28], [38, -56]].map(([x, y]) => f.star(x, y, 13, C.honey)).join('') + f.oval(-66, -40, 22, 36, C.blue) + f.line('M-66-64q16 14 4 28t-14-4q-2-10 8-10', C.cream, 4) + f.tube('M-22-78q8 38 0 76M54-76q8 36 0 72', C.pink, 8),
  ['blanket', 'soft', 'fabric'], { tap: { sound: 'cloth', effect: 'hearts' }, ...light });
const hotBottle = item('sky_hot_bottle', 'Snuggly warm bottle', [90, 140], f => f.shade(0, -2, 40, 7) + f.rect(-14, -136, 28, 26, 7, C.plum) + f.path('M-22-114h44q-2 14 14 24q12 8 12 34v38q0 16-18 16h-60q-18 0-18-16v-38q0-26 12-34q16-10 14-24z', C.berry) + f.knit(f.d.rect(-34, -78, 68, 60, 18), C.pink) + f.heart(0, -48, 17, C.cream),
  ['soft'], { wear: 'hand', emits: 'warm', tap: { sound: 'squeak', effect: 'hearts' }, ...light });

/* ---------- the cocoa cart ---------- */
const cart = furn('sky_cocoa_cart', 'Cocoa cart', [300, 340], f => f.shade(0, -4, 156, 14) + f.tube('M-116-152v-158M116-152v-158', C.woodDark, 11) + f.path('M-148-300q10-42 40-44h216q30 2 40 44z', C.berry) + f.stripes('M-148-300q10-42 40-44h216q30 2 40 44z', C.cream, { gap: 60, w: 30 }) + [-124, -74, -25, 25, 74, 124].map((x, i) => f.path(`M${x - 25}-302q25 34 50 0z`, i % 2 ? C.cream : C.berry, 1.6)).join('') +
  f.wood(-134, -140, 268, 96, 14, C.wood) + f.rect(-146, -160, 292, 24, 10, C.cream, 1) + f.rect(-56, -122, 112, 62, 14, C.plum) + f.path('M-24-106h36l-4 30q-14 8-28 0z', C.cream) + f.tube('M13-100q16 0 12 12t-16 8', C.cream, 5) + f.line('M-14-112q-6-6 0-10M0-112q-6-6 0-10', C.cream, 3) +
  [-92, 92].map(x => f.oval(x, -34, 33, 33, C.woodDark) + f.oval(x, -34, 21, 21, C.honey) + f.line(`M${x - 20}-34h40M${x}-54v40`, C.woodDark, 5) + f.oval(x, -34, 7, 7, C.cream)).join('') + f.metal('M-118-164v-46q28-20 56 0v46z', C.silver) + f.rect(-100, -232, 20, 14, 6, C.plum) + f.tube('M-62-194h18v14', C.silver, 7),
  { surface: [[-40, 122, -158]], source: { gives: 'sky_moon_mug', max: 6 }, tap: { sound: 'pour', effect: 'steam' } }, ['cocoa']);
const mug = item('sky_moon_mug', 'Moon cocoa mug', [90, 100], f => f.shade(0, -2, 40, 6) + f.tube('M26-52q26-2 22 18t-28 14', C.navy, 10) + f.path('M-34-66h66l-6 58q-4 8-14 8h-26q-10 0-14-8z', C.navy) + f.oval(-1, -66, 33, 9, '#8a5a44') + f.lobe(-10, -68, 11, 8, '#fdfaf4') + f.star(12, -72, 10, C.cream) + moon(f, -4, -34, 14) + f.line('M-10-82q-8-8 0-16M10-84q-8-8 0-14', '#ffffff', 4, 'opacity=".75"'),
  ['cup', 'drink', 'cocoa', 'hot'], { drink: true, wear: 'hand', ...light });
const flask = item('sky_cocoa_flask', 'Cocoa flask', [80, 170], f => f.shade(0, -2, 38, 7) + f.tube('M26-112q26 0 22 36t-22 36', C.plum, 9) + f.rect(-32, -128, 62, 126, 16, C.teal, 1) + f.rect(-32, -82, 62, 36, 4, C.cream) + f.heart(-1, -64, 12, C.berry) + f.rect(-26, -146, 50, 22, 7, C.silver) + f.rect(-18, -166, 34, 24, 9, C.berry, 1),
  ['drink', 'pourable', 'cocoa'], { drink: true, tap: { sound: 'pour', effect: 'steam' }, ...light });
const churros = item('sky_churros', 'Churro cone', [96, 130], f => f.shade(0, -2, 26, 6) + [[-22, -14], [-6, -3], [10, 9], [24, 18]].map(([x, lean]) => f.tube(`M${n(x * .5)}-50l${lean}-64`, '#d79a54', 14) + f.line(`M${n(x * .5)}-56l${n(lean * .9)}-56`, '#f2c587', 3, 'stroke-dasharray="3 7"')).join('') + f.path('M-36-82h72L0-2z', C.cream) + f.stripes('M-36-82h72L0-2z', C.berry, { gap: 22, w: 8, angle: 35 }) + f.star(0, -58, 12, C.honey),
  ['food', 'sweet', 'snack'], eat(3));
const crate = item('sky_crate_table', 'Crate table', [200, 130], f => f.shade(0, -3, 106, 11) + f.wood(-90, -112, 180, 110, 10, C.woodLight || '#d3a173') + f.line('M-90-76h180M-90-40h180', C.woodDark, 5) + f.rect(-100, -128, 200, 22, 9, C.wood, 1) + f.rect(-88, -108, 20, 104, 6, C.wood) + f.rect(68, -108, 20, 104, 6, C.wood) + moon(f, -4, -58, 17, C.cream),
  ['furniture', 'container'], { surface: [[-86, 86, -126]], weight: 'heavy' });

/* ---------- New Year's morning ---------- */
const table = furn('sky_breakfast_table', 'Breakfast table', [420, 190], f => f.shade(0, -4, 206, 15) + f.tube('M-160-12v-150M160-12v-150', C.woodDark, 18) + f.rect(-200, -186, 400, 26, 11, C.wood, 1) + f.path('M-192-166h384l6 62q-24 14-49 0q-24 14-50 0q-24 14-49 0q-24 14-50 0q-24 14-50 0q-25 14-49 0q-26 14-50 0q-25 14-49 0z', C.cream) + f.checks('M-192-166h384l6 62q-24 14-49 0q-24 14-50 0q-24 14-49 0q-24 14-50 0q-24 14-50 0q-25 14-49 0q-26 14-50 0q-25 14-49 0z', C.honey, { size: 16, opacity: .35 }),
  { surface: [[-190, 190, -184]] });
const tray = item('sky_breakfast_tray', 'Breakfast tray', [220, 70], {
  base: f => f.shade(0, -2, 106, 8) + f.path('M-96-30h192l-10 28h-172z', C.woodDark) + f.rect(-106, -44, 212, 20, 9, C.wood, 1) + f.tube('M-106-40q-10-26 16-24M106-40q10-26-16-24', C.gold, 7) + f.path('M-74-44h56l8 8h-72z', C.pink, 1) + f.heart(0, -16, 9, C.cream),
}, ['container', 'dish'], { container: { slots: [[-58, -42], [2, -42], [62, -42]], accepts: ['food', 'drink', 'flower', 'dish'] }, surface: [[-90, 90, -42]], weight: 'light' });
const waffleShape = f => f.d.oval(0, -40, 54, 34);
const waffle = item('sky_waffle', 'Waffle', [130, 90], f => f.shade(0, -2, 60, 7) + f.oval(0, -14, 66, 14, '#f4f0f6') + f.path(waffleShape(f), '#e8aa55') +
  f.clip(f.d.oval(0, -40, 47, 28), f.line([-36, -18, 0, 18, 36].map(x => `M${x} -76v72`).join('') + [-56, -40, -24].map(y => `M-56 ${y}h112`).join(''), '#b9772f', 5)) +
  f.rect(-12, -56, 24, 18, 5, '#fbe28a') + f.oval(34, -30, 10, 10, C.berry) + f.oval(20, -20, 9, 9, C.navy) + f.oval(-34, -26, 10, 10, C.berry),
  ['food', 'sweet', 'baking'], eat(3));
const eggCup = item('sky_egg_cup', 'Egg in a cup', [70, 110], f => f.shade(0, -2, 30, 6) + f.oval(0, -66, 26, 34, '#f6e0c4') + awake(f, 0, -72, 9) + f.path('M-30-52q4 30 30 30t30-30q-30 12-60 0z', C.blue) + f.tube('M0-26v16', C.blue, 12) + f.oval(0, -8, 24, 8, C.blue) + f.line('M-20-40q20 10 40 0', C.cream, 4),
  ['food'], eat(2));
const porridge = item('sky_porridge', 'Sunny porridge', [130, 90], f => f.shade(0, -2, 58, 7) + f.tube('M30-54l34-32', C.silver, 8) + f.path('M-60-52q4 46 60 48q56-2 60-48z', C.berry) + f.oval(0, -53, 60, 15, C.cream) + f.oval(0, -53, 49, 10, '#f3dca6') + [-22, 0, 22].map((x, i) => f.oval(x, -55 + (i % 2) * 3, 9, 6, i === 1 ? C.berry : '#f2bd4f')).join('') + f.dot(-10, -50, 3, C.navy) + f.dot(14, -50, 3, C.navy) + f.heart(0, -27, 10, C.cream),
  ['food', 'dish', 'hot'], eat(3));
const clementine = item('sky_clementine', 'Clementine', [80, 76], f => f.shade(0, -2, 32, 6) + f.oval(0, -34, 36, 32, '#f0923c') + [[-18, -36], [-6, -20], [16, -26], [20, -42], [2, -44]].map(([x, y]) => f.dot(x, y, 1.8, '#ffc27a')).join('') + f.path('M0-64q6-20 28-14q-6 20-28 14z', C.moss) + f.dot(0, -64, 4, C.woodDark),
  ['food', 'fruit', 'snack', 'round'], eat(2));
const parfait = item('sky_parfait', 'Berry yogurt', [80, 140], f => f.shade(0, -2, 32, 6) + f.tube('M18-86l20-46', C.silver, 7) + f.oval(0, -8, 24, 7, C.silver) + f.tube('M0-10v-14', C.silver, 9) + f.path('M-36-108h72l-10 80q-26 10-52 0z', '#fdf6ea') + f.path('M-32-78h64l-3 20h-58z', '#d9638a', 0) + f.path('M-27-42h54l-3 14q-24 8-48 0z', '#e0a95e', 0) + f.glass(f.d.poly([[-36, -108], [36, -108], [26, -26], [-26, -26]])) + [-18, 2, 20].map((x, i) => f.oval(x, -114 + (i % 2) * -8, 12, 12, i === 1 ? C.navy : C.berry)).join(''),
  ['food', 'sweet', 'frozen'], eat(3));
const smoothie = item('sky_smoothie', 'Sunrise smoothie', [86, 150], f => f.shade(0, -2, 34, 6) + f.tube('M6-90l14-54', C.teal, 9) + f.path('M-32-112h64l-8 108q-24 8-48 0z', '#f6a54a') + f.path('M-29-70h58l-5 66q-24 8-48 0z', '#ea6d72', 0) + f.glass(f.d.poly([[-32, -112], [32, -112], [24, -4], [-24, -4]])) + f.oval(28, -114, 19, 19, '#f0923c') + f.oval(28, -114, 13, 13, '#ffd08a') + f.line('M28-126v24M16-114h24', '#f0923c', 3),
  ['drink', 'cup', 'fruit'], { drink: true, ...light });
const steamer = item('sky_dumpling_steamer', 'Dumpling basket', [170, 100], {
  base: f => f.shade(0, -2, 82, 9) + f.wood(-78, -52, 156, 50, 16, '#d8b476', { vertical: false }) + f.rect(-82, -62, 164, 16, 8, C.wood, 1) + f.path('M-76-62q76-52 152 0z', '#d8b476') + f.line('M-52-72q52-30 104 0M-28-66q28-18 56 0', C.woodDark, 4) + f.oval(0, -89, 13, 8, C.woodDark) + f.line('M-44-98q-10-12 0-22M42-98q-10-12 0-22', '#fff', 5, 'opacity=".7"'),
}, ['dish', 'container', 'cooking'], { source: { gives: 'sky_dumpling', max: 6 }, tap: { sound: 'wood', effect: 'steam' }, weight: 'light' });
const dumpling = item('sky_dumpling', 'Lucky dumpling', [90, 70], f => f.shade(0, -2, 40, 5) + f.path('M-42-6q-4-30 20-36q6-20 22-18t22 18q24 8 20 36q-42 10-84 0z', '#fbeed2') + f.line('M-16-44q6 10 2 16M0-56v18M16-44q-6 10-2 16', '#d9bd92', 3.5) + dozy(f, 0, -24, 13),
  ['food', 'snack'], eat(2));
const noodles = item('sky_noodle_bowl', 'Long noodle soup', [150, 120], f => f.shade(0, -2, 66, 8) + f.tube('M16-60l48-52M32-58l48-44', C.woodDark, 6) + f.path('M-68-60q4 56 68 56t68-56z', C.navy) + f.line('M-52-36q52 18 104 0', C.cream, 5) + f.oval(0, -61, 68, 17, '#f2d79a') + f.line('M-52-64q16-16 30 0t30 0t30 0M-40-56q16-12 28 0t28 0t24-2M-6-64q4-28 22-28', '#fbeeb8', 6) + f.oval(-24, -66, 16, 9, '#fdfaf4') + f.oval(-24, -66, 7, 4, C.honey) + f.oval(30, -58, 11, 7, C.moss),
  ['food', 'dish', 'hot'], eat(3));

/* ---------- the new year: calendar and wish pictures ---------- */
const sheet = f => f.shade(0, -2, 80, 6, .6) + f.paper(f.d.rect(-84, -196, 168, 192, 10), '#fdfaf4') + f.rect(-84, -200, 168, 44, 10, C.berry) + [-46, 46].map(x => f.tube(`M${x}-212v22`, C.silver, 8)).join('') + f.line('M0-224l-46 16M0-224l46 16', '#8d6a7a', 3.5) + f.dot(0, -224, 7, C.honey);
const squares = (f, done) => Array.from({ length: 15 }, (_, i) => { const x = -66 + (i % 5) * 28, y = -140 + Math.floor(i / 5) * 40; return f.rect(x, y, 20, 24, 5, i < done ? C.lilac : '#e8dcc8', { edge: 1 }); }).join('');
const calendar = item('sky_calendar', 'New Year calendar', [180, 230], {
  base: f => sheet(f) + squares(f, 14) + f.star(56, -52, 14, C.honey),
  new: f => sheet(f) + f.clip(f.d.rect(-76, -148, 152, 136, 8), f.rect(-80, -152, 160, 144, 0, '#bfe3f0') + f.oval(0, -52, 40, 40, '#ffd45e') + awake(f, 0, -62, 12) + f.line('M-64-62h16M48-62h16M-52-100l12 10M52-100l-12 10M0-118v14', '#f4b942', 7) + f.oval(-40, 0, 90, 44, C.moss) + f.oval(60, 6, 80, 42, '#8fb066')) + twinkle(f, -56, -128, 12, '#fff') + twinkle(f, 58, -130, 10, '#fff'),
}, ['paper', 'wall', 'decoration'], { toggle: { on: 'new' }, tap: { sound: 'paper', effect: 'sparkle' }, ...light });
const board = furn('sky_wish_board', 'Wish picture board', [330, 230], f => f.rect(-164, -228, 328, 226, 20, C.wood, 1) + f.rect(-146, -210, 292, 190, 12, '#cfe0d0') + f.line('M-146-116h292', '#a9c4ae', 4) + [-98, 0, 98].map(x => f.oval(x, -200, 8, 8, C.berry) + f.oval(x, -106, 8, 8, C.honey)).join('') + f.star(0, -224, 18, C.honey),
  { container: { slots: [[-96, -120], [0, -120], [96, -120], [-96, -26], [0, -26], [96, -26]], accepts: ['resolution'] } }, ['wall']);
const card = (f, bg, inner) => f.shade(0, -2, 38, 5) + f.paper(f.d.rect(-42, -86, 84, 84, 9), '#fdfaf4') + f.rect(-34, -78, 68, 68, 6, bg) + inner + f.oval(0, -84, 8, 8, C.berry);
const wishCard = (id, name, bg, inner) => item(id, name, [90, 96], f => card(f, bg, inner(f)), ['resolution', 'paper', 'photo'], { wear: 'hand', tap: { sound: 'paper', effect: 'hearts' }, ...light });
const cards = [
  wishCard('sky_wish_read', 'Reading wish picture', '#f6dfc0', f => f.path('M0-28q-14-12-30-6v-32q16-6 30 6q14-12 30-6v32q-16-6-30 6z', C.cream) + f.line('M0-60v32', C.woodDark, 3) + f.line('M-22-52h14M-22-42h14M8-52h14M8-42h14', C.blue, 3) + f.star(0, -68, 7, C.honey)),
  wishCard('sky_wish_grow', 'Growing wish picture', '#cfe6ee', f => f.path('M-18-32h36l-5 20h-26z', C.orange) + f.tube('M0-34v-24', C.moss, 5) + f.path('M0-52q-22 0-24-18q22-4 24 18zM0-56q22 0 24-18q-22-4-24 18z', C.moss) + f.dot(22, -66, 7, C.honey)),
  wishCard('sky_wish_help', 'Helping wish picture', '#f3d4e0', f => f.heart(-10, -46, 19, C.berry) + f.heart(15, -36, 13, C.lilac) + twinkle(f, 18, -64, 9, '#fff')),
];
const pad = item('sky_wish_pad', 'Wish picture box', [130, 110], f => f.shade(0, -2, 62, 8) + [[-24, -14, C.blue], [20, 12, C.pink]].map(([x, r, c]) => f.at(x, -58, f.rect(-24, -42, 48, 56, 5, '#fdfaf4') + f.rect(-17, -35, 34, 26, 3, c), { r })).join('') + f.rect(-58, -60, 116, 58, 12, C.teal, 1) + f.heart(0, -30, 14, C.cream) + f.tube('M36-58l26-44', C.honey, 10) + f.path('M60-104l10-10-2 16z', C.plum, 1),
  ['container', 'paper'], { source: { gives: 'sky_wish_read', max: 6 }, tap: { sound: 'paper', effect: 'sparkle' }, ...light });
const sprig = (f, x, h, c) => f.tube(`M${x} -60v-${h - 60}`, '#6f9160', 6) + [78, 98].filter(y => y < h).map(y => f.path(`M${x} -${y}q-26 2-28-22q24-4 28 22zM${x} -${y}q26 2 28-22q-24-4-28 22z`, c, 1.6)).join('');
const bloomAt = (f, x, y, c) => [0, 1, 2, 3, 4].map(i => f.oval(n(x + 10 * Math.cos(i * 1.257)), n(y + 10 * Math.sin(i * 1.257)), 9, 9, c, { edge: 1.4 })).join('') + f.oval(x, y, 7, 7, C.honey, { edge: 1.2 });
const herbs = item('sky_herb_planter', 'Roof garden box', [220, 140], f => f.shade(0, -2, 110, 10) + sprig(f, -70, 100, C.moss) + sprig(f, -24, 122, '#8fb066') + sprig(f, 26, 104, '#6f9160') + sprig(f, 72, 116, C.moss) +
  bloomAt(f, -70, -108, C.pink) + bloomAt(f, -24, -130, C.cream) + bloomAt(f, 26, -112, C.lilac) + bloomAt(f, 72, -124, C.berry) + f.wood(-104, -62, 208, 60, 10, C.wood, { vertical: false }) + f.rect(-110, -70, 220, 16, 7, C.woodDark) + [-60, 0, 60].map(x => f.heart(x, -30, 9, C.cream)).join(''),
  ['plant', 'garden', 'decoration'], { tap: { sound: 'rustle', effect: 'sparkle' }, weight: 'heavy' });

export default [
  swing, hammock, moonCushion, starCushion, beanbag, quilt, hotBottle, cart, mug, flask, churros, crate,
  table, tray, waffle, eggCup, porridge, clementine, parfait, smoothie, steamer, dumpling, noodles, calendar, board, ...cards, pad, herbs,
];
