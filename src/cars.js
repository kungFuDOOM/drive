// Original open-wheel cars (made-up liveries, no imported meshes). Local frame: +z forward, +x left, +y up, y=0 is the road.
// Body sections are rounded lofts, wings are cambered airfoils, wheels are open rims over a brake disc.
// Every vertex carries a surface id (`aSurf`: paint, carbon, metal, glass, rubber); the shared body / wheel materials turn it into
// roughness, metalness and clear-coat per pixel (see surfaceShader), so one draw call mixes paint, bare carbon, metal and glass.
//
// Per car: 4 draw calls  -> body (one merged vertex-coloured mesh: sculpted tub/nose, undercut sidepods, engine cover, halo/aeroscreen,
//                           two-tier wings with endplates, wishbones, helmet, livery + race numbers, all one shared material)
//                           wheels (ONE InstancedMesh, 4 instances: tyre + coloured sidewall ring + rim + spokes)
//                           lamps (brake / rain light quads, vertex colours rewritten per frame)
//                           shadow blob.
// Geometry is built once per (class, team, compound) and cached; it needs no WebGL/canvas, so tests run it in Node.
//
// Animation API (all visual-only, deterministic, no allocation):  animateCar(m, state, dt)  and  m.setTire('dry'|'wet')
//   m.wheels      : 4 handles { front, left, steer, spin, bump, visible }  (visible=false hides the tyre: pit crew uses it)
//   m.frontPivots : the two steering handles (set .steer, radians) - animateCar drives them from state.steer
//   m.brakeLight / m.rainLight : { intensity 0..1, on }  (written to the lamp vertex colours by animateCar)
//   m.pivot       : pitched/rolled group (body + wheels + lamps); m.group: placed on the road
import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { patternStyle, parseKit, parseDecals } from './livery.js';
import { decalGeometry, decalMat, ghostDecalMat } from './carDecals.js';

// ---------------------------------------------------------------- identity / livery
const NUMBERS = [1, 7, 12, 21, 28, 35, 42, 56, 63, 88];
/** Race number of a team (player team = 1). Pure numbers, not tied to any real driver or team. */
export const carNumber = (teamIndex) => NUMBERS[((teamIndex % NUMBERS.length) + NUMBERS.length) % NUMBERS.length];
export const LIVERIES = ['stripe', 'twotone', 'chevron', 'flash', 'hoop'];
/** Livery style per team (the player team 0 wears chevrons + stripe so it is recognisable at a glance). */
export const liveryOf = (teamIndex) => (teamIndex === 0 ? 'chevron' : LIVERIES[((teamIndex % LIVERIES.length) + LIVERIES.length) % LIVERIES.length]);
/** Body style + number for a team: a custom livery (team.livery = { pattern, c3, number }) wins over the per-index defaults. */
export const styleOf = (team, teamIndex) => (team?.livery?.pattern ? patternStyle(team.livery.pattern) : liveryOf(teamIndex));
export const numberOf = (team, teamIndex) => team?.livery?.number ?? carNumber(teamIndex);

const GLYPHS = {
  0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001',
  5: '111100111001111', 6: '111100111101111', 7: '111001001010010', 8: '111101111101111', 9: '111101111001111',
};

// ---------------------------------------------------------------- tiny mesh builder (build-time only; allocations are fine here)
const _c = new THREE.Color();
const rgb = (hex) => { _c.set(hex); return [_c.r, _c.g, _c.b]; };
const mixc = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const scl = (a, k) => [Math.min(1, a[0] * k), Math.min(1, a[1] * k), Math.min(1, a[2] * k)];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/** Per-vertex surface ids (`aSurf`): the two shared materials turn them into roughness / metalness / clear-coat in the shader. */
export const SURF = { paint: 0, carbon: 1, metal: 2, glass: 3, rubber: 4, matte: 5, metallic: 6, chrome: 7 };

class Mesh {
  constructor() { this.pos = []; this.col = []; this.srf = []; this.cur = SURF.paint; this.paint = SURF.paint; this.weave = null; }
  /** surface id (SURF.*) for everything built from here on; "paint" means the car's paint finish */
  surf(id) { this.cur = id === SURF.paint ? this.paint : id; return this; }
  /** paint finish of the bodywork. `weave`: colours that are bare carbon on a carbon car */
  finish(fin, weave) {
    this.paint = SURF[fin] ?? SURF.paint; if (fin === 'carbon') { this.paint = SURF.paint; this.weave = new Set(weave); }
    this.cur = this.paint;
  }
  /** [colour, surface] a triangle is stored with */
  skin(color) {
    if (this.weave?.has(color) && this.cur === SURF.paint) return [color, SURF.carbon];
    return [this.cur === SURF.chrome ? mixc(color, [1, 1, 1], 0.22) : color, this.cur];
  }
  /** one triangle, wound so the face normal points away from `inside` */
  tri(a, b, c, color, inside) {
    const n = cross(sub(b, a), sub(c, a));
    if (inside && dot(n, sub(a, inside)) < 0) { const t = b; b = c; c = t; }
    // the lights and the env map shade the body now. Only undersides keep a baked darkening (cheap occlusion under floor / wings);
    // the old per-facet sky tint and sparkle made every facet a different flat colour, which read as low-poly even with smooth normals
    const nn = norm(cross(sub(b, a), sub(c, a)));
    const k = 1 - 0.2 * Math.max(0, -nn[1]);
    const [col, sf] = this.skin(color), cc = [col[0] * k, col[1] * k, col[2] * k];
    for (const p of [a, b, c]) { this.pos.push(p[0], p[1], p[2]); this.col.push(cc[0], cc[1], cc[2]); this.srf.push(sf); }
  }
  quad(a, b, c, d, color, inside) { this.tri(a, b, c, color, inside); this.tri(a, c, d, color, inside); }
  /** unlit-style (no facet tint): decals, glyphs, lamps */
  flatQuad(a, b, c, d, color, up = [0, 1, 0]) {
    for (const t of [[a, b, c], [a, c, d]]) {
      const n = cross(sub(t[1], t[0]), sub(t[2], t[0]));
      const [p, q, r] = dot(n, up) < 0 ? [t[0], t[2], t[1]] : t;
      const [col, sf] = this.skin(color);
      for (const v of [p, q, r]) { this.pos.push(v[0], v[1], v[2]); this.col.push(col[0], col[1], col[2]); this.srf.push(sf); }
    }
  }
  /** axis-aligned box (optionally pitched about x around its centre) */
  box(cx, cy, cz, w, h, l, color, rx = 0, colorTop = null) {
    const s = Math.sin(rx), co = Math.cos(rx), P = [];
    for (const [sx, sy, sz] of [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]) {
      const y = sy * h / 2, z = sz * l / 2;
      P.push([cx + sx * w / 2, cy + y * co - z * s, cz + y * s + z * co]);
    }
    const ins = [cx, cy, cz], top = colorTop || color;
    this.quad(P[0], P[1], P[2], P[3], color, ins); this.quad(P[4], P[5], P[6], P[7], color, ins);
    this.quad(P[0], P[4], P[7], P[3], color, ins); this.quad(P[1], P[5], P[6], P[2], color, ins);
    this.quad(P[3], P[2], P[6], P[7], top, ins); this.quad(P[0], P[1], P[5], P[4], scl(color, 0.7), ins);
  }
  /** thin square beam between two points (wishbones, struts, halo) */
  beam(p0, p1, t, color, caps = true) {
    const d = norm(sub(p1, p0)), ref = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const u = norm(cross(d, ref)), v = norm(cross(d, u)), h = t / 2, P = [];
    for (const p of [p0, p1]) for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) P.push([p[0] + u[0] * a * h + v[0] * b * h, p[1] + u[1] * a * h + v[1] * b * h, p[2] + u[2] * a * h + v[2] * b * h]);
    const ins = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p0[2] + p1[2]) / 2];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; this.quad(P[i], P[j], P[4 + j], P[4 + i], color, ins); }
    if (caps) { this.quad(P[0], P[1], P[2], P[3], color, ins); this.quad(P[4], P[5], P[6], P[7], color, ins); }
  }
  /** slim wishbone / push rod: triangular section, no end caps (both ends are buried in the tub and the upright). 6 triangles. */
  strut(p0, p1, t, color) {
    const d = norm(sub(p1, p0)), ref = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const u = norm(cross(d, ref)), v = norm(cross(d, u)), h = t * 0.62, P = [];
    // one corner on the v axis keeps the section symmetric in u, so left / right cars halves stay exact mirror images
    for (const p of [p0, p1]) for (const [a, b] of [[0, 1], [-0.866, -0.5], [0.866, -0.5]]) P.push([p[0] + (u[0] * a + v[0] * b) * h, p[1] + (u[1] * a + v[1] * b) * h, p[2] + (u[2] * a + v[2] * b) * h]);
    const ins = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p0[2] + p1[2]) / 2];
    for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; this.quad(P[i], P[j], P[3 + j], P[3 + i], color, ins); }
  }
  /** round-ish tube along a polyline (halo, mirror stalks): `sides`-gon cross-section, smooth-shaded by the crease normals */
  tube(pts, r, color, sides = 6) {
    const rings = pts.map((p, k) => {
      const a = pts[Math.max(0, k - 1)], b = pts[Math.min(pts.length - 1, k + 1)], d = norm(sub(b, a));
      const ref = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], u = norm(cross(d, ref)), v = norm(cross(d, u));
      return Array.from({ length: sides }, (_, j) => { const t = (j / sides) * Math.PI * 2, c = Math.cos(t) * r, s2 = Math.sin(t) * r; return [p[0] + u[0] * c + v[0] * s2, p[1] + u[1] * c + v[1] * s2, p[2] + u[2] * c + v[2] * s2]; });
    });
    for (let k = 0; k < rings.length - 1; k++) for (let j = 0; j < sides; j++) {
      const j2 = (j + 1) % sides;
      this.quad(rings[k][j], rings[k][j2], rings[k + 1][j2], rings[k + 1][j], color, [(pts[k][0] + pts[k + 1][0]) / 2, (pts[k][1] + pts[k + 1][1]) / 2, (pts[k][2] + pts[k + 1][2]) / 2]);
    }
  }
  /** horizontal slab from a convex x-z outline [[x,z],..] between y0 and y1 (floor, bargeboard plates) */
  slab(outline, y0, y1, color, edge = null, under = true) {
    const n = outline.length, cx = outline.reduce((s2, p) => s2 + p[0], 0) / n, cz = outline.reduce((s2, p) => s2 + p[1], 0) / n, ins = [cx, (y0 + y1) / 2, cz];
    for (let i = 1; i < n - 1; i++) {
      this.tri([outline[0][0], y1, outline[0][1]], [outline[i][0], y1, outline[i][1]], [outline[i + 1][0], y1, outline[i + 1][1]], color, ins);
      if (under) this.tri([outline[0][0], y0, outline[0][1]], [outline[i][0], y0, outline[i][1]], [outline[i + 1][0], y0, outline[i + 1][1]], scl(color, 0.7), ins);
    }
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; this.quad([outline[i][0], y0, outline[i][1]], [outline[j][0], y0, outline[j][1]], [outline[j][0], y1, outline[j][1]], [outline[i][0], y1, outline[i][1]], edge || color, ins); }
  }
  /** convex side-profile polygon [[z,y],..] extruded across x0..x1 (endplates, fins, pylons) */
  plate(poly, x0, x1, color, edge = null) {
    const n = poly.length, cz = poly.reduce((s, p) => s + p[0], 0) / n, cy = poly.reduce((s, p) => s + p[1], 0) / n, ins = [(x0 + x1) / 2, cy, cz];
    for (let i = 1; i < n - 1; i++) {
      this.tri([x0, poly[0][1], poly[0][0]], [x0, poly[i][1], poly[i][0]], [x0, poly[i + 1][1], poly[i + 1][0]], color, ins);
      this.tri([x1, poly[0][1], poly[0][0]], [x1, poly[i][1], poly[i][0]], [x1, poly[i + 1][1], poly[i + 1][0]], color, ins);
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      this.quad([x0, poly[i][1], poly[i][0]], [x1, poly[i][1], poly[i][0]], [x1, poly[j][1], poly[j][0]], [x0, poly[j][1], poly[j][0]], edge && i === 0 ? edge : color, ins);
    }
  }
  /** loft through stations [{z, ring:[[x,y]..], seg?:[colour per ring segment]}] front -> rear; `cap` colours the front end */
  loft(stations, defaultColor, capFront = null) {
    const base = this.cur, sf = (col) => { this.cur = col === DARK ? SURF.carbon : base; return col; }; // DARK = unpainted floor / intake
    for (let s = 0; s < stations.length - 1; s++) {
      const A = stations[s], B = stations[s + 1], n = A.ring.length;
      let cx = 0, cy = 0;
      for (let i = 0; i < n; i++) { cx += A.ring[i][0] + B.ring[i][0]; cy += A.ring[i][1] + B.ring[i][1]; }
      const ins = [cx / (2 * n), cy / (2 * n), (A.z + B.z) / 2];
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, col = sf((A.seg && A.seg[i]) || defaultColor);
        this.quad([A.ring[i][0], A.ring[i][1], A.z], [A.ring[j][0], A.ring[j][1], A.z], [B.ring[j][0], B.ring[j][1], B.z], [B.ring[i][0], B.ring[i][1], B.z], col, ins);
      }
    }
    const fan = (st, col, rear) => {
      const n = st.ring.length; let cx = 0, cy = 0;
      for (const p of st.ring) { cx += p[0]; cy += p[1]; }
      const c0 = [cx / n, cy / n, st.z], ins = [c0[0], c0[1], st.z + (rear ? 1 : -1)];
      for (let i = 0; i < n; i++) { const j = (i + 1) % n; this.tri(c0, [st.ring[i][0], st.ring[i][1], st.z], [st.ring[j][0], st.ring[j][1], st.z], col, ins); }
    };
    fan(stations[0], sf(capFront || defaultColor), false);
    fan(stations[stations.length - 1], sf(defaultColor), true);
    this.cur = base;
  }
  /** loft a closed y-z profile along x. stations go from -x to +x: {x, pts:[[y,z],..]} */
  spanLoft(stations, color) {
    const cap = (st, sign) => {
      const n = st.pts.length; let cy = 0, cz = 0;
      for (const p of st.pts) { cy += p[0]; cz += p[1]; }
      const c0 = [st.x, cy / n, cz / n], ins = [st.x + sign, c0[1], c0[2]];
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        this.tri(c0, [st.x, st.pts[i][0], st.pts[i][1]], [st.x, st.pts[j][0], st.pts[j][1]], color, ins);
      }
    };
    for (let s = 0; s < stations.length - 1; s++) {
      const A = stations[s], B = stations[s + 1], n = A.pts.length;
      let cy = 0, cz = 0;
      for (let i = 0; i < n; i++) { cy += A.pts[i][0] + B.pts[i][0]; cz += A.pts[i][1] + B.pts[i][1]; }
      const ins = [(A.x + B.x) / 2, cy / (2 * n), cz / (2 * n)];
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        this.quad([A.x, A.pts[i][0], A.pts[i][1]], [B.x, B.pts[i][0], B.pts[i][1]], [B.x, B.pts[j][0], B.pts[j][1]], [A.x, A.pts[j][0], A.pts[j][1]], color, ins);
      }
    }
    cap(stations[0], -1); cap(stations[stations.length - 1], 1);
  }
  /** mirror everything built by `fn` across x (adds the +x half given -x / vice versa) */
  mirrored(fn) {
    const a = this.pos.length;
    fn(1);
    const end = this.pos.length;
    for (let i = a; i < end; i += 9) { // re-add the same triangle mirrored (reverse winding)
      const P = [0, 1, 2].map((k) => [-this.pos[i + k * 3], this.pos[i + k * 3 + 1], this.pos[i + k * 3 + 2]]);
      const C = this.col.slice(i, i + 9);
      this.pos.push(P[0][0], P[0][1], P[0][2], P[2][0], P[2][1], P[2][2], P[1][0], P[1][1], P[1][2]);
      this.col.push(C[0], C[1], C[2], C[6], C[7], C[8], C[3], C[4], C[5]);
      const sf = this.srf[i / 3]; this.srf.push(sf, sf, sf);
    }
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('aSurf', new THREE.Float32BufferAttribute(this.srf, 1)); // constant per triangle
    // smooth shading on gentle curves, hard edges kept at creases (same triangles, same order - only the normals change)
    return toCreasedNormals(g, CREASE);
  }
}

