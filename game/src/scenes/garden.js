// Scene 2 — Garden. Six differences among the flowers: a missing apple,
// the bird's colour, a butterfly, the sunflower's petals, the watering can
// and an extra cloud.

import { circ, ell, line, makeRng, poly, rect, scatter, skyGradient, tri } from '../paint.js';

export const DIFFS = [
  { x: 140, y: 118, r: 24, label: 'an apple' },
  { x: 420, y: 110, r: 26, label: 'the bird' },
  { x: 300, y: 182, r: 24, label: 'the butterfly' },
  { x: 90, y: 288, r: 27, label: 'the sunflower' },
  { x: 468, y: 332, r: 27, label: 'the watering can' },
  { x: 255, y: 56, r: 28, label: 'a cloud' },
];

function paintCloud(ctx, x, y, s) {
  ell(ctx, x, y, 34 * s, 13 * s, '#ffffff');
  ell(ctx, x - 22 * s, y + 3 * s, 22 * s, 10 * s, '#ffffff');
  ell(ctx, x + 24 * s, y + 3 * s, 24 * s, 11 * s, '#ffffff');
}

function paintTree(ctx, twin) {
  rect(ctx, 132, 196, 16, 84, '#7a4a26');
  line(ctx, 140, 210, 112, 178, 7, '#7a4a26');
  line(ctx, 140, 204, 172, 174, 7, '#7a4a26');
  circ(ctx, 140, 128, 58, '#2e8b57');
  circ(ctx, 98, 150, 40, '#3aa655');
  circ(ctx, 184, 148, 42, '#27914f');
  circ(ctx, 140, 104, 44, '#35a05c');
  circ(ctx, 112, 116, 30, '#3aa655');
  circ(ctx, 172, 118, 30, '#2e8b57');
  const apples = [
    [140, 118], [104, 142], [176, 140], [122, 88], [162, 92],
    [92, 168], [196, 168], [140, 158], [116, 122], [168, 162],
  ];
  apples.forEach(([ax, ay], i) => {
    if (i === 0 && twin) return; // the missing apple
    circ(ctx, ax, ay, 7, '#e74c3c');
    ell(ctx, ax + 3, ay - 6, 4, 2.4, '#2e8b57');
    circ(ctx, ax - 2, ay - 2, 2, 'rgba(255,255,255,0.65)');
  });
}

function paintBird(ctx, twin) {
  line(ctx, 560, 92, 402, 118, 6, '#7a4a26');
  line(ctx, 470, 106, 448, 88, 4, '#7a4a26');
  ell(ctx, 496, 96, 12, 6, '#3aa655');
  ell(ctx, 528, 90, 12, 6, '#2e8b57');
  const body = twin ? '#2e86de' : '#e74c3c';
  const wing = twin ? '#1b4f72' : '#922b21';
  ell(ctx, 420, 110, 17, 12, body);
  circ(ctx, 435, 101, 9, body);
  tri(ctx, 443, 101, 453, 104, 443, 107, '#f39c12');
  circ(ctx, 437, 99, 2.2, '#1a1a1a');
  ell(ctx, 418, 111, 10, 6, wing);
  poly(ctx, [[405, 112], [390, 104], [392, 118]], wing);
  line(ctx, 418, 121, 418, 127, 2, '#333333');
  line(ctx, 426, 121, 426, 127, 2, '#333333');
}

function paintButterfly(ctx) {
  ell(ctx, 288, 174, 13, 9, '#af7ac5');
  ell(ctx, 312, 174, 13, 9, '#af7ac5');
  ell(ctx, 290, 190, 10, 7, '#d2b4de');
  ell(ctx, 310, 190, 10, 7, '#d2b4de');
  ell(ctx, 300, 182, 3.5, 11, '#4a235a');
  line(ctx, 298, 172, 292, 163, 1.8, '#4a235a');
  line(ctx, 302, 172, 308, 163, 1.8, '#4a235a');
  circ(ctx, 288, 174, 3, '#f9e79f');
  circ(ctx, 312, 174, 3, '#f9e79f');
}

function paintSunflower(ctx, twin) {
  line(ctx, 90, 360, 90, 300, 5, '#1e8449');
  ell(ctx, 78, 332, 12, 6, '#2e8b57');
  ell(ctx, 102, 344, 12, 6, '#3aa655');
  const petal = twin ? '#f194c8' : '#f7dc6f';
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    ell(ctx, 90 + Math.cos(a) * 17, 288 + Math.sin(a) * 17, 8, 5, petal);
  }
  circ(ctx, 90, 288, 12, '#6e4520');
  circ(ctx, 86, 285, 1.8, '#4a2f16');
  circ(ctx, 94, 290, 1.8, '#4a2f16');
  circ(ctx, 90, 294, 1.8, '#4a2f16');
}

