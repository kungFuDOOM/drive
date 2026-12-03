// Daily map `torii`: a daily-only anticlockwise road course in farm country under a big gate (original), Suzuka-flavoured: a fast first turn, three quick S-bends, the Degner pair, a long back straight, a double-apex Spoon, a flat-out 130R-style left and a final left home.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Gate Straight (pit straight)
  [0, 0, 0, 10, 18], [110, 0, 0, 10, 18], [215, 0, 0, 10, 18],
  // First Turn
  [275, 0, -3, 8.5, 15], [320, 0, -25, 8.5, 15], [345, 1, -70, 8.5, 15],
  // S-Bends
  [338, 2, -125, 8.5, 15], [362, 3, -182, 8.5, 15], [334, 4, -240, 8.5, 15],
  // Degner Pair
  [345, 5, -300, 8.5, 15], [322, 5, -352, 8.5, 15], [270, 4, -388, 8.5, 15],
  // Back Straight
  [190, 4, -398, 8.5, 15], [100, 3, -400, 8.5, 15],
  // Spoon
  [30, 2, -392, 8.5, 15], [-12, 1, -368, 8.5, 15], [-32, 0, -325, 8.5, 15], [-34, 0, -285, 8.5, 15],
  // Hairpin
  [-52, 0, -245, 8.5, 15], [-95, 1, -225, 8.5, 15],
  // Long Left
  [-160, 1, -222, 8.5, 15], [-230, 1, -220, 8.5, 15], [-300, 1, -206, 8.5, 15], [-345, 1, -175, 8.5, 15], [-362, 0, -120, 8.5, 15], [-360, 0, -70, 8.5, 15],
  // Final Left
  [-335, 0, -28, 8.5, 15], [-290, 0, -5, 8.5, 15], [-272, 0, 0, 8.5, 15],
  // (Gate Straight, before the line)
  [-180, 0, 0, 10, 18], [-90, 0, 0, 10, 18],
];
const M = CP.length;
export default {
  id: 'torii',
  name: 'Torii Ring',
  blurb: 'Anticlockwise road course: three quick S-bends, the Degner pair, a double-apex Spoon and a flat-out left to finish.',
  theme: 'circuitDay',
  seed: 47,
  points: CP,
  sections: [
    { name: 'Gate Straight', a: 28.6, b: M + 2.6, kind: 'straight' },
    { name: 'First Turn', a: 2.6, b: 5.6 },
    { name: 'S-Bends', a: 5.6, b: 8.6, kind: 'flowing' },
    { name: 'Degner Pair', a: 8.6, b: 11.6 },
    { name: 'Back Straight', a: 11.6, b: 13.6, kind: 'straight' },
    { name: 'Spoon', a: 13.6, b: 17.6 },
    { name: 'Hairpin', a: 17.6, b: 19.6 },
    { name: 'Long Left', a: 19.6, b: 25.6, kind: 'flowing' },
    { name: 'Final Left', a: 25.6, b: 28.6 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
