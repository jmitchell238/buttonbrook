// Home-screen icons: a felt button with four holes. Uses the art tools' sharp.
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const sharp = createRequire(new URL('../../tools/package.json', import.meta.url))('sharp');
const out = fileURLToPath(new URL('../../public/icons/', import.meta.url));
mkdirSync(out, { recursive: true });

const button = (scale) => `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
<rect width="512" height="512" fill="#f6e3c5"/>
<g transform="translate(256 256) scale(${scale})">
<circle r="210" fill="#c8506b" stroke="#8f3450" stroke-width="12"/>
<circle r="166" fill="#d5637c" stroke="#8f3450" stroke-width="6"/>
<circle r="188" fill="none" stroke="#fbf1de" stroke-width="10" stroke-dasharray="30 22" stroke-linecap="round"/>
<g fill="#5b3a52"><circle cx="-52" cy="-52" r="30"/><circle cx="52" cy="-52" r="30"/><circle cx="-52" cy="52" r="30"/><circle cx="52" cy="52" r="30"/></g>
<path d="M-52-52L52 52M52-52L-52 52" stroke="#e8ae4a" stroke-width="20" stroke-linecap="round"/>
</g></svg>`;

for (const [name, size, scale] of [['icon-192', 192, 1.1], ['icon-512', 512, 1.1], ['maskable-512', 512, 0.85], ['apple-touch-icon-180', 180, 1.02]])
  await sharp(Buffer.from(button(scale))).resize(size, size).png().toFile(`${out}${name}.png`);
console.log('icons written');
