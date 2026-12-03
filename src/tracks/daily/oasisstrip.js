// Daily map `oasisstrip`: a desert-night circuit (original). Vegas and Jeddah only in the mix of a long
// lit straight and a hairpin at each end. The straight is not the whole lap: the road climbs a dune,
// drops into a banked bowl, and the way back is a rolling kink then a chicane. The wheel the night theme
// places stands in the infield at (55, 135); the pool and the light gantries below are set by hand.
// control points: [x, y(elevation), z, halfWidth, runoff]
import * as THREE from 'three';
import { pieces, sectionRun, spanOver, standsAlong, atCorner, hall, glowMesh } from '../../themes/dailySetpieces.js';

const CP = [
  // Strip Straight
  [0, 3, 0, 11, 20], [150, 3, 0, 11, 20], [300, 3, 0, 11, 20], [440, 3, 0, 11, 20],
  // onto the dune
  [520, 5, 12, 10, 16], [575, 9, 55, 9.4, 15], [600, 13, 115, 9.2, 14],
  // Mirage Bowl: drop in, banked right hairpin, drive out along the dune road
  [590, 11, 170, 9, 16], [545, 7, 215, 9.2, 18], [480, 5, 242, 9.6, 18], [410, 5.5, 248, 10, 17],
  // Dune Kinks: rollers, not a second straight
  [320, 9, 262, 9.6, 16], [230, 13, 278, 9.4, 16], [145, 9, 258, 9.4, 16], [60, 6, 272, 9.6, 16], [-20, 4.5, 250, 9.2, 15],
  // Casino Chicane
  [-75, 4, 222, 8.2, 12], [-115, 3.6, 258, 7.8, 10], [-165, 3.6, 228, 8, 12], [-215, 4.2, 258, 8.4, 13],
  // Lantern Sweep: fast, falling toward the west hairpin
  [-290, 5, 248, 9.2, 16], [-365, 5.5, 215, 9.4, 17], [-415, 4.5, 160, 9.2, 16], [-440, 3.8, 100, 9, 15],
  // Last Oasis, then the strip. x increases onto the line
  [-448, 3.4, 48, 8.8, 16], [-410, 3.1, 10, 9.4, 16], [-340, 3, 0, 10.2, 18],
  [-220, 3, 0, 11, 20], [-110, 3, 0, 11, 20],
];
const M = CP.length;

// The pool sits in the infield, clear of the wheel at (55, 135) and of both straights.
const POOL = [150, 100];

function scenery(ctx) {
  const { k, T } = pieces(ctx);
  const sand = k.solids(), water = k.solids(), glow = k.solids();
  const gantry = (s) => spanOver(glow, T, s, { post: 0xffffff, beam: 0xffffff, lift: 9.2, bh: 0.45, pw: 0.4, along: 0.55, lower: 0.85, lowerCol: 0xffffff });
  // two light gantries on the strip, both after the pit lane has closed
  gantry(240);
  gantry(400);
  const back = sectionRun(T, 'Dune Kinks');
  if (back) gantry(back.mid);
  standsAlong(ctx, 'Mirage Bowl', { rows: 5, len: 46, every: 64 });
  standsAlong(ctx, 'Lantern Sweep', { rows: 4, len: 40, every: 90 });
  atCorner(k, ctx, 'Casino Chicane', (spot, th) => {
    hall(sand, spot, th, { w: 26, d: 14, h: 16, wall: 0xd8b48a, roof: 0x6a4030, plinth: 0xa87848, band: 0x1a6e8a, sign: 0xf0c36a });
  }, { u: 0.55, r: 14, kind: 'hotel', extra: 20 });
  // the oasis pool: a disc of water, a stone rim, four palms. Claimed so it cannot sit on the road
  const pool = k.claim('pool', POOL[0], POOL[1], 16, 60);
  if (pool) {
    const { x, y, z } = pool;
    water.cyl(x, y + 0.2, z, 13, 13, 0.25, 0x14808c, 28);
    sand.cyl(x, y + 0.35, z, 15.2, 15.2, 0.45, 0xe6d2a8, 28);
    sand.cyl(x, y + 0.55, z, 12.4, 12.4, 0.15, 0x1a90a0, 28);
    for (let a = 0; a < 4; a++) {
      const px = x + Math.cos(a * 1.57 + 0.4) * 18, pz = z + Math.sin(a * 1.57 + 0.4) * 18;
      const palm = k.claim('palm', px, pz, 2.2, 16);
      if (!palm) continue;
      sand.cyl(palm.x, palm.y + 3.2, palm.z, 0.45, 0.55, 6.4, 0x6a4a30, 8);
      sand.ball(palm.x, palm.y + 7.4, palm.z, 2.4, 0x3e7a38, 0.7);
    }
  }
  sand.mesh('oasis');
  if (water.parts.length) water.mesh('oasiswater', ctx.keep(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.08, metalness: 0.45 })), false);
  glowMesh(ctx, glow, 'striplights', new THREE.Color(0xffe0a0).multiplyScalar(3));
}

export default {
  id: 'oasisstrip',
  name: 'Oasis Strip',
  blurb: 'A dune climb into a banked bowl, rolling kinks back, and a lit straight past the oasis.',
  theme: 'desertNight',
  seed: 29,
  points: CP,
  // the bowl is a right-hander; the sweep home is a left
  banking: [
    { a: 7.2, b: 11.4, deg: 15, ramp: 42 },
    { a: 20.2, b: 24.2, deg: 8, ramp: 40 },
  ],
  sections: [
    { name: 'Strip Straight', a: 25.5, b: M + 3.6, kind: 'straight' },
    { name: 'Dune Rise', a: 3.6, b: 6.6, kind: 'climb' },
    { name: 'Mirage Bowl', a: 6.6, b: 10.6 },
    { name: 'Dune Kinks', a: 10.6, b: 15.6, kind: 'flowing' },
    { name: 'Casino Chicane', a: 15.6, b: 19.6 },
    { name: 'Lantern Sweep', a: 19.6, b: 23.6, kind: 'flowing' },
    { name: 'Last Oasis', a: 23.6, b: 25.5 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
  scenery,
};
