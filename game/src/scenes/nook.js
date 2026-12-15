// Scene 1 — Reading Nook. Five differences hide in a warm room: the cat's
// bell, the clock's hour hand, a book on the shelf, the lamp shade and the
// sun in the window.

import { circ, ell, line, makeRng, poly, rect, rrect, ring, tri } from '../paint.js';

export const DIFFS = [
  { x: 168, y: 330, r: 26, label: 'the cat bell' },
  { x: 455, y: 88, r: 27, label: 'the clock' },
  { x: 96, y: 148, r: 24, label: 'a shelf book' },
  { x: 472, y: 205, r: 29, label: 'the lamp shade' },
  { x: 250, y: 85, r: 26, label: 'the window sky' },
];

const BOOK_COLORS = ['#c0392b', '#2471a3', '#229954', '#b7950b', '#7d3c98', '#ca6f1e', '#148f77'];

function paintBookshelf(ctx, twin) {
  rect(ctx, 22, 52, 128, 252, '#7a4a26');
  rect(ctx, 30, 60, 112, 236, '#5d3719');
  const rng = makeRng(1101);
  const shelfYs = [112, 172, 232, 292];
  for (let s = 0; s < shelfYs.length; s++) {
    const baseY = shelfYs[s];
    let x = 36;
    while (x < 128) {
      const w = 9 + rng() * 7;
      const h = 34 + rng() * 12;
      // The second shelf keeps a reserved slot for the differing book.
      if (s === 1 && x > 78 && x < 112) {
        x += w + 1;
        continue;
      }
      rect(ctx, x, baseY - h, w, h, BOOK_COLORS[Math.floor(rng() * BOOK_COLORS.length)]);
      rect(ctx, x + 1, baseY - h + 4, w - 2, 3, 'rgba(255,255,255,0.35)');
      x += w + 1.5;
    }
    rect(ctx, 30, baseY, 112, 6, '#8a5a30');
  }
  if (!twin) {
    rect(ctx, 88, 132, 15, 40, '#c0392b');
    rect(ctx, 90, 136, 11, 4, 'rgba(255,255,255,0.4)');
    rect(ctx, 90, 160, 11, 4, 'rgba(255,255,255,0.4)');
  } else {
    // A leaning neighbour where the book used to stand.
    ctx.save();
    ctx.translate(112, 172);
    ctx.rotate(0.28);
    rect(ctx, -6, -40, 12, 40, '#2471a3');
    ctx.restore();
  }
  // A small plant on top of the shelf.
  rect(ctx, 74, 38, 22, 14, '#b5533c');
  ell(ctx, 85, 32, 16, 10, '#2e8b57');
  ell(ctx, 74, 36, 10, 7, '#3aa655');
  ell(ctx, 96, 36, 10, 7, '#3aa655');
}

function paintWindow(ctx, twin) {
  rect(ctx, 206, 46, 148, 148, '#8a5a30');
  rect(ctx, 214, 54, 132, 132, '#aee2ff');
  const g = ctx.createLinearGradient(0, 54, 0, 186);
  g.addColorStop(0, '#7ec8f7');
  g.addColorStop(1, '#dff4ff');
  ctx.fillStyle = g;
  ctx.fillRect(214, 54, 132, 132);
  if (!twin) {
    circ(ctx, 250, 85, 15, '#ffd93b');
    ring(ctx, 250, 85, 20, 3, 'rgba(255,217,59,0.55)');
  } else {
    circ(ctx, 250, 85, 15, '#f4f6fb');
    circ(ctx, 258, 80, 12, '#9fd4f5');
  }
  ell(ctx, 300, 100, 26, 10, 'rgba(255,255,255,0.9)');
  ell(ctx, 318, 94, 18, 8, 'rgba(255,255,255,0.9)');
  ell(ctx, 246, 150, 30, 12, '#7bc96f');
  ell(ctx, 316, 156, 34, 14, '#5fb457');
  line(ctx, 280, 54, 280, 186, 5, '#8a5a30');
  line(ctx, 214, 120, 346, 120, 5, '#8a5a30');
  // Curtains.
  poly(ctx, [[206, 46], [238, 46], [230, 150], [206, 170]], '#c0392b');
  poly(ctx, [[354, 46], [322, 46], [330, 150], [354, 170]], '#c0392b');
  rect(ctx, 200, 40, 160, 8, '#6e4520');
  // Sill plant.
  rect(ctx, 292, 176, 20, 12, '#b5533c');
  ell(ctx, 302, 170, 13, 8, '#2e8b57');
}

function paintClock(ctx, twin) {
  circ(ctx, 455, 88, 27, '#6e4520');
  circ(ctx, 455, 88, 23, '#fdf6e3');
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    circ(ctx, 455 + Math.sin(a) * 18, 88 - Math.cos(a) * 18, 1.8, '#6e4520');
  }
  line(ctx, 455, 88, 455, 72, 3.5, '#333333');
  const hourAngle = twin ? (5 * Math.PI) / 6 : Math.PI / 2;
  line(ctx, 455, 88, 455 + Math.sin(hourAngle) * 13, 88 - Math.cos(hourAngle) * 13, 4.5, '#333333');
  circ(ctx, 455, 88, 3, '#c0392b');
}

