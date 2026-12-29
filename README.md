# HOUSEHUNT — donkeys vs elephants, the house flees your closest stone · 48 ends · 12 rinks · 8 elephant rivals · 6 ice types · 24 shot calls

[![make.fun bounty](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/baixinlei567-lgtm/househunt-donkeys-elephants-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/baixinlei567-lgtm/househunt-donkeys-elephants-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

**Donkeys vs elephants:** you throw the donkeys — long ears, grey coats,
white muzzles, amber collars. The AI rivals throw the elephants — big
round ears, long trunks, tusks, blue-grey, red headbands. Every stone on
the sheet is one animal or the other, readable top-down at a glance.

**The twist:** after every stone stops, the house — the scoring rings —
slides *away* from whichever animal sits closest to the button, leaving a
dashed ghost where it used to be. A perfect donkey draw scares the target
off. Let an elephant sit shot, and its own bulk chases the house onto
your donkey.

## Play

Open `game/index.html` in a desktop browser (fully offline, no network),
or run `node serve.ts` and visit http://localhost:8080.

- Mouse aims · A/D picks in-turn / out-turn spin
- Hold Space (or mouse) to charge weight — guard, draw, hit, peel — release to throw
- Hold mouse/Space while your stone slides to **sweep**: farther, straighter, brush trail flying
- M campaign map · Q quick end · N mute · on-screen buttons mirror every control

## Content

- **48 ends**: a 12-rink campaign, 4 ends per rink, hammer and score always on screen
- **8 elephant rivals** with named styles — draw artists, freeze specialists, takeout merchants, The Housekeeper — throwing real draws, guards, freezes and takeouts
- **6 ice types** (Championship Pebble → Midnight Glass), each with its own friction and curl, plus seeded frost/slick patches
- **24 shot calls** naming every throw, from GUARD THE HOUSE to HOUSEHUNT!
- The house flees harder every rink; unlocks and trophies persist in localStorage
- All art drawn in code on canvas, all sound synthesized with WebAudio, zero external assets

## Screenshots

![Donkeys vs elephants — the house fled](screenshots/515f81dd-a8f6-43ed-b157-b5c645500682.png)
![Sweeping the donkey, close-up](screenshots/841e574a-020e-4506-aa9c-b291c28cc30a.png)
![Donkey takeout hits an elephant](screenshots/ae71d894-cd92-4fad-95ca-001fbbb97b08.png)
![Donkeys win — result card](screenshots/2feeee21-de6c-480b-82fa-249aa58f2177.png)

## Build / verify

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/dossier.json
# open game/index.html?test=1 for the 11-check self-test (ALL TESTS PASS)
# open game/index.html?shot=1..4 for the screenshot presets
```

Entry for the make.fun bounty
[Make the best curling game](https://make.fun/bounty/best-curling-game-20261228-2125).
MIT licensed — see LICENSE.
