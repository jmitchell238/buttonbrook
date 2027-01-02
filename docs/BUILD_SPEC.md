# Buttonbrook build spec

This is the contract every agent builds to. It overrides the older design documents in this folder where they differ.
Owner's decisions (29 December 2026): build the real game now, start with 10 scenes, a store with packs, Christmas and
New Year's packs of 100 to 150 items each, a good-looking start screen, and a listing in the Arcade Hub.

## Always true

- Original art, names, characters and layouts. Never imitate, name or look at another game.
- For ages 5 to 7. No reading needed to play. No timers, scores, failure, streaks, daily gifts or scary things.
- **Free.** The store never asks for money, coins, ads or an account. Every pack shows "Get", never a price.
  The store is reached by choice: no badges, pop-ups, countdowns or characters asking a child to get packs.
- The town map shows only places the player has. It never shows locked ones.
- Family-friendly: no alcohol, potty jokes, or real children's names. New Year's drinks are juice and cocoa.
- Nothing leaves the device. No outside requests.
- Works on a 2015 iPad Pro 12.9 (Safari 16.7), iPhones in portrait, and desktop browsers.

## Stack

TypeScript (strict), Vite, Phaser 4.3.0 pinned, vite-plugin-pwa, Vitest. Base path `/buttonbrook/`.
`src/sim` never imports Phaser, the DOM or `src/view`; a test enforces it.
Good code to reuse, read-only: `../antling-hollow` (hub link, retry, styles in the page, loading screen, deploy workflow,
`public/js/config.js` version) and `../leafguard` (Phaser setup, audio unlock).

## World

- Units: a scene is 1200 tall and 2000 to 2800 wide. The floor band runs from y 880 to 1160. A grown-up doll is about 400
  tall, a child about 310. Small objects are 60 to 140.
- An object's position is the bottom centre of its picture.
- Art is drawn at 1 unit = 1 SVG unit and rendered at 1.5 pixels per unit.

## Engine additions asked for by content (29 December 2026)

- **Effects stop by themselves** (29 December 2026). Steam: only from something cooking, or food or a drink just off the
  heat or hot, for 6 s; never dolls, toys, cloth, cookies or furniture. Drips 2 s, only after real water; never food in a
  hand. `emits` passes on only while on and shows no particles; furniture reaches only what is in or on it, and a thing that can be picked up also what it touches. Qualities wear off in
  15 s unless the step says `stays: true`; `wet` and `warm` are cleared on load. A source puts what it gives in clear
  view. A tap on food in a doll's hand, or on the doll, is a bite.
- **Stepping pictures:** `cycle: ['base', 'a', ...]` shows the next art state on each tap.
- **Rugs:** `flat: true` is drawn under everything that stands on the floor.
- **Wall boards:** a scene's `board: [[x1, y1, x2, y2]]` keeps `wall` and `hanging` things where they are let go there.
- **Screen art sheets:** a `content/ui` entry with `sheet: 'start'` or `'store'` is packed apart and held only on that
  screen.
- **Opening view:** a place first opens with its first doll a third in from the left, then keeps the view you left until
  the town is closed.
- **Dressing up:** `dress: {kind, piece, color?}` on an item (`kind` is outfit, shoes, hat or extra). Dropped anywhere
  on a doll the piece goes on. What comes off appears beside them as the item with that `dress`, if one is loaded;
  otherwise it is just off, and still at the sewing table. `color` is an outfit color number and recolors outfits only
  (a doll has one clothes color). Undo restores both. A piece that is not loaded is held in the hand like anything else.
- **Rules and containers:** a drop rule that leaves the dropped thing as it was does not stop it going into the
  container, seat or surface.
- **Lit things** (`toggle` with a `light`, switched on) get a quarter of the night tint.
- **Art states in rules.** `when.itemState` / `when.onState` require the thing to show that art state (`base`, `open`,
  the toggle state, or any other it has). `{state:'item'|'on', to}` changes it; `to:'base'` clears it.
- **Every doll:** `{react: face, all: true}`.
- **Make limit:** `{make: id, max: n}`, 3 if not said, counted in the place. When full, the other steps still happen and
  there is a sparkle. A make that turns one thing into another is not limited.
- **Two into one:** `make` with `{consume:'item'}` and `{consume:'on'}` uses up both; the new thing is where the target was.
- **Moving parts:** `bob: true`, `swing: true` (turns from its top), `rock: true` (turns from its base). `swing` and
  `rock` move only while a doll sits there, and carry it. All stop a few seconds after the last touch, and never move
  with reduced motion. A new one is a file in `src/view/motions/` plus one in `src/sim/registry/parts/`.
- **Big catchers:** furniture at least 250 wide with `seat` or `container` catches what is dropped anywhere on it.
- **Container places:** the free place nearest the drop is used.
- **`quiet` tag:** a rule acts on a quiet thing only if it names it by `id`, or it comes from the thing's own set and is
  gentle (no `make`, no giggle, no confetti, party, fireworks, crumbs, drips or bubbles, no messy or soapy). Bubble and
  mess makers leave quiet things alone.
