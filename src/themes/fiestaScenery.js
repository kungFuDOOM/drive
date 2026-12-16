// Fiesta-only scenery for circuitDay (S.scenery): the grandstands wrapping a banked corner, marigold banks, paper-flag
// bunting, drifting confetti, hot-air balloons and the volcano horizon. All procedural; no image assets.
import * as THREE from 'three';
import { clamp } from '../physics.js';
import { PIT_ROW } from '../track.js';
import { Builder, rng, C, mergeGeometries, bake } from './builder.js';

const PAPER = [0xff9a1f, 0xe8368f, 0x16b3a8, 0xffd21f, 0x7a4cc4, 0xf6efe2];
const MARIGOLD = [0xff8c0a, 0xffa80f, 0xf56a00, 0xffc21c];

/** Sample runs [first, last] where the road is banked by more than about a degree. */
export function bankRuns(T) {
  const runs = [];
  if (!T.bank) return runs;
  for (let i = 0, a = -1; i <= T.n; i++) {
    const on = i < T.n && Math.abs(T.bank[i]) > 0.02;
    if (on && a < 0) a = i;
    if (!on && a >= 0) { runs.push([a, i - 1]); a = -1; }
  }
  return runs;
}

/**
 * ctx: { T, S, group, keep, std, addMesh, stand, sectorize }
 * Returns { update(time) } for the animated parts.
 */
