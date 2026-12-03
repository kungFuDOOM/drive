// Daily map `tidewall`: a harbour street circuit on a walled quay (original). Monaco only in the rhythm:
// a climb off the water, a terrace chicane, a headland hairpin and a stone-walled tunnel down to a snap
// hairpin. The coastal lighthouse keeps its fixed headland at (495, 360), just off the Harbour Wall.
// control points: [x, y(elevation), z, halfWidth, runoff]
import * as THREE from 'three';
import { pieces, sectionRun, spanOver, standsAlong, atCorner, hall, lampsAlong, glowMesh } from '../../themes/dailySetpieces.js';

const CP = [
  // Quay Straight — wide enough for the pit lane and the main grandstand, just above the water
  [0, 2, 0, 10, 16], [125, 2, 0, 10, 16], [250, 2, 0, 10, 16],
  // Quay Corner: right, and the walls come in
  [312, 2, 8, 8.6, 10], [352, 2.4, 52, 8, 7], [374, 3.4, 118, 7.5, 5.6],
  // Harbour Wall: the climb beside the lighthouse. Stone-close. Sea and the light are to the left
  [386, 8, 195, 7.4, 5], [392, 14, 275, 7.4, 4.8], [380, 20, 350, 7.6, 5.4], [352, 25, 412, 8, 8],
  // Beau Rivage: the corner steepens and turns inland onto the terrace
  [300, 30, 458, 8.2, 12], [230, 33.5, 486, 8.4, 13], [155, 35, 496, 8.4, 12],
  // Casino Square: right, left, right, still on the terrace
  [95, 35, 462, 7.5, 8], [58, 34.5, 418, 7.2, 7], [22, 34.5, 468, 7.2, 7],
  [-22, 34, 422, 7.3, 7.4], [-62, 33.5, 470, 7.5, 8], [-112, 32.5, 438, 8, 10],
  // Fairmont Hairpin: long right around the headland garden
  [-162, 31.5, 478, 8.4, 13], [-208, 30, 458, 8.6, 14], [-220, 27.5, 400, 8.4, 13],
  [-196, 24, 350, 8.2, 12], [-168, 19, 308, 8, 11],
  // Mirabeau: off the terrace, staying east of the hairpin
  [-165, 14, 255, 7.8, 9], [-180, 10, 200, 7.6, 8],
  // Tunnel Sweep: descending left, stone-close. It drifts west but never doubles back.
  [-176, 8, 195, 7.2, 4.2], [-210, 6, 145, 7.2, 3.8], [-245, 4.6, 100, 7.2, 3.8],
  // Rascasse: a single right onto the straight. x only turns around once, at the apex
  [-268, 3.2, 58, 8, 9], [-292, 2.4, 24, 8.6, 12], [-270, 2, 0, 10, 16],
  [-170, 2, 0, 10, 16], [-85, 2, 0, 10, 16],
];
const M = CP.length;

function portal(solids, T, name, u) {
  const run = sectionRun(T, name);
  if (!run) return;
  spanOver(solids, T, run.s0 + (run.s1 - run.s0) * u, {
    post: 0x6e695f, beam: 0x4e4a42, lift: 7.4, bh: 1.2, lower: 1.15, lowerCol: 0x3c3a36, pw: 1.15, along: 2.6,
  });
}

function scenery(ctx) {
  const { k, T } = pieces(ctx);
  const stone = k.solids(), glow = k.solids();
  portal(stone, T, 'Tunnel Sweep', 0.05);
  portal(stone, T, 'Tunnel Sweep', 0.93);
  const crane = (spot, th, mast, boom) => {
    stone.box(spot.x, spot.y + 1.1, spot.z, 5.2, 2.2, 5.2, 0x4a4038, th);
    stone.box(spot.x, spot.y + mast / 2 + 1, spot.z, 1.15, mast, 1.15, 0xc24b28, th);
    stone.box(spot.x, spot.y + mast + 1.3, spot.z, 0.95, 0.65, boom, 0xd4652e, th);
  };
  atCorner(k, ctx, 'Harbour Wall', (spot, th) => crane(spot, th, 18, 22), { u: 0.32, side: -1, r: 8, kind: 'crane', extra: 14 });
  atCorner(k, ctx, 'Harbour Wall', (spot, th) => crane(spot, th, 14, 18), { u: 0.7, side: -1, r: 7, kind: 'crane', extra: 12 });
  lampsAlong(stone, glow, T, 'Harbour Wall', { side: 1, every: 34, h: 4.6, post: 0x3a4654, lamp: 0.55, lampH: 0.7 });
  lampsAlong(stone, glow, T, 'Casino Square', { side: -1, every: 28, h: 4.2, post: 0x3a4654, lamp: 0.5, lampH: 0.65 });
  atCorner(k, ctx, 'Casino Square', (spot, th) => {
    hall(stone, spot, th, { w: 30, d: 16, h: 15, wall: 0xf4efe4, roof: 0xc25038, plinth: 0xd9c8a4, band: 0x1a6eae, sign: 0xf2c14a });
  }, { u: 0.42, r: 16, kind: 'casino', extra: 22 });
  standsAlong(ctx, 'Fairmont Hairpin', { rows: 5, len: 44, every: 72 });
  standsAlong(ctx, 'Beau Rivage', { rows: 4, len: 40, every: 84 });
  stone.mesh('tidewall');
  glowMesh(ctx, glow, 'quaylamps', new THREE.Color(0xffe2a8).multiplyScalar(2.4));
}

export default {
  id: 'tidewall',
  name: 'Tidewall Quay',
  blurb: 'Harbour walls, the Beau Rivage climb, a terrace chicane and a stone tunnel down to Rascasse.',
  theme: 'coastal',
  seed: 83,
  points: CP,
  // Beau Rivage and Fairmont are right-handers; the tunnel is a gentle left (negative lowers the left side)
  banking: [
    { a: 9.2, b: 12.8, deg: 12, ramp: 48 },
    { a: 18.6, b: 22.2, deg: 10, ramp: 42 },
    { a: 29.2, b: 31.6, deg: 8, ramp: 30 },
  ],
  sections: [
    { name: 'Quay Straight', a: 31.2, b: M + 2.4, kind: 'straight' },
    { name: 'Quay Corner', a: 2.4, b: 5.5 },
    { name: 'Harbour Wall', a: 5.5, b: 9.4, kind: 'climb' },
    { name: 'Beau Rivage', a: 9.4, b: 12.5, kind: 'climb' },
    { name: 'Casino Square', a: 12.5, b: 18.5 },
    { name: 'Fairmont Hairpin', a: 18.5, b: 23.4 },
    { name: 'Mirabeau', a: 23.4, b: 25.6, kind: 'drop' },
    { name: 'Tunnel Sweep', a: 25.6, b: 28.6, kind: 'drop' },
    { name: 'Rascasse', a: 28.6, b: 31.2 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
  scenery,
};