// ---------------------------------------------------------------- shared look
const CREASE = 1.15; // rad (~66 deg): rounded body/halo sections shade smoothly, 90 deg panel edges stay sharp
const DARK = rgb(0x15151a), CARBON = rgb(0x24262e), WISHBONE = rgb(0x767b86), WHITE = rgb(0xf2f2f4), GLASS = rgb(0x1c3550), GLASS2 = rgb(0x4f86b8);
// Body detail. 2 = the full car on Medium / High: 2x Catmull-Rom loft (tub, nose, sidepods, engine cover) and a 14 x 10 helmet,
// ~2.1-2.3k triangles (GP), so the curved panels shade without visible facets. 1 = the Low-tier body (< 1400 triangles): single
// loft, coarser helmet. Chosen per quality tier through setBodyLod(), like the wheel LOD.
const BODY_DETAIL = 2, BODY_DETAIL_LOW = 1;
const HELMET_SEG = { gp: [10, 7], speedway: [14, 10] }, GP_EXTRA = [0.5, 6.5, 7.5], SW_EXTRA = [0.5, 1.5, 2.5, 3.5, 4.5, 5.5, 6.5, 7.5]; // the Speedway body has room for every span
export const WHEEL_R = { gp: 0.38, speedway: 0.42 };
const WHEEL_W = { gp: 0.5, speedway: 0.55 };
/** Spoke count; the spokes, hub nut, tread tones and rim lip all repeat every SPOKE_PITCH (the white spoke / flat patch / lettering do not). */
export const SPOKES = 5;
export const SPOKE_PITCH = (Math.PI * 2) / SPOKES;
export const WHEEL_POS = { // [x (left +), z] for FL, FR, RL, RR (y = radius)
  gp: [[0.95, 1.9], [-0.95, 1.9], [1.05, -1.65], [-1.05, -1.65]],
  speedway: [[1.0, 1.7], [-1.0, 1.7], [1.1, -1.5], [-1.1, -1.5]],
};

/** Linear interpolation of a body height profile: stations [[z, yTop]] front -> rear. */
function profileY(st, z) {
  if (z >= st[0].z) return st[0].yTop;
  for (let i = 0; i < st.length - 1; i++) if (z <= st[i].z && z >= st[i + 1].z) { const t = (st[i].z - z) / (st[i].z - st[i + 1].z); return st[i].yTop + (st[i + 1].yTop - st[i].yTop) * t; }
  return st[st.length - 1].yTop;
}

/** Pixel race number laid on a sloping top surface (top(z) gives the surface height). Digits read from behind (up = +z). */
function numberDecal(m, text, cx, z0, top, cell, padCol, digitCol, runs = false, plate = 'square') {
  const keep = m.cur; m.cur = SURF.paint; // numbers stay readable whatever the paint finish
  const nd = text.length, w = (nd * 3 + (nd - 1)) * cell, h = 5 * cell, x0 = cx - w / 2;
  const lift = 0.014;
  const P = (x, z) => [x, top(z) + lift, z];
  // pad
  const pm = cell * 0.6;
  const xa0 = x0 - pm, xa1 = x0 + w + pm, za0 = z0 - pm, za1 = z0 + h + pm;
  if (plate === 'square') m.flatQuad(P(xa0, za0), P(xa1, za0), P(xa1, za1), P(xa0, za1), padCol);
  else if (plate === 'slant') m.flatQuad(P(xa0 - pm * 1.8, za0), P(xa1, za0), P(xa1 + pm * 1.8, za1), P(xa0, za1), padCol);
  else if (plate === 'round') { // pill ends: the corners are cut and the ends bulge past the square pad
    const o = pm * 1.5, k = pm * 1.7;
    const ring = [[xa0 - o, za0 + k], [xa0 - o * 0.2, za0], [xa1 + o * 0.2, za0], [xa1 + o, za0 + k], [xa1 + o, za1 - k], [xa1 + o * 0.2, za1], [xa0 - o * 0.2, za1], [xa0 - o, za1 - k]];
    for (let i = 1; i < 7; i += 2) m.flatQuad(P(...ring[0]), P(...ring[i]), P(...ring[i + 1]), P(...ring[Math.min(7, i + 2)]), padCol);
  }
  // read from behind the car (+x is the car's left = the reader's left): u runs left -> right for the reader
  const xr = (u) => cx + w / 2 - u;
  for (let d = 0; d < nd; d++) {
    const g = GLYPHS[text[d]] || GLYPHS[0];
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) if (g[r * 3 + c] === '1') {
      let n = 1;
      if (runs) while (c + n < 3 && g[r * 3 + c + n] === '1') n++; // one quad per run of lit cells (same picture, fewer triangles)
      const u = d * 4 * cell + c * cell, xa = xr(u + n * cell), xb = xr(u), za = z0 + (4 - r) * cell; // row 0 = top of the glyph = +z
      c += n - 1;
      const l = lift + 0.006;
      m.flatQuad([xa, top(za) + l, za], [xb, top(za) + l, za], [xb, top(za + cell) + l, za + cell], [xa, top(za + cell) + l, za + cell], digitCol);
    }
  }
  m.cur = keep;
}

// ---------------------------------------------------------------- GP body
// ---- loft refinement (Catmull-Rom): more stations where the side view bends, more ring points where the section bends
const crom = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
const crom2 = (a, b, c, d, t) => [crom(a[0], b[0], c[0], d[0], t), crom(a[1], b[1], c[1], d[1], t)];
/** Insert Catmull-Rom rows into a table of numeric station records. `at` = fractional row indices (2.5 = halfway between rows 2 and 3). */
function refineRows(S, at) {
  const out = S.map((s, k) => ({ k, s }));
  for (const f of at) {
    const i = Math.floor(f), t = f - i, a = S[Math.max(0, i - 1)], b = S[i], c = S[i + 1], d = S[Math.min(S.length - 1, i + 2)], s = {};
    for (const key in b) s[key] = crom(a[key], b[key], c[key], d[key], t);
    out.push({ k: f, s });
  }
  return out.sort((p, q) => p.k - q.k).map((o) => o.s);
}
const mids = (n) => Array.from({ length: n - 1 }, (_, i) => i + 0.5);
/** Open polyline -> every span split at its Catmull-Rom midpoint (end points and all original points kept). */
function smoothLine(pts) {
  const out = [], n = pts.length;
  for (let i = 0; i < n - 1; i++) out.push(pts[i], crom2(pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(n - 1, i + 2)], 0.5));
  out.push(pts[n - 1]);
  return out;
}
/**
 * Rounded tub cross-section, symmetric about x = 0: flat floor (|x| <= wb), curved side through the waist (wm, ym), flat top
 * (|x| <= wt, the decals lie on it). `smooth` doubles the points on the curved sides.
 */
function bodyRing(wb, wm, wt, y0, ym, y1, smooth = false) {
  const yLo = y0 + (ym - y0) * 0.4, yHi = ym + (y1 - ym) * 0.5;
  const wLo = wb + (wm - wb) * 0.82, wHi = wt + (wm - wt) * 0.55;
  let side = [[wb, y0], [wLo, yLo], [wm, ym], [wHi, yHi], [wt, y1]];
  if (smooth) side = smoothLine(side);
  const ring = side.slice();
  for (let i = side.length - 1; i >= 0; i--) ring.push([-side[i][0], side[i][1]]); // incl. the top corner (it was missing: lopsided top)
  return ring;
}
function ringPaint(ring, y0, ym, low, mid, top, dark) {
  const seg = [];
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length];
    if (Math.abs(a[1] - y0) < 1e-4 && Math.abs(b[1] - y0) < 1e-4) { seg.push(dark); continue; }
    const y = (a[1] + b[1]) * 0.5;
    seg.push(y < y0 + (ym - y0) * 0.55 ? low : y < ym + 0.02 ? mid : top);
  }
  return seg;
}
/**
 * Sidepod stations [{z, ring:[bottom-inner, undercut, outer-low, outer-top, inner-top], seg}] -> smoother loft for detail 2:
 * a Catmull-Rom station between each pair and rounded outer corners. The top edge (livery decals lie on it) and the inner edge
 * (inside the tub) stay straight. `top` = ring indices of [outer-top, inner-top] for podTop().
 */
function refinePods(pods, detail) {
  if (detail < 2) return pods;
  const n = pods.length, rows = [];
  for (let i = 0; i < n; i++) {
    rows.push(pods[i]);
    if (i === n - 1) break;
    const a = pods[Math.max(0, i - 1)], b = pods[i], c = pods[i + 1], d = pods[Math.min(n - 1, i + 2)];
    rows.push({ z: crom(a.z, b.z, c.z, d.z, 0.5), seg: b.seg, ring: b.ring.map((_, k) => crom2(a.ring[k], b.ring[k], c.ring[k], d.ring[k], 0.5)) });
  }
  return rows.map((st) => {
    const r = st.ring, m = r.length, ring = [], seg = [];
    for (let k = 0; k < m; k++) {
      ring.push(r[k]); seg.push(st.seg[k]);
      if (k < 3) { ring.push(crom2(r[(k + m - 1) % m], r[k], r[k + 1], r[(k + 2) % m], 0.5)); seg.push(st.seg[k]); }
    }
    return { z: st.z, ring, seg, top: [6, 7] };
  });
}
/** Driver helmet: a real sphere (smooth-shaded by the crease normals), plus the owner's design. */
function addHelmet(m, r, y, z, color, seg, livery, accent) {
  const design = livery?.helmet, base = livery?.h1 != null ? rgb(livery.h1) : color, h2 = livery?.h2 != null ? rgb(livery.h2) : accent;
  const bands = design === 'stripe' || design === 'band' || design === 'split';
  const hel = new THREE.SphereGeometry(r, bands ? 20 : seg[0], bands ? 14 : seg[1]).toNonIndexed(), hp = hel.attributes.position;
  // colour edges follow the sphere's rows of triangles (no sawtooth): poles on the x axis for the lengthwise designs
  if (design === 'stripe' || design === 'split') hel.rotateZ(Math.PI / 2);
  const row = (j) => r * Math.cos((j * Math.PI) / 14);
  const P = (i) => [hp.getX(i), hp.getY(i) + y, hp.getZ(i) + z];
  const keep = m.cur; m.cur = SURF.paint;
  for (let i = 0; i < hp.count; i += 3) {
    const cx = (hp.getX(i) + hp.getX(i + 1) + hp.getX(i + 2)) / 3, cy = (hp.getY(i) + hp.getY(i + 1) + hp.getY(i + 2)) / 3;
    const on = design === 'stripe' ? Math.abs(cx) < row(5) : design === 'band' ? cy > row(5) && cy < row(3) : design === 'split' ? cx > 0 : false;
    m.tri(P(i), P(i + 1), P(i + 2), on ? h2 : base, [0, y, z]);
  }
  if (design === 'star' || design === 'flame') {
    // flat shapes wrapped onto a slightly larger sphere: `frame` = [centre direction, right, up]
    const wrap = (frame, tris) => {
      const at = ([u, v]) => { const d = norm([0, 1, 2].map((k) => frame[0][k] + frame[1][k] * u + frame[2][k] * v)); return [d[0] * r * 1.035, y + d[1] * r * 1.035, z + d[2] * r * 1.035]; };
      const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const split = (a, b, c, depth) => {
        if (!depth) { m.tri(at(a), at(b), at(c), h2, [0, y, z]); return; }
        const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a);
        split(a, ab, ca, depth - 1); split(ab, b, bc, depth - 1); split(ca, bc, c, depth - 1); split(ab, bc, ca, depth - 1);
      };
      for (const t of tris) split(t[0], t[1], t[2], 2);
    };
    for (const sx of [1, -1]) {
      const side = [norm([sx, 0.25, -0.1]), [0, 0, -sx], [0, 1, 0]]; // u > 0 is toward the viewer's right
      if (design === 'star') {
        const pt = (i) => { const a = Math.PI / 2 + (i * Math.PI) / 5, k = i & 1 ? 0.26 : 0.66; return [Math.cos(a) * k, Math.sin(a) * k]; };
        wrap(side, Array.from({ length: 10 }, (_, i) => [[0, 0], pt(i), pt(i + 1)]));
      } else { // tongues licking back from the visor
        const back = (u, v) => [u * sx, v]; // u > 0 = rearward on both sides
        wrap(side, [[back(-0.8, 0.5), back(0.9, 0.42), back(-0.45, 0.12)], [back(-0.6, 0.18), back(0.62, 0.02), back(-0.55, -0.2)], [back(-0.75, -0.14), back(0.82, -0.42), back(-0.8, -0.5)], [back(-0.85, 0.5), back(-0.4, 0), back(-0.85, -0.5)]]);
      }
    }
    if (design === 'star') {
      const pt = (i) => { const a = Math.PI / 2 + (i * Math.PI) / 5, k = i & 1 ? 0.22 : 0.56; return [Math.cos(a) * k, Math.sin(a) * k]; };
      wrap([norm([0, 1, -0.2]), [-1, 0, 0], [0, 0.2, 1]], Array.from({ length: 10 }, (_, i) => [[0, 0], pt(i), pt(i + 1)]));
    }
  }
  m.cur = keep;
}
/** Cambered airfoil in the y-z plane. LE sits at z, TE is chord metres behind it. */
function foil4(y, z, chord, thick, aoa) {
  const s = Math.sin(aoa), c = Math.cos(aoa);
  const loc = [[0, thick * 0.12], [0.32, thick], [1, thick * 0.06], [0.42, -thick * 0.2]];
  return loc.map(([u, v]) => {
    const lz = -u * chord, ly = v;
    return [y + ly * c - lz * s, z + ly * s + lz * c];
  });
}
/** Arched wing: root profile plus raised, swept tips. `span` is the half-span in metres. */
function addWing(m, span, y, z, chord, thick, aoa, color, rise = 0.05, sweep = 0.06) {
  const stations = [];
  const station = (t, sx) => {
    const yy = y + rise * t * t, zz = z - sweep * t, ch = chord * (1 - 0.12 * t);
    stations.push({ x: sx * span * t, pts: foil4(yy, zz, ch, thick * (1 - 0.2 * t), aoa + 0.05 * t) });
  };
  station(1, -1); station(0.55, -1); station(0, 1); station(0.55, 1); station(1, 1);
  m.spanLoft(stations, color);
}

