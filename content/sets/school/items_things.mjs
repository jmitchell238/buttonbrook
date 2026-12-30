// Things to count, build, play, pack, read and look at, and felt shapes for the chalkboard.
import { C, item, light, face, flower } from './art.mjs';

/* ---------- felt stickers for the board ---------- */
const stick = {
  star: f => f.star(0, -48, 50, C.gold) + face(f, 0, -48, .8),
  sun: f => [0, 1, 2, 3, 4, 5, 6, 7].map(i => f.line(`M${(Math.cos(i * .785) * 40).toFixed(0)} ${(-54 + Math.sin(i * .785) * 40).toFixed(0)}l${(Math.cos(i * .785) * 13).toFixed(0)} ${(Math.sin(i * .785) * 13).toFixed(0)}`, C.orange, 9)).join('') + f.oval(0, -54, 33, 33, C.gold) + face(f, 0, -57, .75),
  heart: f => f.heart(0, -46, 44, C.berry, 1) + f.shine('M-28-60q4-14 18-14', 6, .5),
  apple: f => f.path('M0-72q14-12 30-4q22 14 12 44q-10 30-26 28q-8 0-16-5q-8 5-16 5q-16 2-26-28q-10-30 12-44q16-8 30 4z', C.red) + f.line('M0-70q0-14 10-20', C.woodD, 6) + f.path('M6-80q16-16 32-6q-14 16-32 6z', C.moss, 2) + f.shine('M-28-50q4-12 14-14', 6, .5),
  fish: f => f.path('M28-40l36-28v56z', C.teal) + f.oval(-6, -40, 48, 34, '#63b0aa', 1) + f.dot(-30, -48, 6, C.ink) + f.dot(-28, -50, 2, '#fff') + f.line('M-46-30q8 8 18 2', C.ink, 3) + f.line('M2-60q16 20 0 40M20-54q12 14 0 28', C.cream, 4),
  cloud: f => f.path('M-56-14q-22-4-16-28q8-18 30-12q2-34 38-34q32 0 36 28q34-4 34 24q0 24-28 22z', C.white) + face(f, -2, -40, .9),
  rainbow: f => [[C.red, 58], [C.gold, 44], [C.blue, 30]].map(([c, r]) => f.tube(`M${-r} -16a${r} ${r} 0 0 1 ${r * 2} 0`, c, 13)).join('') + [-46, 46].map(x => f.oval(x, -14, 24, 13, C.white)).join(''),
  flower: f => flower(f, 0, -50, 28, C.pink) + face(f, 0, -52, .5),
  moon: f => f.path('M14-96q-58 4-62 48q2 48 56 46q26-2 40-22q-48 6-52-30q-2-28 18-42z', '#f7e29a') + f.dot(-26, -52, 4.5, C.ink) + f.line('M-30-36q8 8 18 2', C.ink, 3) + f.blush(-34, -42, 9, 6) + f.star(34, -72, 12, C.cream),
};

/* ---------- number and building things ---------- */
const block = f => f.shade(0, -3, 54, 7) + f.wood(-48, -96, 96, 94, 12, C.woodL) + f.rect(-34, -82, 68, 66, 10, C.berry, 1) + f.oval(0, -49, 20, 20, C.cream);
const arch = f => f.shade(0, -3, 90, 8) + f.path('M-84-4v-80q0-10 10-10h148q10 0 10 10v80q0 4-6 4h-40q-6 0-6-6q0-36-32-36t-32 36q0 6-6 6h-40q-6 0-6-4z', C.blue) + f.stitch('M-70-76h140', C.blue) + f.star(0, -68, 12, C.cream);
const roofBlock = f => f.shade(0, -3, 64, 7) + f.path('M-60-6L-6-82q6-8 12 0L60-6q4 6-6 6h-108q-10 0-6-6z', C.moss) + f.oval(0, -30, 14, 14, C.honey);
const beads = shift => f => f.shade(0, -3, 112, 10) + f.wood(-108, -196, 24, 190, 9, C.wood) + f.wood(84, -196, 24, 190, 9, C.wood) + f.wood(-116, -24, 232, 22, 9, C.woodD) +
  [[-160, C.red], [-118, C.gold], [-76, C.blue]].map(([y, c], r) => f.line(`M-86 ${y}H86`, C.silver, 6) + [0, 1, 2, 3, 4].map(i => { const left = shift ? i < 3 - r : i < r + 2; return f.oval(left ? -68 + i * 25 : 68 - (4 - i) * 25, y, 12, 17, c); }).join('')).join('') + f.wood(-116, -214, 232, 24, 10, C.woodL);
