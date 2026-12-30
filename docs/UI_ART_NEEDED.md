# Screen art the engine looks for

Put these in `content/ui/*.mjs` (any file name), then `npm run art`. Each entry is
`{ name, size: [w, h], art: f => '<svg parts>' }`, origin at the bottom centre like an item. The engine uses a picture
as soon as `ui/<name>` exists; until then it draws a plain stand-in. No words in any of them except the logo.

## Buttons

All 100 x 100. The engine already draws the round cream button and its plum border, so draw only the picture, filling
most of the square. They must be told apart by shape, not color alone.

| name | what it shows |
|---|---|
| map | a folded quilt map (town map) |
| back | an arrow pointing left (back to the start screen) |
| home | a little house with an arcade feel (back to the Arcade Hub) |
| drawer | a chest with a drawer pulled out (the item shelf) |
| undo | a small bird with a curved arrow (tap: undo; hold: put the place back) |
| day | a sun |
| dusk | a half sun setting |
| night | a moon and stars |
| hand | an open felt hand (tap to pick up, tap to put down) |
| sound_on | a horn or speaker with sound waves |
| sound_off | the same, crossed out |
| store | a wrapped present (the store) |
| sew | needle and thread (the sewing table) |
| gear | a button-like cog (grown-ups, press and hold) |
| check | a big tick (yes, done, got it) |
| cross | a big cross (no, close, none) |
| plus | a plus (get a pack, another new doll, empty save place) |
| mix | a pinwheel (surprise me) |
| basket | a woven basket (send the doll to the basket) |
| go | an arrow pointing right (go there) |
| putaway | a box with an arrow going in (put this pack away) |
| ribbon | an award rosette (a pack the player has) |
| broken | a patched, sorry face (a damaged save place) |
| person | a plain doll shape (a save place with no doll) |

## Start screen

| name | size | what it shows |
|---|---|---|
| logo | 900 x 320 | "Buttonbrook" stitched in felt letters drawn as paths; a button or two |
| start_sky | 2400 x 1200 | golden hour sky, sun and clouds; fully opaque, fills the whole rectangle |
| start_hills | 2400 x 700 | far hills and trees; transparent above |
| start_town | 2400 x 620 | the town: cottages, lit windows, the brook and a bridge |
| start_front | 2400 x 320 | near bushes, flowers, a fence; the middle stays low so the save places read clearly |

The four layers share one picture space, 2400 wide and 1200 tall with the origin at its bottom centre: draw each where
it sits in that space. The nearer layers drift a little for parallax. A phone held upright shows only the middle third,
so keep the best things near the middle and let nothing important sit within 100 units of the sides.
The three save places cover the bottom quarter of the middle; the logo covers the top third.

## Toy shop (the store screen)

Built, in `content/ui/store.mjs` (art in `content/ui/lib/shop.mjs`). Mockups: `art/contact/store-<size>-<2|7>packs.png`,
`store-get.png`, `store-open.png`. They replace the drawn band, bow and lid that `store.ts` and `style.css` make now.
All sizes are in art units. A frame's `x, y, w, h` in `ui.json` is its box relative to the picture's origin (bottom centre).

**Place pictures by those boxes.** `app.art.picture()` trims a picture and centres it in a square, so it will not line up
layers. Use Phaser images with the origin set from the box (as `start.ts` does), or DOM canvases sized from the box.

| name | size | what it is |
|---|---|---|
| store_wall | 2400 x 1200 | wall, striped awning along the top, fairy lights, two windows, a toy shelf; opaque |
| store_shelf | 1200 x 90 | one shelf; draw once under each row of boxes |
| store_counter | 600 x 280 | counter with bell and wrapping paper; its top surface is 190 above the origin |
| store_keeper | 320 x 400 | hedgehog shopkeeper, waving, from the counter top up; bob it by a few pixels |
| gift_box, gift_box_ribbon | 400 x 460 | closed box without lid; then frame and ribbon |
| gift_lid, gift_lid_ribbon | 400 x 460 | lid; then its band and bow |
| gift_open, gift_open_ribbon | 400 x 460 | open box; then tissue, stars, confetti, frame and ribbon |
| get | 100 x 100 | button picture: a present bursting open (use instead of `plus` for Get) |

### A box
All six gift pictures share one origin, so draw them at the same point and scale. Order:
`gift_box` (tinted), `cover/<pack>`, `gift_box_ribbon`, `gift_lid` (tinted), `gift_lid_ribbon`.
Only `gift_box`, `gift_lid` and `gift_open` are near white and take a tint; never tint the `_ribbon` ones or the cover.
The picture window is x -150..150, y -256..-56 (300 x 200, the cover's 3:2). Nothing is drawn over it.
Suggested tints by position: `#e25a79 #7ebdd0 #8fb066 #9b7ebd #ffc454 #ff8954`. A got pack keeps its box and gets the
`ribbon` picture at its lower right corner.
Unwrapping: the lid and its ribbon fly up, then swap `gift_box*` for `gift_open*`.

### Layout (W x H in CSS pixels; `btn` as in style.css)
- Wall: `k = max(W/2400, H/1200)`, centred, **hung from the top** (origin at x = W/2, y = 1200k), so the awning always shows.
- Shelves scroll between `top = max(btn + 16, 150k)` and the bottom of the shelf area, and are clipped there.
- Landscape (W >= H): the keeper has a column at the right, `cw = clamp(0.24W, 180, 340)`. The shelf area is the rest
  (`areaW = W - cw - 16`, `areaH = H - top`). Counter: centred at `x = W - cw/2 - 4`, origin y = H, scale `1.04cw/600`.
  Keeper: same x, origin y = H - 190 x counterScale + 4, scale `min(0.82cw/320, 0.6(H - top)/400)`.
- Portrait: counter scale `W/600`, centred, with its surface `clamp(0.11H, 70, 140)` above the bottom (the rest hangs off
  screen). Keeper at x = 0.73W, origin on the surface + 4, scale `clamp(0.19H/400, 0.2, 0.5)`. Draw keeper, then counter.
  `areaW = W - 12`, `areaH = surface - 344 x keeperScale - top`.
- Cells: `want = clamp(areaH x (portrait ? 0.42 : 0.6), 140, 300)`, `cols = max(2, floor(areaW / want))`,
  `cell = min(areaW / cols, 1.25 want)`, centred. Box width `min(0.9 cell, 0.72 areaH)`; box scale = width / 400.
- Shelf: scale `areaW/1200`, centred on the shelf area. Boxes' origin sits 74 shelf units above the shelf's origin.
- Row height: `450 x boxScale + 74 x shelfScale + 10`. Draw enough shelves to fill the area even with two packs.
- The whole box is the tap target. The map button stays top left, over the awning.

No words, prices, coins, counters or "new" badges anywhere in the shop.

## Drawn by the engine (nothing needed)

Basket slots, particles, shadows, lamp glows, loading spool.
