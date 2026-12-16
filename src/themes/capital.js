// Theme "Capital" (daily map `petalstone`): a white-marble capital in cherry-blossom week. Colonnaded halls along the streets,
// a domed assembly, the obelisk inside Laurel Circle, the long reflecting pool beside Mirror Mile and falling petals.
import * as THREE from 'three';
import { createCircuitDay } from './circuitDay.js';
import { kit } from './sceneryKit.js';

const MARBLE = [0xf4f0e6, 0xe9e2d2, 0xfaf7f0, 0xe4ddd0];
const PETALS = [0xffc4da, 0xffd8e8, 0xf8a4c4, 0xfff0f4];

export function capitalScenery(ctx) {
  const { T, keep, std, stand } = ctx;
  const k = kit(ctx), { N } = k;
  const stone = k.solids();

  // ---- the obelisk on a round plaza inside Laurel Circle ----
  const ob = k.claim('obelisk', 392, 315, 16, 60);
  if (ob) {
    const { x, y, z } = ob;
    stone.cyl(x, y + 0.4, z, 15, 15, 1.4, 0xd8d0c0, 32);
    stone.cyl(x, y + 1.5, z, 9, 8.6, 1.2, 0xe9e2d2, 32);
    stone.box(x, y + 3.6, z, 8, 3.2, 8, 0xf4f0e6);
    stone.geo(new THREE.CylinderGeometry(2.1, 3.4, 52, 4).rotateY(Math.PI / 4), x, y + 31, z, 0xfaf7f0);
    stone.geo(new THREE.ConeGeometry(2.1, 5, 4).rotateY(Math.PI / 4), x, y + 59.5, z, 0xe8bc4c);
  }

  // ---- the domed assembly hall above Capitol Rise ----
  const dome = k.claim('assembly', 300, 345, 30, 200);
  if (dome) {
    const { x, y, z } = dome;
    stone.box(x, y + 2, z, 44, 5, 26, 0xe4ddd0);
    stone.box(x, y + 9, z, 36, 10, 18, 0xf4f0e6);
    stone.box(x, y + 15, z, 40, 1.6, 22, 0xfaf7f0);
    for (let c = -8; c <= 8; c++) for (const sd of [-1, 1]) stone.cyl(x + c * 2.3, y + 9.4, z + sd * 10.2, 0.55, 0.48, 9.8, 0xfaf7f0, 8);
    stone.cyl(x, y + 19, z, 10, 10, 7, 0xf4f0e6, 28);
    for (let a = 0; a < 20; a++) stone.cyl(x + Math.cos(a / 20 * 6.283) * 10.4, y + 19, z + Math.sin(a / 20 * 6.283) * 10.4, 0.4, 0.4, 7, 0xfaf7f0, 6);
    stone.ball(x, y + 22.5, z, 10, 0xe9e2d2, 1.15);
    stone.cyl(x, y + 35.5, z, 1.8, 1.6, 4, 0xfaf7f0, 12);
    stone.cyl(x, y + 40, z, 1.4, 0.1, 5, 0xe8bc4c, 10);
  }

  // ---- colonnaded halls lining the streets: stepped base, columns facing the road, entablature and a green-copper or stone roof ----
  const hall = (i, side, n) => {
    const depth = 11, len = 20 + (n % 3) * 4, h = 8 + (n % 4) * 1.6;
    const p = k.beside(i, side, 5 + depth / 2);
    const yaw = p.th, ax = Math.cos(yaw) * side, az = -Math.sin(yaw) * side, fx = Math.sin(yaw), fz = Math.cos(yaw); // a: away from the road
    // three circles cover the footprint, so the long side can sit close to the road
    const spots = [-len / 3, 0, len / 3].map((f) => [p.x + fx * f, p.z + fz * f]);
    if (!spots.every(([x, z]) => ctx.free(x, z, depth / 2) && T.clearance(x, z) > depth / 2 + 2.6)) return;
    const ys = spots.map(([x, z]) => ctx.site('hall', x, z, depth / 2 + 1.2, true));
    if (ys.some((v) => v == null)) return;
    const y = Math.min(...ys), top = Math.max(ctx.groundAt(p.x, p.z), y) + 1;
    const box = (a, yy, f, w, hh, l, col) => stone.box(p.x + ax * a + fx * f, yy + hh / 2, p.z + az * a + fz * f, w, hh, l, col, yaw);
    const col = MARBLE[n % MARBLE.length];
    box(0, y - 0.6, 0, depth + 1, top - y + 0.6, len + 1, 0xcfc6b4);
    box(1.4, top, 0, depth - 2.8, h, len, col);
    const bays = Math.floor(len / 2.6);
    for (let c = 0; c <= bays; c++) {
      const f = -len / 2 + 0.7 + (c * (len - 1.4)) / bays;
      stone.cyl(p.x - ax * (depth / 2 - 0.8) + fx * f, top + h / 2, p.z - az * (depth / 2 - 0.8) + fz * f, 0.52, 0.44, h, 0xfaf7f0, 8);
      if (c < bays) for (let wy = 1; wy < h - 2.4; wy += 3.2) box(-depth / 2 + 2.78, top + wy, f + (len - 1.4) / bays / 2, 0.12, 2.1, 1.2, 0x4c5a72);
    }
    box(0, top + h, 0, depth + 0.5, 1.3, len + 0.5, 0xfaf7f0);
    box(0.6, top + h + 1.3, 0, depth - 2, 1.1, len - 1.6, n % 3 ? 0xd8d0bc : 0x6ea08c);
    if (n % 4 === 0) { const cx = p.x + ax * 1.5, cz = p.z + az * 1.5; stone.ball(cx, top + h + 2.4, cz, 3.4, 0x6ea08c, 0.85); stone.cyl(cx, top + h + 6, cz, 0.3, 0.05, 2.4, 0xe8bc4c, 6); }
  };
  // grandstands along Parade Avenue claim their ground first
  for (let s = -30; s <= 130; s += 40) { const i = (Math.floor(((s + T.length) % T.length) / T.ds)) % N; stand(s, -(T.rightWall[i] + 3), 30, 4, -1); }
  {
    const step = Math.max(1, Math.round(26 / T.ds));
    for (let i = 0, n = 0; i < N; i += step) for (const side of [1, -1]) {
      if (side > 0 && (T.pitTaper[i] > 0.02 || T.pitTaper[(i + step) % N] > 0.02)) continue;
      if (Math.abs(T.pz[i] - 445) < 20 && T.px[i] > -140 && T.px[i] < 240) continue; // Mirror Mile stays open for the pool
      hall(i, side, n++);
    }
  }

  // ---- the reflecting pool beside Mirror Mile: two long basins with marble rims, on whichever side has room ----
  const water = k.solids();
  for (const [x0, x1] of [[-135, -20], [90, 225]]) {
    for (const z of [470, 474, 420, 416]) {
      const pts = [];
      for (let x = x0 + 8; x <= x1 - 8; x += 12) pts.push(x);
      if (!pts.every((x) => T.clearance(x, z) > 11 && ctx.free(x, z, 9))) continue;
      const y = Math.max(...pts.map((x) => ctx.site('pool', x, z, 9, true) ?? -1e9), ctx.groundAt((x0 + x1) / 2, z));
      const cx = (x0 + x1) / 2, w = x1 - x0;
      water.box(cx, y - 0.25, z, w, 0.7, 14, 0x6c92c4);
      for (const sd of [-1, 1]) { stone.box(cx, y - 0.1, z + sd * 7.4, w + 1.6, 1.2, 0.9, 0xf4f0e6); stone.box(cx + sd * (w / 2 + 0.4), y - 0.1, z, 0.9, 1.2, 15.6, 0xf4f0e6); }
      break;
    }
  }
  if (water.parts.length) water.mesh('pool', keep(std({ vertexColors: true, roughness: 0.06, metalness: 0.55 })), false);

  // ---- street lamps and banners just behind the barriers ----
  for (let s = 20; s < T.length; s += 46) {
    const i = Math.floor(s / T.ds) % N;
    if (T.pitTaper[i] > 0.02) continue;
    const p = k.beside(i, -1, 1.1);
    if (T.clearance(p.x, p.z) < 0.8) continue;
    const y = T.py[i];
    stone.cyl(p.x, y + 3.2, p.z, 0.2, 0.14, 6.4, 0x2c3440, 6);
    stone.ball(p.x, y + 6.7, p.z, 0.45, 0xfff0c4);
    stone.box(p.x, y + 4.7, p.z, 0.08, 2.2, 1.1, Math.floor(s / 46) % 2 ? 0x24406c : 0xd8628c, p.th);
  }
  stone.mesh('marble');

  const petals = k.flutter('petals', Array.from({ length: 12 }, (_, n) => [(n / 12) * T.length, 90]), PETALS, 0.2);
  return { update(time) { petals(time); } };
}