export function fiestaScenery(ctx) {
  const { T, S, group, keep, std, addMesh, stand, sectorize } = ctx;
  const N = T.n, R = rng((T.seed ?? 7) * 41 + 3);
  const wallAt = (i, side) => (side > 0 ? T.leftWall[i] : T.rightWall[i]);

  // ---- the bowl: grandstands shoulder to shoulder along the outside of the banking, lifted to the top of the slope,
  // and a lower ring across the inside ----
  for (const [i0, i1] of bankRuns(T)) {
    const high = T.bank[(i0 + i1) >> 1] > 0 ? 1 : -1;
    for (const [side, step, len, rows] of [[high, 27, 24, 6], [-high, 56, 20, 4]]) {
      for (let s = i0 * T.ds + 8; s <= i1 * T.ds - 4; s += step) {
        const i = Math.floor(s / T.ds) % N;
        for (const extra of side === high ? [6.5, 9, 13, 19] : [6.5, 9]) { // pushing an inside stand further in only crowds it
          const d = side * (wallAt(i, side) + extra);
          const base = side === high ? T.yAt(s) + T.liftAt(i, side * wallAt(i, side)) * 0.78 : null;
          if (stand(s, d, len, rows, side, base)) break;
        }
      }
    }
  }

  // ---- marigold banks: low flower beds along the foot of the barriers, unbroken round the high side of the banking and
  // in drifts elsewhere. They are knee-high dressing on the far edge of the run-off (no collision, like the grass tufts).
  {
    const spots = [];
    for (let i = 0; i < N; i++) {
      for (const side of [1, -1]) {
        if (side > 0 && T.pitTaper[i] > 0.02) continue;
        const banked = !!T.bank && T.bank[i] * side > 0.02;
        const run = side > 0 ? T.runL[i] : T.runR[i];
        if (run < 4 || (!banked && ((i + (side > 0 ? 9 : 0)) % 34) >= 15)) continue;
        for (let k = 0, n = banked ? 11 : 6; k < n; k++) {
          const f = (R() - 0.5) * T.ds, deep = R();
          const d = side * (wallAt(i, side) - 0.25 - deep * (banked ? 2.1 : 1.4));
          // taller toward the barrier: the bed banks up against it
          const sc = 0.55 + (1 - deep) * 0.55 + R() * 0.25;
          spots.push([T.px[i] + T.nx[i] * d + T.tx[i] * f, T.py[i] + T.liftAt(i, d) + 0.05 + (1 - deep) * 0.28, T.pz[i] + T.nz[i] * d + T.tz[i] * f, sc, Math.floor(R() * MARIGOLD.length)]);
        }
      }
    }
    const geo = keep(new THREE.IcosahedronGeometry(0.34, 0).scale(1, 0.72, 1));
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s3 = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
    const mat = keep(std({ roughness: 0.95, emissive: 0x5a2400 })); // petals keep their orange in the low sun
    // sectored so off-screen beds drop out of the camera pass
    for (const list of sectorize(spots, 220, 120, (o) => [o[0], o[2]])) {
      const mesh = new THREE.InstancedMesh(geo, mat, list.length);
      list.forEach(([x, y, z, sc, col], k) => {
        mesh.setMatrixAt(k, m4.compose(p.set(x, y, z), q.setFromAxisAngle(up, k), s3.setScalar(sc)));
        mesh.setColorAt(k, c.setHex(MARIGOLD[col]));
      });
      mesh.name = 'marigolds'; mesh.computeBoundingSphere(); mesh.receiveShadow = true; group.add(mesh);
    }
  }

  // ---- paper-flag bunting: sagging strings across the road on poles behind the barriers (high above any camera) ----
  {
    const b = new Builder();
    const spans = [38, 96, 205, 290];
    for (let s = T.length * 0.27; s < T.length * 0.56; s += 85) spans.push(s);
    for (const [i0, i1] of bankRuns(T)) spans.push(i0 * T.ds - 12, i1 * T.ds + 14);
    spans.push(T.length - 150, T.length - 60);
    for (const s of spans) {
      const i = Math.floor((((s % T.length) + T.length) % T.length) / T.ds) % N;
      if (T.bank && Math.abs(T.bank[i]) > 0.06) continue;
      // On the pit straight a pole in front of the garage stands in the canopy, and the sag clips the roof.
      // The pit-side pole goes behind the building and the span is lifted clear of it.
      const pitRow = T.pitTaper[i] > 0.5;
      const dl = pitRow ? T.half[i] + PIT_ROW.garage + 20 : T.leftWall[i] + 0.9, dr = -(T.rightWall[i] + 0.9);
      const A = T.at(s, dl), B = T.at(s, dr), top = T.yAt(s) + Math.max(A.y, B.y) - T.yAt(s) + 11 + (pitRow ? 8 : 0);
      for (const q of [A, B]) b.box(q.x, (q.y - 1 + top) / 2, q.z, 0.28, top - q.y + 1, 0.28, T.theta[i], 0x6a4a36);
      for (const [off, drop] of [[0, 1.7], [0.9, 2.4]]) {
        const n = Math.max(10, Math.round((dl - dr) / 1.15));
        const at = (u) => [A.x + (B.x - A.x) * u + T.tx[i] * off, top - 0.1 - off * 0.5 - drop * 4 * u * (1 - u), A.z + (B.z - A.z) * u + T.tz[i] * off];
        for (let k = 0; k < n; k++) {
          const p0 = at(k / n), p1 = at((k + 1) / n), m = at((k + 0.5) / n);
          b.quad(p0, p1, [p1[0], p1[1] - 0.07, p1[2]], [p0[0], p0[1] - 0.07, p0[2]], 0x4a3a30);
          b.quad(at((k + 0.12) / n), at((k + 0.88) / n), [at((k + 0.88) / n)[0], m[1] - 0.95, at((k + 0.88) / n)[2]], [at((k + 0.12) / n)[0], m[1] - 0.95, at((k + 0.12) / n)[2]], PAPER[(k + (off ? 3 : 0)) % PAPER.length]);
        }
      }
    }
    addMesh(b, keep(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, color: 0xd8d0c8 })), 'bunting');
  }

  // ---- hot-air balloons: striped envelopes drifting well above the circuit ----
  const balloons = [];
  {
    let cx = 0, cz = 0; for (let i = 0; i < N; i++) { cx += T.px[i]; cz += T.pz[i]; } cx /= N; cz /= N;
    const profile = [[0.9, -7.2], [3.6, -4.8], [5.9, -1.2], [6.4, 1.6], [5.5, 4.4], [3.4, 6.3], [0.05, 7.1]].map(([r, y]) => new THREE.Vector2(r, y));
    const mat = keep(std({ vertexColors: true, roughness: 0.75, side: THREE.DoubleSide }));
    // fixed spots (offsets from the circuit centre: x, z, height, size) so several are always ahead of the driver
    const SPOTS = [[560, -20, 46, 1.5], [330, 230, 52, 1.0], [-60, 120, 48, 0.9], [-380, 330, 42, 1.4], [-520, -40, 60, 1.3], [60, -190, 55, 0.95], [520, 260, 82, 1.2], [-160, 450, 66, 1.15]];
    SPOTS.forEach(([ox, oz, h, sc], k) => {
      const env = new THREE.LatheGeometry(profile, 16).toNonIndexed(), pos = env.attributes.position, col = new Float32Array(pos.count * 3);
      const a = C(PAPER[k % PAPER.length]), b = C(PAPER[(k + 2) % PAPER.length]), band = C(0xfff2d8);
      for (let v = 0; v < pos.count; v += 3) {
        const x = (pos.getX(v) + pos.getX(v + 1) + pos.getX(v + 2)) / 3, y = (pos.getY(v) + pos.getY(v + 1) + pos.getY(v + 2)) / 3, z = (pos.getZ(v) + pos.getZ(v + 1) + pos.getZ(v + 2)) / 3;
        const gore = Math.floor((Math.atan2(z, x) / (Math.PI * 2) + 0.5) * 16) % 2;
        const c = y > -1.2 && y < 1.6 ? band : gore ? a : b;
        for (let q = 0; q < 3; q++) col.set([c.r, c.g, c.b], (v + q) * 3);
      }
      env.setAttribute('color', new THREE.BufferAttribute(col, 3)); env.deleteAttribute('uv'); env.computeVertexNormals();
      const parts = [env, bake(new THREE.BoxGeometry(2.1, 1.5, 2.1), 0, -10.4, 0, 0x7a5030)];
      for (const [px, pz] of [[-0.8, -0.8], [-0.8, 0.8], [0.8, -0.8], [0.8, 0.8]]) parts.push(bake(new THREE.BoxGeometry(0.1, 2.7, 0.1), px, -8.4, pz, 0x4a3424));
      for (const g of parts) if (g.attributes.uv) g.deleteAttribute('uv');
      const mesh = new THREE.Mesh(keep(mergeGeometries(parts)), mat);
      parts.forEach((g) => g.dispose());
      mesh.position.set(cx + ox, T.py[0] + h, cz + oz); mesh.scale.setScalar(sc); mesh.name = 'balloon';
      group.add(mesh); balloons.push({ mesh, y: mesh.position.y, ph: k * 1.7 });
    });
  }

  // ---- confetti: a slow flutter of paper over the bowl and the start line ----
  const confetti = [];
  {
    const zones = [[0, 260]];
    for (const [i0, i1] of bankRuns(T)) for (let i = i0; i <= i1; i += 24) zones.push([i * T.ds, 150]);
    const pos = [], col = [];
    for (const [s, n] of zones) for (let k = 0; k < n; k++) {
      const p = T.at(s + (R() - 0.5) * 70, (R() - 0.5) * 38), c = C(PAPER[Math.floor(R() * PAPER.length)]);
      const h = R() * 18;
      confetti.push({ x: p.x, base: p.y + 6, z: p.z, h, ph: R() * 6.28, v: 0.9 + R() });
      pos.push(p.x, p.y + 6 + h, p.z); col.push(c.r, c.g, c.b);
    }
    const g = keep(new THREE.BufferGeometry());
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const points = new THREE.Points(g, keep(new THREE.PointsMaterial({ size: 0.22, vertexColors: true })));
    points.name = 'confetti'; points.frustumCulled = false; points.userData.noAO = true; group.add(points);
    confetti.attr = g.attributes.position;
  }

  return {
    update(time) {
      for (const b of balloons) { b.mesh.position.y = b.y + Math.sin(time * 0.35 + b.ph) * 2.2; b.mesh.rotation.y = time * 0.03 + b.ph; }
      const a = confetti.attr.array;
      for (let k = 0; k < confetti.length; k++) {
        const c = confetti[k], fall = (((c.h - time * c.v) % 18) + 18) % 18;
        a[k * 3] = c.x + Math.sin(time * 1.3 + c.ph) * 0.7; a[k * 3 + 1] = c.base + fall; a[k * 3 + 2] = c.z + Math.cos(time * 1.1 + c.ph) * 0.7;
      }
      confetti.attr.needsUpdate = true;
    },
  };
}

