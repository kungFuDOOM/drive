// Daily map `zocalo`: a daily-only colonial town circuit (original). Square corners step up the east
// side of the hill — Arch, Chapel, Bell — into the Cathedral Bowl, a wide banked right the fiesta
// theme wraps in grandstands, marigolds and bunting. The way down is the west side of town: a market
// chicane, then a tiled run to the arch at the end of the straight. The streets never cross.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Plaza Straight (pit straight)
  [0, 6, 0, 10, 14], [125, 6, 0, 10, 14], [245, 6, 0, 10, 14],
  // Arch Corner: square right, one step up
  [312, 6.4, 12, 8.6, 9], [352, 7.2, 42, 8, 7.5], [364, 8.2, 108, 8, 7], [364, 9.2, 172, 8, 7],
  // Chapel Street: square left along the upper lane
  [348, 10.2, 222, 8, 7], [292, 11.2, 250, 8, 7], [214, 12.2, 256, 8, 7.5], [148, 13.2, 236, 8, 7.5],
  // Bell Rise: right, and the climb onto the plaza
  [118, 14.6, 278, 8, 8], [148, 16.4, 338, 8.2, 8.5], [196, 18, 386, 8.6, 9],
  // Cathedral Bowl: one banked right around the hilltop, exiting west along the north ridge
  [255, 19, 414, 9.6, 11], [325, 19.6, 442, 10.2, 11], [400, 20, 448, 10.2, 11],
  [462, 19.2, 408, 10, 11], [478, 18.2, 462, 9.8, 11], [410, 17.2, 498, 9.6, 11], [310, 16.2, 502, 9.4, 11],
  [200, 15, 478, 9.2, 11], [112, 13.4, 440, 9, 11],
  // Market Chicane: down the west side, a quick left-right rather than a crawl
  [62, 11.6, 392, 8.4, 10], [48, 9.6, 328, 8, 8.5], [18, 8, 268, 8, 8.5], [36, 7, 208, 8.2, 10],
  // Tile Descent, then the same open final corner the other circuits use
  [8, 6.6, 176, 8.6, 11], [-100, 6.2, 118, 9, 12], [-190, 6, 88, 9.2, 13],
  [-318, 6, 60, 9.4, 14], [-348, 6, 28, 9.6, 14], [-300, 6, 10, 10, 14],
  [-250, 6, 0, 10, 14], [-140, 6, 0, 10, 14], [-70, 6, 0, 10, 14],
];
const M = CP.length;
export default {
  id: 'zocalo',
  name: 'Zócalo Staircase',
  blurb: 'Colonial hill town: square corners up to a banked cathedral bowl, then a market chicane down the west side.',
  theme: 'fiesta',
  seed: 58,
  points: CP,
  // Cathedral Bowl: stands and flower banks follow the banking. Eased out before the market.
  banking: [{ a: 13.4, b: 21.2, deg: 15, ramp: 48 }],
  sections: [
    { name: 'Plaza Straight', a: 32.2, b: M + 2.5, kind: 'straight' },
    { name: 'Arch Corner', a: 2.5, b: 6.6 },
    { name: 'Chapel Street', a: 6.6, b: 10.6 },
    { name: 'Bell Rise', a: 10.6, b: 13.5, kind: 'climb' },
    { name: 'Cathedral Bowl', a: 13.5, b: 22.4, kind: 'flowing' },
    { name: 'Market Chicane', a: 22.4, b: 26.5, kind: 'drop' },
    { name: 'Tile Descent', a: 26.5, b: 29.6, kind: 'drop' },
    { name: 'Last Arch', a: 29.6, b: 32.2 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
