import { defineConfig } from '@playwright/test';

// Runs over dist-fixture (npm run build:fixture), the same game with a small made-up world.
export default defineConfig({
  testDir: 'tests/browser',
  timeout: 90_000,
  expect: { timeout: 15_000 },
  workers: 2,
  use: {
    baseURL: 'http://localhost:4318/buttonbrook/',
    viewport: { width: 1366, height: 1024 },
    hasTouch: true,
    launchOptions: { args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] },
  },
  webServer: { command: 'npx vite preview --port 4318 --strictPort --bypass-lock', url: 'http://localhost:4318/buttonbrook/', env: { BB_FIXTURE: '1' }, reuseExistingServer: false },
});
