// Theme "Orchard" (daily map `cider`): a crisp, clear autumn morning. Red-and-gold apple rows, pumpkin fields, hay bales,
// red barns, a water mill, low mist in the hollows and drifting leaves. Dry by default.
import * as THREE from 'three';
import { createCircuitDay } from './circuitDay.js';
import { kit } from './sceneryKit.js';

const APPLE_LEAF = [0xd9921c, 0xc23a22, 0xe0b428, 0xd86018, 0x9c2c1c, 0x8c9430];
const LEAVES = [0xe8891c, 0xc83c20, 0xf0bc2a, 0xa8481c];

export function orchardScenery(ctx) {
  const { T, keep, std } = ctx;
  const k = kit(ctx), { R, N } = k;
  const clear = (x, z, r) => ctx.free(x, z, r) && T.clearance(x, z) > r + 2.5;
  const big = k.solids();

  // ---- red barns with gambrel roofs and white trim ----
  const barn = (x, z, yaw, reach = 80) => {
    const p = k.claim('barn', x, z, 10, reach);
    if (!p) return;
    const sx = Math.cos(yaw), sz = -Math.sin(yaw), fx = Math.sin(yaw), fz = Math.cos(yaw);
    const at = (a, f) => [p.x + sx * a + fx * f, p.z + sz * a + fz * f];
    const box = (a, y, f, w, h, l, col) => { const [bx, bz] = at(a, f); big.box(bx, p.y + y, bz, w, h, l, col, yaw); };
    box(0, 0.4, 0, 10.4, 1.4, 14.4, 0x8a8074);
    box(0, 3.4, 0, 10, 5.6, 14, 0xa82c22);
    box(0, 6.9, 0, 8.4, 1.6, 14.1, 0xa82c22);
    box(0, 8.2, 0, 5.6, 1.2, 14.2, 0x4a3a36);
    box(0, 9.0, 0, 2.6, 0.7, 14.4, 0x4a3a36);
    for (const sd of [-1, 1]) {
      box(sd * 4.8, 6.9, 0, 0.9, 1.2, 14.5, 0x4a3a36);
      box(0, 2.6, sd * 7.05, 4.4, 4, 0.1, 0xf2e8d4);
      box(0, 2.5, sd * 7.12, 3.8, 3.6, 0.1, 0x8a2018);
      box(0, 2.5, sd * 7.18, 0.28, 3.6, 0.08, 0xf2e8d4);
      box(0, 7, sd * 7.12, 1.7, 1.4, 0.1, 0xf2e8d4);
      for (const a of [-5, 5]) box(a, 3.4, sd * 7, 0.34, 5.7, 0.34, 0xf2e8d4);
    }
    const [cx, cz] = at(8.2, -2); // grain silo
    if (clear(cx, cz, -3)) { big.cyl(cx, p.y + 5.5, cz, 2.4, 2.4, 11, 0xd8d0bc, 14); big.ball(cx, p.y + 11, cz, 2.4, 0x8a2018, 0.7); }
  };
  barn(60, 320, 0.3); barn(-100, 255, 1.5); barn(-35, 160, 0.1); barn(380, 190, 1.7); barn(-330, -45, 0.2); barn(160, 400, 1.4);

  // ---- the water mill beside Mill Race: stone house, mill pond and a turning wheel ----
  let wheel = null;
  const mill = k.claim('mill', -95, 170, 13, 120);
  if (mill) {
    const { x, y, z } = mill;
    big.box(x, y + 0.14, z + 5.5, 15, 0.1, 7, 0x4a7894);
    big.box(x, y + 4, z - 1, 11, 8, 8, 0xb8a284);
    for (const sd of [-1, 1]) big.geo(new THREE.BoxGeometry(11.8, 0.4, 5.6).rotateX(sd * 0.7), x, y + 9.7, z - 1 + sd * 2.1, 0x6a3a28);
    for (const wx of [-3.4, 0, 3.4]) big.box(x + wx, y + 5.6, z + 3.06, 1.3, 1.6, 0.1, 0xf2e8d4);
    const w = k.solids();
    for (const dz of [-0.7, 0.7]) w.geo(new THREE.TorusGeometry(4, 0.22, 6, 28), 0, 0, dz, 0x5a3a24);
    for (let a = 0; a < 14; a++) {
      const t = (a / 14) * Math.PI * 2;
      w.geo(new THREE.BoxGeometry(1.3, 0.2, 1.7).rotateZ(t), Math.cos(t) * 4, Math.sin(t) * 4, 0, 0x7a5030);
      if (a < 7) w.geo(new THREE.BoxGeometry(8, 0.24, 0.24).rotateZ(t), 0, 0, 0, 0x5a3a24);
    }
    wheel = w.mesh('millwheel'); wheel.position.set(x + 2.5, y + 4.1, z + 4.2);
  }
  big.mesh('barns');

  // ---- apple orchards: straight, evenly spaced rows of round crowns studded with fruit ----
  {
    const crowns = [], trunks = [], fruit = [];
    for (let c = 0, blocks = 0; c < 600 && blocks < 30; c++) {
      const i = Math.floor(R() * N), side = R() < 0.5 ? 1 : -1, p = k.beside(i, side, 10 + R() * 40);
      const yaw = p.th, col = APPLE_LEAF[blocks % APPLE_LEAF.length];
      let planted = 0;
      for (let row = 0; row < 4; row++) for (let n = 0; n < 7; n++) {
        const a = (row - 1.5) * 7, f = (n - 3) * 4.6;
        const x = p.x + Math.cos(yaw) * a + Math.sin(yaw) * f, z = p.z - Math.sin(yaw) * a + Math.cos(yaw) * f;
        if (!clear(x, z, 2.2)) continue;
        const y = ctx.site('appletree', x, z, 1.9);
        if (y == null) continue;
        planted++;
        const s = 0.85 + R() * 0.3;
        trunks.push({ x, y, z, s, col: 0x5a3c28 });
        crowns.push({ x, y: y + 2.5 * s, z, s, yaw: R() * 6.28, col });
        for (let q = 0; q < 6; q++) {
          const t = R() * 6.28, u = R() * 1.5 - 0.5, rr = 1.68 * s * Math.sqrt(1 - (u * u) / 3);
          fruit.push({ x: x + Math.cos(t) * rr, y: y + 2.5 * s + u * s, z: z + Math.sin(t) * rr, s: 1, col: q % 3 ? 0xd81c14 : 0xf4c420 });
        }
      }
      if (planted > 8) blocks++;
    }
    k.scatter('appletrunks', new THREE.CylinderGeometry(0.2, 0.28, 1.8, 5).translate(0, 0.9, 0), trunks);
    k.scatter('applecrowns', new THREE.IcosahedronGeometry(1.75, 1).scale(1, 0.82, 1), crowns, keep(std({ roughness: 0.95, flatShading: true })), true);
    k.scatter('apples', new THREE.IcosahedronGeometry(0.17, 0), fruit);
  }

  // ---- pumpkin patches in ragged lines ----
  {
    const pumpkins = [];
    for (let c = 0, fields = 0; c < 400 && fields < 16; c++) {
      const i = c < 120 ? k.sampleAt(333, 214) + (c % 40) - 20 : Math.floor(R() * N);
      const p = k.beside((i + N) % N, R() < 0.5 ? 1 : -1, 8 + R() * 24);
      if (!clear(p.x, p.z, 8) || ctx.site('pumpkins', p.x, p.z, 8) == null) continue;
      fields++;
      for (let row = -3; row <= 3; row++) for (let n = -4; n <= 4; n++) {
        const a = row * 1.9 + (R() - 0.5), f = n * 1.5 + (R() - 0.5);
        const x = p.x + Math.cos(p.th) * a + Math.sin(p.th) * f, z = p.z - Math.sin(p.th) * a + Math.cos(p.th) * f;
        const s = 0.5 + R() * 0.7;
        pumpkins.push({ x, y: ctx.groundAt(x, z) + 0.3 * s, z, s, yaw: R() * 6.28, col: [0xf07814, 0xe0620c, 0xf89420][(n + 4) % 3] });
      }
    }
    k.scatter('pumpkins', new THREE.IcosahedronGeometry(0.55, 1).scale(1, 0.72, 1), pumpkins);
  }

  // ---- round hay bales stacked along the foot of the barriers on the outside of the corners ----
  {
    const bales = [];
    for (let i = 0; i < N; i += 2) {
      if (Math.abs(T.kappa[i]) < 0.012) continue;
      const side = T.kappa[i] < 0 ? 1 : -1;
      if (side > 0 && T.pitTaper[i] > 0.02) continue;
      const d = side * ((side > 0 ? T.leftWall[i] : T.rightWall[i]) - 0.75);
      bales.push({ x: T.px[i] + T.nx[i] * d, y: T.py[i] + 0.62, z: T.pz[i] + T.nz[i] * d, s: 1, yaw: T.theta[i], col: i % 6 ? 0xd8ac4c : 0xc4963a });
    }
    k.scatter('haybales', new THREE.CylinderGeometry(0.66, 0.66, 1.4, 12).rotateX(Math.PI / 2), bales, keep(std({ roughness: 1 })), true);
  }

  // ---- low morning mist lying in the hollows (soft discs, well below the crests) ----
  {
    const mat = keep(new THREE.MeshBasicMaterial({ color: 0xf4efe6, transparent: true, opacity: 0.11, depthWrite: false }));
    const geo = keep(new THREE.CircleGeometry(1, 28).rotateX(-Math.PI / 2));
    for (const [mx, mz, r] of [[-110, 363, 58], [-75, 395, 38], [-250, 160, 70], [-90, 110, 55], [240, 300, 45], [-470, 250, 80]]) {
      const y = ctx.groundAt(mx, mz);
      for (let l = 0; l < 3; l++) {
        const m = new THREE.Mesh(geo, mat); m.name = 'mist'; m.userData.noAO = true;
        m.position.set(mx + (l - 1) * 9, y + 0.7 + l * 0.6, mz + (l - 1) * 6); m.scale.set(r * (1 - l * 0.16), 1, r * 0.7 * (1 - l * 0.16)); m.renderOrder = 2; ctx.group.add(m);
      }
    }
  }

  const leaves = k.flutter('leaves', Array.from({ length: 12 }, (_, n) => [(n / 12) * T.length, 80]), LEAVES, 0.26);
  return { update(time) { if (wheel) wheel.rotation.z = -time * 0.55; leaves(time); } };
}

