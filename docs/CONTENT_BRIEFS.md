# Content briefs

Every content agent: read `BUILD_SPEC.md`, `ART_GUIDE.md` and `ADDING_CONTENT.md`, and look at
`art/contact/scene-kitchen-day.png`, `scene-kitchen-night.png` and `home-light.png`. That is the quality to match.

## Rules for all

- Write only in your own set folders, scene files, `content/rules/<your set>.mjs` and pack file. Never edit `src/`,
  `tools/`, `content/lib/`, another set, or the spec. No commits, pushes or other agents. No Playwright needed.
- If you need a sound, effect, part or cooking style that `src/sim/registry` or the engine lacks, use the closest one and
  note the wish in `docs/requests/<set>.md`.
- Check that an id isn't already used. Prefix ids that might clash with your set's name.
- Build only your set (`npm run art -- --set <set>`; if the root script isn't there yet, `node tools/art.mjs --set <set>`),
  and never run more than one build at a time.
- **Variety over count.** Distinct things a child would grab, not recolors. At least half do something: open, light up,
  hold things, be worn, be eaten, make a sound, change another thing.
- Each scene starts with 20 to 35 things placed, a clear floor, one or two dolls where they block nothing, places to sit,
  surfaces, something that opens, and 3 surprises that reward a curious tap or drop. Surprises always work and use rules.
- Each set has at least 12 rules (packs 20), mostly by tag, so its things also work with things from other sets.
- Look at your sheets and scenes yourself, day, dusk and night. At least three rounds of look and fix.
- Finish with a short report: item count (distinct pictures), scenes, rules, surprises, sheet count, weak spots.

## Base sets

| Set | Scenes | Items | Ideas |
|---|---|---|---|
| home | kitchen (exists), bedroom, bathroom | 90 in all | More food and dishes, bunk bed, wardrobe that opens, toy chest, night light, books, music box, tub with bubbles, toothbrush, towels, rubber duck, laundry basket, washing machine |
| outdoors | garden, brook_park | 65 | Flower beds that grow, wheelbarrow, birdhouse, picnic, swing, slide, sandbox, kites, a brook with stepping stones, frog, ducks, fishing with a magnet, treehouse ladder, tent, campfire with marshmallows |
| bakery | bakery | 45 | Display case, big oven, mixer, rolling pin, cakes to decorate with toppings, cookies, bread baskets, till with paper play money, cafe table, cocoa machine |
| market | market | 45 | Fruit and vegetable stalls, flower cart, scales, baskets, wagon, honey, cheese, balloons, a puppet stand, musical instruments |
| shop | dress_shop | 40, and 12 clothes pieces | Clothes rails, mirror, shoe shelf, hat stand, fabric rolls, dressing-up trunk, sewing table, changing curtain |
| school | school | 50 | Chalkboard with things to stick on, desks, paint set and easel, globe, blocks, counting frame, music corner, class pet, backpacks, lunch boxes, story rug |
| clinic | clinic | 45, and doctor clothes | Mends animals and toys: examining table, X-ray lamp with silly pictures, bandages, plasters, thermometer, weighing scale, pet beds, stuffing and buttons for toy mending, stickers |

## Christmas pack (sets `christmas` and `christmas_village`, 65 each, 130 in all)

- **christmas, scene christmas_parlor, pack file and cover:** a tree with places to hang ornaments, garland and a star on
  top, fireplace, stockings that hold things, presents that open to a surprise, a felt nativity set (Mary, Joseph, baby
  Jesus in the manger, shepherds, wise men, angel, stable, animals; gentle and respectful), advent wreath, candles, cookies
  and milk, gingerbread house to decorate, cocoa, train set, music box, snow globe, wrapping paper and bows, piano for
  carols, cozy blankets. Clothes: pajamas, festive jumper, party dress, hats, reindeer antlers, robe and halo for a
  Christmas play.
- **christmas_village, scene snowy_square:** a village square in the snow with a little church and bells, big tree with
  lights to switch on, sleds, snow to build a snowman from parts, ice skating pond, cookie and cocoa stalls, lampposts,
  carolers' songbooks, a sleigh with a felt reindeer, snowballs that puff, evergreen shop, wreaths, mail box for letters.
  Clothes: snowsuit, mittens, earmuffs, boots, scarves, winter coats.

## New Year's pack (sets `new_year` and `new_year_sky`, 60 each, 120 in all)

- **new_year, scene party_hall, pack file and cover:** a party with balloons that bob and pop into confetti, streamers,
  countdown clock a child turns to midnight whenever they like (then bells, confetti and cheering dolls), noisemakers,
  party blowers, photo corner with props, dance floor with lights, music player, buffet of snacks, cakes, sparkling juice
  tower, paper lanterns, wish tree with ribbons, memory wall. Clothes: sparkly outfits, bow ties, top hats, tiaras, star
  glasses, party hats.
- **new_year_sky, scene rooftop:** a cozy roof garden above the town at night (also works by day): fireworks from
  friendly felt launchers in different shapes (hearts, stars, flowers, no flame in a child's hands), telescope showing
  different sky pictures, sky lanterns, blankets and cocoa cart, fairy lights, bell to ring, glow sticks, cushions,
  star projector, breakfast for New Year's morning, calendar and resolution pictures. Clothes: glow bracelets, warm
  capes, slippers, star pajamas.
