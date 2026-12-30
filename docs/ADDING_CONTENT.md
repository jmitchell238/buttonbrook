# Adding content, from idea to released pack

New scenes, items, clothes, rules and packs are files under `content/` only. Nothing in `src/` changes, and no list
anywhere needs editing. How to draw is in `ART_GUIDE.md`.

## 1. Start

```
npm run new -- pack halloween                 a set, a scene (halloween_room) and the pack
npm run new -- scene library                  a scene and its own set
npm run new -- scene attic home               a scene using the set "home"
npm run new -- set library                    a set
npm run new -- item library reading_lamp      one item, in items_reading_lamp.mjs
```

Every starter passes all checks, so build after each change.

## 2. Make it

- Items: `content/sets/<set>/items*.mjs`. Clothes and people: `content/sets/<set>/dolls.mjs`.
- Scenes: `content/scenes/<id>.mjs`. Rules: `content/rules/<set>.mjs`. Pack: `content/packs/<id>.mjs`
  (`id, name, season?, cover, sets, scenes, dolls`).
- A new part or cooking style is a file in `src/sim/registry/` (engine work); the checks pick it up by name.

Behaviour that items and rules can ask for (full list in `content/lib/vocab.mjs` and `BUILD_SPEC.md`):

| want | write |
|---|---|
| clothes that go straight on a doll | `parts.dress: { kind: 'outfit', piece: '<piece id>', color: 2 }` |
| tap to flip through pictures | `parts.cycle: ['base', 'two', 'three']` |
| a rug | `parts.flat: true` |
| stickers that stay on a wall | scene `board: [[x1, y1, x2, y2]]` |
| balloons, swings, rockers | `parts.bob: true`, `parts.swing: true`, `parts.rock: true` |
| a rule that depends on a picture state | `when.itemState: 'full'`, `when.onState: 'base'` |
| everyone cheers | `{ react: 'wow', all: true }` |
| two things become one | `{ make: id }, { consume: 'item' }, { consume: 'on' }` |
| limit what a rule can pile up | `{ make: id, max: 2 }` (3 if not said) |
| gentle things that silly rules leave alone | tag `quiet` |
| where a doll starts | scene `dolls: [{ id: 'wren', x: 900, y: 1060 }]` |

## 3. Build and look

```
npm run art -- --set halloween       render, pack and check one set (several people can do this at once)
npm run contact -- --set halloween   art/contact/halloween-light.png and -dark.png
npm run contact -- --scene halloween_room
npm run contact -- --dolls
npm run art                          everything
```

Errors name the file and the id. The build writes `public/art/` (sheets, backdrops, `data/<set>.json`,
`data/scene-<id>.json`, `data/pack-<id>.json`) and `src/generated/index.json`. All of it is committed.

## 4. Ids are permanent

Saves refer to ids. While drafting, rename freely. At release `npm run lock` records every id in
`content/ids.lock.json`; after that an id is never renamed or reused. To replace one, remove it and add to
`content/retired.json`, naming what takes its place:

```json
{ "item": { "old_lamp": "reading_lamp" } }
```

The build fails if a released id goes missing without that line.

## 5. Release checklist

- [ ] `npm run art` finishes with no errors and no size warnings you have not looked at
- [ ] Contact sheets checked: light, dark, every state, scenes at day, dusk and night, new clothes on all three sizes
- [ ] Original art and names; nothing scary, rude, alcoholic or for sale; no reading needed
- [ ] A pack has its cover, its scenes, and 100 to 150 distinct items (recolours count once)
- [ ] Every new scene opens with things placed, and its items can all be taken from the drawer
- [ ] New things join old rules through tags; rules tried in the game
- [ ] `npm test` passes; the game was played: get the pack, play, save, remove it, get it again
- [ ] Version bumped, `npm run lock`, then commit `content/`, `public/art/` and `src/generated/`
