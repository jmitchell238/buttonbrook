// Builds the game over the made-up world, into dist-fixture/.
import { execSync } from 'node:child_process';
import { cpSync } from 'node:fs';
// The made-up world has its own pictures; the music and sound effects are the game's.
cpSync(new URL('../../public/audio', import.meta.url), new URL('./.site/public/audio', import.meta.url), { recursive: true });
execSync('npx vite build', { stdio: 'inherit', env: { ...process.env, BB_FIXTURE: '1' } });