let FLANK_PODS = null;
/** Stations of the GP sidepods (the stickers follow the full-detail flank). */
function gpPods(detail = BODY_DETAIL, seg = []) {
  const pod = (z, ...ring) => ({ z, ring, seg });
  // ring: [bottom-inner, undercut, outer-low, outer-top, inner-top]  (x>0 = left)
  return refinePods([
    pod(0.85, [0.5, 0.3], [0.78, 0.36], [1.0, 0.52], [0.9, 0.74], [0.5, 0.74]),
    pod(0.1, [0.5, 0.3], [0.74, 0.37], [0.97, 0.56], [0.86, 0.78], [0.5, 0.82]),
    pod(-0.9, [0.42, 0.34], [0.62, 0.4], [0.82, 0.58], [0.68, 0.72], [0.4, 0.88]),
    pod(-1.9, [0.3, 0.36], [0.42, 0.4], [0.5, 0.5], [0.42, 0.6], [0.26, 0.64]),
  ], detail);
}
function gpBody(team, teamIndex, detail = BODY_DETAIL) {
  const c1 = team.c1, c2 = team.c2, D2 = detail >= 2;
  const m = new Mesh(), style = styleOf(team, teamIndex), num = String(numberOf(team, teamIndex));
  const kit = parseKit(team.livery?.kit), fin = team.livery?.fin;
  const C1 = fin === 'carbon' ? mixc(CARBON, rgb(c1), 0.07) : rgb(c1), C2 = rgb(c2), C1d = scl(C1, 0.72), C1l = scl(C1, 1.12), C3 = team.livery?.c3 != null ? rgb(team.livery.c3) : scl(C2, 0.9);
  const C1s = scl(C1, 0.6);
  m.finish(fin, [C1, C1d, C1l, C1s]);
  const twotone = style === 'twotone';
  const lowSide = twotone ? C2 : C1d;
  // --- tub + nose + engine cover as one sculpted loft. yTop profile drives the number decals.
  const S = refineRows([
    ...NOSES[kit.nose],
    { z: 1.6, wb: 0.3, wm: 0.38, wt: 0.25, y0: 0.22, ym: 0.5, y1: 0.6 },
    { z: 0.95, wb: 0.4, wm: 0.46, wt: 0.33, y0: 0.24, ym: 0.58, y1: 0.7 },
    { z: 0.3, wb: 0.44, wm: 0.5, wt: 0.37, y0: 0.26, ym: 0.62, y1: 0.74 }, // cockpit opening starts
    { z: -0.35, wb: 0.42, wm: 0.46, wt: 0.3, y0: 0.28, ym: 0.68, y1: 0.84 },
    { z: -0.95, wb: 0.36, wm: 0.4, wt: 0.22, y0: 0.3, ym: 0.78, y1: 1.02 }, // airbox / engine cover peak
    { z: -1.55, wb: 0.28, wm: 0.3, wt: 0.14, y0: 0.32, ym: 0.62, y1: 0.8 },
    { z: -2.05, wb: 0.22, wm: 0.24, wt: 0.1, y0: 0.34, ym: 0.5, y1: 0.62 },
    { z: -2.4, wb: 0.2, wm: 0.2, wt: 0.1, y0: 0.34, ym: 0.46, y1: 0.56 },
  ], D2 ? mids(11) : GP_EXTRA); // extra stations: nose tip taper, engine-cover shoulder (detail 2: every span)
  const topCol = (z) => (style === 'fade' ? mixc(C1l, C2, clamp((1.6 - z) / 3.6, 0, 1)) : (style === 'hoop' && ((z < -0.4 && z > -1.0) || z < -2.0)) || (twotone && z < -0.3) ? C2 : C1l);
  const stations = S.map((s) => { const ring = bodyRing(s.wb, s.wm, s.wt, s.y0, s.ym, s.y1, D2); return { z: s.z, ring, seg: ringPaint(ring, s.y0, s.ym, lowSide, C1, topCol(s.z), DARK) }; });
  m.loft(stations, C1, DARK);
  const topAt = (() => { const t = S.map((s) => ({ z: s.z, yTop: s.y1 })); return (z) => profileY(t, z); })();
  const wtAt = (() => { const t = S.map((s) => ({ z: s.z, yTop: s.wt })); return (z) => profileY(t, z); })(); // half-width of the flat top
  // cockpit tub opening + head rest
  m.surf(SURF.carbon);
  m.box(0, 0.745, 0.05, 0.5, 0.05, 0.9, DARK);
  m.box(0, 0.84, -0.42, 0.34, 0.2, 0.18, CARBON);
  // helmet + visor
  m.surf(SURF.paint);
  addHelmet(m, 0.19, 0.95, 0.08, style === 'twotone' ? C2 : WHITE, D2 ? [14, 10] : HELMET_SEG.gp, team.livery, C2);
  m.surf(SURF.glass).box(0, 0.97, 0.245, 0.27, 0.085, 0.07, rgb(0x0b1a2b));
  m.surf(SURF.paint).box(0, 1.01, 0.262, 0.2, 0.025, 0.04, rgb(0xffcf3a)); // visor highlight strip: contrasting
  // --- sidepods: sculpted, undercut at the bottom, coke-bottle taper
  const pods = gpPods(detail, [DARK, lowSide, C1, twotone ? C2 : C1l, C1s]);
  addPods(m, pods, C1, style, C2); // dark front cap = air intake
  // --- engine cover spine fin + air intake (airbox)
  if (kit.fin !== 'none') m.plate(FINS[kit.fin], -0.02, 0.02, C1l, C2);
  m.box(0, 1.04, -0.78, 0.3, 0.2, 0.3, C1l);
  m.surf(SURF.carbon).box(0, 1.07, -0.62, 0.22, 0.13, 0.04, DARK); // intake mouth
  // --- halo: front pillar + two swept arms to rear mounts (bare carbon)
  const HALO = rgb(0x30323c);
  // halo: a smooth tube hoop (front pillar rising into a rounded wishbone loop back to the rear mounts)
  m.tube([[0, 0.76, 0.52], [0, 0.95, 0.6], [0, 1.08, 0.6]], 0.04, HALO, 6);
  // each half: front apex -> rear mount
  const half = (sx) => [[0, 1.09, 0.6], [sx * 0.16, 1.1, 0.55], [sx * 0.28, 1.1, 0.42], [sx * 0.34, 1.08, 0.24], [sx * 0.35, 1.0, 0.04], [sx * 0.35, 0.84, -0.16]];
  m.tube(half(1), 0.036, HALO, 6); m.tube(half(-1), 0.036, HALO, 6);
  m.surf(SURF.paint).box(0, 1.13, 0.58, 0.08, 0.03, 0.12, C2);
  // mirrors on short stalks from the sidepod shoulders + onboard T-camera on the airbox
  for (const sx of [1, -1]) {
    m.surf(SURF.carbon).tube([[sx * 0.46, 0.8, 0.62], [sx * 0.56, 0.9, 0.66]], 0.016, CARBON, 4);
    m.surf(SURF.paint).box(sx * 0.6, 0.92, 0.66, 0.16, 0.07, 0.06, C1l);
    m.surf(SURF.metal).flatQuad([sx * 0.53, 0.895, 0.627], [sx * 0.67, 0.895, 0.627], [sx * 0.67, 0.945, 0.627], [sx * 0.53, 0.945, 0.627], rgb(0x9fb6cc), [0, 0, -1]); // mirror glass
  }
  m.surf(SURF.paint).box(0, 1.15, -0.72, 0.14, 0.05, 0.08, C2); // T-cam
  // --- front wing: three cambered elements, tips rising and sweeping back into the endplates
  m.surf(SURF.carbon); addWing(m, 0.96, 0.16, 3.42, 0.28, 0.045, 0.02, DARK, 0.07, 0.1);
  m.surf(SURF.paint);
  addWing(m, 0.96, 0.22, 3.28, 0.24, 0.04, 0.16, C2, 0.09, 0.12);
  addWing(m, 0.92, 0.3, 3.14, 0.2, 0.032, 0.28, C1l, 0.1, 0.12);
  m.surf(SURF.carbon); // pylons: both ends are buried (nose / main plane), so no caps
  m.beam([0.12, 0.3, 2.7], [0.1, 0.17, 3.15], 0.05, CARBON, false); m.beam([-0.12, 0.3, 2.7], [-0.1, 0.17, 3.15], 0.05, CARBON, false);
  m.surf(SURF.paint);
  m.mirrored(() => m.plate([[3.5, 0.08], [3.5, 0.28], [3.2, 0.42], [2.95, 0.4], [2.95, 0.1]], 1.0, 1.05, C1, C2));
  // --- rear wing: main plane, flap and beam wing as real airfoils (thin trailing edges)
  rearWing(m, kit.wing, C1, C1l, C2);
  m.box(0, 0.5, -2.1, 0.4, 0.28, 0.5, DARK); // gearbox
  m.box(0, 0.32, -2.55, 0.9, 0.08, 0.35, CARBON, 0.18); // diffuser tail
  if (D2) diffuserStrakes(m, [0.16, 0.36]); // 48 triangles: the largest GP livery stays under the 2200 budget
  // --- floor + front axle suspension fairing (the underside is never seen: 9.5 cm above the road)
  m.slab([[0.32, 2.3], [0.62, 1.25], [0.84, 0.95], [0.86, -0.7], [0.62, -1.2], [0.5, -2.35], [-0.5, -2.35], [-0.62, -1.2], [-0.86, -0.7], [-0.84, 0.95], [-0.62, 1.25], [-0.32, 2.3]], 0.095, 0.14, CARBON, DARK, false);
  // --- wishbones & push rods (visible suspension): bare metal
  for (const [x, z] of WHEELS_GP_HUBS) {
    const sx = Math.sign(x), hub = [x - sx * 0.25, 0.4, z], zf = z > 0 ? 1 : -1;
    m.surf(SURF.metal);
    m.strut([sx * 0.4, 0.34, z + 0.35 * zf], hub, 0.04, WISHBONE); m.strut([sx * 0.4, 0.34, z - 0.35 * zf], hub, 0.04, WISHBONE);
    m.strut([sx * 0.36, 0.62, z + 0.25 * zf], [hub[0], 0.5, z], 0.04, WISHBONE); m.strut([sx * 0.36, 0.62, z - 0.25 * zf], [hub[0], 0.5, z], 0.04, WISHBONE);
    m.surf(SURF.paint).strut([sx * 0.2, 0.7, z], [hub[0], 0.43, z], 0.035, C2);
  }
  podParts(m, kit.pod, pods, C1l, C2);
  // --- livery decals + race numbers
  liveryDecals(m, style, C1, C2, topAt, wtAt, pods, C3);
  const plate = team.livery?.plate || 'square';
  const padCol = style === 'twotone' ? WHITE : rgb(0xf0f0f2), digCol = plate === 'bare' ? (lumA(C1) < 0.3 ? WHITE : DARK) : team.livery && lumA(C3) < 0.45 ? C3 : DARK;
  numberDecal(m, num, 0, 1.3, topAt, 0.06, padCol, digCol, false, plate); // nose
  numberDecal(m, num, 0, -1.42, topAt, 0.034, padCol, digCol, true, plate); // engine cover (behind the airbox, ahead of the spine fin)
  return m;
}
/** Vertical fences hanging under the diffuser, seen from behind (12 triangles each, mirrored). Uses the current surface (bare carbon). */
function diffuserStrakes(m, xs) {
  m.mirrored(() => { for (const x of xs) m.plate([[-2.38, 0.13], [-2.38, 0.27], [-2.7, 0.33], [-2.7, 0.17]], x, x + 0.018, CARBON); });
}
const WHEELS_GP_HUBS = [[0.95, 1.9], [-0.95, 1.9], [1.05, -1.65], [-1.05, -1.65]];

