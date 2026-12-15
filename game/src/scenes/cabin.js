// Scene 6 — Snowy Cabin. Ten differences in the snow: the snowman's
// scarf, the chimney smoke, the cabin window, a bauble, the sled, the
// lantern, a bright star, the woodpile, a footprint and the icicles.

import { circ, ell, line, makeRng, poly, rect, ring, scatter, star, tri } from '../paint.js';

export const DIFFS = [
  { x: 130, y: 279, r: 23, label: "the snowman's scarf" },
  { x: 402, y: 74, r: 25, label: 'the chimney smoke' },
  { x: 422, y: 216, r: 24, label: 'the cabin window' },
  { x: 82, y: 185, r: 23, label: 'a bauble' },
  { x: 300, y: 342, r: 27, label: 'the sled' },
  { x: 215, y: 250, r: 25, label: 'the lantern' },
  { x: 200, y: 62, r: 21, label: 'a bright star' },
  { x: 492, y: 302, r: 21, label: 'the woodpile' },
  { x: 252, y: 368, r: 21, label: 'a footprint' },
  { x: 358, y: 209, r: 21, label: 'the icicles' },
];

function paintPine(ctx, twin) {
  rect(ctx, 74, 262, 12, 34, '#6e4520');
  tri(ctx, 80, 108, 38, 196, 122, 196, '#1e6b4a');
  tri(ctx, 80, 150, 28, 244, 132, 244, '#20734e');
  tri(ctx, 80, 196, 22, 292, 138, 292, '#1e6b4a');
  ell(ctx, 80, 150, 30, 7, 'rgba(255,255,255,0.35)');
  ell(ctx, 80, 204, 36, 7, 'rgba(255,255,255,0.3)');
  star(ctx, 80, 104, 10, '#ffd93b');
  const baubles = [
    [82, 185, '#e74c3c'], [62, 215, '#f7dc6f'], [100, 220, '#54c7ec'],
    [70, 250, '#f194c8'], [96, 258, '#e74c3c'], [80, 158, '#54c7ec'],
    [52, 262, '#f7dc6f'], [112, 266, '#f194c8'],
  ];
  baubles.forEach(([bx, by, color], i) => {
    if (i === 0 && twin) return; // the missing bauble
    circ(ctx, bx, by, 5, color);
    circ(ctx, bx - 1.6, by - 1.6, 1.6, 'rgba(255,255,255,0.7)');
  });
}

function paintSnowman(ctx, twin) {
  ell(ctx, 130, 362, 34, 6, 'rgba(90,120,180,0.25)');
  circ(ctx, 130, 332, 30, '#ffffff');
  circ(ctx, 130, 292, 21, '#ffffff');
  circ(ctx, 130, 262, 15, '#ffffff');
  circ(ctx, 125, 259, 2.2, '#1a1a1a');
  circ(ctx, 135, 259, 2.2, '#1a1a1a');
  tri(ctx, 130, 263, 146, 267, 130, 268, '#e67e22');
  line(ctx, 112, 288, 92, 272, 4, '#6e4520');
  line(ctx, 148, 288, 168, 274, 4, '#6e4520');
  circ(ctx, 130, 288, 2.6, '#1a1a1a');
  circ(ctx, 130, 300, 2.6, '#1a1a1a');
  circ(ctx, 130, 326, 2.6, '#1a1a1a');
  circ(ctx, 130, 340, 2.6, '#1a1a1a');
  const scarf = twin ? '#229954' : '#e74c3c';
  rect(ctx, 114, 272, 32, 10, scarf);
  rect(ctx, 138, 280, 9, 20, scarf);
  rect(ctx, 138, 294, 9, 3, 'rgba(255,255,255,0.5)');
  rect(ctx, 114, 276, 32, 3, 'rgba(255,255,255,0.35)');
}

function paintCabinHouse(ctx, twin) {
  // Chimney and smoke.
  rect(ctx, 388, 104, 24, 48, '#7f8c8d');
  rect(ctx, 384, 98, 32, 9, '#5a6b7a');
  ell(ctx, 400, 98, 18, 5, '#ffffff');
  circ(ctx, 400, 88, 9, 'rgba(255,255,255,0.75)');
  circ(ctx, 392, 74, 11, 'rgba(255,255,255,0.6)');
  if (!twin) circ(ctx, 404, 58, 13, 'rgba(255,255,255,0.45)');
  // Log walls.
  rect(ctx, 330, 198, 150, 124, '#8a5a30');
  for (let y = 210; y < 320; y += 14) line(ctx, 330, y, 480, y, 3, 'rgba(74,47,22,0.55)');
  // Roof with snow.
  poly(ctx, [[318, 200], [492, 200], [405, 136]], '#6e4520');
  poly(ctx, [[330, 192], [480, 192], [405, 140]], '#ffffff');
  poly(ctx, [[330, 192], [480, 192], [470, 200], [340, 200]], '#eef4ff');
  // Icicles along the eave; one is missing in the twin.
  const icicles = [340, 358, 376, 428, 446, 464];
  icicles.forEach((ix, i) => {
    if (i === 1 && twin) return;
    tri(ctx, ix - 4, 200, ix + 4, 200, ix, 200 + (i % 2 === 0 ? 18 : 13), '#cfe9ff');
  });
  // Window: warm in the original, dark in the twin.
  rect(ctx, 404, 200, 36, 32, '#4a2f16');
  rect(ctx, 407, 203, 30, 26, twin ? '#243447' : '#ffd93b');
  line(ctx, 422, 203, 422, 229, 3, '#4a2f16');
  line(ctx, 407, 216, 437, 216, 3, '#4a2f16');
  if (!twin) ell(ctx, 422, 238, 26, 5, 'rgba(255,217,59,0.3)');
  // Door with a wreath.
  rect(ctx, 346, 240, 34, 82, '#5d3719');
  ring(ctx, 363, 262, 10, 4, '#1e8449');
  circ(ctx, 363, 253, 2.6, '#e74c3c');
  circ(ctx, 355, 267, 2.6, '#e74c3c');
  circ(ctx, 371, 267, 2.6, '#e74c3c');
  circ(ctx, 374, 282, 2.6, '#ffd93b');
  // Woodpile beside the cabin; the twin stacks one log higher.
  const log = (x, y) => {
    circ(ctx, x, y, 9, '#a9713d');
    circ(ctx, x, y, 5.5, '#d9a05b');
    circ(ctx, x, y, 2, '#8a5a30');
  };
  log(492, 330); log(510, 330); log(528, 330);
  log(501, 315); log(519, 315);
  if (twin) log(492, 302);
  rect(ctx, 482, 340, 58, 5, '#6e4520');
}

