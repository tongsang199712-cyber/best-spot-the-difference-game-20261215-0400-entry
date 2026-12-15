// Scene 3 — Harbor at Dusk. Seven differences under a purple sky: the
// lighthouse beam, the buoy, the sail stripe, the moon, a gull, the crate
// stack and the harbor-house window.

import { circ, ell, line, makeRng, poly, rect, scatter, tri } from '../paint.js';

export const DIFFS = [
  { x: 438, y: 104, r: 30, label: 'the lighthouse beam' },
  { x: 180, y: 312, r: 25, label: 'the buoy' },
  { x: 300, y: 224, r: 27, label: 'the sail stripe' },
  { x: 90, y: 70, r: 27, label: 'the moon' },
  { x: 225, y: 100, r: 24, label: 'a gull' },
  { x: 425, y: 298, r: 26, label: 'the crate stack' },
  { x: 62, y: 212, r: 23, label: 'the house window' },
];

function paintGull(ctx, x, y, s) {
  ctx.strokeStyle = '#fdf6e3';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 8 * s, y, 8 * s, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 8 * s, y, 8 * s, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
}

function paintLighthouse(ctx, twin) {
  // Rocky point.
  ell(ctx, 492, 252, 58, 20, '#4a4a5e');
  ell(ctx, 470, 244, 34, 14, '#5a5a72');
  // Tower with red and white bands.
  poly(ctx, [[474, 240], [480, 110], [504, 110], [510, 240]], '#f4f6fb');
  poly(ctx, [[478, 196], [506, 196], [508, 222], [476, 222]], '#e74c3c');
  poly(ctx, [[481, 140], [503, 140], [505, 164], [480, 164]], '#e74c3c');
  rect(ctx, 478, 96, 28, 16, '#2c3e50');
  circ(ctx, 492, 104, 6, twin ? '#5a5a72' : '#ffd93b');
  poly(ctx, [[472, 96], [512, 96], [492, 78]], '#c0392b');
  rect(ctx, 488, 216, 8, 14, '#2c3e50');
  if (!twin) {
    poly(ctx, [[488, 99], [326, 128], [326, 172], [488, 113]], 'rgba(255,224,120,0.34)');
    poly(ctx, [[488, 102], [340, 140], [340, 162], [488, 110]], 'rgba(255,240,170,0.38)');
    ell(ctx, 330, 150, 11, 22, 'rgba(255,236,160,0.30)');
    circ(ctx, 492, 104, 10, 'rgba(255,236,160,0.35)');
  }
}

function paintBoat(ctx, twin) {
  // Sailboat with a striped sail.
  line(ctx, 300, 176, 300, 272, 4, '#6e4520');
  poly(ctx, [[304, 182], [304, 262], [348, 262]], '#fdf6e3');
  poly(ctx, [[296, 190], [296, 262], [262, 262]], '#f5ecd2');
  if (!twin) {
    poly(ctx, [[304, 216], [304, 232], [330, 232]], '#e74c3c');
    poly(ctx, [[296, 222], [296, 234], [276, 234]], '#2e86de');
  }
  tri(ctx, 300, 176, 300, 186, 314, 181, '#e74c3c');
  poly(ctx, [[252, 268], [352, 268], [338, 292], [266, 292]], '#8e44ad');
  rect(ctx, 252, 264, 100, 6, '#6c3483');
  ell(ctx, 302, 300, 52, 6, 'rgba(255,255,255,0.16)');
}

function paintCrates(ctx, twin) {
  const crate = (x, y, tone) => {
    rect(ctx, x, y, 34, 30, tone);
    rect(ctx, x, y, 34, 5, 'rgba(0,0,0,0.22)');
    line(ctx, x + 3, y + 27, x + 31, y + 4, 2.5, 'rgba(0,0,0,0.25)');
    line(ctx, x + 3, y + 4, x + 31, y + 27, 2.5, 'rgba(0,0,0,0.25)');
  };
  crate(392, 330, '#a9713d');
  crate(428, 330, '#8a5a30');
  crate(410, 300, '#b57e42');
  if (twin) crate(408, 270, '#a9713d');
  // Barrel beside the crates.
  rect(ctx, 472, 322, 24, 38, '#6c3483');
  ell(ctx, 484, 322, 12, 4, '#8e44ad');
  rect(ctx, 472, 334, 24, 4, '#4a235a');
  rect(ctx, 472, 348, 24, 4, '#4a235a');
}