// ---------------------------------------------------------------- cosmetic body parts (looks only: physics never reads car geometry)
/** The three front stations of the GP tub per nose shape. */
const NOSES = {
  std: [
    { z: 3.36, wb: 0.05, wm: 0.06, wt: 0.05, y0: 0.2, ym: 0.26, y1: 0.31 },
    { z: 2.9, wb: 0.12, wm: 0.15, wt: 0.1, y0: 0.2, ym: 0.34, y1: 0.4 },
    { z: 2.3, wb: 0.2, wm: 0.27, wt: 0.17, y0: 0.2, ym: 0.42, y1: 0.5 },
  ],
  wide: [
    { z: 3.3, wb: 0.2, wm: 0.24, wt: 0.2, y0: 0.2, ym: 0.27, y1: 0.33 },
    { z: 2.9, wb: 0.23, wm: 0.28, wt: 0.22, y0: 0.2, ym: 0.34, y1: 0.41 },
    { z: 2.3, wb: 0.26, wm: 0.34, wt: 0.23, y0: 0.2, ym: 0.42, y1: 0.5 },
  ],
  dart: [
    { z: 3.5, wb: 0.012, wm: 0.018, wt: 0.012, y0: 0.22, ym: 0.24, y1: 0.265 },
    { z: 2.9, wb: 0.065, wm: 0.085, wt: 0.055, y0: 0.2, ym: 0.31, y1: 0.37 },
    { z: 2.3, wb: 0.15, wm: 0.21, wt: 0.13, y0: 0.2, ym: 0.41, y1: 0.49 },
  ],
};
/** Spine fin side profiles [[z, y]..]. */
const FINS = {
  std: [[-1.5, 0.9], [-1.6, 1.12], [-1.75, 1.12], [-2.35, 0.66], [-2.45, 0.58], [-1.5, 0.58]],
  shark: [[-0.95, 1.06], [-1.35, 1.36], [-2.02, 1.34], [-2.12, 0.64], [-1.5, 0.58], [-1.0, 0.9]],
};
/** Both sidepods. The "halves" style paints the right-hand one in the second colour. */
function addPods(m, pods, C1, style, C2) {
  if (style !== 'halves') { m.mirrored(() => m.loft(pods, C1, DARK)); return; }
  m.loft(pods, C1, DARK);
  m.loft(pods.map((p) => ({ ...p, ring: p.ring.map(([x, y]) => [-x, y]), seg: p.seg.map((c) => (c === DARK ? c : C2)) })), C2, DARK);
}
function rearWing(m, type, C1, C1l, C2) {
  const endplate = (poly) => m.mirrored(() => m.plate(poly, 0.86, 0.92, C1, C2));
  const big = type === 'big';
  if (type === 'twin') {
    addWing(m, 0.82, 0.9, -2.22, 0.26, 0.045, -0.06, C1l, 0.02, 0.04);
    addWing(m, 0.82, 1.14, -2.28, 0.24, 0.04, -0.1, C2, 0.02, 0.04);
    addWing(m, 0.82, 1.38, -2.36, 0.22, 0.036, -0.18, C1l, 0.02, 0.03);
  } else {
    addWing(m, big ? 0.9 : 0.82, big ? 1.04 : 0.96, -2.22, big ? 0.38 : 0.3, 0.05, -0.06, C1l, 0.03, 0.04);
    addWing(m, big ? 0.88 : 0.8, big ? 1.42 : 1.32, -2.4, big ? 0.28 : 0.2, big ? 0.045 : 0.034, big ? -0.3 : -0.2, C2, 0.03, 0.03);
  }
  m.surf(SURF.carbon); addWing(m, 0.52, 0.56, -2.42, 0.24, 0.03, -0.06, DARK, 0.02, 0.03);
  m.surf(SURF.paint);
  if (big) m.mirrored(() => m.plate([[-2.02, 0.5], [-2.02, 1.54], [-2.55, 1.56], [-2.82, 1.46], [-2.82, 0.55]], 0.92, 0.98, C1, C2));
  else if (type === 'swan') endplate([[-2.2, 0.62], [-2.08, 1.02], [-2.2, 1.38], [-2.55, 1.44], [-2.75, 1.2], [-2.62, 0.62]]);
  else endplate([[-2.1, 0.5], [-2.1, 1.42], [-2.5, 1.42], [-2.75, 1.34], [-2.75, 0.55]]);
  m.surf(SURF.carbon);
  if (type === 'swan') for (const x of [0.14, -0.14]) m.tube([[x, 0.58, -1.98], [x, 1.0, -2.02], [x, 1.19, -2.15], [x, 1.17, -2.3], [x, 1.03, -2.36]], 0.028, CARBON, 5);
  else for (const x of [0.1, -0.1]) m.beam([x, 0.62, -2.15], [x, big ? 1.045 : 1.1, -2.4], 0.055, CARBON, false); // the big wing's plane sits higher
}
function podParts(m, type, pods, C1l, C2) {
  if (type === 'wing') { // small winglet standing off the rear of each sidepod
    for (const sx of [1, -1]) {
      m.surf(SURF.paint);
      m.spanLoft([{ x: sx * 0.46, pts: foil4(0.86, -0.82, 0.3, 0.03, -0.18) }, { x: sx * 0.86, pts: foil4(0.88, -0.86, 0.24, 0.025, -0.18) }].sort((a, b) => a.x - b.x), C2);
      m.plate([[-0.78, 0.7], [-0.8, 0.96], [-1.14, 0.98], [-1.14, 0.72]], sx * 0.85, sx * 0.88, C1l);
    }
  } else if (type === 'vane') { // turning vanes ahead of the sidepod intakes
    for (const sx of [1, -1]) {
      m.surf(SURF.paint);
      m.plate([[1.36, 0.14], [1.24, 0.56], [0.98, 0.62], [0.98, 0.14]], sx * 0.74, sx * 0.77, C2);
      m.plate([[1.3, 0.14], [1.2, 0.46], [0.98, 0.5], [0.98, 0.14]], sx * 0.9, sx * 0.93, C1l);
    }
  }
  m.surf(SURF.paint);
}
/** Point on the outer flank of the +x sidepod at z: f = 0 undercut edge .. 0.5 shoulder .. 1 top edge. */
function podFlank(pods, z, f) {
  let i = 0;
  while (i < pods.length - 2 && z < pods[i + 1].z) i++;
  const A = pods[i], B = pods[i + 1], t = clamp((A.z - z) / (A.z - B.z), 0, 1), K = A.top ? [2, 3, 4, 5, 6] : [1, 2, 3];
  const u = clamp(f, 0, 1) * (K.length - 1), k = Math.min(K.length - 2, Math.floor(u)), w = u - k;
  const at = (j) => [A.ring[K[j]][0] + (B.ring[K[j]][0] - A.ring[K[j]][0]) * t, A.ring[K[j]][1] + (B.ring[K[j]][1] - A.ring[K[j]][1]) * t];
  const a = at(k), b = at(k + 1);
  return [a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w];
}

/** Point on the +x sidepod top surface at z: f = 0 inner-top edge .. 1 outer-top edge (pod rings: [.., outer-top, inner-top]). */
function podTop(pods, z, f) {
  let i = 0;
  while (i < pods.length - 2 && z < pods[i + 1].z) i++;
  const A = pods[i], B = pods[i + 1], t = clamp((A.z - z) / (A.z - B.z), 0, 1), [ko, kn] = A.top || [3, 4];
  const lerp2 = (k) => [A.ring[k][0] + (B.ring[k][0] - A.ring[k][0]) * t, A.ring[k][1] + (B.ring[k][1] - A.ring[k][1]) * t];
  const o = lerp2(ko), n = lerp2(kn);
  return [n[0] + (o[0] - n[0]) * f, n[1] + (o[1] - n[1]) * f];
}

/** Livery decals on the flat top of the loft (|x| <= wtAt(z)) and the sidepod tops; every vertex sits 12 mm above its surface. */
function liveryDecals(m, style, C1, C2, topAt, wtAt, pods, C3 = scl(C2, 0.9)) {
  const L = 0.012, cx = (x, z) => clamp(x, -wtAt(z) + 0.005, wtAt(z) - 0.005); // keep decals on the flat top (no overhang above the sloping sides)
  const P = (x, z) => [cx(x, z), topAt(z) + L, z];
  const dec = (x0, x1, z0, z1, col) => m.flatQuad(P(x0, z0), P(x1, z0), P(x1, z1), P(x0, z1), col);
  if (style === 'stripe' || style === 'chevron') {
    for (const sx of [1, -1]) { const xa = sx * 0.045, xb = sx * 0.1; dec(xa, xb, 3.3, 1.7, C2); dec(xa, xb, -0.4, -2.35, C2); }
  }
  if (style === 'chevron') {
    for (let k = 0; k < 2; k++) { // V chevrons pointing at the nose tip
      const z = 2.25 - k * 0.5;
      for (const sx of [1, -1]) m.flatQuad(P(sx * 0.02, z + 0.1), P(sx * 0.2, z - 0.14), P(sx * 0.2, z - 0.4), P(sx * 0.02, z - 0.12), k ? C3 : C2);
    }
  }
  patternDecals(m, style, C2, C3, topAt, wtAt, pods);
  if (style === 'flash') {
    dec(-0.08, 0.08, 3.36, 2.7, C2);
    // side flashes lie on the sidepod tops (they used to float 4-17 cm above them, tilted the wrong way)
    for (const sx of [1, -1]) {
      const q = (z, f) => { const p = podTop(pods, z, f); return [sx * p[0], p[1] + L, z]; };
      m.flatQuad(q(-0.6, 0.55), q(-0.6, 0.15), q(-1.4, 0.15), q(-1.4, 0.65), C2);
    }
  }
  // hoop: rear band moved behind the engine-cover number pad (it used to overlap it -> z-fighting)
  if (style === 'hoop') { dec(-0.3, 0.3, 0.9, 0.7, C2); dec(-0.3, 0.3, -1.6, -1.75, C2); }
  if (style === 'twotone') dec(-0.08, 0.08, 3.36, 0.4, C2);
  if (style === 'fade') { for (const sx of [1, -1]) dec(sx * 0.03, sx * 0.06, 3.2, 1.8, C3); }
  if (style === 'checker') {
    // chequer band across the nose and a second one on the engine cover (C2 / accent squares)
    for (const [z0, n] of [[2.05, 2], [-1.95, 2]]) for (let r = 0; r < n; r++) for (let c = -3; c < 3; c++) {
      const za = z0 - r * 0.1, w = 0.06;
      dec(c * w, (c + 1) * w, za, za - 0.1, ((r + c) & 1) ? C2 : C3);
    }
    for (const sx of [1, -1]) dec(sx * 0.05, sx * 0.08, 1.7, 0.4, C2);
  }
}
const lumA = (a) => 0.3 * a[0] + 0.59 * a[1] + 0.11 * a[2];

/** The newer styles. Like the originals, every vertex sits just above the surface it is painted on. */
function patternDecals(m, style, C2, C3, topAt, wtAt, pods) {
  const L = 0.012, w = (z) => Math.max(0.004, wtAt(z) - 0.004);
  // band on the flat top between x0(t) and x1(t), as fractions (-1..1) of the half-width there, from z0 back to z1
  const top = (z0, z1, x0, x1, col, n = 8) => {
    for (let i = 0; i < n; i++) {
      const a = i / n, b = (i + 1) / n, za = z0 + (z1 - z0) * a, zb = z0 + (z1 - z0) * b;
      const P = (x, z) => [clamp(x, -1, 1) * w(z), topAt(z) + L, z];
      m.flatQuad(P(x0(a), za), P(x1(a), za), P(x1(b), zb), P(x0(b), zb), col);
    }
  };
  // the same on one sidepod: `at` is podTop or podFlank, f0(t)..f1(t) its cross coordinate
  const pod = (at, sx, z0, z1, f0, f1, col, n = 8) => {
    const flank = at === podFlank;
    const P = (z, f) => { const p = at(pods, z, f); return [sx * (p[0] + (flank ? L : 0)), p[1] + (flank ? L * 0.4 : L), z]; };
    for (let i = 0; i < n; i++) {
      const a = i / n, b = (i + 1) / n, za = z0 + (z1 - z0) * a, zb = z0 + (z1 - z0) * b;
      for (let j = 0; j < 4; j++) {
        const f = (t, k) => f0(t) + (f1(t) - f0(t)) * (k / 4);
        m.flatQuad(P(za, f(a, j)), P(za, f(a, j + 1)), P(zb, f(b, j + 1)), P(zb, f(b, j)), col, flank ? [sx, 0.3, 0] : [0, 1, 0]);
      }
    }
  };
  const k = (v) => () => v;
  if (style === 'pin') {
    for (const sx of [1, -1]) {
      for (const [f, col] of [[0.55, C2], [0.75, C3]]) { top(3.2, 1.72, k(sx * f), k(sx * (f + 0.09)), col); pod(podTop, sx, 0.8, -1.8, k(f - 0.2), k(f - 0.14), col, 12); }
      pod(podFlank, sx, 0.82, -1.8, k(0.52), k(0.58), C2, 12); pod(podFlank, sx, 0.82, -1.8, k(0.34), k(0.37), C3, 12);
    }
  } else if (style === 'halves') {
    top(3.34, 1.7, k(-1), k(0), C2); top(1.22, 0.5, k(-1), k(0), C2); top(-0.45, -0.9, k(-1), k(0), C2); top(-1.5, -2.38, k(-1), k(0), C2);
    top(3.34, 1.7, k(0), k(0.14), C3);
  } else if (style === 'sash') {
    top(2.8, 1.72, (t) => 0.35 - 1.35 * t, (t) => 1 - 1.35 * t, C2); top(2.62, 1.72, (t) => 0.98 - 1.35 * t, (t) => 1.14 - 1.35 * t, C3);
    for (const sx of [1, -1]) {
      // the slash climbs from front to rear on each flank, then crosses the pod top
      pod(podFlank, sx, 0.8, -0.7, (t) => 0.75 * t, (t) => 0.4 + 0.6 * t, C2, 10); pod(podFlank, sx, 0.4, -1.0, (t) => 0.75 * t, (t) => 0.1 + 0.75 * t, C3, 10);
      pod(podTop, sx, -0.5, -1.5, (t) => 0.9 - 0.9 * t, (t) => 1 - 0.6 * t, C2, 10);
    }
  } else if (style === 'dart') {
    top(3.34, 1.72, (t) => -0.12 - 0.88 * t, (t) => 0.12 + 0.88 * t, C2);
    top(2.8, 1.72, (t) => -0.45 * t, (t) => 0.45 * t, C3);
    for (const sx of [1, -1]) {
      pod(podFlank, sx, 0.84, -1.2, (t) => 0.1 + 0.4 * t, (t) => 0.95 - 0.45 * t, C2, 10); pod(podFlank, sx, 0.84, -0.4, (t) => 0.32 + 0.18 * t, (t) => 0.7 - 0.2 * t, C3, 8);
    }
  } else if (style === 'blocks') {
    for (let i = 0; i < 4; i++) top(3.1 - i * 0.36, 2.92 - i * 0.36, k(i & 1 ? 0 : -1), k(i & 1 ? 1 : 0), i & 1 ? C3 : C2, 2);
    for (const sx of [1, -1]) for (let i = 0; i < 5; i++) {
      const z = 0.75 - i * 0.46;
      pod(podFlank, sx, z, z - 0.34, k(i & 1 ? 0.08 : 0.5), k(i & 1 ? 0.5 : 0.94), i & 1 ? C3 : C2, 3);
      pod(podTop, sx, z - 0.1, z - 0.4, k(i & 1 ? 0.55 : 0.15), k(i & 1 ? 0.9 : 0.5), i & 1 ? C2 : C3, 3);
    }
  } else if (style === 'tips') {
    top(3.34, 2.45, k(-1), k(1), C2); top(2.38, 2.26, k(-1), k(1), C3, 2); top(-1.9, -2.38, k(-1), k(1), C2);
    for (const sx of [1, -1]) {
      pod(podFlank, sx, 0.84, 0.35, k(0), k(1), C2, 5); pod(podTop, sx, 0.84, 0.35, k(0), k(1), C2, 5);
      pod(podFlank, sx, 0.26, 0.14, k(0), k(1), C3, 2); pod(podTop, sx, 0.26, 0.14, k(0), k(1), C3, 2);
    }
  }
}

