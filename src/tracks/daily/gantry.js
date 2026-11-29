// Daily map `gantry`: a daily-only spaceport road course at dawn (original). The fastest of the daily set: two huge flat runways,
// a fast sweep into the Countdown Esses (five bends, each tighter than the last), the Ignition Hairpin, and a technical hangar infield.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Runway Nine (pit straight)
  [0, 3, 0, 10.5, 18], [110, 3, 0, 10.5, 18], [200, 3, 0, 10.5, 18],
  // Booster Sweep: fast right, then a fast left back toward the east
  [270, 3, 9, 10, 18], [320, 3, 40, 10, 18], [348, 3.5, 90, 10, 18], [380, 4, 126, 10, 17], [425, 4, 141, 10, 16],
  // Countdown Esses: 5-4-3-2-1, each shorter and sharper than the one before
  [478, 4, 126, 9.5, 15], [546, 4, 156, 9.5, 14], [606, 4, 125, 9.5, 14], [657, 4, 157, 9, 14], [699, 4, 127, 9, 14],
  // Ignition Hairpin: hard stop, 180 degrees right
  [738, 4, 140, 9, 18], [772, 3.5, 156, 9.5, 20], [786, 3, 188, 10, 20], [769, 3, 218, 10, 20], [733, 3, 230, 10.5, 18],
  // The Long Runway: the longest flat-out run, heading west
  [640, 2.5, 232, 11, 18], [450, 2, 232, 11, 18], [250, 2, 232, 11, 18], [50, 2, 232, 11, 18], [-140, 2, 232, 11, 18], [-250, 2, 232, 10.5, 20],
  // Crawler Corner and Hangar Row: the technical infield
  [-305, 2, 227, 9, 20], [-329, 2, 203, 8.5, 15], [-322, 2.5, 174, 8.5, 13], [-292, 2.5, 159, 8.5, 13], [-230, 3, 157, 8.5, 13],
  [-180, 3, 150, 8.5, 13], [-158, 3, 124, 8.5, 13], [-170, 3, 97, 8.5, 13], [-203, 3, 82, 8.5, 13], [-260, 3, 76, 8.5, 13], [-325, 3, 79, 8.5, 14],
  // Splashdown: the tight finishing sweep back to the line
  [-368, 3, 63, 9, 15], [-380, 3, 34, 9, 15], [-362, 3, 9, 9.5, 16], [-322, 3, 0, 10, 18],
  // (Runway Nine, before the line)
  [-220, 3, 0, 10.5, 18], [-110, 3, 0, 10.5, 18],
];
const M = CP.length;
export default {
  id: 'gantry',
  name: 'Gantry Point Launchway',
  blurb: 'Spaceport at dawn: two huge runways, the Countdown Esses and a hard stop at the Ignition Hairpin.',
  theme: 'spaceport',
  seed: 83,
  points: CP,
  sections: [
    { name: 'Runway Nine', a: 38, b: M + 2.4, kind: 'straight' },
    { name: 'Booster Sweep', a: 2.4, b: 7.4, kind: 'flowing' },
    { name: 'Countdown Esses', a: 7.4, b: 13, kind: 'esses' },
    { name: 'Ignition Hairpin', a: 13, b: 17.4 },
    { name: 'The Long Runway', a: 17.4, b: 23.4, kind: 'straight' },
    { name: 'Crawler Corner', a: 23.4, b: 27 },
    { name: 'Hangar Row', a: 27, b: 33.6 },
    { name: 'Splashdown', a: 33.6, b: 38 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
