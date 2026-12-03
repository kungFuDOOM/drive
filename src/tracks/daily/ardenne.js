// Daily map `ardenne`: a fast forest road through a deep valley (original). Spa only in the rhythm:
// a hairpin, a plunge into a compression, the banked climb out, a ridge, a chicane, a double-apex drop
// and a fast sweeper home. The fire-watch tower the forest theme places sits in the valley this loop leaves open.
// control points: [x, y(elevation), z, halfWidth, runoff]
import { pieces, spanOver, standsAlong, atCorner, hall, sectionRun } from '../../themes/dailySetpieces.js';

const CP = [
  // Valley Straight, on the floor
  [0, 6, 0, 10.5, 17], [130, 6, 0, 10.5, 17], [255, 6, 0, 10.5, 17],
  // Source: a tight right that opens onto the downhill
  [320, 6, 10, 9, 14], [368, 6, 52, 8.4, 13], [388, 5.6, 112, 8.4, 13], [368, 5.2, 168, 8.6, 14],
  // Cascade: the road keeps turning while the floor drops out, so the climb does not fold back on the way in
  [330, 3.2, 208, 8.2, 14], [292, 1.2, 246, 8, 15], [325, 7, 298, 8.4, 14],
  // Raidillon: banked right-hand climb onto the ridge
  [345, 15, 358, 8.6, 14], [335, 23, 422, 8.8, 14], [318, 30, 482, 9, 15], [308, 34, 538, 9.4, 16],
  // Ridge Straight — kept short so the lap stays under the length cap
  [312, 35, 575, 10.2, 18],
  // Combes: one short, wide chicane. The two legs stay more than 50 m apart
  [370, 33, 610, 8.2, 13], [300, 30, 655, 7.8, 11], [230, 27, 610, 8.4, 13],
  // Pouhon: two right-hand apexes on the way down, open run-off
  [175, 23, 575, 8.8, 15], [130, 18, 520, 9, 16], [100, 14, 455, 8.6, 14], [78, 11, 395, 9, 16], [110, 9, 340, 8.8, 15],
  // Stavelot, then Blanchimont — the fast left, widest run-off on the lap
  [70, 8.2, 290, 8.8, 15], [-15, 7.6, 268, 9, 16], [-110, 7.2, 262, 9.4, 17],
  [-195, 6.8, 240, 9.4, 18], [-265, 6.5, 190, 9.2, 17],
  // Bus Stop, then a straight long enough that the pit entry is not still in the corner
  [-310, 6.2, 130, 8.2, 12], [-275, 6, 78, 7.8, 10], [-325, 6, 40, 8, 11],
  [-290, 6, 0, 10.2, 16], [-180, 6, 0, 10.5, 17], [-90, 6, 0, 10.5, 17],
];
const M = CP.length;

function scenery(ctx) {
  const { k, T } = pieces(ctx);
  const wood = k.solids();
  // the compression reads as a bridge: timber truss over the dip, stone feet outside the walls
  const dip = sectionRun(T, 'Cascade');
  if (dip) spanOver(wood, T, dip.s0 + (dip.s1 - dip.s0) * 0.62, { post: 0x4a3828, beam: 0x6a5038, lift: 6.4, bh: 0.55, lower: 0.85, lowerCol: 0x3e2e22, pw: 0.85, along: 1.6 });
  // a hunting lodge on the outside of the climb, and the classic stands looking up Raidillon
  atCorner(k, ctx, 'Raidillon', (spot, th) => {
    hall(wood, spot, th, { w: 20, d: 12, h: 7, wall: 0x6b4228, roof: 0x243628, plinth: 0x3a2c22, band: 0xc8b48a });
    wood.box(spot.x, spot.y + 11.5, spot.z, 1.4, 6, 1.4, 0x3a2c22, th);
  }, { u: 0.55, r: 12, kind: 'lodge', extra: 20 });
  standsAlong(ctx, 'Raidillon', { rows: 5, len: 48, every: 70 });
  standsAlong(ctx, 'Pouhon', { rows: 4, len: 40, every: 90 });
  // a marshal's footbridge at the ridge, so the straight has a gate of its own
  const ridge = sectionRun(T, 'Ridge Straight');
  if (ridge) spanOver(wood, T, ridge.mid, { post: 0x3e2e22, beam: 0x6a5038, lift: 7.2, bh: 0.5, pw: 0.6 });
  wood.mesh('ardenne');
}

export default {
  id: 'ardenne',
  name: 'Ardenne Ridge',
  blurb: 'A valley plunge, the banked Raidillon climb, a ridge straight and the double-apex Pouhon.',
  theme: 'forest',
  seed: 91,
  points: CP,
  // both signature bends are right-handers: the right side stays low and the high line is the reward
  banking: [
    { a: 9.8, b: 12.6, deg: 13, ramp: 45 },
    { a: 17.8, b: 21.4, deg: 11, ramp: 48 },
  ],
  sections: [
    { name: 'Valley Straight', a: 30.6, b: M + 2.4, kind: 'straight' },
    { name: 'Source Hairpin', a: 2.4, b: 6.6 },
    { name: 'Cascade', a: 6.6, b: 9.6, kind: 'drop' },
    { name: 'Raidillon', a: 9.6, b: 13.6, kind: 'climb' },
    { name: 'Ridge Straight', a: 13.6, b: 14.6, kind: 'straight' },
    { name: 'Combes Chicane', a: 14.6, b: 17.6 },
    { name: 'Pouhon', a: 17.6, b: 22.6, kind: 'flowing' },
    { name: 'Stavelot', a: 22.6, b: 25.6 },
    { name: 'Blanchimont', a: 25.6, b: 27.6, kind: 'flowing' },
    { name: 'Bus Stop', a: 27.6, b: 30.6 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
  scenery,
};
