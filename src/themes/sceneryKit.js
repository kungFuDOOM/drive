// Small helpers shared by the theme-only scenery of the daily maps (spaceport, orchard, capital). All procedural.
import * as THREE from 'three';
import { mergeGeometries, bake, rng, C } from './builder.js';

export function kit(ctx) {
  const { T, keep, std, group } = ctx;
  const N = T.n;
  const R = rng((T.seed ?? 7) * 41 + 3);
  const mid = (() => { let x = 0, z = 0; for (let i = 0; i < N; i++) { x += T.px[i]; z += T.pz[i]; } return [x / N, z / N]; })();
  /** nearest track sample to a map point */
  const sampleAt = (x, z) => { let best = 0, bd = Infinity; for (let i = 0; i < N; i++) { const d = (T.px[i] - x) ** 2 + (T.pz[i] - z) ** 2; if (d < bd) { bd = d; best = i; } } return best; };
  /** the point `extra` metres beyond the barrier on `side` (+1 left, -1 right) of sample i */
  const beside = (i, side, extra) => {
    const d = side * ((side > 0 ? T.leftWall[i] : T.rightWall[i]) + extra);
    return { x: T.px[i] + T.nx[i] * d, z: T.pz[i] + T.nz[i] * d, th: T.theta[i] };
  };
  /** the free spot with radius r nearest to (x, z): claims it and returns { x, z, y }, or null */
  const claim = (kind, x, z, r, reach = 120) => {
    for (let d = 0; d <= reach; d += 8) {
      const n = d ? Math.ceil(d / 4) : 1;
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d;
        const y = ctx.site(kind, px, pz, r);
        if (y != null) return { x: px, z: pz, y };
      }
    }
    return null;
  };
  /** collects flat-coloured primitives and adds them as one mesh */
  const solids = () => {
    const parts = [];
    const add = (geo, x, y, z, col, yaw = 0, sx = 1, sy = 1, sz = 1) => { parts.push(bake(geo, x, y, z, col, yaw, sx, sy, sz)); geo.dispose(); };
    return {
      parts,
      box: (x, y, z, w, h, l, col, yaw = 0) => add(new THREE.BoxGeometry(w, h, l), x, y, z, col, yaw),
      cyl: (x, y, z, r0, r1, h, col, seg = 10) => add(new THREE.CylinderGeometry(r1, r0, h, seg), x, y, z, col),
      ball: (x, y, z, r, col, sy = 1) => add(new THREE.SphereGeometry(r, 14, 9), x, y, z, col, 0, 1, sy, 1),
      geo: add,
      mesh(name, mat = keep(std({ vertexColors: true, roughness: 0.82, side: THREE.DoubleSide })), cast = true) {
        const m = new THREE.Mesh(keep(mergeGeometries(parts)), mat);
        parts.forEach((g) => g.dispose()); parts.length = 0;
        m.name = name; m.castShadow = cast; m.receiveShadow = true; group.add(m); return m;
      },
    };
  };
  /** instanced copies of one geometry: list of { x, y, z, s, sy, yaw, col }, split into culled sectors */
  const scatter = (name, geo, list, mat = keep(std({ roughness: 0.92 })), cast = false) => {
    keep(geo);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
    for (const part of ctx.sectorize(list, 240, 80)) {
      const mesh = new THREE.InstancedMesh(geo, mat, part.length);
      part.forEach((o, k) => {
        mesh.setMatrixAt(k, m4.compose(p.set(o.x, o.y, o.z), q.setFromAxisAngle(up, o.yaw ?? 0), s.set(o.s ?? 1, o.sy ?? o.s ?? 1, o.s ?? 1)));
        mesh.setColorAt(k, c.setHex(o.col));
      });
      mesh.name = name; mesh.computeBoundingSphere(); mesh.castShadow = cast; mesh.receiveShadow = true; group.add(mesh);
    }
  };
  /** things drifting down (leaves, petals) in boxes round the given distances along the lap */
  const flutter = (name, zones, colors, size) => {
    const bits = [], pos = [], col = [];
    for (const [s, n] of zones) for (let k = 0; k < n; k++) {
      const p = T.at(s + (R() - 0.5) * 80, (R() - 0.5) * 36), c = C(colors[Math.floor(R() * colors.length)]), h = R() * 12;
      bits.push({ x: p.x, base: p.y + 0.4, z: p.z, h, ph: R() * 6.28, v: 0.5 + R() * 0.7 });
      pos.push(p.x, p.y + 0.4 + h, p.z); col.push(c.r, c.g, c.b);
    }
    const g = keep(new THREE.BufferGeometry());
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const points = new THREE.Points(g, keep(new THREE.PointsMaterial({ size, vertexColors: true })));
    points.name = name; points.frustumCulled = false; points.userData.noAO = true; group.add(points);
    return (time) => {
      const a = g.attributes.position.array;
      bits.forEach((b, k) => {
        a[k * 3] = b.x + Math.sin(time * 1.1 + b.ph) * 1.1;
        a[k * 3 + 1] = b.base + ((((b.h - time * b.v) % 12) + 12) % 12);
        a[k * 3 + 2] = b.z + Math.cos(time * 0.9 + b.ph) * 1.1;
      });
      g.attributes.position.needsUpdate = true;
    };
  };
  /** one horizon ring: height(angle) metres at radius rad, faded toward the sky's horizon colour */
  const ring = (push, mx, mz, haze, rad, height, foot, crest, k) => {
    const mix = (hex, f) => { const c = new THREE.Color(hex).lerp(haze, f); return [c.r, c.g, c.b]; };
    const lo = mix(foot, Math.min(1, k + 0.28)), hi = mix(crest, k), NS = 360;
    for (let i = 0; i < NS; i++) {
      const a0 = (i / NS) * Math.PI * 2, a1 = ((i + 1) / NS) * Math.PI * 2;
      const v = (a, y, c) => push(mx + Math.cos(a) * rad, y, mz + Math.sin(a) * rad, c);
      const h0 = height(a0), h1 = height(a1);
      v(a0, -45, lo); v(a1, -45, lo); v(a1, h1, hi); v(a0, -45, lo); v(a1, h1, hi); v(a0, h0, hi);
    }
  };
  return { R, N, mid, sampleAt, beside, claim, solids, scatter, flutter, ring };
}