/** Horizon: soft wooded ridges turning red and gold under a blue morning sky. */
function orchardHorizon(ring, push, mx, mz, haze) {
  const ridge = (base, amp, ph) => (a) => base + amp * (0.55 * Math.sin(a * 5 + ph) + 0.3 * Math.sin(a * 11 + ph * 2) + 0.15 * Math.sin(a * 29 + ph)) + 2.5 * Math.abs(Math.sin(a * 140 + ph));
  ring(push, mx, mz, haze, 1010, ridge(95, 34, 1), 0x4a5a80, 0x62709a, 0.45);
  ring(push, mx, mz, haze, 900, ridge(62, 24, 3), 0x6a4a3a, 0x9a6440, 0.34);
  ring(push, mx, mz, haze, 790, ridge(38, 16, 5), 0x6a3c20, 0xc07c28, 0.22);
}

export const ORCHARD_STYLE = {
  name: 'orchard',
  sky: { top: 0x2f74c8, bot: 0xc4dcf0, rainTop: 0x56687c, rainBot: 0x9aa6b0, sunGlow: 1 },
  fog: [300, 1500],
  sun: { color: 0xffe2b4, intensity: 3.9, dir: [-0.56, 0.52, -0.6] },
  hemi: { sky: 0xbcd4ff, ground: 0x7a5a2c, intensity: 0.36 },
  ground: { g1: 0x6f8c34, g2: 0x7c8a30, far: 0x8a7430, rock: 0x7c7060, amp: 20, rockFrom: 40, patch: [0.74, 0.5, 0.26], patchAmt: 0.6, patch2: [0.46, 0.52, 0.3], patch2Amt: 0.55, hills: { n: 14, h: [10, 26], r: [60, 120] }, slope: { color: 0x7a6a40, from: 0.14, to: 0.30, amt: 0.6 }, strata: null },
  road: { color: 0x3a3a3c, rubber: 1, dust: [0.56, 0.4, 0.2], dustAmt: 0.34, bump: 0.5 },
  gravel: [0xb89060, 0xa87e4e],
  houses: null, // the barns and the mill are orchard scenery
  trees: 'autumn', // broadleaf only: no conifers, unlike Dripwood and Highpine
  treePalettes: [
    [0xc8401c, 0xd8581c, 0xa8301c, 0xe0701c],
    [0xe8a820, 0xf0bc2c, 0xd08c18, 0xc87418],
    [0xa83420, 0x8c2418, 0xc04c20, 0xd87820],
    [0xd09420, 0x9a8c24, 0xe0ac28, 0x76842c],
  ],
  treeNear: 80,
  treeFar: 50,
  treeMaxH: 40,
  clouds: true,
  cloudCover: 0.22,
  landmark: null,
  horizon: orchardHorizon,
  standPalettes: [{ risers: [0x9a3426, 0x842a1e], roof: 0x4a3a30, fascia: 0xf2e8d4, wall: 0xa86a44 }],
  flagColors: [0xe8891c, 0xc83c20, 0xf0bc2a, 0xf2e8d4],
  pit: { wall: 0xa83a28, plinth: 0x7a7064, upper: 0xf2e8d4, roof: 0x4a3830, fascia: 0x3a2a22, accent: 0xe89a1c, door: 0x5a2218, trim: 0xf2e8d4, awning: 0xc86018, canopy: 0xd8c8a4, crenel: false, snow: false, neon: false, glow: 0 },
  scenery: orchardScenery,
  fx: { sat: 1.04, tint: [1.02, 1.0, 0.96] },
  mood: { exposure: 0.94, bloom: 0.4, env: 0.22, contrast: 1.42, sat: 1.24, shadTint: [0.955, 0.98, 1.03], highTint: [1.045, 1.00, 0.935] },
};

export function createOrchard() { return createCircuitDay(ORCHARD_STYLE); }