// ---------------------------------------------------------------- Speedway body (heavier, blunter, aeroscreen)
function speedwayBody(team, teamIndex, detail = BODY_DETAIL) {
  const c1 = team.c1, c2 = team.c2, D2 = detail >= 2;
  const m = new Mesh(), style = styleOf(team, teamIndex), num = String(numberOf(team, teamIndex));
  const fin = team.livery?.fin, C1 = fin === 'carbon' ? mixc(CARBON, rgb(c1), 0.07) : rgb(c1), C2 = rgb(c2), C1l = scl(C1, 1.12), C1d = scl(C1, 0.72), C1s = scl(C1, 0.6);
  const twotone = style === 'twotone', lowSide = twotone ? C2 : C1d, C3 = team.livery?.c3 != null ? rgb(team.livery.c3) : scl(C2, 0.9);
  m.finish(fin, [C1, C1d, C1l, C1s]);
  const S = refineRows([
    { z: 3.3, wb: 0.2, wm: 0.24, wt: 0.2, y0: 0.2, ym: 0.3, y1: 0.36 },
    { z: 2.7, wb: 0.3, wm: 0.38, wt: 0.28, y0: 0.2, ym: 0.38, y1: 0.46 },
    { z: 2.0, wb: 0.42, wm: 0.5, wt: 0.38, y0: 0.22, ym: 0.5, y1: 0.6 },
    { z: 1.1, wb: 0.52, wm: 0.6, wt: 0.46, y0: 0.24, ym: 0.58, y1: 0.7 },
    { z: 0.2, wb: 0.56, wm: 0.62, wt: 0.46, y0: 0.26, ym: 0.62, y1: 0.76 },
    { z: -0.7, wb: 0.54, wm: 0.58, wt: 0.38, y0: 0.28, ym: 0.7, y1: 0.9 },
    { z: -1.5, wb: 0.44, wm: 0.46, wt: 0.2, y0: 0.3, ym: 0.78, y1: 1.08 }, // tall engine cover / airbox
    { z: -2.1, wb: 0.34, wm: 0.34, wt: 0.14, y0: 0.32, ym: 0.62, y1: 0.86 },
    { z: -2.5, wb: 0.3, wm: 0.3, wt: 0.12, y0: 0.34, ym: 0.5, y1: 0.7 },
  ], D2 ? mids(9) : SW_EXTRA);
  const stations = S.map((s) => {
    const top = style === 'fade' ? mixc(C1l, C2, clamp((1.6 - s.z) / 3.6, 0, 1)) : (twotone && s.z < 0) || (style === 'hoop' && s.z < -1.2 && s.z > -1.7) ? C2 : C1l;
    const ring = bodyRing(s.wb, s.wm, s.wt, s.y0, s.ym, s.y1, D2);
    return { z: s.z, ring, seg: ringPaint(ring, s.y0, s.ym, lowSide, C1, top, DARK) };
  });
  m.loft(stations, C1, DARK);
  const topAt = (() => { const t = S.map((s) => ({ z: s.z, yTop: s.y1 })); return (z) => profileY(t, z); })();
  const wtAt = (() => { const t = S.map((s) => ({ z: s.z, yTop: s.wt })); return (z) => profileY(t, z); })(); // half-width of the flat top
  m.surf(SURF.carbon).box(0, 0.775, 0.45, 0.62, 0.05, 1.0, DARK); // open cockpit
  m.surf(SURF.paint);
  addHelmet(m, 0.21, 1.0, 0.4, style === 'twotone' ? C2 : WHITE, D2 ? [14, 10] : HELMET_SEG.speedway, team.livery, C2);
  m.surf(SURF.glass).box(0, 1.02, 0.6, 0.3, 0.09, 0.08, rgb(0x0b1a2b));
  m.surf(SURF.paint).box(0, 1.06, 0.62, 0.22, 0.026, 0.04, rgb(0x3fe0ff));
  // aeroscreen: sloped glass panel in a frame; side rails leave the helmet visible
  const FR = rgb(0x30323c);
  m.surf(SURF.glass);
  m.quad([0.4, 0.78, 0.95], [-0.4, 0.78, 0.95], [-0.3, 1.18, 0.62], [0.3, 1.18, 0.62], GLASS, [0, 0.9, 0.4]);
  m.quad([0.3, 1.18, 0.62], [-0.3, 1.18, 0.62], [-0.28, 1.2, 0.5], [0.28, 1.2, 0.5], GLASS2, [0, 0.9, 0.4]);
  m.surf(SURF.carbon);
  m.beam([0.4, 0.78, 0.95], [0.3, 1.18, 0.62], 0.06, FR); m.beam([-0.4, 0.78, 0.95], [-0.3, 1.18, 0.62], 0.06, FR);
  m.beam([0.3, 1.18, 0.62], [0.38, 1.0, -0.15], 0.055, FR); m.beam([-0.3, 1.18, 0.62], [-0.38, 1.0, -0.15], 0.055, FR);
  m.surf(SURF.paint).box(0, 1.2, 0.58, 0.62, 0.035, 0.1, C2);
  // sidepods: big, offset, with undercut
  const pod = (z, a, b, c, d, e) => ({ z, ring: [a, b, c, d, e], seg: [DARK, lowSide, C1, twotone ? C2 : C1l, C1s] });
  const pods = refinePods([
    pod(1.0, [0.6, 0.3], [0.9, 0.36], [1.12, 0.54], [1.02, 0.78], [0.6, 0.78]),
    pod(-0.1, [0.6, 0.3], [0.88, 0.37], [1.12, 0.58], [1.0, 0.86], [0.58, 0.9]),
    pod(-1.2, [0.5, 0.34], [0.78, 0.4], [1.0, 0.6], [0.84, 0.82], [0.5, 0.94]),
    pod(-2.2, [0.36, 0.36], [0.5, 0.4], [0.6, 0.52], [0.5, 0.66], [0.3, 0.72]),
  ], detail);
  addPods(m, pods, C1, style, C2);
  // roll hoop + shark fin + tail fin
  m.plate([[-0.9, 1.04], [-1.2, 1.5], [-1.34, 1.5], [-1.7, 1.06], [-2.5, 0.72], [-2.6, 0.64], [-1.4, 0.6]], -0.03, 0.03, C1l, C2);
  m.box(0, 1.1, -0.8, 0.36, 0.2, 0.4, C1l);
  m.surf(SURF.carbon).box(0, 1.13, -0.58, 0.26, 0.14, 0.05, DARK);
  // front wing: wide cambered elements, tips up
  addWing(m, 1.12, 0.18, 3.42, 0.32, 0.05, 0.04, DARK, 0.06, 0.08);
  m.surf(SURF.paint);
  addWing(m, 1.12, 0.24, 3.28, 0.26, 0.04, 0.14, C2, 0.07, 0.08);
  addWing(m, 1.05, 0.32, 3.14, 0.22, 0.034, 0.26, C1l, 0.08, 0.08);
  m.surf(SURF.carbon);
  m.beam([0.2, 0.34, 2.7], [0.18, 0.2, 3.3], 0.06, CARBON, false); m.beam([-0.2, 0.34, 2.7], [-0.18, 0.2, 3.3], 0.06, CARBON, false);
  m.surf(SURF.paint);
  m.mirrored(() => m.plate([[3.55, 0.08], [3.55, 0.3], [3.25, 0.44], [3.0, 0.42], [3.0, 0.1]], 1.2, 1.26, C1, C2));
  // rear: big two-element airfoil, tall endplates, pylons
  addWing(m, 1.0, 1.22, -2.36, 0.38, 0.06, -0.08, C1l, 0.03, 0.04);
  addWing(m, 0.98, 1.46, -2.46, 0.28, 0.045, -0.22, C2, 0.035, 0.04);
  m.mirrored(() => m.plate([[-2.2, 0.55], [-2.2, 1.72], [-2.62, 1.72], [-2.9, 1.62], [-2.9, 0.6]], 1.04, 1.1, C1, C2));
  m.surf(SURF.carbon);
  m.beam([0.14, 0.7, -2.2], [0.14, 1.26, -2.5], 0.06, CARBON, false); m.beam([-0.14, 0.7, -2.2], [-0.14, 1.26, -2.5], 0.06, CARBON, false);
  m.box(0, 0.52, -2.3, 0.6, 0.3, 0.6, DARK);
  m.box(0, 0.12, -0.1, 1.5, 0.05, 4.4, CARBON);
  if (D2) { m.box(0, 0.32, -2.55, 1.05, 0.07, 0.35, CARBON, 0.18); diffuserStrakes(m, [0.2, 0.42]); }
  m.surf(SURF.metal);
  for (const [x, z] of WHEEL_POS.speedway) {
    const sx = Math.sign(x), hub = [x - sx * 0.27, 0.43, z], zf = z > 0 ? 1 : -1;
    m.strut([sx * 0.5, 0.34, z + 0.35 * zf], hub, 0.045, WISHBONE); m.strut([sx * 0.5, 0.34, z - 0.35 * zf], hub, 0.045, WISHBONE);
    m.strut([sx * 0.46, 0.64, z + 0.25 * zf], [hub[0], 0.54, z], 0.045, WISHBONE); m.strut([sx * 0.46, 0.64, z - 0.25 * zf], [hub[0], 0.54, z], 0.045, WISHBONE);
  }
  m.surf(SURF.paint);
  liveryDecals(m, style, C1, C2, topAt, wtAt, pods, C3);
  const plate = team.livery?.plate || 'square', padCol = rgb(0xf0f0f2), digCol = plate === 'bare' && lumA(C1) < 0.3 ? WHITE : DARK;
  numberDecal(m, num, 0, 1.45, topAt, 0.06, padCol, digCol, false, plate);
  numberDecal(m, num, 0, -1.0, topAt, 0.034, padCol, digCol, true, plate);
  return m;
}

// ---------------------------------------------------------------- wheel (tyre + sidewall rings + rim + spokes); axis = x, outside = +x
function wheelMesh(cls, rimCol, ringCol, flatPatch, lod = 0) {
  // 40 segments (multiple of the 5 spokes and of 10 for the flat patch): round silhouette. Tread tones and rim-lip tones alternate
  // every N/10 segments, so the pattern still repeats per SPOKE_PITCH. ~1.2k triangles.
  const m = new Mesh(), R = WHEEL_R[cls], W = WHEEL_W[cls], N = lod ? 20 : 40, G = N / 10, hw = W / 2, Rs = R * 0.95;
  const tread = rgb(0x1a1a1f), tread2 = rgb(0x26262c), side = rgb(0x1c1c22), ring = ringCol, rim = rimCol, face = mixc(rgb(0x14141a), rim, 0.18);
  const ringR0 = R * 0.78, ringR1 = R * 0.9, rimR = R * 0.62, lipR = rimR * 0.86, xo = hw + 0.02;
  const pt = (r, a, x) => [x, Math.cos(a) * r, Math.sin(a) * r];
  // rounded shoulder: quarter-ellipse from the tread edge (R, hw - sh) to the sidewall (Rs, hw) in 3 rings. The outer two carry
  // the compound colour, so it still reads from above / behind
  const SR = lod ? 2 : 3, sh = 0.07, SH = Array.from({ length: SR + 1 }, (_, k) => k).map((k) => { const t = (k / SR) * Math.PI / 2; return [R - (R - Rs) * (1 - Math.cos(t)), hw - sh + sh * Math.sin(t)]; });
  for (let i = 0; i < N; i++) {
    const a0 = (i / N) * Math.PI * 2, a1 = ((i + 1) / N) * Math.PI * 2, o = [0, 0, 0], odd = Math.floor(i / G) & 1;
    const tcol = i < G && flatPatch ? rgb(0x6a655e) : (odd ? tread : tread2);
    m.surf(SURF.rubber);
    m.quad(pt(R, a0, -hw + sh), pt(R, a0, hw - sh), pt(R, a1, hw - sh), pt(R, a1, -hw + sh), tcol, o); // tread band (alternating tones = tread suggestion)
    for (const sx of [1, -1]) for (let k = 0; k < SR; k++) m.quad(pt(SH[k][0], a0, sx * SH[k][1]), pt(SH[k + 1][0], a0, sx * SH[k + 1][1]), pt(SH[k + 1][0], a1, sx * SH[k + 1][1]), pt(SH[k][0], a1, sx * SH[k][1]), k ? ring : tcol, o);
    m.quad(pt(Rs, a0, hw), pt(R * 0.92, a0, hw), pt(R * 0.92, a1, hw), pt(Rs, a1, hw), side, o);
    // outer sidewall: dark band, coloured compound ring, dark band, rim lip, dark carbon face
    m.quad(pt(R * 0.92, a0, hw), pt(ringR1, a0, xo), pt(ringR1, a1, xo), pt(R * 0.92, a1, hw), side, o);
    m.quad(pt(ringR1, a0, xo), pt(ringR0, a0, xo), pt(ringR0, a1, xo), pt(ringR1, a1, xo), ring, o);
    m.quad(pt(ringR0, a0, xo), pt(rimR, a0, xo), pt(rimR, a1, xo), pt(ringR0, a1, xo), side, o);
    m.quad(pt(Rs, a1, -hw), pt(R * 0.55, a1, -hw), pt(R * 0.55, a0, -hw), pt(Rs, a0, -hw), side, o); // inner side
    m.surf(SURF.metal);
    m.quad(pt(rimR, a0, xo), pt(lipR, a0, xo), pt(lipR, a1, xo), pt(rimR, a1, xo), odd ? rim : scl(rim, 0.82), o);
    const hole = R * 0.36;
    m.surf(SURF.carbon);
    m.quad(pt(lipR, a0, xo), pt(hole, a0, xo + 0.012), pt(hole, a1, xo + 0.012), pt(lipR, a1, xo), face, o); // dished annulus, open centre
  }
  // lettering suggestion: a few pale dashes on the outer sidewall
  m.surf(SURF.rubber);
  for (let k = 0; k < 3; k++) {
    const a = 0.35 + k * 0.28, r0 = R * 0.915, r1 = R * 0.935;
    m.flatQuad(pt(r0, a, hw + 0.012), pt(r1, a, hw + 0.012), pt(r1, a + 0.16, hw + 0.012), pt(r0, a + 0.16, hw + 0.012), rgb(0xcfcfd6), [1, 0, 0]);
  }
  // 5 bold spokes + hub (colourful, read clearly against the dark face). Coloured spokes are metal; the white marker spoke and
  // the hub nut stay painted so the rotation cue keeps its brightness under any sky
  const hx = xo + 0.012;
  for (let k = 0; k < SPOKES; k++) {
    const a = (k / SPOKES) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), w = R * 0.1;
    const p1 = [hx, c * lipR * 0.98, s * lipR * 0.98], nx = -s * w, nz = c * w;
    m.surf(k === 0 ? SURF.paint : SURF.metal);
    m.flatQuad([hx, nx * 0.6, nz * 0.6], [hx, p1[1] + nx, p1[2] + nz], [hx, p1[1] - nx, p1[2] - nz], [hx, -nx * 0.6, -nz * 0.6], k === 0 ? WHITE : scl(rim, 1.2), [1, 0, 0]);
  }
  // brake disc seen through the open rim (sits inboard of the spokes); darker slots repeat with the spokes
  const dx = xo - 0.075, dR = R * 0.5, disc = rgb(0x3c414c), hat = rgb(0x2a2e36);
  m.surf(SURF.metal);
  for (let i = 0; i < N; i++) {
    const a0 = (i / N) * Math.PI * 2, a1 = ((i + 1) / N) * Math.PI * 2;
    m.tri([dx, 0, 0], pt(dR, a0, dx), pt(dR, a1, dx), (i % (N / SPOKES)) < 2 ? hat : disc, [dx - 1, 0, 0]);
  }
  // pentagonal hub nut: shares the 5-fold spoke symmetry, so the anti-strobe spoke-pitch skips (see spokeSafeStep) leave it unchanged
  const hub = [];
  for (let k = 0; k < SPOKES; k++) { const a = (k / SPOKES) * Math.PI * 2 + Math.PI / SPOKES; hub.push([Math.sin(a) * R * 0.15, Math.cos(a) * R * 0.15]); }
  m.surf(SURF.paint).plate(hub, hx - 0.005, hx + 0.045, WHITE);
  return m;
}
const lum = (hex) => { _c.set(hex); return 0.3 * _c.r + 0.59 * _c.g + 0.11 * _c.b; };
/** bright, colourful rim: the team's brighter livery colour (white if both are dark) */
export const rimColor = (team) => (lum(team.c2) > 0.28 ? team.c2 : lum(team.c1) > 0.28 ? team.c1 : 0xe8e8f0);
const compoundRing = { dry: 0xf2f2f6, wet: 0x2f8fff };

