// Scene 5 — Bakery Window. Nine differences in the display: a cherry, an
// awning stripe, a frosting colour, the sign icon, a balloon, an extra
// loaf, the cat's bow, a price tag and a candle flame.

import { circ, ell, line, poly, rect, ring, rrect, text, tri } from '../paint.js';

export const DIFFS = [
  { x: 150, y: 206, r: 23, label: 'a cherry' },
  { x: 280, y: 68, r: 27, label: 'the awning stripe' },
  { x: 380, y: 282, r: 25, label: 'a frosting' },
  { x: 245, y: 122, r: 25, label: 'the sign icon' },
  { x: 72, y: 140, r: 25, label: 'a balloon' },
  { x: 458, y: 340, r: 25, label: 'a loaf' },
  { x: 474, y: 198, r: 23, label: "the cat's bow" },
  { x: 222, y: 322, r: 23, label: 'the price tag' },
  { x: 322, y: 196, r: 23, label: 'the candle flame' },
];

function paintAwning(ctx, twin) {
  for (let i = 0; i < 13; i++) {
    const x = 26 + i * 40;
    const center = i === 6;
    const color = center && twin ? '#2e86de' : i % 2 === 0 ? '#e74c3c' : '#fdf6e3';
    rect(ctx, x, 34, 40, 52, color);
    ell(ctx, x + 20, 88, 20, 9, color);
  }
  rect(ctx, 20, 28, 520, 8, '#6e4520');
}

function paintSign(ctx, twin) {
  rrect(ctx, 196, 100, 168, 44, 8, '#6e4520');
  rrect(ctx, 202, 105, 156, 34, 6, '#8a5a30');
  if (!twin) {
    // Pretzel: a ring with a twist.
    ring(ctx, 245, 122, 11, 5, '#d9a05b');
    line(ctx, 238, 114, 252, 130, 4, '#d9a05b');
    line(ctx, 252, 114, 238, 130, 4, '#d9a05b');
    circ(ctx, 241, 117, 1.6, '#fdf6e3');
    circ(ctx, 249, 125, 1.6, '#fdf6e3');
  } else {
    // Croissant: a golden crescent.
    ell(ctx, 245, 122, 15, 8, '#e8b04b');
    ell(ctx, 232, 126, 6, 5, '#d9a05b');
    ell(ctx, 258, 126, 6, 5, '#d9a05b');
    line(ctx, 238, 116, 240, 128, 2.5, '#b57e42');
    line(ctx, 250, 116, 248, 128, 2.5, '#b57e42');
  }
  text(ctx, 'BAKERY', 312, 123, 19, '#fdf6e3');
}

function paintCakeA(ctx, twin) {
  ell(ctx, 150, 252, 34, 5, '#bdc3c7');
  rect(ctx, 122, 228, 56, 24, '#f194c8');
  rect(ctx, 122, 228, 56, 7, '#fdf6e3');
  rect(ctx, 132, 208, 36, 20, '#f7a8d0');
  rect(ctx, 132, 208, 36, 6, '#fdf6e3');
  circ(ctx, 140, 222, 2.4, '#e74c3c');
  circ(ctx, 152, 222, 2.4, '#2e86de');
  circ(ctx, 164, 222, 2.4, '#2ed573');
  if (!twin) {
    circ(ctx, 150, 203, 6, '#c0392b');
    line(ctx, 150, 198, 154, 192, 2, '#1e8449');
    circ(ctx, 148, 201, 1.8, 'rgba(255,255,255,0.7)');
  }
}

function paintCakeB(ctx, twin) {
  ell(ctx, 322, 252, 32, 5, '#bdc3c7');
  rect(ctx, 296, 226, 52, 26, '#8a5a30');
  rect(ctx, 296, 226, 52, 7, '#6e4520');
  rect(ctx, 306, 208, 32, 18, '#a9713d');
  circ(ctx, 314, 232, 2.2, '#f7dc6f');
  circ(ctx, 326, 232, 2.2, '#f7dc6f');
  rect(ctx, 319, 194, 6, 14, '#fdf6e3');
  rect(ctx, 319, 198, 6, 3, '#e74c3c');
  if (!twin) {
    ell(ctx, 322, 188, 4, 7, '#f39c12');
    ell(ctx, 322, 190, 2, 4, '#ffd93b');
    ring(ctx, 322, 190, 11, 2, 'rgba(243,156,18,0.35)');
  }
}

function paintCupcake(ctx, x, y, frosting) {
  poly(ctx, [[x - 13, y], [x + 13, y], [x + 9, y + 20], [x - 9, y + 20]], '#d9a05b');
  line(ctx, x - 6, y + 3, x - 4, y + 17, 2, '#b57e42');
  line(ctx, x + 6, y + 3, x + 4, y + 17, 2, '#b57e42');
  ell(ctx, x, y - 2, 15, 8, frosting);
  ell(ctx, x, y - 9, 10, 6, frosting);
  circ(ctx, x, y - 15, 3.4, '#c0392b');
}

function paintLoaf(ctx, x, y, tone) {
  ell(ctx, x, y, 22, 13, tone);
  line(ctx, x - 10, y - 6, x - 4, y - 1, 2.5, 'rgba(110,69,32,0.6)');
  line(ctx, x, y - 8, x + 6, y - 3, 2.5, 'rgba(110,69,32,0.6)');
}

