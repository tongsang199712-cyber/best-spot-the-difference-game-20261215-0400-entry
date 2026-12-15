// Panel rendering: the two painted pictures plus everything drawn over
// them — found markers with a pop, wrong-click crosses, the hint pulse,
// floating score popups and the magnifier lens.
//
// Each scene is painted once into an offscreen canvas at twice the logical
// size; a frame then blits that picture and draws the overlays in logical
// coordinates, so the hunt stays smooth no matter how rich the scene is.

import { PANEL_H, PANEL_W } from './paint.js';

const SCALE = 2;
const LENS_RADIUS = 66;
const LENS_ZOOM = 2.2;

function makePanel(canvas) {
  const scene = document.createElement('canvas');
  scene.width = PANEL_W * SCALE;
  scene.height = PANEL_H * SCALE;
  return { canvas, ctx: canvas.getContext('2d'), scene, sceneCtx: scene.getContext('2d') };
}

export function makePanels(canvasA, canvasB) {
  return { a: makePanel(canvasA), b: makePanel(canvasB) };
}

/** Paint both panels of a level: original on the left, twin on the right. */
export function renderScene(panels, level) {
  for (const [panel, twin] of [[panels.a, false], [panels.b, true]]) {
    const c = panel.sceneCtx;
    c.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    c.clearRect(0, 0, PANEL_W, PANEL_H);
    level.paint(c, twin);
  }
}

function drawMarker(ctx, diff, ageMs) {
  // Pop in with a small overshoot, then settle.
  const t = Math.min(1, ageMs / 260);
  const pop = 1 + 0.55 * Math.sin(t * Math.PI) * (1 - t) + (1 - t) * 0.35;
  const r = Math.max(17, diff.r * 0.82) * pop;
  ctx.strokeStyle = 'rgba(255,255,255,0.95)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#2ed573';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.stroke();
  // Check mark.
  ctx.strokeStyle = '#2ed573';
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(diff.x - r * 0.42, diff.y + r * 0.02);
  ctx.lineTo(diff.x - r * 0.12, diff.y + r * 0.34);
  ctx.lineTo(diff.x + r * 0.46, diff.y - r * 0.36);
  ctx.stroke();
}

function drawReveal(ctx, diff, now) {
  const pulse = 0.65 + 0.35 * Math.sin(now / 240);
  ctx.strokeStyle = `rgba(255,159,67,${pulse})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([7, 5]);
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, Math.max(17, diff.r * 0.82), 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawWrong(ctx, mark, now) {
  const age = now - mark.t0;
  if (age > 700) return;
  const alpha = 1 - age / 700;
  const s = 11;
  ctx.strokeStyle = `rgba(255,71,87,${alpha})`;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(mark.x - s, mark.y - s);
  ctx.lineTo(mark.x + s, mark.y + s);
  ctx.moveTo(mark.x + s, mark.y - s);
  ctx.lineTo(mark.x - s, mark.y + s);
  ctx.stroke();
}

function drawHintPulse(ctx, diff, ageMs) {
  // A warm glow disc so the hint reads even at thumbnail size, then three
  // expanding rings that stay bold through most of their travel.
  const breathe = 0.16 + 0.07 * Math.sin(ageMs / 180);
  ctx.fillStyle = `rgba(255,209,102,${breathe})`;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, 30, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 3; i++) {
    const phase = ((ageMs / 700) + i / 3) % 1;
    const r = 9 + phase * 36;
    ctx.strokeStyle = `rgba(255,209,102,${0.95 * (1 - phase * 0.75)})`;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = `rgba(255,255,255,${0.5 * (1 - phase)})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r + 3.4, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, 4.5, 0, Math.PI * 2);
  ctx.fill();
}

function drawPopup(ctx, popup, now) {
  const age = now - popup.t0;
  if (age > 1100) return;
  const rise = (age / 1100) * 34;
  const alpha = 1 - Math.max(0, (age - 650) / 450);
  ctx.font = '800 19px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.lineWidth = 4;
  ctx.strokeStyle = `rgba(16,23,43,${alpha})`;
  ctx.strokeText(popup.text, popup.x, popup.y - 14 - rise);
  ctx.fillStyle = `rgba(255,209,102,${alpha})`;
  ctx.fillText(popup.text, popup.x, popup.y - 14 - rise);
}

function drawLens(ctx, panel, x, y) {
  const srcHalf = (LENS_RADIUS / LENS_ZOOM) * SCALE;
  const cx = x * SCALE;
  const cy = y * SCALE;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, LENS_RADIUS, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#0a0f20';
  ctx.fillRect(x - LENS_RADIUS, y - LENS_RADIUS, LENS_RADIUS * 2, LENS_RADIUS * 2);
  ctx.drawImage(
    panel.scene,
    cx - srcHalf, cy - srcHalf, srcHalf * 2, srcHalf * 2,
    x - LENS_RADIUS, y - LENS_RADIUS, LENS_RADIUS * 2, LENS_RADIUS * 2,
  );
  ctx.restore();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, LENS_RADIUS, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y, LENS_RADIUS - 4, 0, Math.PI * 2);
  ctx.stroke();
  // Handle.
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + LENS_RADIUS * 0.72, y + LENS_RADIUS * 0.72);
  ctx.lineTo(x + LENS_RADIUS * 1.12, y + LENS_RADIUS * 1.12);
  ctx.stroke();
  // Crosshair.
  ctx.strokeStyle = 'rgba(255,209,102,0.75)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x - 9, y);
  ctx.lineTo(x + 9, y);
  ctx.moveTo(x, y - 9);
  ctx.lineTo(x, y + 9);
  ctx.stroke();
}

/**
 * Draw one frame. `view` carries everything the overlays need:
 * { level, found:Set, foundAt:Map, wrongMarks:[], hint:{index,t0}|null,
 *   popups:[], mag:{panel:'a'|'b', x, y}|null, reveal:boolean, now }
 */
export function drawPanels(panels, view) {
  const { level, now } = view;
  for (const key of ['a', 'b']) {
    const panel = panels[key];
    const ctx = panel.ctx;
    ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    ctx.clearRect(0, 0, PANEL_W, PANEL_H);
    ctx.drawImage(panel.scene, 0, 0, PANEL_W, PANEL_H);

    level.diffs.forEach((diff, i) => {
      if (view.found.has(i)) {
        drawMarker(ctx, diff, now - (view.foundAt.get(i) ?? now));
      } else if (view.reveal) {
        drawReveal(ctx, diff, now);
      }
    });

    if (view.hint && view.hint.t0 + 2600 > now) {
      drawHintPulse(ctx, level.diffs[view.hint.index], now - view.hint.t0);
    }

    for (const mark of view.wrongMarks) {
      if (mark.panel === key) drawWrong(ctx, mark, now);
    }
    for (const popup of view.popups) {
      if (popup.panel === key) drawPopup(ctx, popup, now);
    }

    if (view.mag && view.mag.panel === key) {
      drawLens(ctx, panel, view.mag.x, view.mag.y);
    }
  }
}
