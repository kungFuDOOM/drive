// Daily map `ardenne`: a fast forest road through a deep valley (original). Each sector borrows its rhythm from a different real circuit.
// Sector 1 is Interlagos: the long start straight, a braked right-left esses downhill (the Senna S), one long soft-banked right
// sweep (Curva do Sol), the Reta Oposta, a left (Descida do Lago) and a slow right hairpin (Ferradura). Nothing in it is entered
// flat out with a tight corner right behind: every heavy braking zone has a straight in front of it.
// Sector 2 is Silverstone: out of the hairpin the road climbs through flowing esses (Maggotts and Becketts), a Hangar-style
// straight and a medium right (Stowe) braked from the straight, then an open sweeping descent down the valley to Stavelot.
// Sector 3 is Spa, unchanged: Stavelot, the fast Blanchimont left and the Bus Stop. The fire-watch tower the forest theme
// places sits in the valley this loop leaves open.
// control points: [x, y(elevation), z, halfWidth, runoff]
import { pieces, spanOver, standsAlong, atCorner, hall, sectionRun } from '../../themes/dailySetpieces.js';

const CP = [
  // Valley Straight, on the floor
  [0, 6, 0, 10.5, 17], [130, 6, 0, 10.5, 17], [255, 6, 0, 10.5, 17],
  // Sectors 1 and 2: dense points sampled from a route of straights and constant-radius arcs (the last one is Pouhon's
  // old exit point), so reshape from the radii and lengths rather than nudging single points
  [292.8, 5.7, 0, 9.2, 16], [302.1, 5.6, 0.9, 8.6, 14], [311.1, 5.5, 3.4, 8.6, 14],
  [319.5, 5.4, 7.6, 8.6, 14], [326.9, 5.2, 13.3, 8.6, 14], [333.1, 5.1, 20.3, 8.6, 14],
  [338, 5.1, 28.3, 8.6, 14], [344.6, 5, 39.1, 8.6, 14], [353.3, 5, 48.4, 8.6, 14],
  [363.6, 4.9, 55.8, 8.6, 14], [375.1, 4.7, 61, 8.6, 14], [400.6, 4.2, 69.6, 9.2, 16],
  [431.6, 3.5, 83.7, 9.2, 16], [459.2, 2.9, 103.8, 9.2, 16], [482.2, 2.8, 129, 9.2, 16],
  [499.8, 2.9, 158.2, 9.2, 16], [511.1, 3.1, 190.4, 9.2, 16], [529.9, 3.4, 268.2, 9.2, 16],
  [534.8, 3.5, 282.9, 9.2, 16], [542, 3.7, 296.6, 9.2, 16], [551.5, 3.9, 308.8, 9.2, 16],
  [562.8, 4.2, 319.4, 9.2, 16], [603.9, 5.4, 351.6, 9.2, 16], [611.3, 5.6, 358.7, 8.6, 14],
  [617.2, 5.8, 367.1, 8.6, 14], [621.2, 5.9, 376.5, 8.6, 14], [623.2, 6, 386.5, 8.6, 14],
  [623.3, 6, 396.8, 8.6, 14], [621.2, 6.1, 406.8, 8.6, 14], [617.3, 6.4, 416.2, 8.6, 14],
  [611.5, 6.9, 424.7, 8.6, 14], [604.1, 7.4, 431.8, 8.6, 14], [563.7, 9.9, 463.7, 9.2, 16],
  [554.3, 10.1, 472.2, 9.2, 16], [546.2, 10.9, 481.8, 9.2, 16], [532.9, 13.3, 496.6, 9.2, 16],
  [517, 15.8, 508.6, 9.2, 16], [499.2, 17, 517.3, 9.2, 16], [484.6, 17.1, 524.3, 9.2, 16],
  [471.3, 17.3, 533.6, 9.2, 16], [430, 18.8, 567.9, 9.2, 16], [388.7, 20.8, 602.2, 9.2, 16],
  [377.4, 21.3, 609.8, 8.6, 14], [364.8, 21.7, 615, 8.6, 14], [351.4, 22, 617.7, 8.6, 14],
  [337.7, 22.3, 617.7, 8.6, 14], [324.4, 22.4, 615, 8.6, 14], [311.8, 22.5, 609.7, 8.6, 14],
  [271.6, 21.8, 587.9, 9.2, 16], [247.8, 20.7, 572.3, 9.2, 16], [226.9, 19.4, 552.8, 9.2, 16],
  [209.7, 17.8, 530.2, 9.2, 16], [196.4, 16.1, 504.9, 9.2, 16], [175, 13.1, 454.1, 9.2, 16],
  [153.6, 11, 403.2, 9.2, 16], [142.4, 10.6, 381.3, 9.2, 16], [127.9, 10.2, 361.2, 9.2, 16],
  [110, 9, 340, 8.8, 15],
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
  // the sweep runs through the lowest point of the lap, so it reads as a bridge: timber truss over the dip, stone feet outside the walls
  const dip = sectionRun(T, 'Sol Sweep');
  if (dip) spanOver(wood, T, dip.s0 + (dip.s1 - dip.s0) * 0.3, { post: 0x4a3828, beam: 0x6a5038, lift: 6.4, bh: 0.55, lower: 0.85, lowerCol: 0x3e2e22, pw: 0.85, along: 1.6 });
  // a hunting lodge on the outside of the hairpin, and the stands looking down the esses and across Stowe
  atCorner(k, ctx, 'Ferradura', (spot, th) => {
    hall(wood, spot, th, { w: 20, d: 12, h: 7, wall: 0x6b4228, roof: 0x243628, plinth: 0x3a2c22, band: 0xc8b48a });
    wood.box(spot.x, spot.y + 11.5, spot.z, 1.4, 6, 1.4, 0x3a2c22, th);
  }, { u: 0.55, r: 12, kind: 'lodge', extra: 20 });
  standsAlong(ctx, 'Senna Esses', { rows: 5, len: 48, every: 70 });
  standsAlong(ctx, 'Stowe', { rows: 4, len: 40, every: 90 });
  // a marshal's footbridge over the Hangar straight, so the straight has a gate of its own
  const ridge = sectionRun(T, 'Hangar Straight');
  if (ridge) spanOver(wood, T, ridge.mid, { post: 0x3e2e22, beam: 0x6a5038, lift: 7.2, bh: 0.5, pw: 0.6 });
  wood.mesh('ardenne');
}

