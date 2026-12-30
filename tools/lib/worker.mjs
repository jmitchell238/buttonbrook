// Renders one SVG and trims the transparent border.
import { parentPort, workerData } from 'node:worker_threads';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';

sharp.concurrency(1);

parentPort.on('message', async ({ id, svg, scale, trim }) => {
  try {
    const image = new Resvg(svg, { fitTo: { mode: 'zoom', value: scale }, font: { loadSystemFonts: false } }).render();
    const { width, height, pixels } = image;
    let x0 = width, y0 = height, x1 = -1, y1 = -1, opaque = true;
    for (let y = 0, i = 3; y < height; y++) {
      for (let x = 0; x < width; x++, i += 4) {
        const a = pixels[i];
        if (a < 250) opaque = false;
        if (a > 6) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      }
    }
    const empty = x1 < 0;
    const clipped = !empty && (x0 === 0 || y0 === 0 || x1 === width - 1 || y1 === height - 1);
    let box = { x: 0, y: 0, w: width, h: height };
    if (trim && !empty) box = { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
    let png = image.asPng();
    if (trim && !empty) png = await sharp(png).extract({ left: box.x, top: box.y, width: box.w, height: box.h }).png({ compressionLevel: 6 }).toBuffer();
    parentPort.postMessage({ id, png, meta: { ...box, empty, clipped, opaque } });
  } catch (e) {
    parentPort.postMessage({ id, error: e.message });
  }
});
