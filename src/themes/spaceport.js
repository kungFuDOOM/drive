// Theme "Spaceport" (daily map `gantry`): dawn over a launch complex. Peach-to-indigo sky, pale concrete flats, reed marsh,
// white hangars, fuel spheres, radar dishes, a rocket on its gantry and the 5-4-3-2-1 boards of the Countdown Esses.
import * as THREE from 'three';
import { createCircuitDay } from './circuitDay.js';
import { kit } from './sceneryKit.js';

/** map points of the five apexes of the Countdown Esses, in driving order (control points of tracks/daily/gantry.js) */
const ESSES = [[478, 126], [546, 156], [606, 125], [657, 157], [699, 127]];
// seven-segment digits: segments a (top) b c d (bottom) e f g (middle)
const SEGS = { 5: 'afgcd', 4: 'fgbc', 3: 'abgcd', 2: 'abged', 1: 'bc' };
const SEG_AT = { a: [0, 1, 1, 0], g: [0, 0, 1, 0], d: [0, -1, 1, 0], b: [0.55, 0.5, 0, 1], c: [0.55, -0.5, 0, 1], f: [-0.55, 0.5, 0, 1], e: [-0.55, -0.5, 0, 1] };

export function spaceportScenery(ctx) {
  const { T, group, keep, std } = ctx;
  const k = kit(ctx), { R, N } = k;
  const dishes = [];

  // ---- the countdown boards: one per bend on the outside, facing the oncoming car ----
  {
    const b = k.solids();
    ESSES.forEach(([x, z], n) => {
      const i = k.sampleAt(x, z), side = T.kappa[i] < 0 ? 1 : -1, j = (i - 6 + N) % N, p = k.beside(j, side, 2.4), y = T.py[j];
      const th = p.th, lx = Math.cos(th), lz = -Math.sin(th), fx = Math.sin(th), fz = Math.cos(th);
      b.box(p.x, y + 1.6, p.z, 0.3, 3.2, 0.3, 0x4a5060, th);
      b.box(p.x, y + 4.6, p.z, 3.4, 3.8, 0.24, 0x1b2038, th);
      for (const s of SEGS[5 - n]) {
        const [u, v, flat, tall] = SEG_AT[s];
        // the face toward the oncoming car is at -forward; the driver's right is -left
        b.box(p.x - lx * u * 1.5 - fx * 0.18, y + 4.6 + v * 1.25, p.z - lz * u * 1.5 - fz * 0.18, flat ? 1.7 : 0.38, tall ? 1.3 : 0.38, 0.1, 0xff8a24, th);
      }
    });
    b.mesh('countdown', keep(new THREE.MeshBasicMaterial({ vertexColors: true })));
  }

  const big = k.solids();
  // ---- the rocket and its launch tower on a concrete pad in the infield ----
  const pad = k.claim('launchpad', 300, 70, 26, 200);
  if (pad) {
    const { x, z, y } = pad;
    big.cyl(x, y + 0.8, z, 22, 20, 1.6, 0xb9b6ae, 20);
    for (const [dx, dz] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) big.box(x + dx, y + 4, z + dz, 1.6, 5, 1.6, 0x565c68);
    big.cyl(x, y + 33, z, 4.4, 4.4, 52, 0xf4f1ea, 18);
    for (const h of [20, 44]) big.cyl(x, y + h, z, 4.5, 4.5, 1.8, 0x24283c, 18);
    big.cyl(x, y + 65, z, 4.4, 0.4, 12, 0xe8622c, 18);
    for (const sd of [-1, 1]) { big.cyl(x + sd * 6.2, y + 22, z, 1.9, 1.9, 32, 0xe4e0d6, 12); big.cyl(x + sd * 6.2, y + 40.5, z, 1.9, 0.2, 5, 0xe8622c, 12); }
    const tx = x, tz = z + 13; // red lattice tower
    for (const [dx, dz] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) big.box(tx + dx, y + 37, tz + dz, 0.7, 72, 0.7, 0xc2432c);
    for (let h = 8; h <= 72; h += 8) {
      for (const dz of [-3, 3]) big.box(tx, y + h, tz + dz, 6.6, 0.45, 0.45, 0xc2432c);
      for (const dx of [-3, 3]) big.box(tx + dx, y + h, tz, 0.45, 0.45, 6.6, 0xc2432c);
    }
    for (const h of [30, 52]) big.box(x, y + h, z + 7.5, 1.6, 1, 8, 0xd8d4cc); // swing arms
    big.cyl(tx, y + 79, tz, 0.4, 0.1, 12, 0x9aa0aa, 6);
  }
  // ---- white hangars: barrel roofs, big dark doors ----
  for (const [hx, hz, yaw] of [[-250, 38, 0], [-190, 40, 0], [-245, 120, 0], [-240, 300, 0], [-120, 295, 0], [60, 300, 0], [150, -75, 0], [-60, -70, 0], [-440, 130, Math.PI / 2], [520, 290, 0]]) {
    const p = k.claim('hangar', hx, hz, 15, 70);
    if (!p) continue;
    big.box(p.x, p.y + 4, p.z, 22, 8, 16, 0xeeeae0, yaw);
    const roof = new THREE.CylinderGeometry(8, 8, 22.4, 18, 1, false, 0, Math.PI).rotateZ(Math.PI / 2);
    big.geo(roof, p.x, p.y + 8, p.z, 0xd8dade, yaw, 1, 0.55, 1);
    for (const sd of [-1, 1]) big.box(p.x + Math.sin(yaw) * 8.06 * sd, p.y + 3.2, p.z + Math.cos(yaw) * 8.06 * sd, 15, 6.4, 0.12, 0x39415a, yaw);
    big.box(p.x, p.y + 7.2, p.z, 22.2, 0.5, 16.2, 0xe8622c, yaw);
  }
  // ---- fuel farm: spheres on legs ----
  for (const [sx, sz] of [[640, 62], [676, 62], [712, 66], [-60, 305], [-30, 330], [800, 90]]) {
    const p = k.claim('tank', sx, sz, 9, 80);
    if (!p) continue;
    big.ball(p.x, p.y + 10, p.z, 7, 0xf2f0ea);
    big.cyl(p.x, p.y + 10, p.z, 7.12, 7.12, 0.5, 0xa8adb6, 24);
    for (let a = 0; a < 6; a++) big.box(p.x + Math.cos(a) * 5.4, p.y + 4, p.z + Math.sin(a) * 5.4, 0.6, 9, 0.6, 0x8a909c);
  }
  // ---- water tower and floodlight masts ----
  for (const [mx, mz] of [[120, 70], [-80, 190], [330, 290], [560, 70], [-420, 260], [30, -45]]) {
    const p = k.claim('mast', mx, mz, 2.5, 60);
    if (!p) continue;
    big.cyl(p.x, p.y + 13, p.z, 0.4, 0.25, 26, 0x9aa0aa, 8);
    big.box(p.x, p.y + 26.5, p.z, 3.6, 1.2, 0.8, 0xfff0c8);
  }
  big.mesh('spaceport');

  // ---- radar dishes, slowly sweeping ----
  const dishMat = keep(std({ vertexColors: true, roughness: 0.6, side: THREE.DoubleSide }));
  for (const [dx, dz, sc] of [[840, 230, 1.4], [-430, 40, 1.1], [200, 305, 1], [620, -10, 0.9]]) {
    const p = k.claim('dish', dx, dz, 8 * sc, 90);
    if (!p) continue;
    const base = k.solids(); base.cyl(p.x, p.y + 4 * sc, p.z, 2.2 * sc, 1.2 * sc, 8 * sc, 0xd8d4cc, 10); base.mesh('dishBase');
    const d = k.solids();
    d.geo(new THREE.SphereGeometry(7, 20, 6, 0, Math.PI * 2, 0, 0.85).rotateX(-Math.PI / 2 - 0.5), 0, 4.2, 2.2, 0xf4f2ec);
    d.box(0, 1.4, -0.6, 1.4, 2.8, 1.4, 0x8a909c);
    const m = d.mesh('dish', dishMat); m.position.set(p.x, p.y + 8 * sc, p.z); m.scale.setScalar(sc);
    dishes.push({ m, ph: R() * 6.28 });
  }

  // ---- reed marsh: shallow water patches ringed with clumps of tan reeds ----
  {
    const reeds = [], water = k.solids();
    for (let c = 0, got = 0; c < 700 && got < 46; c++) {
      const i = Math.floor(R() * N), side = R() < 0.5 ? 1 : -1, p = k.beside(i, side, 16 + R() * 70), r = 5 + R() * 8;
      const y = ctx.site('marsh', p.x, p.z, r);
      if (y == null) continue;
      got++;
      if (ctx.groundAt(p.x, p.z) - y < 0.7) water.cyl(p.x, y + 0.12, p.z, r * 0.75, r * 0.75, 0.06, 0x7c86b4, 14);
      for (let n = 0; n < 60; n++) {
        const a = R() * 6.28, d = r * (0.55 + R() * 0.5), x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d;
        reeds.push({ x, y: ctx.groundAt(x, z), z, s: 0.7 + R() * 0.7, sy: 0.8 + R(), yaw: R() * 6.28, col: [0xb89a58, 0xc8ac6a, 0x8f8a4c, 0xa88c50][n % 4] });
      }
    }
    if (water.parts.length) water.mesh('marsh', keep(std({ vertexColors: true, roughness: 0.15, metalness: 0.2 })), false);
    k.scatter('reeds', new THREE.ConeGeometry(0.32, 1.8, 4).translate(0, 0.9, 0), reeds);
  }

  return { update(time) { for (const d of dishes) d.m.rotation.y = d.ph + Math.sin(time * 0.12 + d.ph) * 1.4; } };
}