/** Horizon: a pale low city of stone blocks and a few domes behind a band of blossom. */
function capitalHorizon(ring, push, mx, mz, haze) {
  const cell = (a, n, seed) => { const v = Math.sin(Math.floor((a / (Math.PI * 2)) * n) * 91.7 + seed) * 43758.5453; return v - Math.floor(v); };
  const domes = (a) => Math.max(0, ...[0.7, 2.6, 4.5].map((at) => { const u = Math.atan2(Math.sin(a - at), Math.cos(a - at)) / 0.07; return Math.abs(u) < 1 ? 48 + 36 * Math.sqrt(1 - u * u) : 0; }));
  ring(push, mx, mz, haze, 1010, (a) => Math.max(domes(a), 26 + 40 * cell(a, 130, 3)), 0x8a90ac, 0xc4c0c8, 0.45);
  ring(push, mx, mz, haze, 880, (a) => 18 + 20 * cell(a, 190, 11), 0xa8a094, 0xdcd4c4, 0.34);
  ring(push, mx, mz, haze, 780, (a) => 14 + 5 * Math.abs(Math.sin(a * 60)) + 3 * Math.sin(a * 17), 0x9c7084, 0xe8aac4, 0.26);
}

export const CAPITAL_STYLE = {
  name: 'capital',
  sky: { top: 0x4a86d4, bot: 0xd8e4f4, rainTop: 0x66748c, rainBot: 0xaab2bc, sunGlow: 0.9 },
  fog: [340, 1600],
  sun: { color: 0xfff0dc, intensity: 3.8, dir: [-0.44, 0.7, -0.52] },
  hemi: { sky: 0xc4d8ff, ground: 0x8a8070, intensity: 0.42 },
  // clipped spring lawns with pale stone paving showing through, nearly level
  ground: { g1: 0x6a9a46, g2: 0x5e8e40, far: 0x7a8a62, rock: 0xb4ac9c, amp: 6, rockFrom: 40, patch: [0.72, 0.66, 0.62], patchAmt: 0.6, patch2: [0.66, 0.6, 0.6], patch2Amt: 0.35, hills: { n: 0, h: [1, 2], r: [60, 80] }, slope: null, strata: null },
  road: { color: 0x424348, rubber: 1, dust: [0.74, 0.6, 0.62], dustAmt: 0.22, bump: 0.35 },
  gravel: [0xd4ccbc, 0xc4bcac],
  barrier: 'conc',
  houses: null,
  trees: 'street',
  treePalettes: [
    [0xf6a8c6, 0xfcc0d6, 0xee8cb4, 0xffd4e4],
    [0xfcc8da, 0xffdce8, 0xf4accc, 0xfff0f4],
    [0xf6a8c6, 0xfcc0d6, 0xee8cb4, 0xffd4e4],
    [0x5c8c40, 0x6a9a46, 0x4e7c38, 0x78a64e],
  ],
  treeNear: 90,
  treeFar: 56,
  treeScale: 0.85,
  clouds: true,
  cloudCover: 0.34,
  landmark: null,
  horizon: capitalHorizon,
  standPalettes: [{ risers: [0x2c4878, 0x243c66], roof: 0xf4f0e6, fascia: 0xd8628c, wall: 0xe4ddd0 }],
  flagColors: [0x24406c, 0xf4f0e6, 0xd8628c, 0xe8bc4c],
  pit: { wall: 0xece6d8, plinth: 0xb4aa96, upper: 0xf8f5ec, roof: 0x6ea08c, fascia: 0x24406c, accent: 0xd8628c, door: 0x2c3a54, trim: 0xd8cca8, awning: 0x24406c, canopy: 0xe9e2d2, crenel: false, snow: false, neon: false, glow: 0 },
  scenery: capitalScenery,
  fx: { sat: 1.0, tint: [1.01, 1.0, 1.01] },
  mood: { exposure: 0.9, bloom: 0.4, env: 0.24, contrast: 1.4, sat: 1.18, shadTint: [0.96, 0.98, 1.035], highTint: [1.03, 0.995, 0.995] },
};

export function createCapital() { return createCircuitDay(CAPITAL_STYLE); }
