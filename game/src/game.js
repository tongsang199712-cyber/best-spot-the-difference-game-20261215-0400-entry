// Game state machine: scenes, scoring, combo, timer, hints, magnifier,
// pause and the win / time-out flow. Rendering and DOM live elsewhere;
// this module owns the rules and calls the UI callbacks it is given.

import { LEVELS, TOTAL_DIFFS } from './levels.js';
import { renderScene } from './render.js';
import {
  playComplete, playFind, playHint, playTick, playTimeout, playVictory, playWrong,
} from './audio.js';

const COMBO_WINDOW = 6; // seconds between finds to keep a combo alive
const WRONG_PENALTY = 5; // seconds lost per wrong click
const HINT_COST = 25; // points per hint
const FIND_POINTS = 100;
const COMBO_BONUS = 20; // extra points per combo step
const TIME_BONUS_PER_SECOND = 5;

export function createGame({ panels, ui }) {
  const game = {
    mode: 'title', // title | playing | paused | complete | timeout | victory
    levelIndex: 0,
    found: new Set(),
    foundAt: new Map(),
    wrongMarks: [],
    popups: [],
    hint: null,
    mistakes: 0,
    hintsLeft: 0,
    hintsUsed: 0,
    findPoints: 0,
    comboPoints: 0,
    combo: 0,
    lastFindAt: -Infinity,
    sceneElapsed: 0,
    timeLeft: 0,
    magOn: false,
    magPos: null,
    starsBest: LEVELS.map(() => 0),
    scoreBest: LEVELS.map(() => 0),
    unlocked: 1,
    now: performance.now(),
    frozen: false,
    lastTickSecond: Infinity,
    lastResult: null,
  };

  const level = () => LEVELS[game.levelIndex];
  const liveScore = () => Math.max(0, game.findPoints + game.comboPoints - HINT_COST * game.hintsUsed);
  const totalScore = () => game.scoreBest.reduce((a, b) => a + b, 0);
  const displayScore = () => LEVELS.reduce((sum, _l, i) => {
    if (i === game.levelIndex && (game.mode === 'playing' || game.mode === 'paused')) {
      return sum + Math.max(game.scoreBest[i], liveScore());
    }
    return sum + game.scoreBest[i];
  }, 0);

  function starsFor(mistakes, timeLeft, timeTotal) {
    if (mistakes <= 1 && timeLeft >= timeTotal * 0.35) return 3;
    if (mistakes <= 3) return 2;
    return 1;
  }

  function startLevel(index) {
    game.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
    const lv = level();
    game.found = new Set();
    game.foundAt = new Map();
    game.wrongMarks = [];
    game.popups = [];
    game.hint = null;
    game.mistakes = 0;
    game.hintsLeft = lv.hints;
    game.hintsUsed = 0;
    game.findPoints = 0;
    game.comboPoints = 0;
    game.combo = 0;
    game.lastFindAt = -Infinity;
    game.sceneElapsed = 0;
    game.timeLeft = lv.time;
    game.magOn = false;
    game.magPos = null;
    game.lastTickSecond = Infinity;
    game.mode = 'playing';
    renderScene(panels, lv);
    ui.hideCard();
    ui.message(`Find ${lv.diffs.length} differences in ${lv.name}. Click either picture.`);
  }

  function toTitle() {
    game.mode = 'title';
    game.magOn = false;
    game.magPos = null;
    ui.showTitle();
    ui.message('Pick a scene, or press Start hunting.');
  }

  function markFound(index, panel) {
    const diff = level().diffs[index];
    game.found.add(index);
    game.foundAt.set(index, game.now);
    game.combo = game.sceneElapsed - game.lastFindAt <= COMBO_WINDOW ? game.combo + 1 : 1;
    game.lastFindAt = game.sceneElapsed;
    const bonus = COMBO_BONUS * (game.combo - 1);
    game.findPoints += FIND_POINTS;
    game.comboPoints += bonus;
    game.popups.push({ panel, x: diff.x, y: diff.y, text: `+${FIND_POINTS + bonus}`, t0: game.now });
    playFind(game.combo);
    const left = level().diffs.length - game.found.size;
    if (left > 0) {
      ui.message(game.combo >= 2
        ? `Found ${diff.label}! Combo ×${game.combo} — ${left} to go.`
        : `Found ${diff.label}! ${left} to go.`);
    }
    if (game.found.size === level().diffs.length) completeScene();
  }

  function completeScene() {
    const lv = level();
    const timeBonus = Math.ceil(game.timeLeft) * TIME_BONUS_PER_SECOND;
    const sceneScore = liveScore() + timeBonus;
    const stars = starsFor(game.mistakes, game.timeLeft, lv.time);
    game.scoreBest[game.levelIndex] = Math.max(game.scoreBest[game.levelIndex], sceneScore);
    game.starsBest[game.levelIndex] = Math.max(game.starsBest[game.levelIndex], stars);
    game.unlocked = Math.min(LEVELS.length, Math.max(game.unlocked, game.levelIndex + 2));
    game.lastResult = {
      levelName: lv.name,
      stars,
      findPoints: game.findPoints,
      comboPoints: game.comboPoints,
      timeBonus,
      timeLeft: game.timeLeft,
      mistakes: game.mistakes,
      sceneScore,
      totalScore: totalScore(),
      totalStars: game.starsBest.reduce((a, b) => a + b, 0),
      totalDiffs: TOTAL_DIFFS,
    };
    if (game.levelIndex === LEVELS.length - 1) {
      game.mode = 'victory';
      playVictory();
      ui.message('Every difference found. Campaign complete!');
      ui.showVictory(game.lastResult);
    } else {
      game.mode = 'complete';
      playComplete();
      ui.message(`${lv.name} solved with ${Math.ceil(game.timeLeft)} seconds to spare.`);
      ui.showComplete(game.lastResult);
    }
  }

  function timeout() {
    game.mode = 'timeout';
    game.timeLeft = 0;
    playTimeout();
    const remaining = level().diffs.length - game.found.size;
    ui.message(`Time's up — ${remaining} still hiding.`);
    ui.showTimeout({ levelName: level().name, remaining });
  }

  function clickPanel(panel, x, y) {
    if (game.mode !== 'playing') return;
    const diffs = level().diffs;
    let best = -1;
    let bestDist = Infinity;
    diffs.forEach((diff, i) => {
      if (game.found.has(i)) return;
      const d = Math.hypot(x - diff.x, y - diff.y);
      if (d <= Math.max(diff.r, 26) && d < bestDist) {
        best = i;
        bestDist = d;
      }
    });
    if (best >= 0) {
      markFound(best, panel);
      return;
    }
    const already = diffs.some((diff, i) =>
      game.found.has(i) && Math.hypot(x - diff.x, y - diff.y) <= Math.max(diff.r, 26));
    if (already) {
      ui.message('Already found that one — keep hunting.');
      return;
    }
    game.mistakes += 1;
    game.combo = 0;
    game.lastFindAt = -Infinity;
    game.timeLeft = Math.max(0, game.timeLeft - WRONG_PENALTY);
    game.wrongMarks.push({ panel, x, y, t0: game.now });
    playWrong();
    ui.message(`Not there — −${WRONG_PENALTY} seconds.`);
    if (game.timeLeft <= 0) timeout();
  }

  function useHint() {
    if (game.mode !== 'playing' || game.hintsLeft <= 0) return;
    const unfound = level().diffs.map((d, i) => i).filter((i) => !game.found.has(i));
    if (unfound.length === 0) return;
    const index = unfound[Math.floor(Math.random() * unfound.length)];
    game.hintsLeft -= 1;
    game.hintsUsed += 1;
    game.hint = { index, t0: game.now };
    playHint();
    ui.message(`Hint: follow the golden ring. −${HINT_COST} pts.`);
  }

  function toggleMag() {
    if (game.mode !== 'playing') return;
    game.magOn = !game.magOn;
    if (!game.magOn) game.magPos = null;
    ui.message(game.magOn ? 'Magnifier on — hover a picture to zoom in.' : 'Magnifier off.');
  }

  function hoverPanel(panel, x, y) {
    if (game.magOn && game.mode === 'playing') game.magPos = { panel, x, y };
  }

  function leavePanel() {
    game.magPos = null;
  }

  function togglePause() {
    if (game.mode === 'playing') {
      game.mode = 'paused';
      ui.showPause();
      ui.message('Paused.');
    } else if (game.mode === 'paused') {
      game.mode = 'playing';
      ui.hideCard();
      ui.message('Back to the hunt.');
    }
  }

  function tick(dtSeconds) {
    if (!game.frozen) game.now = performance.now();
    if (game.frozen || game.mode !== 'playing') return;
    game.sceneElapsed += dtSeconds;
    game.timeLeft -= dtSeconds;
    if (game.combo > 0 && game.sceneElapsed - game.lastFindAt > COMBO_WINDOW) {
      game.combo = 0;
    }
    const whole = Math.ceil(game.timeLeft);
    if (whole !== game.lastTickSecond) {
      game.lastTickSecond = whole;
      if (whole <= 10 && whole > 0) playTick();
    }
    if (game.timeLeft <= 0) timeout();
  }

  function view() {
    game.wrongMarks = game.wrongMarks.filter((m) => game.now - m.t0 < 800);
    game.popups = game.popups.filter((p) => game.now - p.t0 < 1200);
    return {
      level: level(),
      found: game.found,
      foundAt: game.foundAt,
      wrongMarks: game.wrongMarks,
      popups: game.popups,
      hint: game.hint,
      mag: game.magOn && game.magPos ? game.magPos : null,
      reveal: game.mode === 'timeout',
      now: game.now,
    };
  }

  function hudView() {
    return {
      sceneLabel: `Scene ${game.levelIndex + 1} of ${LEVELS.length} · ${level().name}`,
      foundCount: game.found.size,
      totalCount: level().diffs.length,
      score: displayScore(),
      combo: game.combo,
      mistakes: game.mistakes,
      hintsLeft: game.hintsLeft,
      timeLeft: game.timeLeft,
      timeTotal: level().time,
      playing: game.mode === 'playing',
      paused: game.mode === 'paused',
      magOn: game.magOn,
      mode: game.mode,
    };
  }

  // --- Staging primitives (screenshot states and automated tests) ---

  function stageFound(index) {
    game.found.add(index);
    game.foundAt.set(index, game.now - 2000);
    game.findPoints += FIND_POINTS;
  }

  function snapshot() {
    return {
      mode: game.mode,
      levelIndex: game.levelIndex,
      levelName: level().name,
      foundCount: game.found.size,
      totalCount: level().diffs.length,
      mistakes: game.mistakes,
      hintsLeft: game.hintsLeft,
      timeLeft: game.timeLeft,
      score: displayScore(),
      combo: game.combo,
      magOn: game.magOn,
      stars: [...game.starsBest],
      totalScore: totalScore(),
      diffs: level().diffs.map((d, i) => ({ x: d.x, y: d.y, r: d.r, label: d.label, found: game.found.has(i) })),
    };
  }

  return {
    state: game,
    startLevel,
    toTitle,
    clickPanel,
    useHint,
    toggleMag,
    hoverPanel,
    leavePanel,
    togglePause,
    restart: () => startLevel(game.levelIndex),
    next: () => startLevel(game.levelIndex + 1),
    tick,
    view,
    hudView,
    stageFound,
    snapshot,
  };
}
