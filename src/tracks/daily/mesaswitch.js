// Daily map `mesaswitch`: a daily-only anticlockwise desert NIGHT circuit (original): a fast entry sweep, a camel-back double bump, a switch of direction under the mesa wall and a huge flat-out salt-flat bend home.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Mesa Straight (pit straight)
  [0, 0, 0, 10.5, 21], [110, 0, 0, 10.5, 21], [215, 0, 0, 10.5, 21],
  // Dune Entry
  [297, 0, -3, 9, 18], [378, 0, -5, 9, 18], [460, 0, -8, 9, 18], [539, 0, -67, 9, 18], [551, 1, -103, 9, 18], [513, 2, -180, 9, 18],
  // Camel Back
  [454, 3, -200, 9, 18], [380, 4, -179, 9, 18], [365, 5, -161, 9, 18], [291, 6, -142, 9, 18], [257, 5.5, -155, 9, 18], [179, 5, -224, 9, 18],
  // Mesa Switch
  [163, 4, -257, 9, 18], [75, 3, -310, 9, 18], [-40, 2.5, -310, 9, 18], [-135, 2, -261, 9, 18], [-155, 1.5, -234, 9, 18], [-247, 1, -203, 9, 18],
  // Salt Flat
  [-310, 0.7, -222, 9, 18], [-373, 0.3, -242, 9, 18], [-432, 0, -200, 9, 18],
  // Last Dune
  [-435, 0, -130, 9, 18], [-438, 0, -60, 9, 18], [-380, 0, 0, 9, 18], [-272, 0, 0, 9, 18],
  // (Mesa Straight, before the line)
  [-180, 0, 0, 10.5, 21], [-90, 0, 0, 10.5, 21],
];
const M = CP.length;
export default {
  id: 'mesaswitch',
  name: 'Mesa Switch',
  blurb: 'Anticlockwise desert night: a camel-back bump, a switch of direction under the mesa wall and a huge salt-flat bend.',
  theme: 'desertNight',
  seed: 71,
  points: CP,
  sections: [
    { name: 'Mesa Straight', a: 27.6, b: M + 2.6, kind: 'straight' },
    { name: 'Dune Entry', a: 2.6, b: 8.6, kind: 'flowing' },
    { name: 'Camel Back', a: 8.6, b: 14.6 },
    { name: 'Mesa Switch', a: 14.6, b: 20.6 },
    { name: 'Salt Flat', a: 20.6, b: 23.6, kind: 'flowing' },
    { name: 'Last Dune', a: 23.6, b: 27.6 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
