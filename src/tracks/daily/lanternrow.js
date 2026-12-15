// Daily map `lanternrow`: a night street circuit through a lit old quarter (original), laid out for flow. The long
// boulevard runs into a square right, then the quarter links up: flat-out esses climbing the east side (Silverstone's
// Maggotts-Becketts), a hard right and an S (Suzuka), fast sweepers and a Savelli-style pair across the top street
// (Mugello) into a banked hairpin (Long Beach), a tight S and fast kinks down the alley (Road America) and a wide
// right (Silverstone's Club) back onto the boulevard. The neon arch the theme places falls in the plaza pocket; the
// gates and lanterns below are set on the named corners.
// control points: [x, y(elevation), z, halfWidth, runoff]
import * as THREE from 'three';
import { pieces, sectionRun, spanOver, standsAlong, atCorner, hall, lampsAlong, glowMesh } from '../../themes/dailySetpieces.js';

const CP = [
  [0, 1, 0, 9.2, 11],
  [31.2, 1, 0, 9.2, 11],
  [62.4, 1, 0, 9.2, 11],
  [93.6, 1, 0, 9.2, 11],
  [124.8, 1, 0, 9.2, 11],
  [156, 1, 0, 9.2, 11],
  [187.2, 1, 0, 9.2, 11],
  [218.4, 1, 0, 9.2, 11],
  [249.6, 1, 0, 9.2, 11],
  // Gate Corner: the square right off the boulevard
  [280.6, 1.01, 0.1, 9.2, 11],
  [307.7, 1.44, 12.8, 9, 10.4],
  [314.7, 2.29, 41.8, 8.6, 9.3],
  [309.3, 3.21, 72.5, 8.2, 8.1],
  [303.9, 3.87, 103.4, 7.9, 7.2],
  // Chapel Run: flat-out esses up the east side, each exit setting up the next (Maggotts-Becketts)
  [298.5, 4.03, 134.3, 7.8, 7],
  [295.6, 4.39, 165.3, 7.8, 7],
  [299.1, 5.09, 196.5, 7.8, 6.9],
  [307.1, 6.08, 226.7, 7.7, 6.9],
  [310.2, 7.3, 257.6, 7.7, 6.8],
  [305.4, 8.68, 288.4, 7.6, 6.8],
  [296.6, 10.17, 318.3, 7.6, 6.7],
  [293.1, 11.72, 349.3, 7.5, 6.6],
  [296.2, 13.25, 380.4, 7.4, 6.5],
  [299, 14.72, 411.5, 7.4, 6.4],
  [296.7, 16.06, 442.6, 7.3, 6.4],
  [291.5, 17.22, 473.4, 7.3, 6.3],
  [286.1, 18.14, 504.2, 7.2, 6.2],
  [280.6, 18.75, 535.1, 7.2, 6.2],
  [275.2, 19, 565.9, 7.2, 6.2],
  // Lantern Stair: a hard right, then a linked left-right S (Suzuka)
  [260.7, 19.03, 592.3, 7.3, 6.3],
  [230.3, 19.13, 594.5, 7.5, 6.7],
  [199.9, 19.27, 599.2, 7.7, 7.2],
  [169.3, 19.39, 597.1, 8, 7.6],
  [139.3, 19.48, 588.4, 8.2, 7.9],
  // Market Run: fast sweepers across the top street, then a Savelli-style pair into the hairpin (Mugello)
  [109.4, 19.49, 579.6, 8.2, 8],
  [79.8, 19.4, 569.6, 8.2, 8],
  [51.6, 19.21, 555.8, 8.2, 8.1],
  [25.6, 18.94, 538.4, 8.2, 8.1],
  [2, 18.59, 517.9, 8.2, 8.2],
  [-20.2, 18.18, 496.4, 8.1, 8.4],
  [-42.8, 17.71, 475, 8.1, 8.5],
  [-67.3, 17.2, 455.6, 8.1, 8.6],
  [-93.9, 16.66, 439.3, 8, 8.8],
  [-122.3, 16.11, 426.3, 8, 8.9],
  [-151.9, 15.55, 416.6, 8, 9.1],
  [-182.1, 14.99, 408.9, 8, 9.2],
  [-212.3, 14.44, 401.2, 7.9, 9.3],
  [-242.5, 13.93, 393.5, 7.9, 9.5],
  [-271.4, 13.45, 381.9, 7.9, 9.6],
  [-294.8, 13.02, 361.2, 7.9, 9.7],
  [-316.1, 12.65, 338.4, 7.8, 9.8],
  [-343.6, 12.35, 323.4, 7.8, 9.9],
  [-373.7, 12.14, 315.2, 7.8, 10],
  [-404, 12.02, 307.5, 7.8, 10],
  // Plaza Hairpin: the banked hairpin (Long Beach)
  [-433.5, 11.64, 298.7, 7.7, 9.5],
  [-447.9, 9.39, 272.6, 7.1, 6.2],
  // Teahouse Alley: a tight S, then a fast kink pair, falling (Road America)
  [-434.9, 8.87, 245.2, 7, 5.6],
  [-426.1, 8.17, 215.9, 7.1, 5.9],
  [-428.4, 7.02, 185.2, 7.3, 6.2],
  [-411.8, 5.63, 158.8, 7.5, 6.7],
  [-396.5, 4.2, 131.5, 7.6, 7.2],
  [-385.3, 2.92, 102.3, 7.8, 7.6],
  [-372, 1.99, 73.8, 7.9, 7.9],
  [-355.4, 1.6, 48.1, 8, 8],
  // Last Lantern: a wide fast right back onto the boulevard (Silverstone Club)
  [-336.5, 1.41, 23.8, 8.4, 9],
  [-310.8, 1.08, 6.6, 9, 10.6],
  [-280.4, 1, 0.3, 9.2, 11],
  [-249.3, 1, 0, 9.2, 11],
  [-218.1, 1, 0, 9.2, 11],
  [-186.9, 1, 0, 9.2, 11],
  [-155.8, 1, 0, 9.2, 11],
  [-124.6, 1, 0, 9.2, 11],
  [-93.5, 1, 0, 9.2, 11],
  [-62.3, 1, 0, 9.2, 11],
  [-31.2, 1, 0, 9.2, 11],
];
const M = CP.length;

