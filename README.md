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

All pictures, names and sounds are original.