/** Horizon: a low, flat coast with distant assembly buildings and masts. */
function spaceportHorizon(ring, push, mx, mz, haze) {
  const block = (a, at, w) => Math.abs(Math.atan2(Math.sin(a - at), Math.cos(a - at))) < w;
  ring(push, mx, mz, haze, 1010, (a) => (block(a, 1.1, 0.045) ? 95 : block(a, 4.2, 0.03) ? 70 : 14 + 5 * Math.sin(a * 9)), 0x4a4478, 0x5c4e82, 0.42);
  ring(push, mx, mz, haze, 860, (a) => 11 + 5 * Math.sin(a * 13 + 2) + 3 * Math.sin(a * 37), 0x4c5040, 0x6a6448, 0.3);
}

export const SPACEPORT_STYLE = {
  name: 'spaceport',
  sky: { top: 0x2b2f78, bot: 0xf6b48e, rainTop: 0x4a4a6c, rainBot: 0xa89aa0, sunGlow: 1.5 },
  fog: [420, 1900],
  sun: { color: 0xffd0b0, intensity: 3.9, dir: [-0.66, 0.5, -0.5] },
  hemi: { sky: 0xb4bcff, ground: 0x908880, intensity: 0.55 },
  // pale concrete aprons and sandy scrub, almost dead flat
  ground: { g1: 0xbcbab2, g2: 0xaeaca6, far: 0x8c8a72, rock: 0x8c8880, amp: 3, rockFrom: 40, patch: [0.45, 0.52, 0.36], patchAmt: 0.65, patch2: [0.56, 0.55, 0.52], patch2Amt: 0.55, hills: { n: 0, h: [1, 2], r: [60, 80] }, slope: null, strata: null },
  road: { color: 0x45474e, rubber: 0.9, dust: [0.62, 0.58, 0.5], dustAmt: 0.28, bump: 0.4 },
  gravel: [0xc4b8a0, 0xb4a890],
  barrier: 'mixed',
  houses: null,
  trees: 'street',
  treePalettes: [[0x5c6a3c, 0x6a7844, 0x4e5c34, 0x76804c]],
  treeNear: 6,
  treeFar: 18,
  treeScale: 0.7,
  clouds: true,
  cloudCover: 0.3,
  landmark: null,
  horizon: spaceportHorizon,
  standPalettes: [{ risers: [0x3a4278, 0x2e3664], roof: 0xeeeae0, fascia: 0xe8622c, wall: 0xc8c6c0 }],
  flagColors: [0xe8622c, 0xf4f1ea, 0x3a4278, 0xffc24a],
  pit: { wall: 0xe6e3da, plinth: 0x7a7f8c, upper: 0xf2efe8, roof: 0x3a4060, fascia: 0x242a48, accent: 0xe8622c, door: 0x2a3048, trim: 0x8a909c, awning: 0xe8622c, canopy: 0xd8d6d0, crenel: false, snow: false, neon: false, glow: 0 },
  scenery: spaceportScenery,
  fx: { sat: 1.02, tint: [1.02, 0.99, 0.99] },
  mood: { exposure: 1.02, bloom: 0.45, env: 0.26, contrast: 1.34, sat: 1.16, shadTint: [0.95, 0.965, 1.055], highTint: [1.05, 0.99, 0.94] },
};

export function createSpaceport() { return createCircuitDay(SPACEPORT_STYLE); }