function paintCat(ctx, twin) {
  ell(ctx, 465, 240, 24, 16, '#95a5a6');
  circ(ctx, 465, 214, 14, '#95a5a6');
  tri(ctx, 454, 206, 457, 196, 462, 204, '#95a5a6');
  tri(ctx, 470, 204, 476, 196, 478, 206, '#95a5a6');
  circ(ctx, 460, 213, 2.2, '#1a1a1a');
  circ(ctx, 471, 213, 2.2, '#1a1a1a');
  line(ctx, 462, 220, 468, 220, 1.8, '#1a1a1a');
  ctx.strokeStyle = '#95a5a6';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(442, 236, 12, Math.PI * 0.4, Math.PI * 1.5);
  ctx.stroke();
  if (!twin) {
    tri(ctx, 474, 198, 484, 192, 484, 204, '#e74c3c');
    tri(ctx, 474, 198, 464, 192, 464, 204, '#e74c3c');
    circ(ctx, 474, 198, 3, '#922b21');
  }
}

function paintBalloons(ctx, twin) {
  line(ctx, 72, 168, 84, 206, 1.8, 'rgba(51,51,51,0.5)');
  line(ctx, 52, 178, 84, 206, 1.8, 'rgba(51,51,51,0.5)');
  line(ctx, 94, 176, 84, 206, 1.8, 'rgba(51,51,51,0.5)');
  ell(ctx, 52, 162, 15, 19, '#2ed573');
  ell(ctx, 94, 160, 15, 19, '#f7dc6f');
  ell(ctx, 72, 140, 17, 21, twin ? '#2e86de' : '#e74c3c');
  ell(ctx, 66, 132, 5, 8, 'rgba(255,255,255,0.45)');
}

export function paintBakery(ctx, twin) {
  rect(ctx, 0, 0, 560, 420, '#f7e3c3');
  rect(ctx, 0, 386, 560, 34, '#b8a88f');
  line(ctx, 0, 386, 560, 386, 3, '#8f8168');

  paintAwning(ctx, twin);
  paintSign(ctx, twin);

  // Window frame and warm interior.
  rect(ctx, 52, 150, 456, 238, '#6e4520');
  rect(ctx, 62, 160, 436, 218, '#fff3d6');
  const glow = ctx.createLinearGradient(0, 160, 0, 378);
  glow.addColorStop(0, 'rgba(255,217,59,0.18)');
  glow.addColorStop(1, 'rgba(255,217,59,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(62, 160, 436, 218);

  // Shelf boards.
  rect(ctx, 62, 254, 436, 7, '#b57e42');
  rect(ctx, 62, 314, 436, 7, '#b57e42');
  rect(ctx, 62, 371, 436, 7, '#b57e42');

  paintCakeA(ctx, twin);
  paintCakeB(ctx, twin);

  // A jam tart and a pie share the top shelf.
  ell(ctx, 228, 248, 24, 9, '#d9a05b');
  ell(ctx, 228, 245, 19, 7, '#c0392b');
  ell(ctx, 408, 248, 26, 10, '#b57e42');
  line(ctx, 390, 244, 426, 250, 3, '#d9a05b');
  line(ctx, 390, 250, 426, 244, 3, '#d9a05b');

  paintCat(ctx, twin);

  // Middle shelf: cupcakes and a row of tarts.
  paintCupcake(ctx, 120, 292, '#f7dc6f');
  paintCupcake(ctx, 176, 292, '#af7ac5');
  paintCupcake(ctx, 262, 292, '#fdf6e3');
  paintCupcake(ctx, 380, 292, twin ? '#7bed9f' : '#f194c8');
  paintCupcake(ctx, 452, 292, '#54c7ec');
  ell(ctx, 216, 306, 18, 8, '#d9a05b');
  ell(ctx, 216, 303, 13, 6, '#f39c12');
  ell(ctx, 330, 306, 18, 8, '#d9a05b');
  ell(ctx, 330, 303, 13, 6, '#e74c3c');

  // Price tags along the middle shelf edge.
  const tag = (x, label) => {
    rect(ctx, x - 11, 312, 22, 17, '#fdf6e3');
    rect(ctx, x - 11, 312, 22, 4, '#e74c3c');
    text(ctx, label, x, 323, 12, '#333333');
  };
  tag(120, '3');
  tag(222, twin ? '6' : '5');
  tag(380, '4');

  // Bottom shelf: loaves, with one extra in the twin.
  paintLoaf(ctx, 104, 352, '#d9a05b');
  paintLoaf(ctx, 164, 352, '#c98f45');
  paintLoaf(ctx, 224, 352, '#d9a05b');
  paintLoaf(ctx, 284, 352, '#c98f45');
  paintLoaf(ctx, 344, 352, '#d9a05b');
  paintLoaf(ctx, 404, 352, '#c98f45');
  if (twin) paintLoaf(ctx, 458, 352, '#d9a05b');
  // Croissants at the far left of the bottom shelf.
  ell(ctx, 76, 356, 13, 7, '#e8b04b');
  ell(ctx, 76, 342, 11, 6, '#d9a05b');

  // Window mullions and a soft glass sheen.
  line(ctx, 280, 160, 280, 378, 6, '#6e4520');
  poly(ctx, [[90, 378], [180, 160], [220, 160], [130, 378]], 'rgba(255,255,255,0.10)');

  paintBalloons(ctx, twin);

  // Plant pots flanking the window.
  poly(ctx, [[14, 356], [44, 356], [39, 386], [19, 386]], '#b5533c');
  ell(ctx, 29, 348, 16, 10, '#2e8b57');
  poly(ctx, [[516, 356], [546, 356], [541, 386], [521, 386]], '#b5533c');
  ell(ctx, 531, 348, 16, 10, '#3aa655');
  circ(ctx, 531, 342, 3.4, '#f194c8');
}
