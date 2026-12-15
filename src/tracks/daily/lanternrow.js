// Daily map `lanternrow`: a night street circuit through a lit old quarter, drawn from Marina Bay (Singapore): sharp
// square street corners linked by short flat-out kinks and sweeps. The long boulevard runs into a tight right-left-right
// opener (T1-T3), then the Raffles Boulevard flat-out kinks climb the east side as a big left-right S (T5-T7). A square
// right and the Anderson Bridge tight left-right close the east side, the Esplanade bay-front sweep and a fast diagonal
// dogleg run along the bottom into the banked plaza hairpin, fast kinks fall down the alley and a fast right (the
// Memorial/Fullerton run-in) turns back onto the boulevard. The neon arch the theme places falls in the plaza pocket;
// the gates and lanterns below are set on the named corners.
// control points: [x, y(elevation), z, halfWidth, runoff]
import * as THREE from 'three';
import { pieces, sectionRun, spanOver, standsAlong, atCorner, hall, lampsAlong, glowMesh } from '../../themes/dailySetpieces.js';

const CP = [
  // Lantern Boulevard
  [0, 1, 0, 9.2, 11],
  [31, 1, 0, 9.2, 11],
  [62, 1, 0, 9.2, 11],
  [93, 1, 0, 9.2, 11],
  [124, 1, 0, 9.2, 11],
  [155, 1, 0, 9.2, 11],
  [186, 1, 0, 9.2, 11],
  [217, 1, 0, 9.2, 11],
  [248, 1, 0, 9.2, 11],
  // Gate Corner: Marina Bay T1-T3 opener, a tight right-left-right dogleg off the boulevard
  [279.4, 1, 0.4, 9.2, 11],
  [283.3, 1.02, 2.4, 9.2, 11],
  [286.3, 1.04, 5.7, 9.2, 10.9],
  [287.6, 1.08, 9.9, 9.2, 10.9],
  [287.8, 1.12, 14.8, 9.1, 10.8],
  [287.8, 1.18, 19.3, 9.1, 10.8],
  [287.8, 1.24, 23.8, 9.1, 10.7],
  [287.8, 1.31, 28.3, 9.1, 10.6],
  [287.8, 1.39, 32.8, 9, 10.5],
  [287.8, 1.48, 37.3, 9, 10.4],
  [288.3, 1.62, 43.7, 8.9, 10.2],
  [290.4, 1.76, 49.8, 8.8, 10],
  [294.2, 1.92, 55.1, 8.8, 9.8],
  [299.4, 2.09, 59, 8.7, 9.6],
  [305.5, 2.26, 61.3, 8.6, 9.3],
  [312, 2.43, 61.8, 8.5, 9.1],
  [318.5, 2.6, 61.8, 8.5, 8.9],
  [325.1, 2.77, 61.8, 8.4, 8.6],
  [331.7, 2.94, 61.8, 8.3, 8.4],
  [339.1, 3.13, 61.8, 8.2, 8.2],
  [370, 3.75, 62, 7.9, 7.3],
  [376.3, 3.84, 63.4, 7.9, 7.2],
  [382, 3.92, 66.5, 7.8, 7.1],
  [386.6, 3.97, 71.2, 7.8, 7],
  [389.5, 4, 77, 7.8, 7],
  // Chapel Run: the Raffles Boulevard flat-out kinks (T5-T7), a big left-right S climbing the east side
  [390.7, 4, 83.3, 7.8, 7],
  [390.8, 4.03, 89.8, 7.8, 7],
  [390.8, 4.1, 96.4, 7.8, 7],
  [390.8, 4.19, 103, 7.8, 7],
  [390.6, 4.32, 109.6, 7.8, 7],
  [389.7, 4.7, 124.4, 7.8, 7],
  [384.4, 5.91, 154.8, 7.7, 6.9],
  [373.9, 7.53, 183.9, 7.7, 6.8],
  [358.7, 9.44, 210.9, 7.6, 6.7],
  [341.5, 11.49, 236.7, 7.5, 6.6],
  [324.2, 13.54, 262.4, 7.4, 6.5],
  [308.6, 15.45, 289.2, 7.3, 6.4],
  [297.5, 17.08, 318, 7.3, 6.3],
  [291.5, 18.29, 348.2, 7.2, 6.2],
  [290, 18.93, 379.2, 7.2, 6.2],
  [290, 18.97, 383.7, 7.2, 6.2],
  [290, 18.99, 388.2, 7.2, 6.2],
  // Lantern Stair: a square right, then the Anderson Bridge tight left-right
  [290, 19, 392.5, 7.2, 6.2],
  [289.5, 19, 397, 7.2, 6.2],
  [287.3, 19.01, 400.8, 7.2, 6.2],
  [283.7, 19.01, 403.2, 7.2, 6.2],
  [279.4, 19.02, 404, 7.2, 6.3],
  [274.9, 19.03, 404, 7.3, 6.3],
  [270.4, 19.04, 404, 7.3, 6.3],
  [265.9, 19.05, 404, 7.3, 6.4],
  [261.4, 19.07, 404.1, 7.3, 6.4],
  [257, 19.08, 404.3, 7.4, 6.5],
  [252.7, 19.1, 405.3, 7.4, 6.6],
  [246.9, 19.13, 408.2, 7.5, 6.7],
  [242.2, 19.16, 412.7, 7.5, 6.8],
  [239, 19.19, 418.4, 7.6, 6.9],
  [237.6, 19.22, 424.7, 7.6, 7],
  [237.4, 19.25, 431.2, 7.7, 7.1],
  [237.4, 19.28, 437.8, 7.8, 7.2],
  [237.4, 19.31, 444.4, 7.8, 7.3],
  [237.4, 19.35, 451, 7.9, 7.4],
  [237.4, 19.4, 462.8, 8, 7.6],
  [237.4, 19.42, 469.4, 8, 7.7],
  [237.4, 19.44, 476, 8.1, 7.8],
  [237, 19.46, 482.5, 8.1, 7.9],
  [235, 19.48, 488.6, 8.2, 7.9],
  [231.3, 19.49, 494, 8.2, 8],
  [226.2, 19.5, 498.1, 8.2, 8],
  // Market Run: the Esplanade / bay-front fast sweep, then a stepped dogleg of two fast 90s
  [220.2, 19.5, 500.4, 8.2, 8],
  [213.7, 19.5, 501.1, 8.2, 8],
  [207.3, 19.49, 501.1, 8.2, 8],
  [200.7, 19.48, 501.1, 8.2, 8],
  [194.2, 19.46, 501.1, 8.2, 8],
  [187.7, 19.45, 501.1, 8.2, 8],
  [158.1, 19.31, 501.2, 8.2, 8.1],
  [127.2, 19.1, 502.7, 8.2, 8.1],
  [96.7, 18.81, 507.1, 8.2, 8.2],
  [66.7, 18.47, 514.7, 8.1, 8.3],
  [37.2, 18.07, 524.1, 8.1, 8.4],
  [7.2, 17.63, 531.6, 8.1, 8.5],
  [-23.3, 17.16, 535.9, 8.1, 8.6],
  [-54.2, 16.66, 537.3, 8, 8.8],
  [-85.4, 16.15, 537.4, 8, 8.9],
  [-116.4, 15.62, 536.9, 8, 9],
  [-147, 15.11, 532, 8, 9.2],
  [-175.7, 14.6, 520.5, 7.9, 9.3],
  [-201, 14.11, 502.8, 7.9, 9.4],
  [-223.4, 13.65, 481.3, 7.9, 9.6],
  [-245.6, 13.23, 459.2, 7.9, 9.7],
  [-267.8, 12.86, 437.5, 7.8, 9.8],
  [-292.6, 12.54, 419, 7.8, 9.9],
  [-320.9, 12.29, 406.4, 7.8, 9.9],
  [-351.3, 12.11, 400.6, 7.8, 10],
  [-382.2, 12.01, 399.8, 7.8, 10],
  [-386.7, 12.01, 399.8, 7.8, 10],
  [-391.2, 12, 399.8, 7.8, 10],
  [-395.7, 12, 399.8, 7.8, 10],
  // Plaza Hairpin: the banked hairpin (Memorial Corner)
  [-400.2, 11.98, 399.8, 7.8, 10],
  [-404.7, 11.23, 399.6, 7.6, 8.9],
  [-408.8, 9.98, 397.9, 7.3, 7],
  [-411.7, 9.08, 394.7, 7, 5.7],
  // Teahouse Alley: fast kinks down the walled alley, falling
  [-413.1, 9, 390.6, 7, 5.6],
  [-413.2, 8.99, 386.1, 7, 5.6],
  [-413.2, 8.97, 381.6, 7, 5.6],
  [-413.2, 8.94, 377.1, 7, 5.6],
  [-413.2, 8.91, 372.6, 7, 5.6],
  [-413.2, 8.87, 368, 7, 5.6],
  [-413.2, 8.82, 363.5, 7, 5.7],
  [-413.2, 8.65, 351.5, 7, 5.7],
  [-413, 8.01, 320.5, 7.1, 5.9],
  [-410.1, 7.15, 289.6, 7.2, 6.2],
  [-401.1, 6.15, 259.8, 7.4, 6.5],
  [-387.5, 5.07, 231.9, 7.5, 6.9],
  [-372.9, 4.02, 204.5, 7.7, 7.2],
  [-358.7, 3.06, 177, 7.8, 7.5],
  [-348, 2.29, 147.8, 7.9, 7.8],
  [-343.3, 1.77, 117.1, 8, 7.9],
  // Last Lantern: a fast right back onto the boulevard
  [-342.7, 1.6, 85.7, 8, 8],
  [-341.5, 1.52, 61.8, 8.2, 8.4],
  [-335.1, 1.37, 41.2, 8.5, 9.1],
  [-323, 1.2, 23.4, 8.8, 10],
  [-306, 1.06, 10, 9.1, 10.7],
  [-285.9, 1, 2.2, 9.2, 11],
  // Lantern Boulevard (start/finish straight)
  [-264.6, 1, 0, 9.2, 11],
  [-243, 1, 0, 9.2, 11],
  [-212, 1, 0, 9.2, 11],
  [-180.9, 1, 0, 9.2, 11],
  [-149.9, 1, 0, 9.2, 11],
  [-118.8, 1, 0, 9.2, 11],
  [-87.8, 1, 0, 9.2, 11],
  [-56.7, 1, 0, 9.2, 11],
  [-25.7, 1, 0, 9.2, 11],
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
  blurb: 'A long boulevard into square street corners, a fast S up the east side, a tight chicane, a bay-front sweep and a banked hairpin, all of it under the lanterns.',
  theme: 'neonStreet',
  seed: 63,
  points: CP,
  // the plaza hairpin is the one banked turn
  banking: [{ a: 105.84, b: 109.33, deg: 9, ramp: 30 }],
  sections: [
    { name: 'Gate Corner', a: 8.91, b: 33.58 },
    { name: 'Chapel Run', a: 33.58, b: 50.95, kind: 'climb' },
    { name: 'Lantern Stair', a: 50.95, b: 76.93 },
    { name: 'Market Run', a: 76.93, b: 105.84 },
    { name: 'Plaza Hairpin', a: 105.84, b: 109.33 },
    { name: 'Teahouse Alley', a: 109.33, b: 125.94, kind: 'drop' },
    { name: 'Last Lantern', a: 125.94, b: 131.03 },
    { name: 'Lantern Boulevard', a: 131.03, b: 149.9, kind: 'straight' },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
  scenery,
};
