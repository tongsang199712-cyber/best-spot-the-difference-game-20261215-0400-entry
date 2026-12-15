// Staged screenshot states, selected with ?shot=cover|hint|complete|levels.
//
// Each state puts the real game into a representative moment — a mid-hunt
// harbor with markers up, a garden hint with the magnifier out, a solved
// scene card, the title grid — then freezes the clock so the frame is
// stable while it is captured. Nothing here fakes a picture: the panels,
// markers and HUD are the game's own rendering of that state.

import { LEVELS } from './levels.js';

function freeze(game) {
  game.state.frozen = true;
}

function stageCover(game, ui) {
  game.startLevel(2); // Harbor at Dusk, 7 differences
  game.stageFound(1); // the buoy
  game.stageFound(2); // the sail stripe
  game.stageFound(3); // the moon
  game.state.combo = 3;
  game.state.comboPoints = 60;
  game.state.sceneElapsed = 49;
  game.state.timeLeft = LEVELS[2].time * 0.62;
  ui.message('Found the moon! Combo ×3 — 4 to go.');
  freeze(game);
}

function stageHint(game, ui) {
  game.startLevel(1); // Garden, 6 differences
  game.stageFound(0); // an apple
  game.stageFound(3); // the sunflower
  game.state.hintsLeft = 2;
  game.state.hintsUsed = 1;
  game.state.hint = { index: 1, t0: game.state.now - 900 }; // the bird
  game.state.magOn = true;
  game.state.magPos = { panel: 'a', x: 140, y: 128 }; // over the apple tree
  game.state.timeLeft = LEVELS[1].time * 0.7;
  ui.message('Hint: follow the golden ring. −25 pts.');
  freeze(game);
}

function stageComplete(game) {
  game.startLevel(0); // Reading Nook, 5 differences
  game.state.mistakes = 1;
  game.state.comboPoints = 60;
  game.state.timeLeft = 64;
  game.stageFound(0);
  game.stageFound(1);
  game.stageFound(2);
  game.stageFound(3);
  const last = LEVELS[0].diffs[4];
  game.clickPanel('b', last.x, last.y); // the real find path finishes the scene
  freeze(game);
}

function stageLevels(game) {
  game.startLevel(0);
  game.state.starsBest = [3, 2, 0, 0, 0, 0];
  game.state.scoreBest = [880, 640, 0, 0, 0, 0];
  game.state.unlocked = 3;
  game.toTitle();
  freeze(game);
}

export function stageShot(name, game, ui) {
  if (name === 'cover') stageCover(game, ui);
  else if (name === 'hint') stageHint(game, ui);
  else if (name === 'complete') stageComplete(game);
  else if (name === 'levels') stageLevels(game);
}
