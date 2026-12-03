// Daily map `corniche`: a daily-only CLIFF ROAD above the sea (original). The coastal theme keeps its
// lighthouse at (495, 360) and the sea to the east (x > 500) and the north (z > 590). Beacon Crest
// passes just inland of the lamp. The Balcony climbs with the water on the right and a camber that
// falls toward the cliff. The way home is a long plunge into the Grotto, not Saltspray's harbour hairpin.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Marina Straight (pit straight, just above the quay)
  [0, 3, 0, 10.5, 17], [130, 3, 0, 10.5, 17], [255, 3, 0, 10.5, 17],
  // Quay Chicane: right then left out of the marina, staying well north of the straight
  [318, 3.3, 16, 9.2, 12], [358, 4, 58, 8.2, 9], [388, 5.2, 112, 7.9, 8], [362, 7.5, 168, 8.1, 9], [388, 11, 222, 8.7, 12],
  // The Balcony: the long climb. The sea begins just east of x = 500.
  [408, 18, 278, 9.5, 14], [414, 26, 332, 9.6, 14],
  // Beacon Crest: blind top. Lighthouse (495, 360) stands off the right shoulder.
  [424, 33, 378, 10, 12], [440, 38, 424, 10, 13], [452, 41, 472, 10, 14],
  // North Wall: turn west along the headland, short of the northern water
  [424, 39, 514, 9.5, 14], [335, 33, 528, 9.5, 15], [240, 26, 504, 9.4, 15],
  // Cormorant Plunge
  [150, 18, 468, 9, 15], [62, 11, 432, 9, 15], [-18, 6.5, 382, 8.8, 14],
  // Grotto: a slow left-right. Walls come in; the verge still carries a kerb.
  [-72, 5, 328, 8.2, 9], [-128, 4.2, 268, 7.8, 7.2], [-74, 3.6, 208, 7.8, 7.2], [-138, 3.3, 158, 8.4, 10],
  // Breakwater
  [-188, 3.2, 108, 9, 14], [-236, 3.1, 58, 9.3, 15], [-272, 3, 18, 9.8, 16],
  [-246, 3, 2, 10.2, 17], [-160, 3, 0, 10.5, 17], [-80, 3, 0, 10.5, 17],
];
const M = CP.length;
export default {
  id: 'corniche',
  name: 'Cormorant Corniche',
  blurb: 'Cliff road: a cambered balcony above the sea, a blind crest at the lighthouse and a plunge through the grotto.',
  theme: 'coastal',
  seed: 24,
  points: CP,
  // The Balcony falls toward the sea (right side lower) and is done before the crest turns west
  banking: [{ a: 7.2, b: 11.6, deg: 10, ramp: 50 }],
  sections: [
    { name: 'Marina Straight', a: 26.2, b: M + 2.5, kind: 'straight' },
    { name: 'Quay Chicane', a: 2.5, b: 7.2 },
    { name: 'The Balcony', a: 7.2, b: 9.6, kind: 'climb' },
    { name: 'Beacon Crest', a: 9.6, b: 12.6, kind: 'climb' },
    { name: 'North Wall', a: 12.6, b: 15.6, kind: 'flowing' },
    { name: 'Cormorant Plunge', a: 15.6, b: 18.6, kind: 'drop' },
    { name: 'Grotto', a: 18.6, b: 22.6 },
    { name: 'Breakwater', a: 22.6, b: 26.2 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