/**
 * Horizon: two hazy purple ranges with tall volcanic cones (flat crater tops, a pale snow dusting) behind low foothills.
 * Emits unlit vertex-coloured triangles through push(x, y, z, [r, g, b]). `haze` is the sky's horizon colour.
 */
export function volcanoHorizon(push, mx, mz, haze) {
  const tc = new THREE.Color();
  const mix = (hex, k) => { tc.setHex(hex).lerp(haze, k); return [tc.r, tc.g, tc.b]; };
  const NS = 360;
  // [radius, haze, cones: [bearing rad, half width rad, height], ridge height, foot colour, crest colour]
  const layers = [
    [1010, 0.26, [[0.45, 0.42, 250], [2.25, 0.3, 190], [3.75, 0.5, 280], [5.3, 0.28, 165]], 40, 0x5a3f86, 0x6e4e9c],
    [880, 0.22, [[1.35, 0.24, 105], [4.7, 0.3, 120]], 46, 0x62467e, 0x7c5a8e],
    [780, 0.3, [], 40, 0x6a5440, 0x86764a],
  ];
  layers.forEach(([rad, hz, cones, ridge, foot, crest], li) => {
    const hAt = (a) => {
      let h = ridge * (0.62 + 0.2 * Math.sin(a * 7 + li * 2) + 0.12 * Math.sin(a * 17 + li) + 0.06 * Math.sin(a * 41));
      for (const [at, w, H] of cones) {
        const u = Math.abs(Math.atan2(Math.sin(a - at), Math.cos(a - at))) / w;
        if (u < 1) h = Math.max(h, H * Math.min(0.9, Math.pow(1 - u, 1.35) + 0.015 * Math.sin(a * 90)) / 0.9);
      }
      return h;
    };
    for (let k = 0; k < NS; k++) {
      const a0 = (k / NS) * Math.PI * 2, a1 = ((k + 1) / NS) * Math.PI * 2;
      const v = (a, h, hex, kk) => push(mx + Math.cos(a) * rad, h, mz + Math.sin(a) * rad, mix(hex, clamp(kk, 0, 1)));
      const rows = (h) => [-45, h * 0.35, Math.min(h, Math.max(h * 0.86, 190)), h];
      const y0 = rows(hAt(a0)), y1 = rows(hAt(a1));
      for (let r = 0; r < 3; r++) {
        // the foot of every range sits in thicker haze; only crests above 190 m carry snow
        const tone = (y, row) => (row === 3 && y > 205 ? [0xe8dcf0, hz * 0.7] : row >= 2 ? [crest, hz * 0.85] : [foot, row === 0 ? hz + 0.32 : hz + 0.08]);
        const c = (a, y, row) => { const [hex, kk] = tone(y, row); v(a, y, hex, kk); };
        c(a0, y0[r], r); c(a1, y1[r], r); c(a1, y1[r + 1], r + 1);
        c(a0, y0[r], r); c(a1, y1[r + 1], r + 1); c(a0, y0[r + 1], r + 1);
      }
    }
  });
}
