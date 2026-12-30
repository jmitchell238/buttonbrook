# Art guide

The look is the approved sample: soft felt lit from the upper left, a tonal outline that turns light at the top left,
fine running stitches, no black lines, friendly faces, no button eyes. All art is original and suits ages 5 to 7:
nothing scary, rude or alcoholic, no real brands or children's names, no text in pictures (draw shapes).

## Helpers (`content/lib/felt.mjs`)

Every art function gets `f` and returns an SVG string; join pieces with `+`. Units are world units, `y` goes up as
negative, colours are hex. `f.PAL` has the palette (cream, berry, moss, blue, honey, plum, wood ...).

| Call | Draws |
|---|---|
| `f.rect(x,y,w,h,r,c,st)` `f.oval(cx,cy,rx,ry,c,st)` | felt shape; `1` as `st` stitches it |
| `f.path(d,c,edgeWidth)` | any felt shape; `0` for no outline |
| `f.tube(d,c,w)` `f.line(d,c,w,attrs)` `f.stitch(d,c)` | fat strip, plain stroke, stitches |
| `f.dot` `f.button` `f.heart` `f.star` | small things |
| `f.shade(cx,cy,rx,ry)` | contact shadow (put it first) |
| `f.yarn` `f.lobe` `f.knit` `f.wood` `f.glass` `f.metal` `f.paper` `f.snow` `f.flake` `f.glow` | materials |
| `f.dots` `f.stripes` `f.checks` `f.clip` | patterns, inside a shape already drawn |
| `f.drop(art)` `f.at(x,y,art,{r,s,sx})` | soft shadow; move, turn, scale |
| `f.d.rect` `f.d.oval` `f.d.heart` `f.d.star` `f.d.poly` | path data for the calls that take `d` |
| `f.lite(c,.4)` `f.dark(c,.8)` `f.mix(a,b,t)` | shades |

## Items (`content/sets/<set>/items.mjs`, or more files named `items_*.mjs`)

Origin is the bottom centre. Fill `size`; small things are 60 to 140.

```js
{ id: 'lantern', name: 'Lantern', size: [90, 130], tags: ['light', 'decoration'],
  art: {
    base: f => f.shade(0, -3, 44, 8) + f.rect(-34, -100, 68, 92, 20, f.PAL.berry, 1) + f.rect(-40, -112, 80, 18, 8, f.PAL.wood) +
      f.rect(-40, -14, 80, 14, 7, f.PAL.wood) + f.tube('M-22-112q22-30 44 0', f.PAL.honey, 8),
    on: f => f.glow(0, -54, 100, '#ffd77a', .8) + f.shade(0, -3, 44, 8) + f.rect(-34, -100, 68, 92, 20, f.PAL.honey, 1) +
      f.rect(-40, -112, 80, 18, 8, f.PAL.wood) + f.rect(-40, -14, 80, 14, 7, f.PAL.wood) + f.tube('M-22-112q22-30 44 0', f.PAL.honey, 8),
  },
  parts: { toggle: { on: 'on', light: [0, -55, 220, '#ffd27a'] }, weight: 'light' } }
```

- `parts` are listed in BUILD_SPEC. `toggle.on` and `container.opens` need that state in `art`.
- `layers: { front: f => ... }` is drawn over contents or a seated doll (a basket's near side, a tub's rim).
- Tags come from `content/lib/vocab.mjs`; add your own in `content/sets/<set>/tags.mjs` (`export default ['pumpkin']`).
  The tag `sewing` makes a sewing table; `wall` or `hanging` things stay where hung.
- If art reaches far past `size` (an open umbrella), set `pad: 220`.

## Scenes (`content/scenes/<id>.mjs`)

`npm run new -- scene <id> <set>` makes one; `content/scenes/kitchen.mjs` is the model. `sets[0]` is the set that owns
the scene. Floor y 880 to 1160, width 2000 to 2800, height 1200. `backdrop(f, time)` must fill the whole area:
draw the room, then `f.wash(width, 1200, time, lights)`, then the window sky and anything that glows. Backdrops have
**no stitches** (stitches mean "you can touch this"). `patch` and pack `cover` use a top-left origin (220x220, 600x400).

```js
backdrop: (f, time) => f.flat(f.d.rect(0, 0, 2400, 880), '#f6e3c5') + f.flat(f.d.rect(0, 866, 2400, 334), '#d3a173') +
  f.wash(2400, 1200, time, LIGHTS) + f.paper(f.d.rect(1000, 240, 400, 260, 12), time === 'night' ? '#2c2f6e' : '#a9d8e6'),
place: [{ item: 'reading_table', x: 1200, y: 1040 }, { item: 'lantern', x: 1200, y: 860, state: 'on' }],
```

## Clothes (`content/sets/<set>/dolls.mjs`)

`export default [piece, ...]`. Types: `hat`, `outfit`, `shoes`, `extra`, `hair`, `face`, `head`, `cast`. Draw in doll
space: feet at (0,0), head centre (0,-298, radius about 75), shoulders (±34,-226), hands (±90,-112), feet x ±30. Copy
the nearest piece in `content/dolls/` and change it. Left arms, legs and shoes are mirrored for the right.

```js
import { TINT } from '../../lib/felt.mjs';
export default [
  { type: 'hat', id: 'pumpkin_hat', name: 'Pumpkin hat', layers: {
    main: f => f.path('M-70-340q-12-70 70-72q82 2 70 72q-70-18-140 0z', '#e58b45') + f.tube('M0-408q-2-18 16-24', '#7e9b5b', 10) } },
  { type: 'outfit', id: 'leaf_cape_dress', name: 'Leaf dress', color: '#8fb066', layers: {
    torso: f => f.path('M-40-232q40-12 80 0q16 6 20 30q4 74 26 132q4 12-10 16q-76 20-152 0q-14-4-10-16q22-58 26-132q4-24 20-30z', TINT),
    detail: f => f.heart(0, -150, 14, '#fbf1de'),                      // never tinted
    sleeve: f => f.path('M-34-226q-22-6-32 14q-26 46-36 92q12 14 34 6q14-44 40-78q8-24-6-34z', TINT) } },
];
```

Parts to be coloured by the player are drawn in `TINT` (hair: `TINT_HAIR`); trims go on `detail`, `under`,
`sleeveDetail` or `legDetail`. Keep hats above y -322 so brows show. A pack lists new pieces in
`dolls: { hats: [...], outfits: [...] }`.

## Rules (`content/rules/<set>.mjs`)

```js
export default [
  { id: 'lantern_cocoa', when: { do: 'drop', item: { tag: 'light' }, on: { doll: true } },
    then: [{ react: 'wow' }, { sound: 'chime' }] },
];
```

Faces: happy, giggle, wow, sleepy, brr, eat, silly, wink, calm, love. Prefer tags to ids so new things join old rules.

## Quality bar

Look at your own sheets (`npm run contact -- --set <set>` and `--scene <id>`), light, dark, day and night, then fix.
- A child can name each thing at a glance. It has a clear silhouette and two to four colours from the palette.
- It has a highlight or detail that shows the material, and a `f.shade` if it stands on something.
- It sits well beside the kitchen things at the same scale. No flat single shape with nothing on it.
- Recolours of one picture count as one item.
