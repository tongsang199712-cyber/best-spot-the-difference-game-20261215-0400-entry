// Scene registry: the six hunts in campaign order, each with its painter,
// its difference list, its clock and its hint allowance. Difficulty rises
// two ways at once — more differences to find and less time to find them.

import { DIFFS as NOOK_DIFFS, paintNook } from './scenes/nook.js';
import { DIFFS as GARDEN_DIFFS, paintGarden } from './scenes/garden.js';
import { DIFFS as HARBOR_DIFFS, paintHarbor } from './scenes/harbor.js';
import { DIFFS as BRIDGE_DIFFS, paintBridge } from './scenes/bridge.js';
import { DIFFS as BAKERY_DIFFS, paintBakery } from './scenes/bakery.js';
import { DIFFS as CABIN_DIFFS, paintCabin } from './scenes/cabin.js';

export const LEVELS = [
  {
    id: 'nook',
    name: 'Reading Nook',
    tagline: 'A warm room, a cat, and five quiet changes.',
    time: 150,
    hints: 3,
    paint: paintNook,
    diffs: NOOK_DIFFS,
  },
  {
    id: 'garden',
    name: 'Garden',
    tagline: 'Apples, a bird and a butterfly that may not be there.',
    time: 140,
    hints: 3,
    paint: paintGarden,
    diffs: GARDEN_DIFFS,
  },
  {
    id: 'harbor',
    name: 'Harbor at Dusk',
    tagline: 'Seven changes between the lighthouse and the tide.',
    time: 130,
    hints: 3,
    paint: paintHarbor,
    diffs: HARBOR_DIFFS,
  },
  {
    id: 'bridge',
    name: 'Starship Bridge',
    tagline: 'Consoles, a robot and a ringed planet.',
    time: 120,
    hints: 3,
    paint: paintBridge,
    diffs: BRIDGE_DIFFS,
  },
  {
    id: 'bakery',
    name: 'Bakery Window',
    tagline: 'Nine small swaps among the cakes and loaves.',
    time: 110,
    hints: 3,
    paint: paintBakery,
    diffs: BAKERY_DIFFS,
  },
  {
    id: 'cabin',
    name: 'Snowy Cabin',
    tagline: 'Ten differences hiding in the snow.',
    time: 100,
    hints: 3,
    paint: paintCabin,
    diffs: CABIN_DIFFS,
  },
];

export const TOTAL_DIFFS = LEVELS.reduce((sum, level) => sum + level.diffs.length, 0);

export function formatClock(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(whole / 60);
  const s = whole % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}
