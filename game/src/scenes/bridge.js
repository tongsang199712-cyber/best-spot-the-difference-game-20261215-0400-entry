// Scene 4 — Starship Bridge. Eight differences among the consoles: the
// planet's ring, a chart bar, the robot's antenna light, the captain's
// cushion, a bright star, the hologram's colour, a lit button and the
// valve wheel.

import { circ, ell, line, makeRng, poly, rect, ring, rrect, scatter, star, text } from '../paint.js';

export const DIFFS = [
  { x: 280, y: 102, r: 31, label: 'the planet ring' },
  { x: 108, y: 205, r: 25, label: 'the chart' },
  { x: 478, y: 254, r: 23, label: 'the robot light' },
  { x: 280, y: 302, r: 29, label: 'the chair cushion' },
  { x: 175, y: 68, r: 23, label: 'a bright star' },
  { x: 400, y: 185, r: 27, label: 'the hologram' },
  { x: 103, y: 313, r: 23, label: 'a console button' },
  { x: 502, y: 138, r: 25, label: 'the valve wheel' },
];

function paintViewport(ctx, twin) {
  rrect(ctx, 140, 22, 280, 150, 18, '#3d4a7d');
  rrect(ctx, 148, 30, 264, 134, 14, '#070b1d');
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(148, 30, 264, 134, 14);
  ctx.clip();
  const rng = makeRng(4404);
  scatter(ctx, rng, 70, 152, 34, 256, 126, 0.6, 1.5, '#ffffff');
  scatter(ctx, rng, 16, 152, 34, 256, 126, 1.2, 2.0, '#aee2ff');
  if (!twin) star(ctx, 175, 68, 9, '#ffd93b');
  star(ctx, 392, 52, 6, '#ffffff');
  star(ctx, 210, 138, 5, '#ffffff');
  // Ringed planet.
  if (!twin) {
    ctx.strokeStyle = '#f7dc6f';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(280, 102, 58, 15, -0.18, 0, Math.PI * 2);
    ctx.stroke();
  }
  circ(ctx, 280, 102, 34, '#e67e22');
  ell(ctx, 280, 92, 34, 9, '#f39c12');
  ell(ctx, 280, 108, 32, 8, '#d35400');
  circ(ctx, 266, 94, 6, '#f5b041');
  circ(ctx, 296, 112, 4, '#ba4a00');
  if (!twin) {
    ctx.strokeStyle = '#f9e79f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(280, 102, 58, 15, -0.18, Math.PI * 0.05, Math.PI * 0.95);
    ctx.stroke();
  }
  // Small moon.
  circ(ctx, 352, 128, 10, '#d5d8dc');
  circ(ctx, 349, 125, 2.4, '#aeb6bf');
  ctx.restore();
  text(ctx, 'MAIN VIEWER', 280, 182, 10, '#8fa0cc');
}

function paintChartScreen(ctx, twin) {
  rrect(ctx, 48, 156, 122, 96, 8, '#1b2547');
  rrect(ctx, 54, 162, 110, 84, 6, '#0d2b26');
  const heights = [26, 40, twin ? 62 : 34, 48, 30];
  const colors = ['#2ed573', '#2ed573', '#ffd93b', '#2ed573', '#2ed573'];
  heights.forEach((h, i) => {
    rect(ctx, 64 + i * 20, 238 - h, 13, h, colors[i]);
  });
  line(ctx, 60, 238, 158, 238, 2, '#2ed573');
  text(ctx, 'POWER', 109, 172, 10, '#8be9c9');
}

function paintRobot(ctx, twin) {
  // The robot stands on the floor in front of its console, feet at y=370.
  ell(ctx, 478, 372, 26, 5, 'rgba(0,0,0,0.3)');
  rrect(ctx, 456, 300, 44, 52, 10, '#95a5a6');
  rrect(ctx, 465, 312, 26, 18, 4, '#2c3e50');
  circ(ctx, 472, 321, 3, '#2ed573');
  circ(ctx, 484, 321, 3, '#ff4757');
  rect(ctx, 446, 306, 10, 30, '#7f8c8d');
  rect(ctx, 500, 306, 10, 30, '#7f8c8d');
  rect(ctx, 465, 352, 10, 14, '#7f8c8d');
  rect(ctx, 481, 352, 10, 14, '#7f8c8d');
  circ(ctx, 478, 286, 16, '#bdc3c7');
  circ(ctx, 472, 284, 3.4, '#2c3e50');
  circ(ctx, 484, 284, 3.4, '#2c3e50');
  line(ctx, 471, 294, 485, 294, 2.5, '#2c3e50');
  line(ctx, 478, 270, 478, 258, 3, '#7f8c8d');
  circ(ctx, 478, 254, 5.5, twin ? '#ff4757' : '#2ed573');
  ring(ctx, 478, 254, 9, 2, twin ? 'rgba(255,71,87,0.4)' : 'rgba(46,213,115,0.4)');
}