export default {
  id: 'ardenne',
  name: 'Ardenne Ridge',
  blurb: 'Braked esses, a banked sweep, a hairpin, a fast climb through the forest and a sweeping run down the valley.',
  theme: 'forest',
  seed: 91,
  points: CP,
  // one soft bank on the long right sweep in sector 1: it is mid-sector, with a straight and a braking zone after it
  banking: [
    { a: 15.4, b: 19.6, deg: 7, ramp: 40 },
  ],
  sections: [
    { name: 'Valley Straight', a: 68.6, b: M + 3, kind: 'straight' },
    { name: 'Senna Esses', a: 3, b: 15 },
    { name: 'Sol Sweep', a: 15, b: 20, kind: 'flowing' },
    { name: 'Reta Oposta', a: 20, b: 22, kind: 'straight' },
    { name: 'Descida do Lago', a: 22, b: 26 },
    { name: 'Ferradura', a: 26, b: 35.5 },
    { name: 'Maggotts', a: 35.5, b: 43, kind: 'flowing' },
    { name: 'Hangar Straight', a: 43, b: 45, kind: 'straight' },
    { name: 'Stowe', a: 45, b: 51.5 },
    { name: 'Pouhon', a: 51.5, b: 60.6, kind: 'flowing' },
    { name: 'Stavelot', a: 60.6, b: 63.6 },
    { name: 'Blanchimont', a: 63.6, b: 65.6, kind: 'flowing' },
    { name: 'Bus Stop', a: 65.6, b: 68.6 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
  scenery,
};
