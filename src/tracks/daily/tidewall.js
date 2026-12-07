// Daily map `tidewall`: a harbour street circuit on a walled quay (original). Monaco only in the rhythm:
// a climb off the water, a run of terrace esses, a headland hairpin and a stone-walled tunnel down to a snap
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
  [386, 8, 195, 7.4, 5], [392, 14, 275, 7.4, 4.8], [380, 20, 350, 7.6, 5.4],
  [352, 25, 412, 8, 8],
  // Beau Rivage and Casino Square: dense points sampled from one smooth curvature profile with linear transitions, so reshape
  // from a profile rather than nudging single points.
  // Lead-in loosely after COTA turn one: one long braking zone over the top of the climb into a right that tightens gently.
  // Casino esses loosely after Silverstone's Maggotts-Becketts-Chapel: each apex sets up the next, no stop in between.
  [300, 30, 458, 8.2, 12],
  [293.13, 30.13, 462.09, 8.21, 12], [286.54, 30.29, 465.68, 8.21, 12], [279.83, 30.47, 469.02, 8.22, 12], [272.99, 30.69, 472.11, 8.23, 12],
  [265.61, 30.92, 475.11, 8.25, 12], [258.59, 31.17, 477.65, 8.26, 12], [251.48, 31.43, 479.93, 8.27, 12], [243.8, 31.7, 482.06, 8.28, 12],
  [236.53, 31.97, 483.79, 8.3, 12], [229.21, 32.25, 485.24, 8.31, 12], [221.83, 32.52, 486.41, 8.33, 12], [213.9, 32.78, 487.36, 8.34, 12],
  [206.42, 33.03, 487.89, 8.35, 12], [198.92, 33.27, 487.96, 8.36, 12], [191.44, 33.48, 487.45, 8.37, 12], [183.55, 33.68, 486.15, 8.38, 12],
  [176.34, 33.84, 484.11, 8.39, 12], [169.43, 33.98, 481.2, 8.4, 12], [163.01, 34.03, 477.34, 8.36, 11.87], [157.45, 34.08, 472.33, 8.31, 11.66],
  [153.12, 34.14, 465.64, 8.24, 11.4], [151.23, 34.21, 458.47, 8.16, 11.12], [150.98, 34.29, 451.06, 8.08, 10.8], [151.06, 34.37, 443.15, 7.99, 10.46],
  [150.07, 34.46, 435.82, 7.9, 10.11], [146.72, 34.54, 428.73, 7.8, 9.74], [141.52, 34.63, 423.52, 7.71, 9.38], [134.43, 34.71, 420.15, 7.62, 9.01],
  [127.11, 34.79, 419.41, 7.53, 8.66], [119.87, 34.86, 421.07, 7.46, 8.33], [112.57, 34.92, 424.34, 7.39, 8.02], [105.77, 34.97, 427.5, 7.33, 7.74],
  [98.64, 35, 429.73, 7.3, 7.49], [91.22, 34.98, 429.98, 7.3, 7.29], [83.59, 34.96, 427.92, 7.3, 7.2], [77.3, 34.93, 423.98, 7.3, 7.2],
  [72.38, 34.91, 418.43, 7.3, 7.2], [69.09, 34.88, 411.24, 7.3, 7.2], [68.1, 34.85, 403.86, 7.3, 7.2], [68.6, 34.82, 396.38, 7.3, 7.2],
  [69.44, 34.78, 388.43, 7.3, 7.2], [69.65, 34.75, 380.94, 7.3, 7.2], [68.34, 34.71, 373.6, 7.3, 7.2], [65.41, 34.67, 366.75, 7.3, 7.2],
  [60.66, 34.64, 360.39, 7.3, 7.2], [54.93, 34.6, 355.63, 7.3, 7.2], [48.26, 34.56, 352.3, 7.3, 7.2], [40.52, 34.52, 350.51, 7.3, 7.2],
  [33.07, 34.49, 350.58, 7.3, 7.2], [25.83, 34.45, 352.33, 7.3, 7.2], [19.18, 34.41, 355.69, 7.3, 7.2], [13.11, 34.38, 360.84, 7.3, 7.2],
  [8.34, 34.35, 366.62, 7.3, 7.2], [3.78, 34.32, 372.57, 7.3, 7.2], [-1.26, 34.29, 378.11, 7.3, 7.2], [-7.96, 34.26, 382.27, 7.3, 7.2],
  [-15.15, 34.24, 383.94, 7.3, 7.2], [-22.98, 34.22, 383.15, 7.3, 7.2], [-29.7, 34.2, 380.09, 7.3, 7.2], [-35.12, 34.16, 375.08, 7.3, 7.2],
  [-38.99, 34.11, 368.14, 7.3, 7.2], [-41.49, 34.05, 361.07, 7.3, 7.2], [-43.97, 33.98, 353.99, 7.3, 7.2], [-47.44, 33.91, 347.37, 7.3, 7.2],
  [-52.95, 33.83, 341.64, 7.3, 7.2], [-59.47, 33.75, 338.02, 7.3, 7.2], [-66.75, 33.66, 336.4, 7.3, 7.2], [-74.19, 33.57, 336.91, 7.3, 7.2],
  [-81.62, 33.48, 339.75, 7.3, 7.2], [-87.5, 33.38, 344.34, 7.3, 7.2], [-91.84, 33.28, 350.41, 7.3, 7.2], [-94.77, 33.17, 357.31, 7.3, 7.2],
  [-97.44, 33.07, 364.82, 7.3, 7.2], [-99.94, 32.96, 371.85, 7.3, 7.2], [-102.43, 32.86, 378.88, 7.3, 7.2], [-105.09, 32.75, 386.38, 7.3, 7.2],
  [-107.59, 32.65, 393.41, 7.3, 7.2], [-110.09, 32.54, 400.44, 7.3, 7.2], [-112.58, 32.44, 407.47, 7.3, 7.4], [-115.25, 32.34, 414.97, 7.3, 7.74],
  [-117.74, 32.24, 422, 7.36, 8.17], [-120.24, 32.14, 429.03, 7.44, 8.65], [-122.9, 32.05, 436.53, 7.54, 9.18], [-125.4, 31.96, 443.57, 7.66, 9.74],
  [-128.06, 31.88, 450.58, 7.78, 10.31], [-131.68, 31.8, 457.61, 7.91, 10.87], [-136.08, 31.73, 463.47, 8.03, 11.41], [-141.75, 31.66, 468.85, 8.15, 11.91],
  [-147.93, 31.6, 472.99, 8.25, 12.35], [-154.76, 31.55, 476.07, 8.34, 12.72],
  // Fairmont Hairpin: long right around the headland garden
  [-162, 31.5, 478, 8.4, 13], [-208, 30.09, 458, 8.6, 14], [-220, 27.24, 400, 8.4, 13],
  [-196, 23.8, 350, 8.2, 12],
  // Mirabeau and the Tunnel Sweep: the descent is spread evenly from the hairpin to Rascasse, loosely after the long
  // run downhill at Interlagos from the Senna S to Descida do Lago. One clean left at Mirabeau, then down to the stone walls.
  [-191.88, 23.3, 343.14, 8.18, 11.85], [-187.99, 22.82, 336.8, 8.15, 11.65], [-184.19, 22.33, 330.62, 8.12, 11.41], [-179.99, 21.85, 324.41, 8.09, 11.14],
  [-174.19, 21.35, 318.95, 8.05, 10.85], [-167.5, 20.86, 315.6, 8.01, 10.55], [-160.43, 20.37, 313.09, 7.97, 10.24], [-153.35, 19.88, 310.62, 7.93, 9.95],
  [-146.56, 19.39, 307.45, 7.89, 9.67], [-140.95, 18.9, 302.63, 7.86, 9.42], [-137.28, 18.4, 296.26, 7.83, 9.21], [-135.94, 17.88, 288.53, 7.81, 9.04],
  [-137.24, 17.39, 281.24, 7.78, 8.92], [-140.4, 16.9, 274.44, 7.75, 8.76], [-144.19, 16.41, 267.97, 7.71, 8.56], [-148.01, 15.93, 261.52, 7.67, 8.34],
  [-151.83, 15.44, 255.07, 7.62, 8.1], [-155.64, 14.95, 248.62, 7.57, 7.86], [-159.46, 14.47, 242.17, 7.52, 7.62], [-163.53, 13.98, 235.29, 7.48, 7.4],
  [-167.35, 13.5, 228.84, 7.44, 7.21], [-171.17, 13.01, 222.39, 7.41, 7.06], [-174.99, 12.53, 215.94, 7.39, 6.9], [-178.8, 12.01, 209.49, 7.36, 6.58],
  [-182.62, 11.53, 203.04, 7.33, 6.18], [-186.44, 11.05, 196.59, 7.28, 5.72], [-190.26, 10.57, 190.14, 7.25, 5.23], [-194.07, 10.09, 183.69, 7.21, 4.76],
  [-197.89, 9.61, 177.24, 7.2, 4.33], [-201.96, 9.13, 170.36, 7.2, 3.98], [-205.78, 8.65, 163.91, 7.2, 3.8], [-209.6, 8.17, 157.46, 7.2, 3.8],
  [-213.42, 7.69, 151.01, 7.2, 3.8], [-217.23, 7.22, 144.56, 7.2, 3.8], [-221.05, 6.76, 138.11, 7.2, 3.8], [-224.88, 6.3, 131.66, 7.2, 3.8],
  [-228.77, 5.88, 125.24, 7.2, 3.8], [-232.74, 5.5, 118.88, 7.2, 3.8], [-236.79, 5.14, 112.57, 7.2, 3.8], [-240.88, 4.81, 106.28, 7.2, 3.8],
  // Rascasse: a single right onto the straight. x only turns around once, at the apex
  [-245, 4.51, 100, 7.2, 3.8], [-268, 3.2, 58, 8, 9], [-292, 2.4, 24, 8.6, 12],
  [-270, 2, 0, 10, 16], [-170, 2, 0, 10, 16], [-85, 2, 0, 10, 16],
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
  blurb: 'Harbour walls, the Beau Rivage climb, flowing terrace esses and a stone tunnel down to Rascasse.',
  theme: 'coastal',
  seed: 83,
  points: CP,
  // Beau Rivage and Fairmont are right-handers; Mirabeau is a left (negative lowers the left side)
  banking: [
    { a: 9.2, b: 33.42, deg: 10, ramp: 48 },
    { a: 100.6, b: 104.2, deg: 10, ramp: 42 },
    { a: 112.2, b: 129.42, deg: -6, ramp: 36 },
    { a: 146.2, b: 148.6, deg: 8, ramp: 30 },
  ],
  sections: [
    { name: 'Quay Straight', a: 148.2, b: M + 2.4, kind: 'straight' },
    { name: 'Quay Corner', a: 2.4, b: 5.5 },
    { name: 'Harbour Wall', a: 5.5, b: 9.4, kind: 'climb' },
    { name: 'Beau Rivage', a: 9.4, b: 33.42, kind: 'climb' },
    { name: 'Casino Square', a: 33.42, b: 100.5 },
    { name: 'Fairmont Hairpin', a: 100.5, b: 105 },
    { name: 'Mirabeau', a: 105, b: 129.42, kind: 'drop' },
    { name: 'Tunnel Sweep', a: 129.42, b: 145.6, kind: 'drop' },
    { name: 'Rascasse', a: 145.6, b: 148.2 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
  scenery,
};
