// Mouse and keyboard input: panel clicks become logical 560x420
// coordinates, hovering drives the magnifier, and the H / M / P / R / N
// keys mirror the buttons under the stage.

import { PANEL_H, PANEL_W } from './paint.js';

function logicalPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

export function attachInput({ canvasA, canvasB, hud, game }) {
  const bindPanel = (canvas, key) => {
    canvas.addEventListener('pointerdown', (event) => {
      const p = logicalPoint(canvas, event);
      game.clickPanel(key, p.x, p.y);
    });
    canvas.addEventListener('pointermove', (event) => {
      const p = logicalPoint(canvas, event);
      game.hoverPanel(key, p.x, p.y);
    });
    canvas.addEventListener('pointerleave', () => game.leavePanel());
  };
  bindPanel(canvasA, 'a');
  bindPanel(canvasB, 'b');

  hud.btnHint.addEventListener('click', () => game.useHint());
  hud.btnMag.addEventListener('click', () => game.toggleMag());
  hud.btnPause.addEventListener('click', () => game.togglePause());
  hud.btnRestart.addEventListener('click', () => game.restart());

  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    const key = event.key.toLowerCase();
    const mode = game.state.mode;
    if (key === 'h') game.useHint();
    else if (key === 'm') game.toggleMag();
    else if (key === 'p' || key === 'escape') game.togglePause();
    else if (key === 'r' && mode !== 'title') game.restart();
    else if ((key === 'n' || key === 'enter') && mode === 'complete') game.next();
    else if (key === 'enter' && mode === 'title') game.startLevel(0);
    else return;
    event.preventDefault();
  });
}
