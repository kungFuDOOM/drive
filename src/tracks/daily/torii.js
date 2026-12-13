// Daily map `torii`: an anticlockwise road course through farm country (original). Suzuka only in the rhythm:
// a fast first corner, climbing S-bends, a pair of tighter bends, a double-apex drop and a banked left
// to finish. The lap leaves the infield open around (55, 135), where the circuit-day wheel stands.
// Two vermillion gates are placed over the road, at the straight and at the top of the esses.
// control points: [x, y(elevation), z, halfWidth, runoff]
import { pieces, sectionRun, spanOver, standsAlong, atCorner, hall } from '../../themes/dailySetpieces.js';

const CP = [
  // Gate Straight. The infield, and the wheel, lie to the left (south)
  [0, 3, 260, 10.2, 16], [130, 3, 260, 10.2, 16], [255, 3, 260, 10.2, 16],
  // First Turn: fast left, the climb starts at once
  [320, 4, 246, 9, 14], [365, 6.5, 198, 8.6, 13], [378, 9, 140, 8.4, 12],
  // S-Bends: right, then left, then a short run up to the top
  [338, 12, 88, 8.2, 12], [388, 15, 40, 8, 11],
  // Degner Pair: tighter, at the top
  [332, 21, -98, 7.7, 10], [268, 20.2, -128, 7.5, 9], [205, 19.2, -100, 8, 11],
  // Back Straight, along the south, starting to fall
  [100, 18, -108, 9.5, 16], [-10, 16.5, -100, 9.6, 16], [-120, 15, -88, 9.4, 16],
  // Spoon: double apex, the road drops away
  [-200, 13, -48, 8.6, 13], [-248, 10, 8, 8.4, 13], [-262, 8, 72, 8.6, 14], [-240, 6.5, 128, 8.8, 14],
  // Long Left continues north off the spoon, then one banked bowl (about 55 m radius) onto the straight.
  // Run-off is trimmed round the bowl to keep the top of the banking from towering
  [-262, 5.2, 170, 8.8, 12], [-274, 4.2, 207, 9.2, 10], [-258, 3.4, 244, 9.4, 10],
  [-215, 3, 260, 10.2, 12], [-155, 3, 260, 10.2, 16], [-75, 3, 260, 10.2, 16],
];
const M = CP.length;

const VERMILION = 0xd23b2c, BLACK = 0x1a120e;

function torii(solids, T, s) {
  spanOver(solids, T, s, { post: VERMILION, beam: BLACK, lower: 1.15, lowerCol: VERMILION, lift: 8.6, bh: 0.85, bh2: 0.55, pw: 0.85, along: 0.7 });
}

function scenery(ctx) {
  const { k, T } = pieces(ctx);
  const wood = k.solids();
  const straight = sectionRun(T, 'Gate Straight');
  // the gate over the straight sits after the pit exit, so the posts are not in the pit lane
  if (straight) torii(wood, T, Math.min(straight.s1 - 20, 210));
  const esses = sectionRun(T, 'S-Bends');
  if (esses) torii(wood, T, esses.s0 + 8);
  // a shrine on the inside of the spoon, white walls and a dark roof, with a small gate of its own in front
  atCorner(k, ctx, 'Spoon', (spot, th) => {
    hall(wood, spot, th, { w: 16, d: 11, h: 6.5, wall: 0xf3efe6, roof: 0x2a2c30, plinth: 0xd9d3c6, band: VERMILION });
    wood.box(spot.x, spot.y + 10.2, spot.z, 1.1, 5, 1.1, VERMILION, th);
  }, { u: 0.62, side: 1, r: 12, kind: 'shrine', extra: 18 });
  standsAlong(ctx, 'Spoon', { rows: 4, len: 40, every: 80 });
  standsAlong(ctx, 'S-Bends', { rows: 3, len: 32, every: 70 });
  wood.mesh('torii');
}

export default {
  id: 'torii',
  name: 'Torii Ring',
  blurb: 'Climbing S-bends under a vermillion gate, a double-apex Spoon and a banked left to the flag.',
  theme: 'circuitDay',
  seed: 47,
  points: CP,
  // the long left on the west side. Negative lowers the inside (left) edge
  banking: [
    { a: 2.6, b: 5.4, deg: -8, ramp: 36 },
    { a: 18, b: 21.3, deg: -18, ramp: 44 },
  ],
  sections: [
    { name: 'Gate Straight', a: 20.8, b: M + 2.4, kind: 'straight' },
    { name: 'First Turn', a: 2.4, b: 5.6 },
    { name: 'S-Bends', a: 5.6, b: 7.6, kind: 'climb' },
    { name: 'Degner Pair', a: 7.6, b: 10.6 },
    { name: 'Back Straight', a: 10.6, b: 13.6, kind: 'straight' },
    { name: 'Spoon', a: 13.6, b: 17.6, kind: 'drop' },
    { name: 'Long Left', a: 17.6, b: 20.8, kind: 'flowing' },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
  scenery,
};