export function paintHarbor(ctx, twin) {
  const sky = ctx.createLinearGradient(0, 0, 0, 250);
  sky.addColorStop(0, '#2b2350');
  sky.addColorStop(0.55, '#6c3a6e');
  sky.addColorStop(1, '#e67e5a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 560, 250);

  const rng = makeRng(3303);
  scatter(ctx, rng, 40, 8, 8, 544, 120, 0.7, 1.6, 'rgba(255,255,255,0.75)');

  // Moon: full in the original, crescent in the twin.
  circ(ctx, 90, 70, 20, '#fdf6e3');
  if (twin) circ(ctx, 101, 63, 17, '#3a2a5e');
  circ(ctx, 82, 64, 3.4, 'rgba(0,0,0,0.10)');
  circ(ctx, 96, 78, 2.6, 'rgba(0,0,0,0.10)');

  paintGull(ctx, 160, 82, 1);
  if (!twin) paintGull(ctx, 225, 100, 1.1);
  paintGull(ctx, 322, 68, 0.9);
  paintGull(ctx, 382, 122, 0.8);

  // Sea.
  const sea = ctx.createLinearGradient(0, 246, 0, 420);
  sea.addColorStop(0, '#274b73');
  sea.addColorStop(1, '#12283f');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 246, 560, 174);
  // Moonlight path and sparkles.
  for (let i = 0; i < 9; i++) {
    const y = 258 + i * 18;
    const w = 14 + i * 5;
    rect(ctx, 90 - w / 2 + (rng() - 0.5) * 8, y, w, 3, 'rgba(253,246,227,0.35)');
  }
  for (let i = 0; i < 46; i++) {
    const sx = 8 + rng() * 544;
    const sy = 254 + rng() * 156;
    rect(ctx, sx, sy, 5 + rng() * 9, 2, 'rgba(255,255,255,0.22)');
  }

  // Distant ship on the horizon.
  poly(ctx, [[118, 240], [168, 240], [160, 248], [126, 248]], '#1a1a2e');
  rect(ctx, 136, 226, 14, 14, '#1a1a2e');
  line(ctx, 152, 240, 152, 222, 2.5, '#1a1a2e');
  circ(ctx, 143, 233, 1.8, '#ffd93b');

  // Harbor house on the left shore.
  rect(ctx, 14, 238, 96, 10, '#3a2a4a');
  rect(ctx, 28, 186, 68, 54, '#f0e0c0');
  poly(ctx, [[20, 188], [104, 188], [62, 162]], '#922b21');
  rect(ctx, 84, 166, 10, 18, '#6e4520');
  rect(ctx, 52, 202, 20, 20, twin ? '#3a4a5e' : '#ffd93b');
  rect(ctx, 52, 202, 20, 20, 'rgba(0,0,0,0)');
  line(ctx, 62, 202, 62, 222, 2.5, '#6e4520');
  line(ctx, 52, 212, 72, 212, 2.5, '#6e4520');
  rect(ctx, 34, 212, 13, 28, '#6e4520');
  if (!twin) ell(ctx, 62, 226, 22, 5, 'rgba(255,217,59,0.35)');

  paintLighthouse(ctx, twin);
  paintBoat(ctx, twin);

  // Buoy bobbing in open water.
  ell(ctx, 180, 326, 20, 4, 'rgba(255,255,255,0.18)');
  poly(ctx, [[168, 324], [192, 324], [186, 300], [174, 300]], twin ? '#f7dc6f' : '#e74c3c');
  rect(ctx, 172, 308, 16, 5, '#fdf6e3');
  circ(ctx, 180, 296, 4, twin ? '#b7950b' : '#922b21');

  // Pier along the bottom right.
  rect(ctx, 330, 362, 230, 58, '#6e4520');
  for (let x = 336; x < 560; x += 26) line(ctx, x, 362, x, 420, 2.5, 'rgba(0,0,0,0.3)');
  rect(ctx, 330, 358, 230, 7, '#8a5a30');
  rect(ctx, 352, 362, 10, 42, '#4a2f16');
  rect(ctx, 528, 362, 10, 42, '#4a2f16');
  paintCrates(ctx, twin);

  // Mooring rope and a coiled rope on the pier.
  ctx.strokeStyle = '#d9c9a3';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(352, 386, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(352, 386, 7, 0, Math.PI * 2);
  ctx.stroke();
}
