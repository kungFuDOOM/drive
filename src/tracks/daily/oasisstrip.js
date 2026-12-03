// Daily map `oasisstrip`: a daily-only desert NIGHT drag-strip circuit (original), Vegas and Jeddah-flavoured: two huge straights, a hairpin stop at each end and a run of fast kinks between, all flat out under the lights.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Strip Straight (pit straight)
  [0, 0, 0, 11, 21], [110, 0, 0, 11, 21], [215, 0, 0, 11, 21],
  // Mirage Hairpin
  [310, 0, 0, 9.5, 18], [406, 0, 0, 9.5, 18], [501, 0, 0, 9.5, 18], [596, 0, 0, 9.5, 18], [640, 0, 44, 9.5, 18], [640, 0, 71, 9.5, 18], [596, 0, 115, 9.5, 18],
  // Dune Kinks
  [512, 0.5, 115, 9.5, 18], [430, 1, 129, 9.5, 18], [410, 1.5, 136, 9.5, 18], [331, 2, 132, 9.5, 18], [300, 2, 118, 9.5, 18], [221, 2, 120, 9.5, 18], [199, 1.5, 130, 9.5, 18], [120, 1, 132, 9.5, 18],
  // Casino Chicane
  [78, 0.5, 113, 9.5, 18], [22, 0, 112, 9.5, 18], [8, 0, 118, 9.5, 18], [-47, 0, 116, 9.5, 18], [-62, 0, 109, 9.5, 18], [-120, 0, 105, 9.5, 18],
  // Lantern Sweep
  [-208, 0, 136, 9.5, 18], [-293, 0, 158, 9.5, 18], [-350, 0, 168, 9.5, 18], [-407, 0, 177, 9.5, 18], [-450, 0, 141, 9.5, 18],
  // Last Oasis
  [-450, 0, 44, 9.5, 18], [-406, 0, 0, 9.5, 18], [-272, 0, 0, 9.5, 18],
  // (Strip Straight, before the line)
  [-180, 0, 0, 11, 21], [-90, 0, 0, 11, 21],
];
const M = CP.length;
export default {
  id: 'oasisstrip',
  name: 'Oasis Strip',
  blurb: 'Desert night paperclip: two huge straights, a hairpin at each end and a flat-out run of fast kinks.',
  theme: 'desertNight',
  seed: 29,
  points: CP,
  sections: [
    { name: 'Strip Straight', a: 31.6, b: M + 2.6, kind: 'straight' },
    { name: 'Mirage Hairpin', a: 2.6, b: 9.6 },
    { name: 'Dune Kinks', a: 9.6, b: 17.6, kind: 'flowing' },
    { name: 'Casino Chicane', a: 17.6, b: 23.6 },
    { name: 'Lantern Sweep', a: 23.6, b: 28.6, kind: 'flowing' },
    { name: 'Last Oasis', a: 28.6, b: 31.6 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
