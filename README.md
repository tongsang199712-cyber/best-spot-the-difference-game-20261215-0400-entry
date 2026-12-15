# Twin Peeks — spot the difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/tongsang199712-cyber/best-spot-the-difference-game-20261215-0400-entry/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/tongsang199712-cyber/best-spot-the-difference-game-20261215-0400-entry/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

A spot-the-difference game with two near-identical painted pictures side by side.
Find every difference before the timer drains.

## How to play

- Six scenes — a reading nook, a garden, a harbor at dusk, a starship bridge,
  a bakery window and a snowy cabin — with 5, 6, 7, 8, 9 and 10 differences
  to find (45 in all).
- Click either picture to mark a difference. A wrong click costs 5 seconds.
- Chain finds quickly to build a combo multiplier. Finish a scene to earn
  stars and a time bonus, then move on to the next scene.
- Keys: **H** hint (pulsing ring, −25 points, 3 per scene), **M** magnifier,
  **P** pause, **R** restart scene, **N** next scene after a win.

## Run it

```
node serve.ts --port 8091
```

Then open http://127.0.0.1:8091 — the game is plain static files under
`game/` and plays offline with no build step.

## Hand in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library.

## Layout

- `game/index.html`, `game/style.css` — page shell and styling
- `game/src/paint.js` — canvas painting helpers and the seeded random source
- `game/src/scenes/` — one painter per scene, each with its difference list
- `game/src/levels.js` — scene registry: names, timers, painters
- `game/src/game.js` — state machine, scoring, timer
- `game/src/render.js` — panel rendering, markers, hint pulse, magnifier
- `game/src/hud.js` — heads-up display and cards
- `game/src/input.js` — mouse and keyboard handling
- `game/src/audio.js` — WebAudio sound effects
- `game/src/shots.js` — staged screenshot states (`?shot=`)
- `game/src/main.js` — boot and wiring