- **Doll start places:** a scene's `dolls` entry may be `{id, x, y}`. Otherwise x = 420 + 260 n, y = 1050 or 1110.

## Content files (plain data, one folder per set)

```
content/lib/felt.mjs                shared drawing helpers and palette (art lead owns this)
content/sets/<set>/items.mjs        export default [ item, ... ]
content/scenes/<scene>.mjs          export default scene
content/packs/<pack>.mjs            export default pack
content/dolls/*.mjs                 doll pieces: hair, faces, outfits, hats, extras
content/rules/*.mjs                 export default [ rule, ... ]
```

### Item

```js
{ id: 'teapot',                      // unique in the whole game, lowercase with underscores
  name: 'Teapot',                    // for screen readers and tests
  size: [120, 104],                  // width, height
  art: { base: f => `...svg...`, open: f => `...` },  // f = felt helpers; origin at bottom centre, y goes up as negative
  layers: { front: f => `...` },     // optional piece drawn in front of contents or a seated doll
  tags: ['kitchen','pourable'],
  parts: { } }                       // see below
```

`parts` (all optional): `fixed:true` (furniture that can't be carried), `surface:[[x1,x2,y],...]`,
`container:{slots:[[x,y],...],accepts:[tags]|null,opens:true|false,hidden:true|false}`, `seat:[{x,y,pose:'sit'|'lie'}]`,
`wear:'hat'|'face'|'neck'|'back'|'hand'`, `toggle:{on:'art state',light:[x,y,radius,color]}`, `cook:'fry'|'bake'|'mix'|'boil'`,
`source:{gives:itemId|quality,max:n}`, `food:{bites:1..3}`, `drink:true`, `emits:quality`, `bounce:true`,
`tap:{sound:id,effect:id,anim:id}`, `weight:'light'|'heavy'`. All coordinates are relative to bottom centre.

### Rule

```js
{ id:'jam_toast', when:{do:'drop'|'tap'|'cook'|'near', item:{id|tag|quality}, on:{id|tag|quality|doll:true}},
  then:[ {make:id}|{set:'item'|'on',quality,to}|{state:'item'|'on',to}|{consume:'item'|'on'}|{react:face}|{sound:id}|{effect:id} ],
  priority:0 }
```

The most specific rule wins (id, then tag, then quality), then priority. A container or rule aimed at directly beats a
nearby doll. At most 8 rules follow one action. Nothing matching still gives a wobble and a sound.

### Scene

```js
{ id:'kitchen', name:'Cottage kitchen', width:2400, sets:['home'], theme:'day',
  backdrop:(f,time)=>`...svg, everything that never moves...`,   // time: 'day'|'dusk'|'night'
  patch:f=>`...220x220 picture for the town map...`,
  place:[ {item:'fridge',x:240,y:864,has:['milk','egg']}, ... ],
  dolls:['marlo'], lights:[[x,y,radius,color]], ambient:'indoor'|'garden'|'brook'|'snow'|'party' }
```

### Pack

```js
{ id:'christmas', name:'Christmas', cover:f=>`...600x400...`, sets:['christmas'], scenes:[...], dolls:{hats:[],outfits:[],...} }
```

## Build steps

`npm run art` renders every picture with the felt helpers to PNG (resvg), packs sheets of at most 2048 x 2048 per set,
writes WebP and JSON to `public/art/`, and rejects: missing art, duplicate ids, unknown ids in scenes, rules or packs,
blank or clipped pictures, unknown tags or parts, or a set over 4 sheets. `npm run contact` writes contact sheets to
`art/contact/` for a person to look at.

## Behaviour

- Drag with up to four fingers. Things follow with light easing, tilt with travel, cast a shadow on the ground.
- Landing order: a rule or container aimed at directly, doll (head, face, hand), seat, surface, floor. A near miss of
  60 units still lands. Touch areas are at least 100 units.
- Every object is in exactly one place: scene, slot, doll, seat, basket or mending box. Nothing can be lost or destroyed.
  Eaten or used-up things return to where they started.
- Basket of 8, always on screen, carries dolls and things between scenes.
- Undo bird (20 steps). Holding it one second puts this scene back as it began, after a picture-only yes or no.
- Day, dusk, night in every scene.
- Sewing table: a full-screen doll maker opened by dropping a doll on a sewing table or from the map. Up to 24 dolls.
- Item drawer: every scene has a drawer button that slides up a shelf of every item from the sets the player has,
  grouped by pictures, so a child can take out as many as they like (limit 150 loose things per scene).
- Saves: IndexedDB `buttonbrook`, three save places, two alternating copies with a checksum, versioned with upgrades.
  A read failure never overwrites a save. Grown-ups can export and import a file.

## Screens

1. **Loading**: inside index.html, with Try again on failure or after 12 seconds. Styles are built into the page.
2. **Start**: a rich illustrated scene of the town at golden hour with gentle motion, a stitched logo, three save places
   shown as dolls' portraits, sound, home to the hub (`?from=hub`), and a press-and-hold gear for grown-ups.
3. **Town map**: a quilt, one patch per place, scrolls if needed. Store and sewing table buttons.
4. **Store**: packs on shelves as wrapped boxes. Tap to see the cover, scenes and a scroll of everything inside.
   Get, then an unwrapping moment, then "go there". Got packs show a ribbon and can be put away and got again without
   losing anything.
5. **Scene**: play.

## Budgets

60 frames a second on the old iPad (target), 80 draw calls, 128 MB of textures at once, sheets unloaded when leaving a
scene, 8 MB before first play, 2.5 MB per scene after. Draw at 2048 x 1536 at most and drop to 1366 x 1024 when slow.
`?perf` shows frame time, objects, texture memory and sheet count.

## Scenes

Base: kitchen, bedroom, bathroom, garden, bakery, dress_shop, school, clinic (mends animals and toys), brook_park, market.
Christmas: christmas_parlor, snowy_square. New Year's: party_hall, rooftop.
Base sets: home, outdoors, bakery, shop, school, clinic, market. Packs: christmas, new_year.
Each pack has 100 to 150 distinct items. Recolors of one picture count once.

## Who owns what

| Area | Folder |
|---|---|
| Engine | `src/`, `index.html`, config files, `tests/` except content tests |
| Art lead | `content/lib/`, `content/dolls/`, `tools/` |
| Content agents | only their own `content/sets/<set>/`, `content/scenes/`, `content/packs/`, `content/rules/<set>.mjs` |

Change this file only through the lead. No agent commits, pushes or starts other agents.

## What the art tools hand to the engine

- `public/art/<set>-<n>.webp` with Phaser JSON-hash `public/art/<set>-<n>.json`; dolls are the set `dolls`, screen art is `ui`.
- `public/art/scene-<id>-<time>-<n>.webp`: backdrops cut in tiles at most 1536 wide.
- `src/generated/content.json`: all items, rules, scenes, packs and doll pieces without their drawing functions, each
  picture's frame name, size in units and trim, and which sheets each set needs.
- Frame names: `item/<id>/<state>`, `item/<id>/<state>/front`, `doll/<piece>/<id>/<layer>`, `patch/<scene>`,
  `cover/<pack>`, `ui/<name>`.
- `src/generated/` and `public/art/` are committed, so the game builds without the art tools.

## Dolls

- Doll space is 260 wide and 440 tall, origin at the feet, bottom centre. One body for everyone, scaled by `size`
  (little 0.6, child 0.78, grown-up 1). Animal heads and Fig the sock dog are extra pieces.
- Pieces and joints: `body` (0,-120), `head` pivot (0,-215), `armL` pivot (-52,-200), `armR` pivot (52,-200),
  `legL` pivot (-30,-60), `legR` pivot (30,-60), hand at the end of each arm, `hat` seat (0,-370), `eyes` (0,-300).
- Pieces: skin (body, head, arm, leg), `hair/<id>` (back, front), `face/<id>` (eyes open, eyes closed, mouth),
  `outfit/<id>` (torso, sleeve, leg, and a detail layer that is never tinted), `shoes/<id>`, `hat/<id>`, `extra/<id>`.
- Anything that takes a color is drawn in near-white with its shading, and tinted by the game.
- Poses are data in the engine: stand, sit, lie, hold, eat, dance, carried.

## Built to keep growing

New scenes, items, clothes, dolls, rules and packs are added for years without changing engine code.

1. **Content only.** A new pack is new files under `content/` plus `npm run art`. The engine finds packs, scenes and sets
   by reading the generated index. No lists of pack, scene, set or item names anywhere in `src/`; a test searches for them.
2. **Starter command.** `npm run new -- pack halloween`, `-- scene library`, `-- set library`, `-- item library reading_lamp`
   create working starter files that pass every check at once.
3. **Pay for what you have.** Each set has its own sheets and its own data file. The first load holds only a small index
   of what exists. A pack downloads when it is got and works offline after that. Having 30 packs must not slow the start
   or use more memory while playing.
4. **Saves outlive updates.** Ids are permanent: never renamed, never reused. `content/ids.lock.json` records every id that
   has been released, and the build fails if one disappears without an entry in `content/retired.json` naming what replaces
   it. Things from a pack that isn't loaded are kept safely in the save and come back with it.
5. **Packs mix.** Every item works in every scene. Rules match tags first, so new items join old rules without edits. A
   rule may name items from two packs, and is ignored when one is missing.
6. **Screens stretch.** Map, store, item drawer and sewing table scroll and stay fast with 50 scenes, 30 packs and 3,000
   items. Season labels only help sort the store. Nothing is ever taken away or offered for a limited time.
7. **New abilities are plug-ins.** A new kind of `part`, effect, sound, pose or cooking style is one file in a registry
   folder, picked up by itself, with its own test.
8. **Versioned.** The content format has a version number. Older content still loads.
9. **Proof.** Tests build a made-up third pack (1 scene, 5 items, 1 outfit, 1 rule) with no change in `src/`, get it, play
   with it, save, remove it, load, add it again, and find everything where it was. Another builds a 3,000-item index and
   checks start time and memory.
10. **Guide.** `docs/ADDING_CONTENT.md` takes a person or an agent from an idea to a released pack, with a checklist.
