// Twin Peeks boot: build the panels, wire the game to its HUD cards and
// input, run the frame loop, and honour ?shot= staging for screenshots.

import { LEVELS } from './levels.js';
import { drawPanels, makePanels, renderScene } from './render.js';
import {
  grabHud, hideCard, setMessage, showCompleteCard, showPauseCard,
  showTimeoutCard, showTitleCard, showVictoryCard, updateHud,
} from './hud.js';
import { createGame } from './game.js';
import { attachInput } from './input.js';
import { stageShot } from './shots.js';

const hud = grabHud();
const canvasA = document.getElementById('canvas-a');
const canvasB = document.getElementById('canvas-b');
const panels = makePanels(canvasA, canvasB);

let game;
const ui = {
  message: (text) => setMessage(hud, text),
  hideCard: () => hideCard(hud),
  showTitle: () => showTitleCard(
    hud,
    LEVELS,
    { stars: game.state.starsBest, unlocked: game.state.unlocked },
    {
      onStart: () => {
        const next = game.state.starsBest.findIndex((s) => s === 0);
        game.startLevel(next === -1 ? 0 : next);
      },
      onPick: (index) => game.startLevel(index),
    },
  ),
  showComplete: (result) => showCompleteCard(hud, result, {
    onNext: () => game.next(),
    onReplay: () => game.restart(),
    onTitle: () => game.toTitle(),
  }),
  showVictory: (result) => showVictoryCard(hud, result, {
    onAgain: () => {
      game.state.starsBest = LEVELS.map(() => 0);
      game.state.scoreBest = LEVELS.map(() => 0);
      game.state.unlocked = 1;
      game.startLevel(0);
    },
    onTitle: () => game.toTitle(),
  }),
  showTimeout: (result) => showTimeoutCard(hud, result, {
    onRetry: () => game.restart(),
    onTitle: () => game.toTitle(),
  }),
  showPause: () => showPauseCard(hud, {
    onResume: () => game.togglePause(),
    onRestart: () => game.restart(),
    onTitle: () => game.toTitle(),
  }),
};

game = createGame({ panels, ui });
attachInput({ canvasA, canvasB, hud, game });

renderScene(panels, LEVELS[0]);
game.toTitle();

const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) stageShot(shot, game, ui);

// Small handle for automated play-testing: read the state, start scenes.
window.__tp = {
  snapshot: () => game.snapshot(),
  startLevel: (index) => game.startLevel(index),
};

let last = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.05, Math.max(0, (nowMs - last) / 1000));
  last = nowMs;
  game.tick(dt);
  drawPanels(panels, game.view());
  updateHud(hud, game.hudView());
  const mag = game.state.magOn;
  canvasA.classList.toggle('mag-on', mag);
  canvasB.classList.toggle('mag-on', mag);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