function paintWateringCan(ctx, twin) {
  const body = twin ? '#e67e22' : '#229954';
  const dark = twin ? '#a3540f' : '#145a32';
  ell(ctx, 468, 358, 26, 5, 'rgba(0,0,0,0.18)');
  rect(ctx, 448, 322, 40, 30, body);
  ell(ctx, 468, 322, 20, 5, dark);
  poly(ctx, [[488, 330], [512, 318], [514, 326], [490, 340]], body);
  circ(ctx, 514, 322, 5, dark);
  ctx.strokeStyle = dark;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(448, 334, 10, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(468, 322, 13, Math.PI, Math.PI * 2);
  ctx.stroke();
}

export function paintGarden(ctx, twin) {
  skyGradient(ctx, '#7ec8f7', '#dff4ff');
  // Sun with rays.
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    line(ctx, 66 + Math.cos(a) * 26, 58 + Math.sin(a) * 26, 66 + Math.cos(a) * 36, 58 + Math.sin(a) * 36, 4, '#f7dc6f');
  }
  circ(ctx, 66, 58, 21, '#ffd93b');
  circ(ctx, 59, 54, 3, '#b7950b');
  circ(ctx, 73, 54, 3, '#b7950b');

  paintCloud(ctx, 150, 52, 0.9);
  paintCloud(ctx, 430, 44, 1.05);
  paintCloud(ctx, 350, 92, 0.7);
  if (twin) paintCloud(ctx, 255, 56, 0.95);

  // Distant hills and the lawn.
  ell(ctx, 90, 268, 190, 42, '#8fd07a');
  ell(ctx, 470, 262, 210, 46, '#7cc46a');
  rect(ctx, 0, 262, 560, 158, '#5fb457');
  const g = ctx.createLinearGradient(0, 262, 0, 420);
  g.addColorStop(0, 'rgba(255,255,255,0.14)');
  g.addColorStop(1, 'rgba(0,0,0,0.10)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 262, 560, 158);

  // Fence with a gate gap in the middle.
  rect(ctx, 0, 240, 560, 7, '#a9713d');
  rect(ctx, 0, 262, 560, 7, '#a9713d');
  for (let x = 8; x < 560; x += 34) {
    if (x > 252 && x < 312) continue;
    poly(ctx, [[x, 278], [x, 232], [x + 8, 224], [x + 16, 232], [x + 16, 278]], '#c08547');
  }

  paintTree(ctx, twin);
  paintBird(ctx, twin);
  if (!twin) paintButterfly(ctx);

  // Stepping stones through the gate.
  ell(ctx, 282, 292, 20, 7, '#bdc3c7');
  ell(ctx, 276, 322, 24, 8, '#aeb6bf');
  ell(ctx, 286, 356, 28, 9, '#bdc3c7');
  ell(ctx, 278, 392, 32, 10, '#aeb6bf');

  // Flower beds.
  const rng = makeRng(2202);
  const petalColors = ['#f194c8', '#f7dc6f', '#ffffff', '#e74c3c', '#af7ac5'];
  for (let i = 0; i < 46; i++) {
    const left = i < 24;
    const fx = left ? 18 + rng() * 200 : 330 + rng() * 205;
    const fy = 296 + rng() * 108;
    circ(ctx, fx, fy, 3.4, petalColors[Math.floor(rng() * petalColors.length)]);
    circ(ctx, fx, fy, 1.4, '#f39c12');
  }
  scatter(ctx, rng, 60, 6, 280, 548, 132, 0.8, 1.8, 'rgba(30,132,73,0.5)');

  // Bush with berries.
  circ(ctx, 356, 316, 26, '#2e8b57');
  circ(ctx, 382, 326, 22, '#27914f');
  circ(ctx, 334, 328, 20, '#3aa655');
  circ(ctx, 348, 308, 3.4, '#e74c3c');
  circ(ctx, 368, 320, 3.4, '#e74c3c');
  circ(ctx, 340, 326, 3.4, '#e74c3c');
  circ(ctx, 380, 310, 3.4, '#e74c3c');

  // Beehive.
  ell(ctx, 522, 306, 22, 8, '#b7950b');
  ell(ctx, 522, 294, 19, 8, '#d4ac0d');
  ell(ctx, 522, 282, 15, 7, '#b7950b');
  ell(ctx, 522, 271, 10, 6, '#d4ac0d');
  ell(ctx, 522, 310, 6, 4, '#6e4520');

  paintSunflower(ctx, twin);
  paintWateringCan(ctx, twin);

  // A second, smaller sunflower for company.
  line(ctx, 196, 372, 196, 332, 4, '#1e8449');
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5;
    ell(ctx, 196 + Math.cos(a) * 11, 324 + Math.sin(a) * 11, 5.5, 3.5, '#f7dc6f');
  }
  circ(ctx, 196, 324, 8, '#6e4520');
}
