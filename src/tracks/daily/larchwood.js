// Daily map `larchwood`: a daily-only short, steep ALPINE sprint (original), Spielberg-flavoured: three big uphill straights joined by tight corners, a summit bend, a dive down the far side and a snappy chicane home.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Lodge Straight (pit straight)
  [0, 0, 0, 9.5, 15], [110, 0, 0, 9.5, 15], [215, 0, 0, 9.5, 15],
  // Lodge Corner
  [287, 3, 0, 8, 12], [345, 6, 32, 8, 12],
  // Uphill Drag
  [378, 14, 85, 8, 12], [410, 22, 138, 8, 12], [398, 30, 190, 8, 12],
  // Switchback One
  [342, 34, 225, 8, 12], [344, 38, 263, 8, 12],
  // Switchback Two
  [395, 41.3, 290, 8, 12], [446, 44.7, 317, 8, 12], [443, 48, 342, 8, 12],
  // Pine Drop
  [374, 45.5, 354, 8, 12], [306, 43, 366, 8, 12], [237, 40.5, 378, 8, 12], [166, 38, 368, 8, 12], [90, 32.7, 330, 8, 12], [14, 27.3, 292, 8, 12], [-58, 22, 280, 8, 12],
  // Cowbell Sweep
  [-135, 18.7, 290, 8, 12], [-212, 15.3, 300, 8, 12], [-273, 12, 275, 8, 12], [-318, 9.3, 218, 8, 12], [-362, 6.7, 160, 8, 12], [-385, 4, 92, 8, 12],
  // Last Hairpin
  [-385, 2, 38, 8, 12], [-347, 0, 0, 8, 12], [-272, 0, 0, 8, 12],
  // (Lodge Straight, before the line)
  [-180, 0, 0, 9.5, 15], [-90, 0, 0, 9.5, 15],
];
const M = CP.length;
export default {
  id: 'larchwood',
  name: 'Larchwood Sprint',
  blurb: 'Short, steep alpine sprint: a big climb, the Summit Bend, a plunge down the far side and a snappy chicane home.',
  theme: 'alpine',
  seed: 52,
  points: CP,
  sections: [
    { name: 'Lodge Straight', a: 28.6, b: M + 2.6, kind: 'straight' },
    { name: 'Lodge Corner', a: 2.6, b: 4.6 },
    { name: 'Uphill Drag', a: 4.6, b: 7.6, kind: 'climb' },
    { name: 'Switchback One', a: 7.6, b: 9.6 },
    { name: 'Switchback Two', a: 9.6, b: 12.6 },
    { name: 'Pine Drop', a: 12.6, b: 19.6, kind: 'drop' },
    { name: 'Cowbell Sweep', a: 19.6, b: 25.6, kind: 'flowing' },
    { name: 'Last Hairpin', a: 25.6, b: 28.6 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