// ---------------------------------------------------------------- lamps (brake + rain light + exhaust boost + hot brake discs), vertex colours rewritten per frame
// Lamp slots, each a core quad + a glow quad: 0,1 = brake lamps (L/R), 2 = rain / ERS light, 3 = exhaust mouth, 4..7 = glowing carbon
// brake discs (FL/FR/RL/RR), 8,9 = LED strips on the rear-wing endplates, 10..13 = brake calipers, 14,15 = boost plume (flat + upright).
// `aLamp` = (u, v, shape): the lamp material shapes every quad in the shader (LED dots, round falloff, disc ring, caliper arc, flame).
const LAMP = { led: 0, glow: 1, disc: 2, caliper: 3, plume: 4, strip: 5 };
/** Rear edge of the endplates the LED strips sit on, per wing: [x, z, y0, y1] (all a few mm behind the plate). */
const ENDPLATE_LED = { std: [0.89, -2.757, 0.74, 1.18], twin: [0.89, -2.757, 0.74, 1.18], swan: [0.89, -2.757, 1.03, 1.2], big: [0.95, -2.827, 0.78, 1.28], speedway: [1.07, -2.907, 0.84, 1.4] };
function lampGeometry(cls, wing = 'std') {
  const sw = cls === 'speedway', z = sw ? -2.512 : -2.412, yb = sw ? 0.52 : 0.5, g = new THREE.BufferGeometry();
  const pos = [], lamp = [];
  /** quad a b c d = corners at (u, v) = (-1,-1) (1,-1) (1,1) (-1,1) */
  const quad = (a, b, c, d, shape) => { for (const [p, u, v] of [[a, -1, -1], [b, 1, -1], [c, 1, 1], [a, -1, -1], [c, 1, 1], [d, -1, 1]]) { pos.push(p[0], p[1], p[2]); lamp.push(u, v, shape); } };
  const rear = (x, y, zz, w, h, shape) => quad([x - w, y - h, zz], [x + w, y - h, zz], [x + w, y + h, zz], [x - w, y + h, zz], shape);
  const side = (x, y, zc, r, shape) => quad([x, y - r, zc - r], [x, y - r, zc + r], [x, y + r, zc + r], [x, y + r, zc - r], shape);
  for (const [x, y, zz, w, h, shape] of [[0.15, yb, z, 0.085, 0.06, LAMP.led], [-0.15, yb, z, 0.085, 0.06, LAMP.led], [0, yb - 0.1, z, 0.075, 0.06, LAMP.led], [0, yb - 0.06, z - 0.03, 0.075, 0.075, LAMP.glow]]) {
    rear(x, y, zz, w, h, shape); rear(x, y, zz, w * 3.2, h * 3.6, LAMP.glow);
  }
  // brake discs: just outboard of the wheel's own (opaque) disc, so the heat shows through the open rim; the halo spills over the wheel face
  const W = WHEEL_POS[sw ? 'speedway' : 'gp'], R = WHEEL_R[sw ? 'speedway' : 'gp'], hw = WHEEL_W[sw ? 'speedway' : 'gp'] / 2;
  const hub = (wi, off) => W[wi][0] + Math.sign(W[wi][0]) * off;
  for (let wi = 0; wi < 4; wi++) { side(hub(wi, hw - 0.035), R, W[wi][1], R * 0.42, LAMP.disc); side(hub(wi, hw + 0.09), R, W[wi][1], R * 0.72, LAMP.glow); }
  const [ex, ez, e0, e1] = ENDPLATE_LED[sw ? 'speedway' : wing] || ENDPLATE_LED.std;
  for (const sx of [1, -1]) { rear(sx * ex, (e0 + e1) / 2, ez, 0.024, (e1 - e0) / 2, LAMP.strip); rear(sx * ex, (e0 + e1) / 2, ez, 0.15, (e1 - e0) * 0.72, LAMP.glow); }
  // calipers do not turn with the wheel: they stay put behind the spinning spokes (second quad of the slot is unused: zero size)
  for (let wi = 0; wi < 4; wi++) { side(hub(wi, hw - 0.028), R, W[wi][1], R * 0.42, LAMP.caliper); side(hub(wi, hw - 0.028), R, W[wi][1], 0, LAMP.caliper); }
  // boost plume: v runs from the exhaust mouth (-1) to the tail (+1)
  const py = yb - 0.06, pz = z - 0.03;
  for (const up of [0, 1]) for (const [w, len] of [[0.055, 0.5], [0.12, 1.05]]) {
    const c = (s, zz) => (up ? [0, py + s * w, zz] : [s * w, py, zz]);
    quad(c(-1, pz), c(1, pz), c(1, pz - len), c(-1, pz - len), LAMP.plume);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aLamp', new THREE.Float32BufferAttribute(lamp, 3));
  g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(pos.length / 3 * 4), 4));
  return g;
}
/** Shapes the lamp quads (see LAMP). The vertex colour carries tint and strength; this only sculpts the alpha and the hot core. */
function lampShader(mat) {
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 aLamp;\nvarying vec3 vLamp;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLamp = aLamp;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLamp;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        {
          vec2 lq = vLamp.xy;
          vec2 lfw = fwidth(lq);
          float lr = length(lq), shape = floor(vLamp.z + 0.5), la = 1.0;
          if (shape < 0.5) {
            // LED cluster: 4 x 3 emitters behind a rounded lens; melts into one bright lamp once an emitter is under ~3 px
            vec2 lc = fract((lq * 0.5 + 0.5) * vec2(4.0, 3.0)) - 0.5;
            float dots = 1.0 - smoothstep(0.22, 0.46, length(lc));
            dots = mix(dots, 0.8, smoothstep(0.08, 0.3, max(lfw.x, lfw.y)));
            vec2 le = 1.0 - smoothstep(vec2(0.82), vec2(1.0), abs(lq));
            la = le.x * le.y;
            diffuseColor.rgb *= 0.45 + 0.85 * dots;
          } else if (shape < 1.5) {
            float fall = max(0.0, 1.0 - lr);
            la = fall * fall;
          } else if (shape < 2.5) {
            // carbon disc: hottest in the swept ring, dark at the hat
            la = smoothstep(0.24, 0.46, lr) * (1.0 - smoothstep(0.86, 1.0, lr));
            diffuseColor.rgb *= 0.7 + 0.6 * smoothstep(0.4, 0.7, lr) * (1.0 - smoothstep(0.7, 0.95, lr));
          } else if (shape < 3.5) {
            // caliper: a block clamped over the rear quarter of the disc
            la = smoothstep(0.42, 0.48, lr) * (1.0 - smoothstep(0.9, 0.96, lr)) * smoothstep(0.62, 0.7, -lq.x / max(lr, 0.001));
          } else if (shape < 4.5) {
            float lt = lq.y * 0.5 + 0.5, lw = mix(1.0, 0.3, lt), tail = 1.0 - lt;
            la = (1.0 - smoothstep(0.15, 1.0, abs(lq.x) / lw)) * tail * sqrt(tail) * (0.78 + 0.22 * cos(lt * 26.0));
          } else {
            float seg = 1.0 - smoothstep(0.3, 0.48, abs(fract(lq.y * 5.0) - 0.5));
            la = mix(seg, 0.75, smoothstep(0.03, 0.12, lfw.y)) * (1.0 - smoothstep(0.7, 1.0, abs(lq.x)));
          }
          diffuseColor.a *= la;
        }`);
  };
  mat.customProgramCacheKey = () => 'carLampV1';
  return mat;
}

/** Sculpted open-wheel contact shadow alpha map (chassis floor + 4 tyre patches + front/rear wing occlusion; 0 extra draw calls). */
function blobTexture() {
  if (typeof document === 'undefined') return null;
  const W = 128, H = 256;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext?.('2d'), img = g?.createImageData?.(W, H);
  if (!img) return null; // stub canvas (tests)
  const sm = (e0, e1, x) => { const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
  const ell = (u, v, cx, cz, rx, rz, soft = 0.45) => {
    const d = Math.hypot((u - cx) / rx, (v - cz) / rz);
    return 1 - sm(1 - soft, 1, d);
  };
  const rbox = (u, v, cx, cz, hx, hz, p = 4, soft = 0.36) => {
    const d = Math.pow(Math.pow(Math.abs((u - cx) / hx), p) + Math.pow(Math.abs((v - cz) / hz), p), 1 / p);
    return 1 - sm(1 - soft, 1, d);
  };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    // u in [-1, 1] across 2.7 m width; v in [-1, 1] along 5.8 m length (+v = nose/front, -v = rear)
    const u = ((x + 0.5) / W) * 2 - 1;
    // (the plane is laid down with rotateX(-90 deg), which puts the top row of the canvas at the rear of the car)
    const v = ((y + 0.5) / H) * 2 - 1;
    // Dense under-floor / sidepod core
    let a = rbox(u, v, 0, -0.04, 0.54, 0.66, 3.2, 0.42) * 0.92;
    // Tapered nose cone shadow
    a = Math.max(a, ell(u, v, 0, 0.56, 0.24, 0.34, 0.5) * 0.72);
    // Front wing + rear wing soft ground occlusion
    a = Math.max(a, rbox(u, v, 0, 0.80, 0.72, 0.14, 3.0, 0.55) * 0.42);
    a = Math.max(a, rbox(u, v, 0, -0.76, 0.68, 0.16, 3.0, 0.55) * 0.48);
    // 4 tyres: a soft pool of occlusion round each wheel plus a tight, near-black contact patch where the rubber meets the road.
    // Centres are the real hubs (WHEEL_POS.gp over the 1.35 x 2.9 m half-size of the quad)
    for (const sx of [-1, 1]) for (const [cx, cz] of [[0.704, 0.655], [0.778, -0.569]]) {
      a = Math.max(a, ell(u, v, sx * cx, cz, 0.28, 0.2, 0.7) * 0.8);
      a = Math.max(a, rbox(u, v, sx * cx, cz, 0.2, 0.075, 3.0, 0.5));
    }
    // Soft outer ambient skirt so edges never clip at the quad border
    const edge = 1 - sm(0.76, 1.0, Math.max(Math.abs(u), Math.abs(v)));
    a = Math.min(1, a * edge);
    const k = (y * W + x) * 4;
    img.data[k] = img.data[k + 1] = img.data[k + 2] = 255;
    img.data[k + 3] = Math.round(255 * a);
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  return t;
}
// ---------------------------------------------------------------- materials (shared across all cars)
// One body material and one wheel material for every car (4 draws per car). The per-vertex surface id `aSurf` (SURF.*) picks
// roughness / metalness / clear-coat per pixel:
//   paint  0.30 / 0.05 / coat 0.8   dielectric base keeps the livery hue in the reflections
//   carbon 0.45 / 0.20 / coat 0.3   plus a faint twill weave (fades out with pixel footprint, so it never shimmers at race distance)
//   metal  0.30 / 0.90              wishbones, mirror glass, rim lips, spokes, brake discs (env reflection lifted: metal has no diffuse)
//   glass  0.05 / 0    / coat 1.0   visor, aeroscreen
//   rubber 0.85 / 0                 tyres (scrubbed tread sheen vs matte sidewall)
// The weave runs in car space (not world space): a world-space pattern would swim across the bodywork as the car moves.
const uCarWet = { value: 0 }, uCarHigh = { value: 1 }, uCarTime = { value: 0 };
function surfaceShader(mat, physical) {
  const pick = (paint, carbon, metal, glass, rubber, matte = paint, flake = paint, chrome = paint) => `(sPaint * ${paint.toFixed(3)} + sCarbon * ${carbon.toFixed(3)} + sMetal * ${metal.toFixed(3)} + sGlass * ${glass.toFixed(3)} + sRubber * ${rubber.toFixed(3)} + sMatte * ${matte.toFixed(3)} + sFlake * ${flake.toFixed(3)} + sChrome * ${chrome.toFixed(3)})`;
  // body paint follows the brief; a "painted" wheel part (white marker spoke, hub nut) is satin alloy paint without clear-coat
  const rough = physical ? pick(0.3, 0.38, 0.28, 0.05, 0.85, 0.82, 0.34, 0.07) : pick(0.42, 0.45, 0.26, 0.05, 0.85);
  const metal = physical ? pick(0.05, 0.2, 0.9, 0, 0, 0, 0.72, 1) : pick(0.25, 0.2, 0.9, 0, 0);
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uCarWet = uCarWet;
    sh.uniforms.uCarHigh = uCarHigh;
    sh.uniforms.uCarTime = uCarTime;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aSurf;\nvarying float vSurf;\nvarying vec3 vCarP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSurf = aSurf; vCarP = position;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vSurf;\nvarying vec3 vCarP;\nuniform float uCarWet, uCarHigh, uCarTime;')
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        float sId = floor(vSurf + 0.5);
        float sCarbon = float(sId == 1.0), sMetal = float(sId == 2.0), sGlass = float(sId == 3.0), sRubber = float(sId == 4.0);
        float sMatte = float(sId == 5.0), sFlake = float(sId == 6.0), sChrome = float(sId == 7.0);
        float sPaint = 1.0 - sCarbon - sMetal - sGlass - sRubber - sMatte - sFlake - sChrome;
        roughnessFactor = ${rough};
        {
          ${physical ? `// vertical contact occlusion near the floor / bargeboards (body only: wheel positions are wheel-local and would spin it round)
          diffuseColor.rgb *= mix(0.8, 1.0, smoothstep(0.08, 0.4, vCarP.y));
          {
            // shut lines across the nose and engine cover, box-filtered over the pixel footprint so they thin out instead of shimmering
            float pz = max(fwidth(vCarP.z), 0.0005), skinM = sPaint + sFlake + sMatte + sChrome;
            float gapA = clamp((0.006 + pz * 0.5 - abs(vCarP.z - 1.72)) / pz, 0.0, 1.0), gapB = clamp((0.006 + pz * 0.5 - abs(vCarP.z + 1.05)) / pz, 0.0, 1.0);
            diffuseColor.rgb *= 1.0 - 0.75 * skinM * max(gapA, gapB) * min(1.0, 0.012 / pz);
            // cooling louvres in the sidepod tops (their average tone far away)
            float lx = abs(vCarP.x);
            float lvM = skinM * smoothstep(0.45, 0.46, lx) * (1.0 - smoothstep(0.61, 0.62, lx)) * smoothstep(-1.0, -0.99, vCarP.z) * (1.0 - smoothstep(-0.63, -0.62, vCarP.z)) * smoothstep(0.66, 0.67, vCarP.y) * (1.0 - smoothstep(0.84, 0.85, vCarP.y));
            float slat = 1.0 - smoothstep(0.16, 0.3, abs(fract(vCarP.z * 13.0) - 0.5));
            slat = mix(slat, 0.45, smoothstep(0.012, 0.035, pz));
            diffuseColor.rgb *= 1.0 - 0.78 * lvM * slat;
            roughnessFactor = mix(roughnessFactor, 0.7, lvM * slat);
          }` : `{
            // concentric only (invisible under spin): moulded ribs in the sidewall, turned grooves in rim and disc, scrubbed tread centre
            float wr = length(vCarP.yz), wfw = fwidth(wr);
            float ribs = sin(wr * 380.0) * (1.0 - smoothstep(0.004, 0.01, wfw));
            float treadZone = sRubber * smoothstep(0.362, 0.374, wr);
            diffuseColor.rgb *= 1.0 + ribs * (sRubber * (1.0 - treadZone) * 0.14 + sMetal * 0.08);
            diffuseColor.rgb *= mix(1.0, mix(1.22, 0.84, smoothstep(0.04, 0.2, abs(vCarP.x))), treadZone);
            roughnessFactor = clamp(roughnessFactor + ribs * sMetal * 0.1, 0.05, 1.0);
            roughnessFactor = mix(roughnessFactor, 0.66, treadZone * 0.6);
          }`}
          // carbon twill: 8 mm tows, alternate cells run along x / y; only drawn while a tow covers a few pixels
          vec2 wv = (vCarP.xz + vCarP.y * vec2(0.71, 0.53)) * 125.0;
          float wFade = sCarbon * (1.0 - smoothstep(0.25, 0.7, max(fwidth(wv.x), fwidth(wv.y))));
          vec2 wc = floor(wv), wf = fract(wv);
          float warp = mod(wc.x + wc.y, 2.0);
          float tow = 1.0 - abs(mix(wf.x, wf.y, warp) - 0.5) * 2.0; // 0 at the tow edge, 1 on its crown
          diffuseColor.rgb *= 1.0 + wFade * ((warp - 0.5) * 0.7 + (tow - 0.5) * 0.5);
          roughnessFactor += wFade * (0.5 - tow) * 0.24;
          // Fine paint flake micro-sparkle in car space (fades smoothly at distance): strong in metallic finishes, a hint in gloss paint on High
          float flakeK = sFlake${physical ? ' + sPaint * 0.35 * uCarHigh' : ''};
          if (flakeK > 0.01) {
            vec2 fl = (vCarP.xz + vCarP.y * vec2(0.41, 0.89)) * 220.0;
            float fFade = 1.0 - smoothstep(0.3, 0.8, max(fwidth(fl.x), fwidth(fl.y)));
            vec2 fc = floor(fl);
            float fh = fract(sin(dot(fc, vec2(127.1, 311.7))) * 43758.5453);
            float glint = smoothstep(0.82, 0.98, fh) * fFade * flakeK;
            roughnessFactor = max(0.08, roughnessFactor - glint * 0.22);
            diffuseColor.rgb *= 1.0 + glint * 0.16;
          }
          // High-only brushed metal micro-sheen + wind-streaked raindrop beading on wet bodywork
          if (uCarHigh > 0.5) {
            if (sMetal > 0.5) {
              float brush = sin((vCarP.x + vCarP.z) * 140.0) * 0.5 + 0.5;
              roughnessFactor = clamp(roughnessFactor + (brush - 0.5) * 0.06, 0.08, 0.6);
            }
            if (uCarWet > 0.05) {
              vec2 bd = vec2(vCarP.x * 32.0, vCarP.z * 11.0 + uCarTime * 4.5);
              vec2 bi = floor(bd), bf = fract(bd) - 0.5;
              float bh = fract(sin(dot(bi, vec2(91.7, 263.3))) * 43758.5453);
              float bead = smoothstep(0.32, 0.08, length(bf * vec2(1.0, 0.45))) * step(0.55, bh) * uCarWet;
              roughnessFactor = max(0.03, roughnessFactor - bead * 0.16);
            }
          }
          // Wet rain sheen: dampens diffuse slightly and tightens roughness on bodywork and rubber
          if (uCarWet > 0.02) {
            float wetMask = 1.0 - sGlass;
            diffuseColor.rgb *= 1.0 - uCarWet * 0.08 * wetMask;
            roughnessFactor = mix(roughnessFactor, roughnessFactor * 0.55, uCarWet * wetMask);
          }
        }`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
        metalnessFactor = ${metal};`)
      .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
        #if defined( RE_IndirectSpecular )
        {
          // bare metal and glass live on their reflection; rubber barely reflects; grazing Fresnel lifts automotive curve highlights
          float sEnv = ${pick(1, 1, 2.2, 2.2, 0.5, 0.45, 1.7, 2.6)};
          float nvCar = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float rimLift = 1.0 + pow(1.0 - nvCar, 3.0) * (0.32 * (sPaint + sFlake + sGlass) + 0.22 * uCarWet);
          radiance *= sEnv;
          radiance *= rimLift;
          #ifdef USE_CLEARCOAT
          clearcoatRadiance *= sEnv * (1.0 + 0.35 * uCarWet + pow(1.0 - nvCar, 2.5) * 0.38);
          #endif
        }
        #endif`);
    if (physical) sh.fragmentShader = sh.fragmentShader.replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
        #ifdef USE_CLEARCOAT
        material.clearcoat = ${pick(0.8, 0.6, 0, 1, 0, 0, 1, 0)};
        material.clearcoat = clamp(material.clearcoat + uCarWet * 0.25 * (1.0 - sRubber), 0.0, 1.0);
        material.clearcoatRoughness = min(mix(${pick(0.1, 0.2, 0.3, 0.045, 0.3)}, 0.06, uCarWet * 0.7) + geometryRoughness, 1.0);
        #endif`);
  };
  mat.customProgramCacheKey = () => 'carSurfV3' + (physical ? 'P' : 'S');
  return mat;
}
// glossy clear-coated paint (vertex colours carry livery, glass and trim); env map + sun give the reflections. The uniform values
// below are the paint row of the table (used as is by anything that ignores aSurf); modest env so the sky reads as gloss, not a pale film
const bodyMat = surfaceShader(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.05, clearcoat: 0.8, clearcoatRoughness: 0.1, envMapIntensity: 0.55 }), true);
// wheels: matte rubber, metal rims and discs (no clearcoat)
const wheelMat = surfaceShader(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.3, envMapIntensity: 0.52 }), false);
// contact shadow (dense under the floor, short falloff): plants the car even on Low, under the real sun shadow
const shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.84, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, map: blobTexture() });
const markMat = new THREE.MeshBasicMaterial({ color: 0xffee33, fog: false });
const ghostMat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.38, depthWrite: false });
const lampMat = lampShader(new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(2.6, 2.6, 2.6), transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, forceSinglePass: true })); // >1 so lit lamps bloom
const shadowGeo = new THREE.PlaneGeometry(2.7, 5.8).rotateX(-Math.PI / 2);

