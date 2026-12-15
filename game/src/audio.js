// WebAudio sound effects, synthesised on the fly — no audio files.
//
// The context is created lazily on the first user gesture (browsers refuse
// to start audio before one), and every effect is a short oscillator
// envelope. A find plays a rising two-note chime that climbs with the
// combo; a wrong click buzzes low; the last ten seconds tick.

let ctx = null;

function ensureContext() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  } catch {
    ctx = null;
  }
  return ctx;
}

function tone(freq, startIn, duration, type = 'sine', volume = 0.16) {
  const ac = ensureContext();
  if (!ac) return;
  const t0 = ac.currentTime + startIn;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

export function playFind(combo) {
  const step = Math.min(combo, 8);
  const base = 523.25 * Math.pow(2, step / 12);
  tone(base, 0, 0.16, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.16);
}

export function playWrong() {
  tone(160, 0, 0.2, 'square', 0.07);
  tone(120, 0.05, 0.24, 'square', 0.06);
}

export function playHint() {
  tone(880, 0, 0.12, 'triangle', 0.12);
  tone(1174.66, 0.08, 0.14, 'triangle', 0.1);
  tone(1567.98, 0.16, 0.2, 'triangle', 0.08);
}

export function playComplete() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.09, 0.3, 'triangle', 0.15));
}

export function playVictory() {
  [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5].forEach((f, i) =>
    tone(f, i * 0.11, 0.34, 'triangle', 0.15),
  );
}

export function playTimeout() {
  tone(392, 0, 0.25, 'triangle', 0.12);
  tone(311.13, 0.18, 0.25, 'triangle', 0.12);
  tone(261.63, 0.36, 0.4, 'triangle', 0.12);
}

export function playTick() {
  tone(1046.5, 0, 0.05, 'square', 0.045);
}

export function playClick() {
  tone(660, 0, 0.06, 'sine', 0.08);
}