function paintSled(ctx, twin) {
  const body = twin ? '#2e86de' : '#e74c3c';
  ell(ctx, 300, 360, 44, 5, 'rgba(90,120,180,0.25)');
  line(ctx, 262, 356, 338, 356, 4, '#5a6b7a');
  ctx.strokeStyle = '#5a6b7a';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(340, 348, 9, Math.PI * 1.5, Math.PI * 0.4);
  ctx.stroke();
  rect(ctx, 268, 336, 66, 7, body);
  rect(ctx, 274, 326, 54, 6, body);
  line(ctx, 278, 336, 278, 348, 4, body);
  line(ctx, 324, 336, 324, 348, 4, body);
  line(ctx, 334, 340, 356, 330, 2.5, '#8a5a30');
}

function paintLantern(ctx, twin) {
  rect(ctx, 211, 262, 8, 72, '#4a2f16');
  line(ctx, 215, 262, 215, 240, 3, '#4a2f16');
  rect(ctx, 202, 238, 26, 26, '#2c3e50');
  rect(ctx, 206, 242, 18, 18, twin ? '#3a4a5e' : '#ffd93b');
  tri(ctx, 200, 238, 230, 238, 215, 228, '#2c3e50');
  ell(ctx, 215, 228, 10, 3, '#ffffff');
  if (!twin) {
    ring(ctx, 215, 251, 20, 3, 'rgba(255,217,59,0.35)');
    ell(ctx, 215, 336, 26, 5, 'rgba(255,217,59,0.3)');
  }
}

export function paintCabin(ctx, twin) {
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, '#0d1b3e');
  sky.addColorStop(1, '#2b4a7a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 560, 300);

  const rng = makeRng(6606);
  scatter(ctx, rng, 70, 6, 6, 548, 190, 0.6, 1.6, 'rgba(255,255,255,0.85)');
  if (!twin) star(ctx, 200, 62, 8, '#ffd93b');
  star(ctx, 90, 40, 5, '#ffffff');
  star(ctx, 320, 84, 5, '#ffffff');

  // Crescent moon.
  circ(ctx, 492, 54, 19, '#fdf6e3');
  circ(ctx, 502, 47, 16, '#16294f');

  // Distant pine silhouettes.
  for (const [px, ph] of [[180, 90], [240, 70], [300, 96], [540, 80]]) {
    tri(ctx, px, 300 - ph, px - ph * 0.32, 300, px + ph * 0.32, 300, '#16324a');
  }

  // Snow ground with drifts.
  rect(ctx, 0, 298, 560, 122, '#eef4ff');
  ell(ctx, 120, 306, 150, 16, '#ffffff');
  ell(ctx, 430, 310, 170, 15, '#ffffff');
  ell(ctx, 280, 396, 200, 22, 'rgba(180,205,240,0.35)');
  scatter(ctx, rng, 40, 8, 320, 544, 92, 0.8, 1.8, 'rgba(255,255,255,0.9)');

  // Footprints wandering from the lantern toward the cabin.
  const prints = [[196, 392], [214, 382], [232, 374], [270, 360], [288, 352], [306, 344]];
  prints.forEach(([fx, fy]) => {
    ell(ctx, fx, fy, 7, 4, 'rgba(140,170,220,0.55)');
    ell(ctx, fx + 12, fy + 5, 7, 4, 'rgba(140,170,220,0.45)');
  });
  if (twin) {
    ell(ctx, 252, 368, 7, 4, 'rgba(140,170,220,0.55)');
    ell(ctx, 264, 373, 7, 4, 'rgba(140,170,220,0.45)');
  }

  paintPine(ctx, twin);
  paintSnowman(ctx, twin);
  paintCabinHouse(ctx, twin);
  paintSled(ctx, twin);
  paintLantern(ctx, twin);

  // A small fence run on the right.
  rect(ctx, 500, 356, 60, 5, '#6e4520');
  rect(ctx, 508, 342, 7, 26, '#8a5a30');
  rect(ctx, 532, 342, 7, 26, '#8a5a30');
  ell(ctx, 512, 342, 7, 3, '#ffffff');
  ell(ctx, 536, 342, 7, 3, '#ffffff');
}
