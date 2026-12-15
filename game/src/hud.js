// Heads-up display and cards: the counter, chips and timer bar above the
// panels, plus the title, scene-complete, victory, time-out and pause
// cards that overlay the stage.

import { formatClock } from './levels.js';

export function grabHud() {
  return {
    scene: document.getElementById('hud-scene'),
    found: document.getElementById('hud-found'),
    remaining: document.getElementById('hud-remaining'),
    score: document.getElementById('hud-score'),
    combo: document.getElementById('hud-combo'),
    comboChip: document.getElementById('chip-combo'),
    mistakes: document.getElementById('hud-mistakes'),
    hints: document.getElementById('hud-hints'),
    timerFill: document.getElementById('timer-fill'),
    timerText: document.getElementById('timer-text'),
    msg: document.getElementById('msg'),
    card: document.getElementById('card'),
    btnHint: document.getElementById('btn-hint'),
    btnMag: document.getElementById('btn-mag'),
    btnPause: document.getElementById('btn-pause'),
    btnRestart: document.getElementById('btn-restart'),
  };
}

export function updateHud(hud, view) {
  hud.scene.textContent = view.sceneLabel;
  hud.found.textContent = `${view.foundCount} of ${view.totalCount}`;
  const left = view.totalCount - view.foundCount;
  hud.remaining.textContent = left === 1 ? '1 to find' : `${left} to find`;
  hud.score.textContent = String(view.score);
  hud.combo.textContent = `×${Math.max(1, view.combo)}`;
  hud.comboChip.classList.toggle('hot', view.combo >= 2);
  hud.mistakes.textContent = String(view.mistakes);
  hud.hints.textContent = String(view.hintsLeft);
  const frac = view.timeTotal > 0 ? Math.max(0, view.timeLeft / view.timeTotal) : 0;
  hud.timerFill.style.width = `${frac * 100}%`;
  hud.timerFill.classList.toggle('low', view.timeLeft <= 20 && view.playing);
  hud.timerText.textContent = formatClock(view.timeLeft);
  hud.timerText.classList.toggle('low', view.timeLeft <= 10 && view.playing);
  hud.btnHint.disabled = !view.playing || view.hintsLeft <= 0 || left === 0;
  hud.btnMag.disabled = !view.playing;
  hud.btnMag.classList.toggle('on', view.magOn);
  hud.btnPause.disabled = !(view.playing || view.paused);
  hud.btnPause.textContent = view.paused ? 'Resume' : 'Pause';
  hud.btnRestart.disabled = view.mode === 'title';
}

export function setMessage(hud, text) {
  hud.msg.textContent = text;
}

function starRow(stars) {
  let html = '';
  for (let i = 1; i <= 3; i++) {
    html += i <= stars ? '★' : '<span class="dim">★</span>';
  }
  return html;
}

function showCard(hud, html) {
  hud.card.innerHTML = `<div class="card-box">${html}</div>`;
  hud.card.classList.remove('hidden');
}

export function hideCard(hud) {
  hud.card.classList.add('hidden');
  hud.card.innerHTML = '';
}

function wire(hud, id, handler) {
  const el = hud.card.querySelector(`#${id}`);
  if (el) el.addEventListener('click', handler);
}