const sorter = f => f.shade(0, -3, 82, 9) + f.rect(-74, -108, 148, 104, 16, C.honey, 1) + f.oval(-40, -58, 20, 20, C.plum) + f.rect(-10, -76, 36, 36, 6, C.plum) + f.path('M38-40l20-38l20 38z', C.plum) + f.rect(-80, -122, 160, 22, 9, C.orange);
const ruler = f => f.shade(0, -3, 92, 5) + f.wood(-88, -34, 176, 30, 6, C.woodL) + [-72, -54, -36, -18, 0, 18, 36, 54, 72].map((x, i) => f.line(`M${x} -34v${i % 2 ? 9 : 15}`, C.ink, 3)).join('');
const pencils = f => f.shade(0, -3, 42, 7) + [[-20, -130, C.red, -9], [0, -144, C.gold, 1], [20, -128, C.blue, 10], [-8, -116, C.moss, -3]].map(([x, y, c, a]) => f.at(x, y, f.rect(-8, 0, 16, 72, 3, c) + f.path('M-8 2l8-20l8 20z', C.woodL, 1.4) + f.path('M-3-10l3-8l3 8z', c, 0), { r: a })).join('') + f.rect(-36, -74, 72, 72, 14, C.teal, 1) + face(f, 0, -42, .9);

/* ---------- music ---------- */
const triangle = f => f.tube('M-58-12L0-108L58-12H-40', C.silver, 11) + f.line('M0-108v-22', C.red, 5) + f.tube('M48-54L86-96', C.silver, 8) + f.oval(0, -134, 8, 8, C.red);
const recorder = f => f.tube('M-78-16L62-34', C.woodL, 22) + f.tube('M58-33l22-3', C.woodD, 27) + f.tube('M-78-16l-12 2', C.woodD, 17) + [-44, -20, 4, 28].map((x, i) => f.oval(x, -20 - i * 3.1, 5, 5, C.ink)).join('');
const cymbals = f => f.shade(0, -3, 80, 8) + [-30, 30].map(x => f.metal(f.d.oval(x, -44, 40, 42), C.gold) + f.oval(x, -44, 14, 15, C.honey) + f.tube(`M${x - 8} -46h16`, C.red, 9)).join('');
const bongos = f => f.shade(0, -3, 110, 10) + [[-52, 90, 46], [50, 74, 40]].map(([x, h, r]) => f.path(`M${x - r} ${-h}h${r * 2}l-9 ${h - 6}q-${r - 9} 12-${r * 2 - 18} 0z`, x < 0 ? C.berry : C.teal) + f.line(`M${x - r + 6} ${-h + 16}l${r * .5} ${h - 30}l${r * .5} -${h - 30}l${r * .5} ${h - 30}l${r * .4} -${h - 30}`, C.cream, 4) + f.oval(x, -h, r, 14, '#f3e1c4')).join('');
const chimes = f => f.shade(0, -3, 118, 9) + f.wood(-118, -34, 236, 20, 8, C.wood) + f.wood(-108, -86, 216, 18, 8, C.woodL) + [C.red, C.orange, C.gold, C.moss, C.blue, C.lilac].map((c, i) => f.rect(-102 + i * 35, -116 + i * 7, 28, 108 - i * 14, 9, c) + f.dot(-88 + i * 35, -104 + i * 7, 4, C.cream)).join('') + f.tube('M66-100l44-34', C.woodD, 7) + f.oval(114, -138, 13, 13, C.pink);

