// Theme registry: track defs name their theme by id.
import { createCircuitDay } from './circuitDay.js';
import { createDesertNight } from './desertNight.js';
import { createCoastal } from './coastal.js';
import { createAlpine } from './alpine.js';
import { createForest } from './forest.js';
import { createNeonStreet } from './neonStreet.js';
import { createFiesta } from './fiesta.js';
import { createSpaceport } from './spaceport.js';
import { createOrchard } from './orchard.js';
import { createCapital } from './capital.js';

export const THEMES = {
  circuitDay: createCircuitDay, desertNight: createDesertNight, coastal: createCoastal,
  alpine: createAlpine, forest: createForest, neonStreet: createNeonStreet, fiesta: createFiesta,
  spaceport: createSpaceport, orchard: createOrchard, capital: createCapital,
};
/** New theme instance for a theme id (unknown ids fall back to Circuit Day). */
export function createTheme(id) { return (THEMES[id] || createCircuitDay)(); }