// ---------------------------------------------------------------- geometry cache
let wheelLod = 0, bodyLod = 0, wheelShadow = false;
/** Body level of detail for cars built from now on (1 = Low tier: the lighter single-loft body). Existing cars: car.syncBodyLod(). */
export const setBodyLod = (l) => { bodyLod = l ? 1 : 0; };
/** Wheel level of detail for cars built / re-tyred from now on (1 = Low tier: half the segments). Existing cars: car.syncWheelLod(). */
export const setWheelLod = (l) => { wheelLod = l ? 1 : 0; };
/** Enable wheel shadow casting (High tier only; Low/Med stay false). */
export const setWheelShadow = (on) => { wheelShadow = !!on; };
const bodyCache = new Map(), wheelCache = new Map(), lampCache = new Map();
// Custom cars (the editor rebuilds one per tap) are kept to the most recent few. Disposing only frees GPU buffers:
// three uploads them again if a car on screen still uses the geometry.
const CUSTOM_KEEP = 16, customKeys = [];
function remember(cache, key) {
  customKeys.push([cache, key]);
  while (customKeys.length > CUSTOM_KEEP * 2) { const [c, k] = customKeys.shift(); c.get(k)?.dispose(); c.delete(k); }
}
const lookKey = (lv) => [lv.pattern, lv.c3, lv.number, lv.fin, lv.helmet, lv.h1, lv.h2, lv.plate, lv.kit].join(':');
/** Merged body geometry for a team (cached). Pure three geometry - no WebGL needed. */
export function bodyGeometry(cls, team, teamIndex = team.index ?? 0, lod = bodyLod) {
  const lv = team.livery, key = cls + ':' + teamIndex + ':' + team.c1 + ':' + team.c2 + (lv ? ':' + lookKey(lv) : '') + (lod ? ':lod' : '');
  let g = bodyCache.get(key);
  if (!g) { g = (cls === 'speedway' ? speedwayBody : gpBody)(team, teamIndex, lod ? BODY_DETAIL_LOW : BODY_DETAIL).geometry(); g.name = `car-${cls}-${teamIndex}`; bodyCache.set(key, g); if (lv) remember(bodyCache, key); }
  return g;
}
/** Uncached body at an explicit detail level (1 = Low tier, 2 = 2x loft + 14 x 10 helmet; see BODY_DETAIL). For tests / tooling. */
export const buildBodyGeometry = (cls, team, teamIndex = team.index ?? 0, detail = BODY_DETAIL) => (cls === 'speedway' ? speedwayBody : gpBody)(team, teamIndex, detail).geometry();
/** Wheel geometry (tyre + sidewall ring in compound colour + rim in team colour), cached per class/colours/compound. */
export function wheelGeometry(cls, team, compound = 'dry', lod = wheelLod) {
  const rimHex = team.livery?.rim ?? rimColor(team);
  // a chosen sidewall stripe is for the dry tyre only: the blue ring is how a wet tyre is recognised
  const ringHex = compound === 'dry' ? team.livery?.tw ?? (lum(rimHex) > 0.78 ? 0xffd21f : compoundRing.dry) : compoundRing[compound] || compoundRing.dry;
  const key = cls + ':' + rimHex + ':' + ringHex + (lod ? ':lod' : '');
  let g = wheelCache.get(key);
  if (!g) { g = wheelMesh(cls, rgb(rimHex), rgb(ringHex), true, lod).geometry(); wheelCache.set(key, g); if (team.livery) remember(wheelCache, key); }
  return g;
}
const lampGeo = (cls, wing = 'std') => { const key = cls + ':' + wing; let g = lampCache.get(key); if (!g) { g = lampGeometry(cls, wing); lampCache.set(key, g); } return g; };

// ---------------------------------------------------------------- the car
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _one = new THREE.Vector3(1, 1, 1);

/**
 * Build a car. Returns { group, pivot, wheels[4], frontPivots[2], body, wheelMesh, lamps, brakeLight, rainLight, mark, cls, setTire, dispose }.
 * `team` = { c1, c2, index? } (use TEAMS[i] with index set, or pass teamIndex as the 6th argument).
 */
export function makeCar(cls, team, isPlayer = false, ghost = false, teamIndex = team.index ?? 0) {
  const k = cls === 'speedway' ? 'speedway' : 'gp';
  const body = new THREE.Mesh(bodyGeometry(k, team, teamIndex), ghost ? ghostMat : bodyMat);
  body.castShadow = !ghost; body.receiveShadow = !ghost; body.name = 'body';
  const group = new THREE.Group(), pivot = new THREE.Group();
  pivot.add(body);
  // stickers: one extra mesh on the shared atlas, only for a car that wears any
  const stickers = decalGeometry(k, parseDecals(team.livery?.dc), parseKit(team.livery?.kit), (z, f) => podFlank(FLANK_PODS ||= gpPods(), z, f));
  if (stickers) { const s = new THREE.Mesh(stickers, ghost ? ghostDecalMat : decalMat); s.name = 'stickers'; s.receiveShadow = !ghost; pivot.add(s); }
  const wheelMeshInst = new THREE.InstancedMesh(wheelGeometry(k, team, 'dry'), ghost ? ghostMat : wheelMat, 4);
  // fixed instance bounds (all 4 wheels incl. steer / bump / flat-spot margin) so off-screen cars' wheels are culled like their bodies
  { const P = WHEEL_POS[k], R = WHEEL_R[k], zc = (P[0][1] + P[2][1]) / 2, ex = Math.max(...P.map((q) => Math.abs(q[0]))) + WHEEL_W[k] / 2 + 0.15;
    wheelMeshInst.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, R, zc), Math.hypot(ex, (P[0][1] - P[2][1]) / 2 + R + 0.15, R + 0.1)); }
  wheelMeshInst.castShadow = !ghost && wheelShadow; wheelMeshInst.receiveShadow = !ghost && wheelShadow; wheelMeshInst.name = 'wheels';
  pivot.add(wheelMeshInst);
  const wheels = WHEEL_POS[k].map(([x, z], i) => ({ i, x, z, y: WHEEL_R[k], front: i < 2, left: x > 0, steer: 0, spin: 0, bump: 0, visible: true, mesh: wheelMeshInst }));
  const frontPivots = [wheels[0], wheels[1]];
  let lamps = null;
  const brakeLight = { intensity: 0, on: false }, rainLight = { intensity: 0, on: false };
  if (!ghost) {
    lamps = new THREE.Mesh(lampGeo(k, parseKit(team.livery?.kit).wing).clone(), lampMat); // own colour attribute per car, shared positions are cloned (tiny)
    lamps.renderOrder = 3; // static positions (only colours change): the geometry bounding sphere is valid, so culling stays on lamps.name = 'lamps';
    pivot.add(lamps);
  }
  const shadow = new THREE.Mesh(shadowGeo, shadowMat);
  shadow.position.y = 0.06; shadow.name = 'shadow';
  if (!ghost) group.add(shadow);
  group.add(pivot);
  let mark = null;
  if (isPlayer) {
    mark = new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.8, 4).rotateX(Math.PI), markMat);
    mark.position.y = 5; mark.visible = false;
    group.add(mark);
  }
  const car = {
    group, pivot, body, wheels, frontPivots, wheelMesh: wheelMeshInst, lamps, brakeLight, rainLight, mark, cls: k, ghost, shadow, team, teamIndex,
    number: numberOf(team, teamIndex), tire: 'dry',
    // animation state (visual only)
    anim: { pitch: 0, roll: 0, bob: 0, kerbMix: 0, steer: 0, t: 0, dist: 0, rainPhase: 0, bumpPhase: 0, vib: 0, brakeHeat: 0, boostGlow: 0, ers: 0 },
    setTire(compound) {
      if (compound === car.tire) return;
      car.tire = compound; wheelMeshInst.geometry = wheelGeometry(k, team, compound);
    },
    syncWheelLod() { wheelMeshInst.geometry = wheelGeometry(k, team, car.tire); },
    syncBodyLod() { body.geometry = bodyGeometry(k, team, teamIndex); },
    syncShadow(on = wheelShadow) { wheelMeshInst.castShadow = !ghost && !!on; wheelMeshInst.receiveShadow = !ghost && !!on; },
  };
  writeWheels(car);
  return car;
}

