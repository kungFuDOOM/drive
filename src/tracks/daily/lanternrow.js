// Daily map `lanternrow`: a night street circuit through a lit old quarter (original). Not a rectangle of
// 90-degree corners: a climbing stair of bends, a market run with one kink, a plaza hairpin and a walled
// alley home. The neon arch the theme places falls in the plaza pocket; the gates and lanterns below are
// set on the named corners.
// control points: [x, y(elevation), z, halfWidth, runoff]
import * as THREE from 'three';
import { pieces, sectionRun, spanOver, standsAlong, atCorner, hall, lampsAlong, glowMesh } from '../../themes/dailySetpieces.js';

const CP = [
  // Lantern Boulevard
  [0, 1, 0, 9.2, 11], [140, 1, 0, 9.2, 11], [275, 1, 0, 9.2, 11],
  // Gate Corner: a square right, walls already close
  [345, 1.6, 8, 7.8, 6.4], [372, 2.8, 55, 7.4, 6], [366, 4.5, 125, 7.4, 6],
  // Lantern Stair: three bends, each a little higher and a little tighter
  [328, 8, 185, 7.2, 6.2], [275, 11.5, 228, 7, 6], [230, 14.5, 180, 6.8, 5.8],
  [198, 17, 235, 6.8, 5.8], [245, 19, 295, 7.2, 6.4], [285, 20, 360, 7.6, 7],
  // Market Run: the long top street, with one kink so it is not a ruler
  [190, 20, 388, 8.2, 8], [80, 19.4, 376, 8, 8], [15, 18.6, 412, 7.6, 7],
  [-55, 18, 378, 7.8, 7.4], [-150, 16.8, 384, 8.2, 8], [-245, 15.2, 372, 8, 8.2], [-310, 14, 348, 7.8, 8],
  // Plaza Hairpin: drops and turns south around the heart of the quarter
  [-345, 12.5, 300, 7.8, 10], [-368, 11, 240, 8.2, 12], [-338, 9.5, 188, 8, 11], [-280, 8.2, 168, 7.8, 10],
  // Teahouse Alley: walled, falling. The last bend stays north of the boulevard
  [-245, 5.8, 115, 7, 5.6], [-300, 3.2, 68, 7, 5.6], [-345, 1.6, 22, 7.8, 7],
  [-300, 1, 0, 9.2, 11], [-190, 1, 0, 9.2, 11], [-95, 1, 0, 9.2, 11],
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
  lampsAlong(built, glow, T, 'Teahouse Alley', { side: -1, every: 24, h: 4.4, post: TIMBER, lamp: 0.6, lampH: 0.85 });
  const alley = sectionRun(T, 'Teahouse Alley');
  if (alley) spanOver(glow, T, alley.mid, { post: 0xffffff, beam: 0xffffff, lift: 6.6, bh: 0.35, pw: 0.28, along: 0.35, lower: 0.7, lowerCol: 0xffffff });
  // a tea house on the outside of the plaza hairpin, and a short stand so the hairpin has a crowd
  atCorner(k, ctx, 'Plaza Hairpin', (spot, th) => {
    hall(built, spot, th, { w: 18, d: 11, h: 8, wall: 0x3a2a28, roof: 0x6a1c18, plinth: 0x241814, band: GOLD, sign: RED });
  }, { u: 0.45, r: 12, kind: 'teahouse', extra: 16 });
  standsAlong(ctx, 'Plaza Hairpin', { rows: 3, len: 28, every: 60 });
  standsAlong(ctx, 'Lantern Stair', { rows: 3, len: 26, every: 64 });
  built.mesh('lanternrow');
  glowMesh(ctx, glow, 'lanterns', new THREE.Color(0xff5530).multiplyScalar(2.8));
}

export default {
  id: 'lanternrow',
  name: 'Lantern Row',
  blurb: 'A climbing stair of bends, a market kink and a plaza hairpin, all of it under the lanterns.',
  theme: 'neonStreet',
  seed: 63,
  points: CP,
  // the stair's middle bend and the plaza hairpin are the two committed turns
  banking: [{ a: 19.2, b: 21.8, deg: 9, ramp: 30 }],
  sections: [
    { name: 'Lantern Boulevard', a: 26.6, b: M + 2.4, kind: 'straight' },
    { name: 'Gate Corner', a: 2.4, b: 5.6 },
    { name: 'Lantern Stair', a: 5.6, b: 11.6, kind: 'climb' },
    { name: 'Market Run', a: 11.6, b: 18.4, kind: 'straight' },
    { name: 'Plaza Hairpin', a: 18.4, b: 22.6 },
    { name: 'Teahouse Alley', a: 22.6, b: 25.8, kind: 'drop' },
    { name: 'Last Lantern', a: 25.8, b: 26.6 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
  scenery,
};
