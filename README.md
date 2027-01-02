# Buttonbrook

A felt-and-yarn dollhouse town for children. Go anywhere, pick up anything, make up the story.

**Play:** https://jmitchell238.github.io/buttonbrook/

Free, with no ads, purchases, accounts or data collection. Everything a child makes stays on their own device. It works offline after the first visit. The packs in the store are free gifts.

## Work on it

```bash
npm install
npm run setup          # art tools, once
npm run dev            # play while you work
npm run art            # draw the pictures after changing content/
npm test               # quick tests
npm run test:browser   # tests in a real browser
```

Before a release: raise the version in `public/js/config.js`, run `npm run lock`, then all tests.

- Add things, places and packs: `docs/ADDING_CONTENT.md`. No engine changes needed.
- How it should look: `docs/ART_GUIDE.md`
- How it works: `docs/BUILD_SPEC.md`

All pictures and names are original.

## Music and sounds

The speaker button (start screen and every place) has separate Music and Sounds switches and the Credits. Songs (`public/audio/music`, listed in `src/platform/songs.ts`) are fetched after the first tap into their own cache, `buttonbrook-music-v1`, and are not part of the install. Sound effects (`public/audio/sfx`, table in `src/audio/clips.json`) are; the synth recipes stand in if one is missing. Outdoor places have birds, crickets at night and the brook (`src/platform/ambience.ts`). The music is by Kevin MacLeod under CC BY 4.0, not covered by anything else said here: see [CREDITS.md](CREDITS.md).