function paintLamp(ctx, twin) {
  ell(ctx, 472, 338, 26, 6, '#4a2f16');
  line(ctx, 472, 336, 472, 222, 6, '#4a2f16');
  poly(ctx, [[448, 222], [496, 222], [486, 186], [458, 186]], twin ? '#1abc9c' : '#f7dc6f');
  poly(ctx, [[448, 222], [496, 222], [492, 210], [452, 210]], twin ? '#148f77' : '#f0c94e');
  if (!twin) ell(ctx, 472, 238, 42, 12, 'rgba(247,220,111,0.30)');
}

function paintCat(ctx, twin) {
  ell(ctx, 150, 348, 36, 19, '#e67e22');
  ctx.strokeStyle = '#e67e22';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(118, 338, 16, Math.PI * 0.6, Math.PI * 1.7);
  ctx.stroke();
  circ(ctx, 180, 324, 15, '#e67e22');
  tri(ctx, 168, 314, 172, 302, 178, 312, '#e67e22');
  tri(ctx, 186, 312, 192, 302, 194, 314, '#e67e22');
  circ(ctx, 175, 322, 2.2, '#333333');
  circ(ctx, 187, 322, 2.2, '#333333');
  line(ctx, 168, 318, 158, 316, 1.6, 'rgba(51,51,51,0.6)');
  line(ctx, 192, 318, 202, 316, 1.6, 'rgba(51,51,51,0.6)');
  // Collar and bell — the bell changes colour in the twin.
  ctx.strokeStyle = '#7d3c98';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(178, 330, 11, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  circ(ctx, 178, 342, 5, twin ? '#2e86de' : '#e74c3c');
  circ(ctx, 176.5, 340.5, 1.6, 'rgba(255,255,255,0.7)');
  ell(ctx, 138, 362, 12, 5, '#d35400');
  ell(ctx, 166, 362, 12, 5, '#d35400');
}

export function paintNook(ctx, twin) {
  rect(ctx, 0, 0, 560, 302, '#f3e2c7');
  rect(ctx, 0, 302, 560, 118, '#b07a45');
  for (let x = 0; x < 560; x += 56) line(ctx, x, 302, x - 18, 420, 2, 'rgba(122,74,38,0.5)');
  line(ctx, 0, 302, 560, 302, 4, '#8a5a30');
  // Rug.
  ell(ctx, 285, 372, 175, 34, '#a93226');
  ell(ctx, 285, 372, 150, 27, '#c0392b');
  ell(ctx, 285, 372, 110, 19, '#e67e22');

  paintBookshelf(ctx, twin);
  paintWindow(ctx, twin);
  paintClock(ctx, twin);
  paintLamp(ctx, twin);

  // Framed picture between window and clock.
  rect(ctx, 378, 128, 52, 42, '#6e4520');
  rect(ctx, 383, 133, 42, 32, '#bfe8ff');
  tri(ctx, 388, 160, 402, 140, 416, 160, '#5fb457');
  circ(ctx, 414, 141, 5, '#ffd93b');

  // Armchair.
  rrect(ctx, 238, 228, 118, 96, 16, '#7d3c98');
  rrect(ctx, 252, 242, 90, 62, 12, '#8e44ad');
  rrect(ctx, 230, 282, 26, 52, 10, '#6c3483');
  rrect(ctx, 338, 282, 26, 52, 10, '#6c3483');
  rrect(ctx, 256, 300, 82, 26, 10, '#a569bd');
  rect(ctx, 252, 334, 10, 18, '#4a2f16');
  rect(ctx, 332, 334, 10, 18, '#4a2f16');
  // Open book left on the chair.
  poly(ctx, [[278, 306], [297, 300], [297, 314], [278, 318]], '#fdf6e3');
  poly(ctx, [[316, 306], [297, 300], [297, 314], [316, 318]], '#f5ecd2');

  // Side table with teapot and mug.
  ell(ctx, 192, 292, 34, 8, '#6e4520');
  line(ctx, 192, 298, 192, 340, 5, '#6e4520');
  ell(ctx, 192, 342, 18, 4, '#6e4520');
  ell(ctx, 184, 280, 13, 10, '#2e86de');
  tri(ctx, 171, 278, 160, 272, 172, 286, '#2e86de');
  circ(ctx, 184, 269, 3.5, '#1b4f72');
  rect(ctx, 202, 278, 10, 12, '#e74c3c');
  ctx.strokeStyle = 'rgba(120,120,120,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(184, 260, 5, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();

  paintCat(ctx, twin);

  // Stack of books and slippers on the floor.
  rect(ctx, 52, 344, 40, 10, '#2471a3');
  rect(ctx, 56, 334, 34, 10, '#c0392b');
  rect(ctx, 60, 324, 28, 10, '#229954');
  ell(ctx, 250, 392, 16, 6, '#2e86de');
  ell(ctx, 282, 394, 16, 6, '#2e86de');

  // Tall plant in the right corner.
  poly(ctx, [[508, 330], [540, 330], [534, 362], [514, 362]], '#b5533c');
  line(ctx, 524, 330, 524, 292, 4, '#1e8449');
  ell(ctx, 510, 288, 14, 8, '#2e8b57');
  ell(ctx, 538, 284, 14, 8, '#3aa655');
  ell(ctx, 524, 274, 12, 9, '#2e8b57');
}
