// Theme "Fiesta" (daily map `elsol`): golden afternoon on a high plateau. Terracotta and turquoise grandstands, marigold
// banks, paper-flag bunting, confetti, hot-air balloons and hazy purple volcanoes on the horizon.
// Same interface as circuitDay (it is the shared environment builder with a fiesta style).
import { createCircuitDay } from './circuitDay.js';
import { fiestaScenery } from './fiestaScenery.js';

export const FIESTA_STYLE = {
  name: 'fiesta',
  // clear high-altitude blue overhead, warming to an apricot horizon
  sky: { top: 0x2a6cc4, bot: 0xf2c89a, rainTop: 0x6a6a86, rainBot: 0xb4a49a, sunGlow: 1.35 },
  fog: [360, 1700],
  sun: { color: 0xffcf8a, intensity: 4.0, dir: [-0.62, 0.5, -0.46] }, // low late-afternoon sun: long warm light
  hemi: { sky: 0xc4c8ff, ground: 0x7a6a34, intensity: 0.34 },
  // dry-season highland pasture: olive and straw grass with flower-gold drifts (grassland, not desert)
  ground: { g1: 0x8b8f3e, g2: 0x7d8638, far: 0x8a7e44, rock: 0x8d7a74, amp: 16, rockFrom: 34, patch: [0.7, 0.58, 0.26], patchAmt: 0.6, patch2: [0.44, 0.52, 0.34], patch2Amt: 0.5, hills: { n: 8, h: [8, 20], r: [70, 120] }, slope: { color: 0x8d7a60, from: 0.12, to: 0.28, amt: 0.7 }, strata: null },
  road: { color: 0x3b3a3d, rubber: 1, dust: [0.62, 0.48, 0.3], dustAmt: 0.3, bump: 0.5 },
  gravel: [0xd9a874, 0xc99664],
  houses: 'pueblo',
  facade: { h: 0.5, amt: 0.06 },
  trees: 'temperate',
  // jacarandas in bloom, pepper-tree greens and a few gold crowns: nothing like the farm greens of Citadel
  treePalettes: [
    [0x8a5cc4, 0x9c6ed2, 0x7a4cb0, 0xa97fd8],
    [0x62843a, 0x759444, 0x527430, 0x86a04c],
    [0x62843a, 0x759444, 0x527430, 0x86a04c],
    [0xd8a028, 0xe6b434, 0xc48a20, 0x759444],
  ],
  treeNear: 70,
  treeFar: 28,
  clouds: true,
  cloudCover: 0.24,
  landmark: null,
  horizon: 'volcano',
  // grandstands alternate between terracotta and turquoise: [seat risers (two tones), roof, fascia, end walls]
  standPalettes: [
    { risers: [0xc8603c, 0xb04c30], roof: 0xe0683a, fascia: 0xfff0d0, wall: 0xd0704a },
    { risers: [0x22a39e, 0x1b8a88], roof: 0x24c2b8, fascia: 0xfff0d0, wall: 0x2cb4ac },
  ],
  flagColors: [0xff9a1f, 0xe8368f, 0x16b3a8, 0xffd21f, 0x7a4cc4, 0xe5482c],
  scenery: fiestaScenery,
  fx: { sat: 1.04, tint: [1.03, 1.0, 0.95] },
  mood: { exposure: 0.9, bloom: 0.45, env: 0.22, contrast: 1.5, sat: 1.28, shadTint: [0.975, 0.965, 1.035], highTint: [1.055, 0.995, 0.925] },
};

export function createFiesta() { return createCircuitDay(FIESTA_STYLE); }