/* ---------- bags, lunch ---------- */
const owlPack = f => f.shade(0, -3, 66, 9) + f.tube('M-24-132q24-30 48 0', C.woodD, 11) + f.path('M-62-116l22-20q18 14 40 0q22 14 40 0l22 20q14 60-6 104q-6 12-20 12h-72q-14 0-20-12q-20-44-6-104z', C.lilac) + [-24, 24].map(x => f.oval(x, -90, 23, 23, C.cream) + f.dot(x, -88, 9, C.ink) + f.dot(x + 3, -91, 3, '#fff')).join('') + f.path('M-10-72h20l-10 14z', C.honey, 1.6) + f.rect(-40, -50, 80, 42, 14, '#8f70a8', 1);
const rocketPack = f => f.shade(0, -3, 62, 9) + f.tube('M-20-140q20-28 40 0', C.ink, 10) + f.rect(-56, -140, 112, 138, 42, C.red, 1) + f.rect(-42, -62, 84, 50, 14, '#a93f58') + f.path('M0-126q28 24 16 58h-32q-12-34 16-58z', C.white) + f.oval(0, -100, 10, 10, C.blue) + f.path('M-16-72l-16 12v-22zM16-72l16 12v-22z', C.honey, 1.6) + f.path('M-8-66h16l-8 18z', C.orange, 1.4);
const lunch = open => f => f.shade(0, -3, 84, 9) + (open ? f.path('M-72-70l-8-64q80-16 160 0l-8 64z', C.blue) + f.stitch('M-60-86l-4-38q64-10 128 0l-4 38', C.blue) + f.rect(-76, -70, 152, 68, 14, C.teal) + f.oval(0, -68, 68, 9, C.plum) : f.tube('M-28-92q0-30 28-30t28 30', C.woodD, 11) + f.rect(-76, -92, 152, 90, 18, C.teal, 1) + f.line('M-74-62h148', f.dark(C.teal, .8), 5) + f.rect(-13, -72, 26, 20, 7, C.honey) + f.heart(0, -30, 17, C.cream));
const lunchFront = f => f.path('M-76-66q76 18 152 0v50q0 14-16 14h-120q-16 0-16-14z', C.teal) + f.heart(0, -28, 17, C.cream);
const sandwich = f => f.shade(0, -3, 58, 7) + f.path('M-54-6q-6-8 2-14L-6-76q6-8 12 0l46 56q8 8 2 14z', '#e3b879') + f.path('M-38-14L0-60l38 46z', '#f3d9a8', 0) + f.line('M-46-12H46', C.moss, 9) + f.line('M-40-22H40', C.red, 7) + face(f, 0, -36, .65);
const carton = f => f.shade(0, -3, 38, 6) + f.path('M-32-86l14-22h36l14 22v80q0 6-6 6h-52q-6 0-6-6z', C.orange) + f.path('M-32-86h64l-14-22h-36z', f.lite(C.orange, .3)) + f.oval(0, -44, 21, 21, C.cream) + f.oval(0, -44, 13, 13, C.orange) + f.tube('M10-104v-20l22-8', C.white, 7);
const grapes = f => f.shade(0, -3, 40, 6) + [[-22, -54], [2, -58], [24, -52], [-12, -36], [14, -34], [2, -16]].map(([x, y]) => f.oval(x, y, 15, 15, '#8a5aa0') + f.dot(x - 5, y - 5, 3.5, '#d9c0e8')).join('') + f.line('M2-70v-14', C.woodD, 6) + f.path('M4-78q22-20 38-6q-14 20-38 6z', C.leaf, 2);

/* ---------- reading and discovering ---------- */
const bigBook = page => f => f.shade(0, -3, 100, 9) + (page ? f.path('M0-14q-42-22-96-8v-92q52-16 96 8q44-24 96-8v92q-54-14-96 8z', C.white) + f.line('M0-104v88', '#d8bd96', 4) + page(f) + f.line('M-98-20q46-16 98 8q52-24 98-8', C.berry, 8)
  : f.rect(-76, -122, 152, 120, 12, C.berry, 1) + f.rect(-76, -122, 24, 120, 8, '#a93f58') + f.oval(12, -64, 34, 34, C.cream) + f.star(12, -64, 22, C.honey));
const pages = { base: bigBook(null),
  frog: bigBook(f => f.oval(-48, -52, 30, 24, C.moss) + f.oval(-62, -76, 11, 11, C.moss) + f.oval(-34, -76, 11, 11, C.moss) + f.dot(-62, -77, 4, C.ink) + f.dot(-34, -77, 4, C.ink) + f.line('M-62-48q14 12 28 0', C.ink, 3) + f.oval(48, -46, 36, 12, C.blue, { edge: 0 }) + flower(f, 48, -80, 9, C.pink)),
  castle: bigBook(f => f.rect(-76, -76, 22, 46, 3, C.lilac) + f.rect(-40, -76, 22, 46, 3, C.lilac) + f.rect(-60, -62, 26, 32, 3, '#c3aed8') + f.path('M-80-76l15-22l15 22zM-44-76l15-22l15 22z', C.berry, 1.5) + f.oval(46, -84, 17, 17, C.honey) + f.path('M18-30q28-34 58 0z', C.moss, 2)) };