function paintConsoles(ctx, twin) {
  // Left console with a button grid; one button is lit in the original.
  poly(ctx, [[24, 362], [36, 288], [168, 288], [180, 362]], '#2c3e50');
  poly(ctx, [[36, 288], [168, 288], [164, 300], [40, 300]], '#46579c');
  const rng = makeRng(4405);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 5; c++) {
      const bx = 52 + c * 22;
      const by = 308 + r * 16;
      const lit = rng() > 0.45;
      rrect(ctx, bx, by, 15, 10, 3, lit ? '#2ed573' : '#57606f');
    }
  }
  // One grid button is lit amber in the original and dark in the twin.
  rrect(ctx, 96, 308, 15, 10, 3, twin ? '#57606f' : '#ffd93b');
  if (!twin) ring(ctx, 103, 313, 11, 2, 'rgba(255,217,59,0.45)');

  // Right console with a radar screen.
  poly(ctx, [[380, 362], [392, 288], [524, 288], [536, 362]], '#2c3e50');
  poly(ctx, [[392, 288], [524, 288], [520, 300], [396, 300]], '#46579c');
  rrect(ctx, 396, 306, 56, 44, 6, '#0d2b26');
  ring(ctx, 424, 328, 16, 2, '#2ed573');
  ring(ctx, 424, 328, 9, 2, 'rgba(46,213,115,0.5)');
  line(ctx, 424, 328, 435, 317, 2, '#2ed573');
  circ(ctx, 433, 321, 2.6, '#ffd93b');
  for (let i = 0; i < 3; i++) {
    rrect(ctx, 398 + i * 16, 354, 11, 6, 2, i === 1 ? '#ff9f43' : '#2ed573');
  }
}

function paintHologram(ctx, twin) {
  poly(ctx, [[372, 262], [428, 262], [438, 288], [362, 288]], '#46579c');
  ell(ctx, 400, 262, 28, 6, '#33427a');
  poly(ctx, [[388, 258], [412, 258], [428, 200], [372, 200]], twin ? 'rgba(255,95,162,0.14)' : 'rgba(84,199,236,0.14)');
  const hue = twin ? '#ff5fa2' : '#54c7ec';
  circ(ctx, 400, 185, 21, twin ? 'rgba(255,95,162,0.25)' : 'rgba(84,199,236,0.25)');
  ring(ctx, 400, 185, 21, 2.5, hue);
  ctx.strokeStyle = hue;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(400, 185, 21, 8, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(400, 185, 8, 21, 0, 0, Math.PI * 2);
  ctx.stroke();
  circ(ctx, 432, 162, 4, hue);
}

export function paintBridge(ctx, twin) {
  rect(ctx, 0, 0, 560, 420, '#141b33');
  // Wall panels.
  for (let x = 0; x < 560; x += 80) line(ctx, x, 0, x, 330, 2, 'rgba(70,87,156,0.35)');
  line(ctx, 0, 330, 560, 330, 3, '#33427a');
  // Floor with perspective strips.
  poly(ctx, [[0, 330], [560, 330], [560, 420], [0, 420]], '#1b2547');
  line(ctx, 120, 330, 40, 420, 3, 'rgba(84,199,236,0.35)');
  line(ctx, 440, 330, 520, 420, 3, 'rgba(84,199,236,0.35)');
  rect(ctx, 0, 366, 560, 5, 'rgba(84,199,236,0.20)');

  // Pipes along the top corners; the right one carries a valve wheel.
  rect(ctx, 0, 18, 120, 14, '#57606f');
  rect(ctx, 440, 18, 120, 14, '#57606f');
  rect(ctx, 494, 32, 14, 90, '#57606f');
  rect(ctx, 52, 32, 14, 70, '#57606f');
  if (!twin) {
    ring(ctx, 502, 138, 14, 4, '#e74c3c');
    line(ctx, 502, 124, 502, 152, 3.5, '#e74c3c');
    line(ctx, 488, 138, 516, 138, 3.5, '#e74c3c');
    circ(ctx, 502, 138, 4, '#922b21');
  } else {
    rect(ctx, 494, 122, 14, 16, '#57606f');
  }

  // Small wall screens.
  rrect(ctx, 470, 176, 62, 44, 6, '#1b2547');
  rrect(ctx, 475, 181, 52, 34, 4, '#0d2b26');
  line(ctx, 480, 206, 492, 194, 2.5, '#2ed573');
  line(ctx, 492, 194, 502, 200, 2.5, '#2ed573');
  line(ctx, 502, 200, 514, 188, 2.5, '#ffd93b');
  rrect(ctx, 30, 120, 62, 30, 6, '#1b2547');
  text(ctx, 'O2 98%', 61, 136, 12, '#8be9c9');

  paintViewport(ctx, twin);
  paintChartScreen(ctx, twin);
  paintHologram(ctx, twin);
  paintConsoles(ctx, twin);

  // Captain's chair in the middle.
  ell(ctx, 280, 372, 46, 8, 'rgba(0,0,0,0.35)');
  rect(ctx, 272, 330, 16, 36, '#57606f');
  ell(ctx, 280, 368, 30, 7, '#2c3e50');
  rrect(ctx, 240, 238, 80, 66, 14, '#33427a');
  rrect(ctx, 250, 248, 60, 48, 10, twin ? '#148f77' : '#7d3c98');
  rrect(ctx, 238, 296, 84, 22, 9, twin ? '#1abc9c' : '#8e44ad');
  rrect(ctx, 228, 282, 16, 34, 7, '#2c3e50');
  rrect(ctx, 316, 282, 16, 34, 7, '#2c3e50');
  circ(ctx, 236, 290, 3.4, '#ff4757');
  circ(ctx, 324, 290, 3.4, '#2ed573');

  paintRobot(ctx, twin);
}
