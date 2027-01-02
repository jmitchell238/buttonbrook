import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { inlineCss } from './inline-css.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
// The browser tests build the same game over a small made-up world (tests/fixtures).
const fixture = process.env.BB_FIXTURE === '1';
const site = fixture ? resolve(here, 'tests/fixtures/.site') : here;
const publicDir = resolve(site, 'public');

// One version for the whole game, in the same place and form as the other arcade games: public/js/config.js.
const version = /GAME_VERSION\s*=\s*'([^']+)'/.exec(readFileSync(resolve(here, 'public/js/config.js'), 'utf-8'))?.[1] ?? '0.0.000';

function artHashes(): Record<string, string> {
  const root = resolve(publicDir, 'art');
  const out: Record<string, string> = {};
  if (!existsSync(root)) return out;
  for (const file of readdirSync(root, { recursive: true }).map(String)) {
    if (!/\.(webp|png|json)$/.test(file)) continue;
    out[file.replace(/\\/g, '/')] = createHash('sha1').update(readFileSync(resolve(root, file))).digest('hex').slice(0, 8);
  }
  return out;
}

export default defineConfig({
  base: '/buttonbrook/',
  publicDir,
  define: { __APP_VERSION__: JSON.stringify(version), __ART_HASHES__: JSON.stringify(artHashes()) },
  resolve: { alias: { '#index': resolve(site, 'src/generated/index.json') } },
  // First-generation iPad Pro tops out at iPadOS 16.
  build: { target: ['es2020', 'safari16'], outDir: fixture ? 'dist-fixture' : 'dist', emptyOutDir: true, chunkSizeWarningLimit: 2000 },
  server: { headers: { 'Cache-Control': 'no-store' } },
  plugins: [
    {
      name: 'styles-in-the-page',
      transformIndexHtml: {
        order: 'post',
        handler: (html, { bundle }) => {
          // No bundle while developing: the styles arrive with the script there.
          if (!bundle) return html;
          const styles: Record<string, string> = {};
          for (const file of Object.values(bundle)) if (file.type === 'asset' && file.fileName.endsWith('.css')) styles[file.fileName] = String(file.source);
          return inlineCss(html, styles);
        },
      },
    },
    VitePWA({
      // 'prompt': src/platform/update.ts switches a new version on only as the game is opened.
      registerType: 'prompt',
      includeAssets: ['icons/apple-touch-icon-180.png'],
      manifest: {
        name: 'Buttonbrook',
        short_name: 'Buttonbrook',
        description: 'A felt town of dolls and things to play with.',
        id: '/buttonbrook/',
        start_url: '/buttonbrook/',
        scope: '/buttonbrook/',
        display: 'fullscreen',
        display_override: ['fullscreen', 'standalone'],
        orientation: 'any',
        background_color: '#f6e3c5',
        theme_color: '#f6e3c5',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Only names starting with buttonbrook- are ours; the other arcade games share this address.
        cacheId: 'buttonbrook',
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        // Songs are fetched later into their own cache (src/platform/jukebox.ts), not at install.
        // The code and sound effects are kept at install. Pictures are kept as they arrive, so one failed picture fails nothing else.
        globPatterns: ['**/*.{js,css,html,webmanifest}', 'icons/*.png', 'audio/sfx/*.mp3'],
        globIgnores: ['art/**', 'audio/music/**'],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        dontCacheBustURLsMatching: /-[A-Za-z0-9_-]{8}\.(?:js|css)$/,
        navigateFallbackDenylist: [/\/art\//],
        ignoreURLParametersMatching: [/^from$/, /^perf$/, /^test$/],
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/buttonbrook/art/'),
            handler: 'CacheFirst',
            options: { cacheName: 'buttonbrook-art', expiration: { maxEntries: 1200 }, cacheableResponse: { statuses: [200] } },
          },
        ],
      },
    }),
  ],
});
