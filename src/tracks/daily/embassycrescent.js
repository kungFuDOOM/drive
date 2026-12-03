// Daily map `embassycrescent`: a daily-only DIAGONAL street circuit through a grand capital (original), Paris-flavoured: avenues that cut across at sharp angles, a hard turn at each roundabout, a climb over the Embassy Hill and a long fast diagonal home.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Avenue of Flags (pit straight)
  [0, 4, 0, 10, 12], [110, 4, 0, 10, 12], [215, 4, 0, 10, 12],
  // Etoile Corner
  [297, 4, 0, 8.5, 9], [359, 4, 30, 8.5, 9],
  // Grand Diagonal
  [395, 4.3, 75, 8.5, 9], [431, 4.7, 120, 8.5, 9], [433, 5, 181, 8.5, 9],
  // Roundabout Turn
  [390, 6.3, 242, 8.5, 9], [347, 7.7, 304, 8.5, 9], [293, 9, 315, 8.5, 9],
  // Embassy Hill
  [230, 10, 275, 8.5, 9], [167, 11, 235, 8.5, 9], [128, 12, 252, 8.5, 9], [112, 14, 348, 8.5, 9], [71, 16, 367, 8.5, 9],
  // Boulevard Plunge
  [-8, 13.7, 325, 8.5, 9], [-86, 11.3, 283, 8.5, 9], [-152, 9, 286, 8.5, 9], [-238, 7.5, 344, 8.5, 9], [-283, 6, 329, 8.5, 9],
  // Last Avenue
  [-310, 5.3, 258, 8.5, 9], [-337, 4.7, 186, 8.5, 9], [-361, 4, 114, 8.5, 9], [-384, 4, 36, 8.5, 9], [-357, 4, 0, 8.5, 9], [-272, 4, 0, 8.5, 9],
  // (Avenue of Flags, before the line)
  [-180, 4, 0, 10, 12], [-90, 4, 0, 10, 12],
];
const M = CP.length;
export default {
  id: 'embassycrescent',
  name: 'Embassy Crescent',
  blurb: 'Grand-capital street circuit of sharp-angled diagonal avenues, roundabout turns and a climb over Embassy Hill.',
  theme: 'capital',
  seed: 36,
  points: CP,
  sections: [
    { name: 'Avenue of Flags', a: 26.6, b: M + 2.6, kind: 'straight' },
    { name: 'Etoile Corner', a: 2.6, b: 4.6 },
    { name: 'Grand Diagonal', a: 4.6, b: 7.6 },
    { name: 'Roundabout Turn', a: 7.6, b: 10.6 },
    { name: 'Embassy Hill', a: 10.6, b: 15.6, kind: 'climb' },
    { name: 'Boulevard Plunge', a: 15.6, b: 20.6, kind: 'drop' },
    { name: 'Last Avenue', a: 20.6, b: 26.6 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
