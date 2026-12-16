import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { Track } from '../track.js';
import { TRACKS } from '../tracks/index.js';
import { createTheme } from './index.js';

function stubDocument() {
  const ctx = new Proxy({}, { get: (t, k) => (k === 'measureText' ? () => ({ width: 10 }) : () => {}), set: () => true });
  globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ctx, style: {} }) };
}

function cost(scene) {
  let tris = 0, shadow = 0;
  scene.traverse((o) => {
    if (!o.isMesh && !o.isPoints && !o.isLine) return;
    const g = o.geometry;
    if (g && o.isMesh) {
      const base = g.index ? g.index.count / 3 : (g.attributes.position ? g.attributes.position.count / 3 : 0);
      tris += base * (o.isInstancedMesh ? o.count : 1);
    }
    if (!o.visible || o.count === 0) return;
    shadow += 1 + (o.castShadow ? 1 : 0);
  });
  return { tris, shadow };
}

// Locked shadow-frame cost. The five gantry pods are one mesh, so this is four draws under the old per-lamp planes.
// Re-baselined for gfx task 1: trees, tree contact discs, rocks and tyre walls are split into frustum-culled sectors and
// Medium/High trees gain card LOD twins, so this uncullable sum went up on Medium/High while real frames draw far less;
// Low lost its baked-foliage shadow draw and gained the tyre sectors. The pit box itself is unchanged.
// gfx task 3: the 22 cloud billboards (1 draw, 44 tris) moved into the sky shader on the four cloudy themes.
// Volumetric crowns (lobed cores, single quads drawn two-sided) plus a slimmer far shell and 200 m tree sectors.
// Citadel Low's uncullable sum is below the previous lock. Medium/High draw counts follow the finer sectors and one
// far-scenery mesh per tree variant. Low draw counts are unchanged because those meshes stay hidden.
// Citadel re-baselined for the single-S Squeeze: scenery is placed around the road, so the moved walls changed it.
// Pit row widened outward: the divider, lane, boxes and garages moved, so scenery that used to sit in that
// footprint is no longer placed. Draws on Low are unchanged; Medium/High drop the meshes that no longer fit.
// circuitDay / forest / alpine dressing is merged into those meshes (no new draws): Citadel +1964,
// Highpine +2032, Dripwood +1832. Coastal harbour paddock adds 1976 triangles on the same meshes.
// The other themes are the widened-lane baseline, plus neon and desert dressing on the same meshes.
const BEFORE = {
  citadel: { 0: { tris: 1369748, shadow: 80 }, 1: { tris: 1070517, shadow: 438 }, 2: { tris: 1385348, shadow: 438 } },
  highpine: { 0: { tris: 1105478, shadow: 74 }, 1: { tris: 868922, shadow: 460 }, 2: { tris: 1109678, shadow: 460 } },
  dripwood: { 0: { tris: 1291424, shadow: 73 }, 1: { tris: 1012261, shadow: 413 }, 2: { tris: 1307024, shadow: 413 } },
  desert: { 0: { tris: 566266, shadow: 91 }, 1: { tris: 501610, shadow: 155 }, 2: { tris: 571666, shadow: 155 } },
  lampwick: { 0: { tris: 295312, shadow: 78 }, 1: { tris: 261714, shadow: 106 }, 2: { tris: 295312, shadow: 106 } },
  coastal: { 0: { tris: 971794, shadow: 84 }, 1: { tris: 830578, shadow: 326 }, 2: { tris: 983794, shadow: 326 } },
};

describe('themed pit box stays inside the draw budget', () => {
  it('adds no draw calls on Low, Medium or High, and only a few hundred triangles', () => {
    stubDocument();
    for (const def of TRACKS) {
      const scene = new THREE.Scene();
      const theme = createTheme(def.theme);
      theme.build(scene, new Track(def));
      for (const q of [0, 1, 2]) {
        theme.setQuality(q);
        const got = cost(scene);
        const base = BEFORE[def.id][q];
        expect(got.shadow, `${def.id} q${q} draws`).toBe(base.shadow);
        expect(got.tris, `${def.id} q${q} tris`).toBe(base.tris);
      }
      theme.dispose();
    }
  }, 60000);
});
