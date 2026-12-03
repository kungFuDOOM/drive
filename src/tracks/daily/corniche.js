// Daily map `corniche`: a daily-only CLIFF ROAD circuit above the sea (original): wide, fast and sweeping, climbing along the headland on huge-radius bends, a blind crest at the lighthouse and a long plunge back to the marina.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Marina Straight (pit straight)
  [0, 2, 0, 10.5, 17], [110, 2, 0, 10.5, 17], [215, 2, 0, 10.5, 17],
  // Headland Sweep
  [303, 2, 0, 9, 14], [392, 2, 0, 9, 14], [480, 2, 0, 9, 14], [584, 2, -76, 9, 14], [596, 12, -114, 9, 14], [556, 22, -237, 9, 14],
  // Lighthouse Crest
  [506, 33, -274, 9, 14], [337, 44, -317, 9, 14], [244, 47, -303, 9, 14], [59, 50, -317, 9, 14],
  // Cliff Plunge
  [-29, 43, -343, 9, 14], [-208, 36, -335, 9, 14], [-270, 28.7, -310, 9, 14], [-332, 21.3, -285, 9, 14], [-428, 14, -155, 9, 14],
  // Marina Bend
  [-435, 8, -67, 9, 14], [-373, 2, 0, 9, 14], [-272, 2, 0, 9, 14],
  // (Marina Straight, before the line)
  [-180, 2, 0, 10.5, 17], [-90, 2, 0, 10.5, 17],
];
const M = CP.length;
export default {
  id: 'corniche',
  name: 'Cormorant Corniche',
  blurb: 'Fast cliff road: huge-radius sweepers up the headland, a blind crest and a long plunge to the marina.',
  theme: 'coastal',
  seed: 24,
  points: CP,
  sections: [
    { name: 'Marina Straight', a: 20.6, b: M + 2.6, kind: 'straight' },
    { name: 'Headland Sweep', a: 2.6, b: 8.6, kind: 'flowing' },
    { name: 'Lighthouse Crest', a: 8.6, b: 12.6, kind: 'climb' },
    { name: 'Cliff Plunge', a: 12.6, b: 17.6, kind: 'drop' },
    { name: 'Marina Bend', a: 17.6, b: 20.6 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
