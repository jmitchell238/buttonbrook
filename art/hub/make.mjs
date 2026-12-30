// The three pictures for the game hub, drawn from the start screen art: node art/hub/make.mjs
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..');
const require = createRequire(path.join(root, 'tools/package.json'));
const { Resvg } = require('@resvg/resvg-js'), sharp = require('sharp');
const load = p => import(pathToFileURL(path.join(root, p)).href);
const { createFelt } = await load('content/lib/felt.mjs');
const { sky, hills, town, front, flowerAt } = await load('content/ui/lib/town.mjs');
const { dog } = await load('content/ui/lib/doll.mjs');
const logo = (await load('content/ui/logo.mjs')).default[0];

/**
 * k is pixels per unit, `drop` pushes the town down (units), the logo is `lw` pixels wide with its box top at `top`,
 * `extra` draws near things in the town's own space.
 */
async function make(file, W, H, { k, drop = 0, lw, top, busy, extra }) {
  const f = createFelt();
  // Drawn on a canvas big enough for the whole town, then cut out: the renderer fails on groups wholly off the canvas.
  const cw = Math.ceil(Math.max(W, 2400 * k)) + 8, ch = Math.ceil(Math.max(H, 1200 * k + drop * k)) + 8;
  const left = Math.floor((cw - W) / 2), up = ch - H, ls = lw / 884;
  // a low setting sun with no face, so nothing in front of it matters
  const scene = `<g transform="translate(${left + W / 2} ${ch + drop * k}) scale(${k})">${sky(f, { sun: [150, -560], face: false, busy })}${hills(f)}${town(f, { half: W / 2 / k })}${front(f, { pup: false })}${extra ? extra(f) : ''}</g>`;
  // the logo's banner and yarn span y -310..-18 and x -442..442 of its own space
  const mark = `<g transform="translate(${left + W / 2} ${up + top + 310 * ls}) scale(${ls})">${logo.art(f)}</g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${cw}" height="${ch}" viewBox="0 0 ${cw} ${ch}"><defs>${f.defs()}</defs>` +
    `<rect width="${cw}" height="${ch}" fill="#6f9fd6"/>${scene}${mark}</svg>`;
  const png = new Resvg(svg, { font: { loadSystemFonts: false } }).render().asPng();
  await sharp(png).extract({ left, top: up, width: W, height: H }).flatten({ background: '#6f9fd6' }).jpeg({ quality: 90, mozjpeg: true }).toFile(path.join(here, file));
  console.log('art/hub/' + file);
}

const near = (spread, size) => f => f.shade(-spread, -52, 110 * size, 14) + `<g transform="translate(${-spread} -50) scale(${-size} ${size})">${dog(f, 0, 0, 1)}</g>` +
  flowerAt(f, spread, -40, 150, '#e8ae4a', 1.1) + flowerAt(f, spread + 66, -30, 100, '#c8506b', .9) + flowerAt(f, spread - 58, -26, 72, '#fbf1de', .8);

await make('cover.jpg', 900, 1200, { k: 1.3, drop: 10, lw: 812, top: 70, busy: false, extra: near(232, 1) });
await make('featured-desktop.jpg', 1920, 1080, { k: 1, lw: 920, top: 56, extra: near(440, 1.2) });
await make('featured-mobile.jpg', 1200, 900, { k: .85, lw: 760, top: 40, busy: false, extra: near(420, 1.2) });