export function showTitleCard(hud, levels, progress, handlers) {
  const tiles = levels.map((level, i) => {
    const locked = i >= progress.unlocked;
    const stars = progress.stars[i] ?? 0;
    return `<button class="scene-tile${locked ? ' locked' : ''}" data-scene="${i}" ${locked ? 'disabled' : ''}>
      <span class="tile-name">${i + 1}. ${level.name}</span>
      <span class="tile-meta">${level.diffs.length} differences · ${formatClock(level.time)}</span><br>
      <span class="tile-stars">${locked ? 'Locked' : starRow(stars)}</span>
    </button>`;
  }).join('');
  showCard(hud, `
    <h2>Twin Peeks</h2>
    <p>Two pictures, almost the same. Hunt down every difference before the timer drains.</p>
    <div class="howto">
      Click either picture to mark a difference. A wrong click costs <b>5 seconds</b>.
      Quick finds chain into a <b>combo</b> for bonus points.<br>
      <b>H</b> hint (pulsing ring, −25 pts) · <b>M</b> magnifier · <b>P</b> pause · <b>R</b> restart
    </div>
    <div class="scene-grid">${tiles}</div>
    <div class="card-actions">
      <button id="card-start">Start hunting</button>
    </div>`);
  wire(hud, 'card-start', () => handlers.onStart());
  hud.card.querySelectorAll('.scene-tile').forEach((tile) => {
    tile.addEventListener('click', () => handlers.onPick(Number(tile.dataset.scene)));
  });
}

export function showCompleteCard(hud, result, handlers) {
  showCard(hud, `
    <h2>${result.levelName} — solved!</h2>
    <div class="stars">${starRow(result.stars)}</div>
    <table>
      <tr><td>Finds</td><td>${result.findPoints}</td></tr>
      <tr><td>Combo bonus</td><td>${result.comboPoints}</td></tr>
      <tr><td>Time bonus (${formatClock(result.timeLeft)} left)</td><td>${result.timeBonus}</td></tr>
      <tr><td>Mistakes</td><td>${result.mistakes}</td></tr>
      <tr><td>Scene score</td><td>${result.sceneScore}</td></tr>
      <tr><td>Total score</td><td>${result.totalScore}</td></tr>
    </table>
    <div class="card-actions">
      <button id="card-next">Next scene</button>
      <button id="card-replay" class="secondary">Replay</button>
      <button id="card-title" class="secondary">Scenes</button>
    </div>`);
  wire(hud, 'card-next', () => handlers.onNext());
  wire(hud, 'card-replay', () => handlers.onReplay());
  wire(hud, 'card-title', () => handlers.onTitle());
}

export function showVictoryCard(hud, result, handlers) {
  showCard(hud, `
    <h2>You found them all!</h2>
    <p>All six scenes solved — ${result.totalDiffs} differences spotted.</p>
    <div class="stars">${starRow(result.stars)}</div>
    <table>
      <tr><td>Final scene score</td><td>${result.sceneScore}</td></tr>
      <tr><td>Stars earned</td><td>${result.totalStars} of 18</td></tr>
      <tr><td>Total score</td><td>${result.totalScore}</td></tr>
    </table>
    <div class="card-actions">
      <button id="card-again">Play again</button>
      <button id="card-title" class="secondary">Scenes</button>
    </div>`);
  wire(hud, 'card-again', () => handlers.onAgain());
  wire(hud, 'card-title', () => handlers.onTitle());
}

export function showTimeoutCard(hud, result, handlers) {
  showCard(hud, `
    <h2>Time's up!</h2>
    <p>${result.remaining} ${result.remaining === 1 ? 'difference was' : 'differences were'} still hiding in ${result.levelName}.
    The dashed rings show where they were.</p>
    <div class="card-actions">
      <button id="card-retry">Try again</button>
      <button id="card-title" class="secondary">Scenes</button>
    </div>`);
  wire(hud, 'card-retry', () => handlers.onRetry());
  wire(hud, 'card-title', () => handlers.onTitle());
}

export function showPauseCard(hud, handlers) {
  showCard(hud, `
    <h2>Paused</h2>
    <p>The clock is stopped. The differences are not going anywhere.</p>
    <div class="card-actions">
      <button id="card-resume">Resume</button>
      <button id="card-restart" class="secondary">Restart scene</button>
      <button id="card-title" class="secondary">Scenes</button>
    </div>`);
  wire(hud, 'card-resume', () => handlers.onResume());
  wire(hud, 'card-restart', () => handlers.onRestart());
  wire(hud, 'card-title', () => handlers.onTitle());
}