/**
 * Write the 4 wheel instance matrices (steer, spin, bump, visibility) - no allocation.
 * The wheel mesh is built with its outer face on +x. Left wheels (+x) use it as is; right wheels get a proper yaw of PI (no mirror),
 * so winding and FrontSide culling stay correct and the outer face looks to -x. Spin is negated there so both sides roll the same way
 * in car space (top of the tyre moves to +z when spin grows). w.steer > 0 = steering right = wheel nose toward local -x, hence -steer.
 */
export function writeWheels(car) {
  const R = WHEEL_R[car.cls], ws = car.wheels;
  for (let n = 0; n < ws.length; n++) {
    const w = ws[n];
    if (!w.visible) { _m.makeScale(0, 0, 0); car.wheelMesh.setMatrixAt(w.i, _m); continue; }
    const sp = w.left ? w.spin : -w.spin;
    _e.set(sp, -w.steer + (w.left ? 0 : Math.PI), 0, 'YXZ');
    _q.setFromEuler(_e);
    _p.set(w.x, R + w.bump, w.z);
    car.wheelMesh.setMatrixAt(w.i, _m.compose(_p, _q, _one));
  }
  car.wheelMesh.instanceMatrix.needsUpdate = true;
}

// ---------------------------------------------------------------- wheel spin anti-strobe
// The spokes (and hub nut, tread tones, rim lip) repeat every SPOKE_PITCH. Sampled once per frame, a spoke step above half a pitch is
// read by the eye as a smaller or backward step (wagon-wheel effect). E.g. 30 m/s on R = 0.38 is 79 rad/s = 1.32 rad/frame at 60 Hz
// (1.05 pitch); the old fixed 62 rad/s cap gave 1.03 rad/frame = 0.82 pitch, which looks like slow BACKWARD rotation.
// spokeSafeStep keeps the true step while it is below SPOKE_F_MAX. Above that it shows k whole pitches (invisible to the symmetric parts,
// so the white spoke / flat patch / lettering still move at about the true rate) plus a forward remainder clamped to
// [SPOKE_F_MIN, SPOKE_F_MAX]. The spokes therefore always read as turning forward, never frozen or reversed.
export const SPOKE_F_MAX = 0.42 * SPOKE_PITCH, SPOKE_F_MIN = 0.12 * SPOKE_PITCH;
/** Rate (rad/s) below which the displayed spin is exactly v / R at 60 Hz. Kept as an export for API compatibility (was a hard cap of 62). */
export const MAX_VISUAL_SPIN = SPOKE_F_MAX * 60;
/** Displayed wheel turn for one frame given the true turn `step` (rad, signed). Pure and deterministic. */
export function spokeSafeStep(step) {
  const s = Math.abs(step);
  if (!(s > SPOKE_F_MAX)) return step; // exact (also passes 0 / NaN-free small steps)
  const k = Math.floor(s / SPOKE_PITCH), f = s - k * SPOKE_PITCH;
  return Math.sign(step) * (k * SPOKE_PITCH + clamp(f, k ? SPOKE_F_MIN : 0, SPOKE_F_MAX));
}
const TAU = Math.PI * 2, SPIN_WRAP = TAU * 1024; // wrap by whole turns only (the old -1e4 wrap made a visible angle jump)
/** Spin angle at which the flat-spotted tread segment (built at angles 0..2PI/10, centre PI/10) touches the road, per side. */
const FLAT_CONTACT_L = Math.PI - Math.PI / 10, FLAT_CONTACT_R = Math.PI + Math.PI / 10;
/**
 * Animate one car for this render frame. `st` is read-only gameplay/render state:
 *  { v, steer (-1..1, + = right), longAcc, latAcc (|m/s^2|), speed01, surface, lockup, flat, brake (0..1 pedal), rain (0..1 wetness/rain),
 *    roll, pitch (road), signedLatAcc (yaw*speed, right +), s (path distance), lift (jack height, m), time }
 * dt = render frame time (s). Wheel angle is integrated with the true wheel radius: omega = v / R, shown through spokeSafeStep.
 */
export function animateCar(car, st, dt) {
  const a = car.anim, R = WHEEL_R[car.cls], v = st.v;
  a.t += dt;
  // --- wheels: true rolling angle, real radius; front wheels steer
  const lockSlow = 1 - 0.85 * (st.lockup || 0); // locked tyres stop turning
  const trueStep = ((v || 0) / R) * lockSlow * dt, step = spokeSafeStep(trueStep);
  a.steer += ((st.steer || 0) * 0.42 * clamp(1 - Math.abs(v) / 120, 0.3, 1) - a.steer) * (1 - Math.exp(-Math.min(dt, 0.1) * 24));
  a.bumpPhase += trueStep;
  const ws = car.wheels, flatK = st.flat > 0.02 ? 0.03 * st.flat * clamp(Math.abs(v) / 25, 0, 1) : 0;
  for (let n = 0; n < ws.length; n++) {
    const w = ws[n];
    w.spin += step;
    if (w.spin > SPIN_WRAP || w.spin < -SPIN_WRAP) w.spin -= SPIN_WRAP * Math.sign(w.spin);
    w.steer = w.front ? a.steer : 0;
    // flat spot: the front tyres knock once per turn, when the drawn flat patch is at the bottom
    w.bump = w.front && flatK > 0 ? flatK * Math.max(0, Math.cos(w.spin - (w.left ? FLAT_CONTACT_L : FLAT_CONTACT_R))) ** 3 : 0;
  }
  // --- chassis: visual-only roll / pitch / bob, low-passed
  const kd = 1 - Math.exp(-Math.min(dt, 0.1) * 7);
  const latSigned = st.signedLatAcc ?? (Math.sign(st.steer || 0) * (st.latAcc || 0)); // measured right +, reversed automatically with yaw
  const rollT = -clamp(latSigned * 0.0019, -0.078, 0.078);
  const pitchT = clamp(-(st.longAcc || 0) * 0.00135, -0.06, 0.062); // + = nose down (braking dives, throttle squats)
  a.roll += (rollT - a.roll) * kd; a.pitch += (pitchT - a.pitch) * kd;
  // kerb rumble + speed vibration: deterministic functions of distance travelled / time
  a.dist = st.s ?? a.dist + v * dt;
  const onKerb = st.surface === 'kerb' ? 1 : 0, rough = st.surface === 'grass' || st.surface === 'gravel' ? 1 : 0;
  a.kerbMix += (Math.max(onKerb, rough) - a.kerbMix) * (1 - Math.exp(-Math.min(dt, 0.1) * 14));
  a.bob = a.kerbMix * clamp(Math.abs(v) / 50, 0.25, 1) * ((onKerb ? 0.022 : 0.034) * Math.sin(a.dist * 4.4) + 0.009 * Math.sin(a.dist * 9.1 + 1));
  const fast = clamp(Math.abs(v) / 90, 0, 1);
  const vib = (0.0035 * fast + 0.012 * (st.flat || 0) * clamp(Math.abs(v) / 40, 0, 1) + 0.01 * (st.lockup || 0)) * Math.sin(a.t * 83);
  car.pivot.rotation.x = -(st.pitch || 0) + a.pitch + vib * 0.6;
  car.pivot.rotation.z = (st.roll || 0) + a.roll + vib * 0.4;
  car.pivot.position.y = (st.lift || 0) + a.bob + Math.abs(vib) * 0.5;
  // contact shadow: follows the road plane only (not chassis dive/roll, bob, vibration or the pit-jack lift), so it never hovers or sinks
  car.shadow.rotation.x = -(st.pitch || 0); car.shadow.rotation.z = st.roll || 0;
  // --- lamps + glowing carbon brake discs + boost exhaust plasma
  const braking = (st.brake || 0) > 0.05 || (st.longAcc || 0) < -9;
  car.brakeLight.on = braking; car.brakeLight.intensity = braking ? 1 : 0;
  const rainOn = (st.rain || 0) > 0.25;
  a.rainPhase += dt;
  car.rainLight.on = rainOn; car.rainLight.intensity = rainOn ? (Math.sin(a.rainPhase * 11) > 0 ? 1 : 0.15) : 0;
  // energy harvesting: the centre light pulses red under heavy braking from speed (dry only; in the wet it is the rain light). Under 3 Hz.
  a.ers = !rainOn && braking && Math.abs(v) > 34 ? (Math.sin(a.rainPhase * 18) > 0 ? 1 : 0.12) : 0;
  const heatIn = braking && Math.abs(v) > 18 ? clamp((Math.abs(v) / 70) * Math.max(st.brake || 0, clamp(-(st.longAcc || 0) / 35, 0, 1)), 0, 1) : 0;
  const hk = 1 - Math.exp(-Math.min(dt, 0.1) * (heatIn > (a.brakeHeat || 0) ? 5.5 : 1.4));
  a.brakeHeat = (a.brakeHeat || 0) + (heatIn - (a.brakeHeat || 0)) * hk;
  const bTarget = st.boosting ? 1 : 0;
  a.boostGlow = (a.boostGlow || 0) + (bTarget - (a.boostGlow || 0)) * (1 - Math.exp(-Math.min(dt, 0.1) * (bTarget ? 14 : 6)));
  if (!car.ghost) writeLamps(car);
  writeWheels(car);
  return car;
}
/** per lamp quad: core (6 verts) + glow (6 verts), rgba (module-level: no closure per call) */
function setLamp(arr, quad, red, grn, blu, ac, ag) {
  const o = quad * 12 * 4;
  for (let v = 0; v < 12; v++) {
    const i = o + v * 4;
    arr[i] = red; arr[i + 1] = grn; arr[i + 2] = blu; arr[i + 3] = v >= 6 ? ag : ac;
  }
}
/** boost plume slot: hot white-gold inner tongue, wide blue sheath */
function setPlume(arr, quad, k) {
  const o = quad * 12 * 4;
  for (let v = 0; v < 12; v++) {
    const i = o + v * 4, outer = v >= 6;
    arr[i] = outer ? 0.22 : 1.0; arr[i + 1] = outer ? 0.4 : 0.74; arr[i + 2] = outer ? 1.0 : 0.5; arr[i + 3] = (outer ? 0.42 : 0.8) * k;
  }
}
function writeLamps(car) {
  const col = car.lamps.geometry.attributes.color, arr = col.array, b = car.brakeLight.intensity, r = car.rainLight.intensity;
  for (let q = 0; q < 2; q++) setLamp(arr, q, 0.35 + 0.65 * b, 0.03 + 0.12 * b, 0.03 + 0.05 * b, 0.95, 0.5 * b);
  const w = r > 0.5 ? 0.5 : 0, c = Math.max(r, car.anim.ers || 0);
  setLamp(arr, 2, 0.4 + 0.6 * c, 0.04 + w, 0.04 + w, 0.95, 0.6 * c);
  // slots 8, 9: endplate LED strips. A dim red marker line, bright under braking, flashing with the rain light
  const s = Math.max(b, r);
  for (let q = 8; q < 10; q++) setLamp(arr, q, 0.2 + 0.8 * s, 0.015 + 0.07 * s, 0.015 + 0.04 * s, 0.9, 0.34 * s);
  // slots 10..13: painted calipers behind the spokes (unlit, so kept dark)
  for (let q = 10; q < 14; q++) setLamp(arr, q, 0.15, 0.012, 0.01, 1, 0);
  // slot 3 + plume 14, 15: boost exhaust, white-gold at the mouth, blue sheath behind it
  const bg = car.anim.boostGlow || 0;
  if (bg > 0.02) {
    const fl = 0.82 + 0.18 * Math.sin(car.anim.t * 48), fl2 = 0.85 + 0.15 * Math.sin(car.anim.t * 71 + 1.3);
    setLamp(arr, 3, 1.0 * fl, 0.72 * fl, 0.42 * fl, 0.95 * bg, 0.42 * bg);
    for (let q = 14; q < 16; q++) setPlume(arr, q, bg * fl2);
  } else {
    setLamp(arr, 3, 0, 0, 0, 0, 0);
    for (let q = 14; q < 16; q++) setLamp(arr, q, 0, 0, 0, 0, 0);
  }
  // quads 4..7: heated carbon brake rotors glowing deep orange-red through the wheel spokes
  const bh = car.anim.brakeHeat || 0;
  if (bh > 0.18) {
    const k = clamp((bh - 0.18) / 0.82, 0, 1);
    const rr = 0.8 * k + 0.45 * k * k, gg = 0.36 * k * k, bb = 0.05 * k * k * k;
    for (let q = 4; q < 8; q++) setLamp(arr, q, rr, gg, bb, 0.95 * Math.min(1, k * 2.5), 0.3 * k);
  } else {
    for (let q = 4; q < 8; q++) setLamp(arr, q, 0, 0, 0, 0, 0);
  }
  col.needsUpdate = true;
}

/** Release GPU resources owned by one car (shared cached geometries/materials stay). */
export function disposeCar(car) {
  car.wheelMesh.dispose?.();
  car.lamps?.geometry.dispose();
  if (car.mark) { car.mark.geometry.dispose(); }
}
/**
 * Give paint and wheels the track's environment map explicitly. three replaces a material's own envMapIntensity with the
 * scene-wide environmentIntensity when material.envMap is null; the world fill is kept low (~0.2) for contrast, while the
 * paint keeps its own reflection strength (bodyMat 0.55, wheelMat 0.52). Pass null to fall back to scene.environment.
 */
export function setCarEnv(tex) {
  bodyMat.envMap = wheelMat.envMap = decalMat.envMap = tex || null; // the renderer notices the envMap swap itself (no needsUpdate / recompile churn)
}
/** Dynamic rain wetness on cars (0 = dry, 1 = soaked): boosts clearcoat gloss and Fresnel rain sheen across bodywork and tyres. */
export function setCarWet(wet = 0, time = null) {
  uCarWet.value = clamp(wet || 0, 0, 1);
  if (time !== null) uCarTime.value = time;
}
/** Toggle High-tier car shader detail (brushed alloy micro-sheen, wind-streaked raindrop beading). */
export function setCarHigh(on = true) {
  uCarHigh.value = on ? 1 : 0;
}
export const sharedMaterials = { bodyMat, wheelMat, shadowMat, ghostMat, lampMat };

export { Mesh as PixelMesh, GLYPHS };
