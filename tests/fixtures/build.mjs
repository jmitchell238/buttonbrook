// Builds the game over the made-up world, into dist-fixture/.
import { execSync } from 'node:child_process';
execSync('npx vite build', { stdio: 'inherit', env: { ...process.env, BB_FIXTURE: '1' } });
