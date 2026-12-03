// Daily map `mesaswitch`: a daily-only anticlockwise desert NIGHT circuit (original). Sandglass climbs
// to a mesa and snakes home. This one is a fast night loop: a banked dune sweep, a camel-back double
// crest, one change of direction, and a salt-flat run that keeps the fairground wheel in the infield.
// The desert-night theme places that wheel at (55, 135) when the ground is open, so Wheel Bend is the
// corner that faces it and the middle of the lap stays clear.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Mesa Straight (pit straight)
  [0, 2, 0, 10.5, 20], [145, 2, 0, 10.5, 20], [285, 2, 0, 10.5, 20],
  // Dune Sweep: fast banked left, up off the salt
  [358, 5, 24, 10, 18], [418, 11, 88, 9.6, 18], [448, 18, 162, 9.4, 16], [424, 24, 234, 9.2, 16],
  // Camel Back: crest, hollow, crest
  [348, 30, 296, 9, 16], [258, 19, 342, 9, 16], [162, 27, 368, 9, 16], [78, 18, 334, 9, 15],
  // Mesa Switch: the direction change, swung west of the wheel
  [22, 13, 286, 8.6, 14], [-18, 9, 224, 8.4, 13], [-72, 6, 172, 8.8, 14],
  // Wheel Bend: the wheel (55, 135) is inside to the east
  [-128, 4, 132, 9.4, 16], [-186, 3, 98, 9.8, 17], [-255, 2.4, 88, 10, 18],
  // Salt Flat: fast run west, still well north of the straight
  [-330, 2.2, 102, 10.2, 18], [-400, 2, 78, 10.2, 18], [-445, 2, 36, 10, 18],
  // Last Dune: wide join, the same family of final corner as the other circuits
  [-420, 2, 14, 10.2, 18], [-350, 2, 4, 10.4, 19], [-270, 2, 0, 10.5, 20],
  [-175, 2, 0, 10.5, 20], [-85, 2, 0, 10.5, 20],
];
const M = CP.length;
export default {
  id: 'mesaswitch',
  name: 'Mesa Switch',
  blurb: 'Anticlockwise desert night: a banked dune sweep, a camel-back crest and a switch that faces the fairground wheel.',
  theme: 'desertNight',
  seed: 71,
  points: CP,
  // Dune Sweep is a fast left (left side lower). Camber is gone before the camel-back crests.
  banking: [{ a: 3.2, b: 7.2, deg: -12, ramp: 48 }],
  sections: [
    { name: 'Mesa Straight', a: 24.2, b: M + 2.4, kind: 'straight' },
    { name: 'Dune Sweep', a: 2.4, b: 6.6, kind: 'flowing' },
    { name: 'Camel Back', a: 6.6, b: 10.6 },
    { name: 'Mesa Switch', a: 10.6, b: 13.6 },
    { name: 'Wheel Bend', a: 13.6, b: 16.6, kind: 'flowing' },
    { name: 'Salt Flat', a: 16.6, b: 19.6, kind: 'straight' },
    { name: 'Last Dune', a: 19.6, b: 24.2 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
