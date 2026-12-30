/** Read a built site's content, all of it, the way the game would piece by piece. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { addData, emptyContent } from '../../src/sim/content';

export function loadSite(site: string) {
  const read = (p: string) => JSON.parse(readFileSync(join(site, p), 'utf8'));
  const index = read('src/generated/index.json');
  const out = emptyContent();
  addData(out.content, out.art, index);
  for (const set of index.sets) addData(out.content, out.art, read(`public/art/${set.data}`), set.id);
  for (const entry of [...index.scenes, ...index.packs]) addData(out.content, out.art, read(`public/art/${entry.data}`));
  return out;
}