const books = f => f.shade(0, -3, 76, 8) + [[-64, -32, 124, C.blue], [-56, -60, 116, C.honey], [-62, -88, 108, C.moss]].map(([x, y, w, c]) => f.rect(x, y, w, 28, 6, c) + f.rect(x + w - 18, y + 5, 16, 18, 3, C.cream) + f.line(`M${x + 18} ${y + 6}v16`, C.cream, 4)).join('');
const bellArt = f => f.shade(0, -3, 40, 6) + f.path('M-44-10q14-12 14-38q0-30 30-30t30 30q0 26 14 38q-44 12-88 0z', C.gold) + f.oval(0, -6, 12, 10, C.woodD) + f.tube('M0-80v-34', C.wood, 20) + f.oval(0, -118, 13, 11, C.wood) + f.shine('M-18-38q0-18 10-24', 5);
const globe = turn => f => f.shade(0, -3, 62, 8) + f.oval(0, -10, 46, 11, C.woodD) + f.tube('M0-14v-22', C.wood, 12) + f.tube('M-48-146q-40 66 8 100q34 20 68 0', C.gold, 9) + f.oval(6, -102, 62, 62, C.blue) + f.clip(f.d.oval(6, -102, 62, 62), turn
  ? f.path('M-44-146q34-20 56 4q-4 22-30 18q-22 6-26-22zM18-96q34-16 50 8q-14 34-38 22q-20-8-12-30zM-52-78q24-8 32 14q-6 22-32 6z', C.leaf)
  : f.path('M-30-134q26-30 52-8q14 24-12 30q-4 26-24 22q-26-12-16-44zM30-74q22-12 32 6q-8 20-30 14zM40-144q20 0 24 22q-22 4-24-22z', C.moss)) + f.shine('M-36-118q6-22 24-32', 7, .5) + face(f, 6, -100, .9);
const jar = grown => f => f.shade(0, -3, 46, 7) + f.glass('M-36-96q-6 8-6 22v58q0 16 18 16h48q18 0 18-16v-58q0-14-6-22z', { opacity: .3 }) + f.path('M-38-34q38-12 76 0v20q-2 10-14 10h-48q-12 0-14-10z', '#8a5a44', 0) +
  (grown ? f.tube('M0-36q-6-50 2-112', C.moss, 8) + f.path('M-2-86q-36 0-42-28q36-6 42 28zM2-110q36 0 42-28q-36-6-42 28z', C.leaf, 2) + flower(f, 2, -164, 20, C.berry) + face(f, 2, -167, .45) : f.tube('M0-30v-24', C.moss, 6) + f.path('M0-52q-22 0-26-18q22-4 26 18zM0-54q22 0 26-18q-22-4-26 18z', C.leaf, 1.6) + f.oval(0, -20, 10, 8, C.woodL));
const magnifier = f => f.tube('M14-50L66-8', C.woodD, 20) + f.tube(f.d.oval(-20, -78, 42, 42), C.honey, 13) + f.glass(f.d.oval(-20, -78, 36, 36), { opacity: .3 });
const microscope = f => f.shade(0, -3, 74, 8) + f.rect(-68, -24, 136, 22, 10, C.plum) + f.tube('M36-22q34-66-18-112', C.teal, 22) + f.rect(-56, -68, 84, 14, 6, C.silver) + f.at(-12, -128, f.rect(-18, -48, 36, 88, 12, C.teal) + f.rect(-22, -62, 44, 22, 8, C.plum) + f.rect(-10, 38, 20, 18, 5, C.silver), { r: -18 }) + f.oval(36, -92, 14, 14, C.honey);
const rocket = fly => f => f.shade(0, -3, 56, 7) + (fly ? f.glow(0, -28, 60, '#ffc870', .9) + f.path('M-22-48q22 56 22 46q0 10 22-46z', C.orange) + f.path('M-11-48q11 34 11 28q0 6 11-28z', C.gold, 0) + f.oval(-34, -14, 18, 12, C.white) + f.oval(34, -16, 20, 13, C.white) : f.wood(-44, -20, 88, 18, 7, C.woodD)) +
  f.at(0, fly ? -34 : -10, f.path('M-30-50l-26 34v12l30-14zM30-50l26 34v12l-30-14z', C.red) + f.path('M0-176q48 40 32 112q-2 14-6 44h-52q-4-30-6-44q-16-72 32-112z', C.white) + f.path('M0-176q22 18 30 46h-60q8-28 30-46z', C.red) + f.oval(0, -90, 17, 17, C.blue) + f.stitch(f.d.oval(0, -90, 24, 24), C.blue));
