// A small made-up world, built with the real art tool into tests/fixtures/.site, so the browser tests
// (and any change to the engine) do not depend on the real content.
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { writeWorld } from './world.mjs';

const project = fileURLToPath(new URL('../../', import.meta.url));
const site = fileURLToPath(new URL('./.site/', import.meta.url));
rmSync(`${site}content`, { recursive: true, force: true });
rmSync(`${site}public`, { recursive: true, force: true });
mkdirSync(`${site}content`, { recursive: true });
writeWorld(project, `${site}content`);
execFileSync(process.execPath, [`${project}tools/art.mjs`, '--root', site, '--out', site], { stdio: 'inherit' });
for (const dir of ['js', 'icons']) if (existsSync(`${project}public/${dir}`)) cpSync(`${project}public/${dir}`, `${site}public/${dir}`, { recursive: true });
writeFileSync(`${site}.gitignore`, '*\n');
