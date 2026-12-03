// Daily map `zocalo`: a daily-only colonial TOWN circuit (original): a stepped run of 45-degree corners climbing past the cathedral, a long cobbled leg across the main square and a dogleg descent home.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Plaza Straight (pit straight)
  [0, 6, 0, 10, 13], [110, 6, 0, 10, 13], [215, 6, 0, 10, 13],
  // Staircase
  [301, 6, 0, 8.5, 10], [359, 6, 24, 8.5, 10], [382, 7, 47, 8.5, 10], [405, 8, 102, 8.5, 10], [405, 9, 118, 8.5, 10], [382, 10, 173, 8.5, 10], [358, 11, 197, 8.5, 10], [335, 12, 252, 8.5, 10], [335, 13, 268, 8.5, 10], [303, 14, 300, 8.5, 10],
  // Cathedral Square
  [219, 15, 300, 8.5, 10], [161, 16, 276, 8.5, 10], [144, 16, 259, 8.5, 10], [86, 16, 235, 8.5, 10],
  // Cobble Leg
  [30, 14.7, 235, 8.5, 10], [-26, 13.3, 235, 8.5, 10], [-83, 12, 210, 8.5, 10], [-97, 10.5, 195, 8.5, 10], [-154, 9, 170, 8.5, 10],
  // Market Descent
  [-231, 7.5, 170, 8.5, 10], [-289, 6, 146, 8.5, 10], [-311, 5, 124, 8.5, 10], [-352, 4, 71, 8.5, 10],
  // Last Arch
  [-378, 5, 29, 8.5, 10], [-361, 6, 0, 8.5, 10], [-272, 6, 0, 8.5, 10],
  // (Plaza Straight, before the line)
  [-180, 6, 0, 10, 13], [-90, 6, 0, 10, 13],
];
const M = CP.length;
export default {
  id: 'zocalo',
  name: 'Zócalo Staircase',
  blurb: 'Colonial town circuit: a staircase of 45-degree corners up to the cathedral and a long dogleg descent home.',
  theme: 'fiesta',
  seed: 58,
  points: CP,
  sections: [
    { name: 'Plaza Straight', a: 28.6, b: M + 2.6, kind: 'straight' },
    { name: 'Staircase', a: 2.6, b: 12.6 },
    { name: 'Cathedral Square', a: 12.6, b: 16.6 },
    { name: 'Cobble Leg', a: 16.6, b: 21.6 },
    { name: 'Market Descent', a: 21.6, b: 25.6, kind: 'drop' },
    { name: 'Last Arch', a: 25.6, b: 28.6 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