const dino = f => f.shade(0, -3, 108, 9) + [[-36, -104], [-8, -116], [22, -106]].map(([x, y]) => f.path(`M${x - 16} ${y + 8}l16-28l16 28z`, C.orange, 1.8)).join('') + f.tube('M-48-60q-44 4-62 40', C.leaf, 26) + f.oval(-6, -68, 62, 46, C.leaf) + [-40, 20].map(x => f.rect(x, -42, 30, 40, 12, C.leaf)).join('') + f.tube('M36-84q28-22 30-52', C.leaf, 30) + f.oval(78, -144, 34, 28, C.leaf) + f.oval(-4, -54, 34, 24, '#c4d6a0') + f.dot(84, -152, 5, C.ink) + f.dot(86, -154, 1.8, '#fff') + f.line('M80-132q12 8 26-2', C.ink, 3) + f.blush(74, -138, 9, 6);
const clock = f => f.oval(0, -74, 74, 74, C.berry) + f.oval(0, -74, 58, 58, C.cream) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => f.dot(+(47 * Math.sin(i * .5236)).toFixed(1), +(-74 - 47 * Math.cos(i * .5236)).toFixed(1), i % 3 ? 3 : 5, C.plum)).join('') + f.line('M0-74v-34M0-74l24 14', C.plum, 7) + f.dot(0, -74, 7, C.honey);
const rosette = f => f.path('M-18-48l-16 46l16-10l12 14l8-44zM18-48l16 46l-16-10l-12 14l-8-44z', C.blue, 1.8) + [...Array(10).keys()].map(i => f.oval(+(30 * Math.cos(i * .628)).toFixed(1), +(-68 + 30 * Math.sin(i * .628)).toFixed(1), 13, 13, C.berry, { edge: 1.4 })).join('') + f.oval(0, -68, 27, 27, C.cream) + f.star(0, -68, 20, C.gold);

const sticker = (id, name, art) => item(`sch_${id}`, name, [id === 'cloud' || id === 'rainbow' ? 144 : 104, id === 'rainbow' ? 76 : id === 'cloud' || id === 'heart' || id === 'fish' ? 90 : 100], art, ['sch_sticker', 'wall', 'decoration'], light({ tap: { sound: 'pop', effect: 'sparkle' } }));
const music = (id, name, size, art, sound, parts = {}) => item(`sch_${id}`, name, size, art, ['music', 'toy'], { wear: 'hand', tap: { sound, effect: 'notes' }, ...parts });
const toy = (id, name, size, art, tags, parts = {}) => item(`sch_${id}`, name, size, art, ['toy', ...tags], { weight: 'light', ...parts });

