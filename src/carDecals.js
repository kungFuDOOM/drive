// Car stickers: preset, original designs (made-up sponsors and flags) drawn once into one small shared atlas.
// Each car with stickers adds a single mesh that samples it; cars without any add nothing.
import * as THREE from 'three';
import { DECAL_IDS } from './livery.js';

const CELL = 128, COLS = 4; // 512 x 512 for up to 16 stickers
const ART = DECAL_IDS.slice(1);

function draw(g, id) {
  const poly = (pts, fill) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = fill; g.fill(); };
  const star = (cx, cy, r, fill) => poly(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, k = i & 1 ? r * 0.44 : r; return [cx + Math.cos(a) * k, cy + Math.sin(a) * k]; }), fill);
  const rect = (x, y, w, h, fill) => { g.fillStyle = fill; g.fillRect(x, y, w, h); };
  const word = (text, size, fill, y = 66, w = 108) => { g.fillStyle = fill; g.font = `italic 900 ${size}px system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 64, y, w); };
  const badge = (fill, edge) => { rect(4, 28, 120, 72, edge); rect(10, 34, 108, 60, fill); };
  const flag = (paint) => { rect(8, 24, 112, 80, '#ffffff'); g.save(); g.beginPath(); g.rect(13, 29, 102, 70); g.clip(); paint(); g.restore(); };
  if (id === 'flame') { // pointing right = toward the tail
    const tongue = (s, fill) => { g.save(); g.translate(8, 64); g.scale(s, s); g.beginPath(); g.moveTo(0, -42);
      g.bezierCurveTo(30, -50, 52, -18, 112, -40); g.bezierCurveTo(92, -20, 76, -12, 64, -10); g.bezierCurveTo(84, -2, 100, 2, 116, 0);
      g.bezierCurveTo(86, 8, 72, 14, 62, 13); g.bezierCurveTo(78, 28, 92, 34, 106, 40); g.bezierCurveTo(58, 34, 34, 52, 0, 42); g.bezierCurveTo(-4, 14, -4, -14, 0, -42); g.fillStyle = fill; g.fill(); g.restore(); };
    tongue(1, '#e5261f'); tongue(0.74, '#ff8a14'); tongue(0.46, '#ffe03a');
  } else if (id === 'star') { star(64, 68, 62, '#15151a'); star(64, 68, 52, '#ffffff'); star(64, 68, 38, '#ffcc1f'); }
  else if (id === 'stars') { for (const [x, y, r] of [[40, 48, 36], [90, 66, 27], [50, 98, 21]]) { star(x, y, r + 5, '#15151a'); star(x, y, r, '#ffffff'); } }
  else if (id === 'bolt') { const p = [[76, 4], [24, 72], [58, 72], [44, 124], [106, 48], [70, 48], [96, 4]]; g.lineWidth = 12; g.lineJoin = 'round'; g.strokeStyle = '#15151a'; poly(p, '#ffe31a'); g.stroke(); poly(p, '#ffe31a'); }
  else if (id === 'chek') flag(() => { for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) rect(13 + c * 17, 29 + r * 17.5, 17, 17.5, (r + c) & 1 ? '#ffffff' : '#101014'); });
  else if (id === 'tri') flag(() => { rect(13, 29, 34, 70, '#1fa7a0'); rect(47, 29, 34, 70, '#f5efe0'); rect(81, 29, 34, 70, '#7b3fb5'); star(64, 64, 14, '#f0a51e'); });
  else if (id === 'isle') flag(() => { rect(13, 29, 102, 70, '#1b4fa8'); poly([[13, 29], [66, 64], [13, 99]], '#f2c230'); g.beginPath(); g.arc(88, 56, 16, 0, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill(); rect(52, 82, 63, 7, '#ffffff'); });
  else if (id === 'n7' || id === 'n13') { g.beginPath(); g.arc(64, 64, 60, 0, Math.PI * 2); g.fillStyle = '#15151a'; g.fill(); g.beginPath(); g.arc(64, 64, 52, 0, Math.PI * 2); g.fillStyle = id === 'n7' ? '#ffffff' : '#ffcc1f'; g.fill(); word(id.slice(1), 76, '#15151a', 68, 78); }
  else if (id === 'zoop') { badge('#ff2e7e', '#ffffff'); word('ZOOP', 46, '#ffffff'); }
  else if (id === 'blip') { badge('#101a3a', '#38e0c8'); word('BLIP', 48, '#38e0c8'); }
  else if (id === 'moxo') { badge('#ffd21f', '#15151a'); word('MOXO', 42, '#15151a'); }
}

function atlas() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = c.height = CELL * COLS;
  const g = c.getContext?.('2d');
  if (!g?.bezierCurveTo) return null; // stub canvas (tests)
  ART.forEach((id, i) => { g.save(); g.translate((i % COLS) * CELL, Math.floor(i / COLS) * CELL); draw(g, id); g.restore(); });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const map = atlas();
export const decalMat = new THREE.MeshStandardMaterial({ map, alphaTest: 0.5, roughness: 0.4, metalness: 0, envMapIntensity: 0.4, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
export const ghostDecalMat = new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0.38, depthWrite: false });

// Rear wing endplate outer face and sticker centre per wing type; spine fin sticker [z, y, size] per fin type.
const ENDPLATE = { std: [0.92, -2.42, 0.98, 0.44], big: [0.98, -2.42, 1.05, 0.54], swan: [0.92, -2.41, 1.02, 0.4], twin: [0.92, -2.42, 0.98, 0.44] };
const FIN_SPOT = { std: [0.02, -1.74, 0.91, 0.25], shark: [0.02, -1.7, 1.06, 0.42], none: [0.15, -0.78, 1.04, 0.19] };
const cache = new Map();

/** Quads for the chosen stickers, or null if none. Cached and shared between cars; `flank(z, f)` = a point on the +x GP sidepod. */
export function decalGeometry(cls, decals, kit, flank) {
  if (!Object.values(decals).some(Boolean)) return null;
  const key = [cls, decals.side, decals.nose, decals.wing, decals.cover, kit.wing, kit.nose, kit.fin].join(':');
  let geo = cache.get(key);
  if (geo) return geo;
  const pos = [], uv = [], sw = cls === 'speedway';
  // at(u, v) -> point, u = viewer's left..right, v = bottom..top. `flip` mirrors the art (direction, never lettering).
  const patch = (id, at, flip = false, nu = 6, nv = 4) => {
    const i = ART.indexOf(id), cu = (i % COLS) / COLS, cv = 1 - (Math.floor(i / COLS) + 1) / COLS;
    for (let a = 0; a < nu; a++) for (let b = 0; b < nv; b++) {
      for (const [p, q] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) {
        const u = (a + p) / nu, v = (b + q) / nv;
        pos.push(...at(u, v)); uv.push(cu + (flip ? 1 - u : u) / COLS, cv + v / COLS);
      }
    }
  };
  // a vertical face on each side of the car: the viewer's right is the car's rear on the +x side, its front on -x
  const sides = (id, x, z, y, size) => { for (const sx of [1, -1]) patch(id, (u, v) => [sx * x, y + (v - 0.5) * size, z - sx * (u - 0.5) * size], id === 'flame' && sx < 0, 1, 1); };
  if (decals.side) {
    for (const sx of [1, -1]) patch(decals.side, (u, v) => {
      const z = 0.2 - sx * (u - 0.5) * 0.52;
      if (sw) return [sx * 1.15, 0.42 + v * 0.36, z];
      const p = flank(z, 0.04 + v * 0.94);
      return [sx * (p[0] + 0.024), p[1] + 0.006, z];
    }, decals.side === 'flame' && sx < 0, 8, 8);
  }
  if (decals.nose) {
    // top of the nose, between the pattern work and the number panel; read from behind
    const half = sw ? 0.2 : kit.nose === 'wide' ? 0.2 : kit.nose === 'dart' ? 0.15 : 0.17;
    const Y = sw ? [[1.85, 0.625], [2.0, 0.6], [2.35, 0.525], [2.7, 0.46]] : [[1.6, 0.6], [1.95, 0.55], [2.3, kit.nose === 'dart' ? 0.49 : 0.5], [2.7, 0.45]];
    const yAt = (z) => { let i = 0; while (i < Y.length - 2 && z > Y[i + 1][0]) i++; const [a, ya] = Y[i], [b, yb] = Y[i + 1]; return ya + (yb - ya) * ((z - a) / (b - a)); };
    const z0 = sw ? 1.92 : 1.7;
    patch(decals.nose, (u, v) => { const z = z0 + v * half * 2.2; return [half - u * half * 2, yAt(z) + 0.03, z]; }, false, 2, 6);
  }
  if (decals.wing) {
    const [x, z, y, size] = sw ? [1.1, -2.55, 1.28, 0.55] : ENDPLATE[kit.wing];
    sides(decals.wing, x + 0.006, z, y, size);
  }
  if (decals.cover) {
    const [x, z, y, size] = sw ? [0.03, -1.45, 1.17, 0.32] : FIN_SPOT[kit.fin];
    sides(decals.cover, x + 0.006, z, y, size);
  }
  geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.computeVertexNormals();
  // wind every triangle to face away from the car's middle so the sticker is on the visible side
  const P = geo.attributes.position.array, U = geo.attributes.uv.array, N = geo.attributes.normal.array;
  for (let t = 0; t < P.length / 9; t++) {
    const i = t * 9, nx = N[i], ny = N[i + 1], x = P[i] + P[i + 3] + P[i + 6];
    if (Math.abs(nx) > Math.abs(ny) ? nx * x >= 0 : ny >= 0) continue;
    for (const [arr, o, n] of [[P, i, 3], [U, t * 6, 2]]) for (let k = 0; k < n; k++) { const tmp = arr[o + n + k]; arr[o + n + k] = arr[o + 2 * n + k]; arr[o + 2 * n + k] = tmp; }
  }
  geo.computeVertexNormals();
  cache.set(key, geo);
  return geo;
}