const RED = 0xd23a32, GOLD = 0xe6b14a, TIMBER = 0x2a2118;

function scenery(ctx) {
  const { k, T } = pieces(ctx);
  const built = k.solids(), glow = k.solids();
  const gate = (name, u) => {
    const run = sectionRun(T, name);
    if (!run) return;
    spanOver(built, T, run.s0 + (run.s1 - run.s0) * u, {
      post: RED, beam: GOLD, lower: 1.2, lowerCol: RED, lift: 8.2, bh: 0.7, pw: 0.8, along: 0.7,
    });
  };
  gate('Gate Corner', 0.7);
  gate('Plaza Hairpin', 0.15);
  // lantern poles down the boulevard and the market, and a string of lamps over the alley
  lampsAlong(built, glow, T, 'Lantern Boulevard', { side: -1, every: 32, h: 5.2, post: TIMBER, lamp: 0.7, lampH: 0.95 });
  lampsAlong(built, glow, T, 'Market Run', { side: 1, every: 30, h: 5, post: TIMBER, lamp: 0.7, lampH: 0.95 });
  lampsAlong(built, glow, T, 'Chapel Run', { side: 1, every: 34, h: 5, post: TIMBER, lamp: 0.7, lampH: 0.95 });
  lampsAlong(built, glow, T, 'Teahouse Alley', { side: -1, every: 24, h: 4.4, post: TIMBER, lamp: 0.6, lampH: 0.85 });
  const alley = sectionRun(T, 'Teahouse Alley');
  if (alley) spanOver(glow, T, alley.mid, { post: 0xffffff, beam: 0xffffff, lift: 6.6, bh: 0.35, pw: 0.28, along: 0.35, lower: 0.7, lowerCol: 0xffffff });
  // a tea house on the outside of the plaza hairpin, and a short stand so the hairpin has a crowd
  atCorner(k, ctx, 'Plaza Hairpin', (spot, th) => {
    hall(built, spot, th, { w: 18, d: 11, h: 8, wall: 0x3a2a28, roof: 0x6a1c18, plinth: 0x241814, band: GOLD, sign: RED });
  }, { u: 0.45, r: 12, kind: 'teahouse', extra: 16 });
  standsAlong(ctx, 'Plaza Hairpin', { rows: 3, len: 28, every: 60 });
  standsAlong(ctx, 'Lantern Stair', { rows: 3, len: 26, every: 64 });
  standsAlong(ctx, 'Gate Corner', { rows: 3, len: 26, every: 70 });
  built.mesh('lanternrow');
  glowMesh(ctx, glow, 'lanterns', new THREE.Color(0xff5530).multiplyScalar(2.8));
}

export default {
  id: 'lanternrow',
  name: 'Lantern Row',
  blurb: 'A long boulevard, flat-out esses up the east side, a tight S and a banked hairpin, all of it under the lanterns.',
  theme: 'neonStreet',
  seed: 63,
  points: CP,
  // the plaza hairpin is the one banked turn
  banking: [{ a: 53.2, b: 55.8, deg: 9, ramp: 30 }],
  sections: [
    { name: 'Gate Corner', a: 8.8, b: 13.6 },
    { name: 'Chapel Run', a: 13.6, b: 28.1, kind: 'climb' },
    { name: 'Lantern Stair', a: 28.1, b: 33.7 },
    { name: 'Market Run', a: 33.7, b: 53.6 },
    { name: 'Plaza Hairpin', a: 53.6, b: 55.4 },
    { name: 'Teahouse Alley', a: 55.4, b: 63.1, kind: 'drop' },
    { name: 'Last Lantern', a: 63.1, b: 65.6 },
    { name: 'Lantern Boulevard', a: 65.6, b: 83.8, kind: 'straight' },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
  scenery,
};