export default [
  sticker('star', 'Felt star', stick.star), sticker('sun', 'Felt sun', stick.sun), sticker('heart', 'Felt heart', stick.heart), sticker('apple', 'Felt apple', stick.apple), sticker('fish', 'Felt fish', stick.fish),
  sticker('cloud', 'Felt cloud', stick.cloud), sticker('rainbow', 'Felt rainbow', stick.rainbow), sticker('flower', 'Felt flower', stick.flower), sticker('moon', 'Felt moon', stick.moon),

  toy('block', 'Building block', [96, 98], block, [], { surface: [[-40, 40, -96]], tap: { sound: 'wood' } }),
  toy('arch', 'Bridge block', [170, 96], arch, [], { surface: [[-74, 74, -94]], tap: { sound: 'wood' } }),
  toy('roof', 'Roof block', [124, 84], roofBlock, [], { wear: 'hat', tap: { sound: 'wood' } }),
  item('sch_abacus', 'Counting frame', [232, 216], { base: beads(false), on: beads(true) }, ['toy'], { toggle: { on: 'on' }, tap: { sound: 'click' } }),
  item('sch_sorter', 'Shape box', [160, 122], sorter, ['toy', 'container'], { container: { slots: [[-30, -100], [30, -100]], accepts: ['toy', 'sch_sticker'] }, tap: { sound: 'wood' } }),
  item('sch_ruler', 'Ruler', [176, 36], ruler, ['tool'], { wear: 'hand', weight: 'light' }),
  item('sch_pencils', 'Pencil pot', [84, 148], pencils, ['tool', 'container'], { tap: { sound: 'wood', effect: 'sparkle' } }),

  music('triangle', 'Triangle', [160, 142], triangle, 'ting'),
  music('recorder', 'Recorder', [184, 52], recorder, 'whistle'),
  music('cymbals', 'Cymbals', [144, 88], cymbals, 'metal'),
  music('bongos', 'Little drums', [202, 106], bongos, 'drum', { wear: undefined, weight: 'heavy' }),
  music('chimes', 'Rainbow chime bars', [250, 150], chimes, 'xylophone', { wear: undefined }),

  item('sch_owl_bag', 'Owl backpack', [142, 160], owlPack, ['wearable', 'container'], { wear: 'back', container: { slots: [[-24, -110], [26, -112]], accepts: null }, tap: { sound: 'zip' } }),
  item('sch_rocket_bag', 'Rocket backpack', [116, 168], rocketPack, ['wearable', 'container'], { wear: 'back', container: { slots: [[-20, -120], [22, -118]], accepts: null }, tap: { sound: 'zip' } }),
  item('sch_lunchbox', 'Lunch box', [156, 124], { base: lunch(false), open: lunch(true) }, ['container'], { container: { slots: [[-38, -40], [34, -36], [2, -34]], accepts: ['food', 'drink'], opens: true }, wear: 'hand' }, { layers: { front: { open: lunchFront } } }),
  item('sch_sandwich', 'Lunch sandwich', [112, 80], sandwich, ['food'], light({ food: { bites: 3 } })),
  item('sch_carton', 'Juice carton', [66, 134], carton, ['drink'], light({ drink: true })),
  item('sch_grapes', 'Grapes', [78, 98], grapes, ['food', 'fruit'], light({ food: { bites: 3 } })),

  item('sch_book', 'Picture book', [194, 124], pages, ['book', 'paper'], { toggle: { on: 'frog' }, tap: { sound: 'paper' } }),
  item('sch_books', 'Book pile', [126, 90], books, ['book', 'paper'], { surface: [[-56, 42, -88]], tap: { sound: 'paper' } }),
  item('sch_bell', 'School bell', [90, 130], bellArt, ['music', 'tool'], { wear: 'hand', tap: { sound: 'bell', effect: 'notes' } }),
  item('sch_globe', 'Globe', [130, 166], { base: globe(false), on: globe(true) }, ['toy', 'round'], { toggle: { on: 'on' }, tap: { sound: 'whoosh' } }),
  item('sch_sprout', 'Bean jar', [86, 104], { base: jar(false), grown: jar(true) }, ['plant'], { tap: { sound: 'glass' } }, { pad: 160 }),
  item('sch_magnifier', 'Magnifying glass', [138, 122], magnifier, ['tool', 'toy'], { wear: 'hand', weight: 'light', tap: { sound: 'glass', effect: 'sparkle' } }),
  item('sch_microscope', 'Microscope', [136, 196], microscope, ['tool', 'machine'], { tap: { sound: 'click', effect: 'sparkle' } }),
  item('sch_rocket', 'Model rocket', [114, 188], { base: rocket(false), on: rocket(true) }, ['toy', 'vehicle'], { toggle: { on: 'on', light: [0, -40, 140, '#ffc870'] }, tap: { sound: 'whoosh', effect: 'fireworks' } }),
  item('sch_dino', 'Dinosaur', [228, 174], dino, ['toy', 'animal', 'soft'], { tap: { sound: 'boing' } }),
  item('sch_clock', 'Classroom clock', [150, 150], clock, ['wall', 'decoration'], { tap: { sound: 'bell' } }),
  item('sch_rosette', 'Star badge', [88, 100], rosette, ['wearable', 'decoration'], light({ wear: 'neck', tap: { sound: 'chime', effect: 'sparkle' } })),
];
