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

## Drawn by the engine (nothing needed)

Basket slots, wrapped store boxes (their lids show `cover/<pack>`), particles, shadows, lamp glows, loading spool.
