// Twin Peeks hand-in program (Node 22, standard library only).
//
// The game itself is the static site under game/: two painted panels, six
// scenes, no build step and no network request. This program hands it in the
// way the make.fun gate expects: it copies game/ and screenshots/ from beside
// this file into the output directory and writes dossier.json there with the
// vendored library in vendor/makefun-game.ts. The gate rebuilds that dossier
// from the copied files and compares it byte for byte, so the caps below are
// the scorer's own and the copy is verbatim.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps mirror the gate: at most 993 entries and 48 MiB under game/, paths up
// to 1000 bytes, at most 4 screenshots of 256 KiB each, and the dossier text
// capped at 160 KiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyTree(join(repoRoot, 'game'), join(outputDir, 'game'));
if (existsSync(join(repoRoot, 'screenshots'))) {
  copyTree(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'));
} else {
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  const shots = existsSync(join(repoRoot, 'screenshots'))
    ? 'with screenshots/ copied alongside'
    : 'with no screenshots/ present';
  console.log(`dossier.json written (${dossier.length} bytes), ${shots}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: buildDossier refused this entry: ${err.message}`);
  console.error('Check game/ and screenshots/ against the caps, then run again.');
  process.exitCode = 1;
}
