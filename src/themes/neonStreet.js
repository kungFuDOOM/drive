// Theme "Neon Street" (Lampwick Mile): night city, glowing signs, blocks tight to the walls.
import { createCircuitDay } from './circuitDay.js';

export const NEON_STYLE = {
  name: 'neonStreet',
  sky: { top: 0x070314, bot: 0x221040, rainTop: 0x0a0512, rainBot: 0x1e0c30, sunGlow: 0.08, glow: 0x5a1a8a }, // glow: city light above the horizon
  fog: [250, 1100],
  sun: { color: 0xb8c0ff, intensity: 1.1, dir: [0.35, 0.82, -0.25], rainColor: 0x8a7aaa, rainIntensity: 1.0 },
  hemi: { sky: 0x343c58, ground: 0x14161e, intensity: 0.8 },
  // paved city ground: stained concrete, no hills
  ground: { g1: 0x2c313c, g2: 0x272c35, far: 0x1a1e28, rock: 0x3a404c, amp: 8, rockFrom: 40, patch: [0.6, 0.6, 0.62], patchAmt: 0.35, patch2: [0.38, 0.38, 0.4], patch2Amt: 0.5, hills: null, slope: null, strata: null, grid: { size: 3.0, amt: 0.3 } },
  // street tarmac: patched, oily, less rubber than a permanent circuit
  road: { color: 0x40434c, rubber: 0.75, dust: [0.5, 0.5, 0.56], dustAmt: 0.22, bump: 0.6, damp: 0.8 }, // damp: smooth dark patches that mirror the signs even on a dry night (looks only)
  barrier: 'concrete',
  houses: null,
  facade: { h: 0.9, amt: 0.1 }, // facade courses (world-space joint spacing, darkening)
  gravel: [0x3a404c, 0x2e343e],
  trees: 'street',
  treeNear: 28,
  treeFar: 8,
  treeMaxH: 20,
  treeScale: 0.85,
  night: true,
  neon: true,
  wall: 'city',
  buildings: 'block',
  clouds: false,
  landmark: 'arch',
  fx: { sat: 1.05, tint: [1.02, 0.97, 1.04] },
  mood: { exposure: 1.16, bloom: 1.1, env: 0.45, envKind: 'neon', asphalt: 0.55, asphaltEnv: 0.42, ao: 0.65, contrast: 1.1, sat: 1.18, vignette: 0.24 },
};

export function createNeonStreet() { return createCircuitDay(NEON_STYLE); }
