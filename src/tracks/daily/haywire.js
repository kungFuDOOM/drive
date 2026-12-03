// Daily map `haywire`: a daily-only orchard hillside of SWITCHBACKS (original): three stacked hairpins on a farm slope, each leg a little higher than the last, then a long falling run back to the line.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Orchard Straight (pit straight)
  [0, 10, 0, 10, 18], [110, 10, 0, 10, 18], [215, 10, 0, 10, 18],
  // Hairpin One
  [307, 10, 0, 8.5, 15], [345, 10, 38, 8.5, 15], [345, 11.5, 57, 8.5, 15], [307, 13, 95, 8.5, 15],
  // Hairpin Two
  [205, 13.8, 95, 8.5, 15], [102, 14.5, 95, 8.5, 15], [0, 15.2, 95, 8.5, 15], [-40, 16, 135, 8.5, 15], [-40, 17.5, 155, 8.5, 15], [0, 19, 195, 8.5, 15],
  // Hairpin Three
  [83, 19.8, 195, 8.5, 15], [167, 20.5, 195, 8.5, 15], [250, 21.2, 195, 8.5, 15], [290, 22, 235, 8.5, 15], [290, 23.5, 255, 8.5, 15], [250, 25, 295, 8.5, 15],
  // Falling Run
  [151, 23.4, 295, 8.5, 15], [51, 21.9, 295, 8.5, 15], [-48, 20.3, 295, 8.5, 15], [-147, 18.7, 295, 8.5, 15], [-247, 17.1, 295, 8.5, 15], [-346, 15.6, 295, 8.5, 15], [-390, 14, 251, 8.5, 15],
  // Last Bale
  [-390, 12.7, 148, 8.5, 15], [-390, 11.3, 44, 8.5, 15], [-346, 10, 0, 8.5, 15], [-272, 10, 0, 8.5, 15],
  // (Orchard Straight, before the line)
  [-180, 10, 0, 10, 18], [-90, 10, 0, 10, 18],
];
const M = CP.length;
export default {
  id: 'haywire',
  name: 'Haywire Switchbacks',
  blurb: 'Orchard hillside switchbacks: three stacked hairpins climbing the slope and a long falling run home.',
  theme: 'orchard',
  seed: 19,
  points: CP,
  sections: [
    { name: 'Orchard Straight', a: 29.6, b: M + 2.6, kind: 'straight' },
    { name: 'Hairpin One', a: 2.6, b: 6.6 },
    { name: 'Hairpin Two', a: 6.6, b: 12.6 },
    { name: 'Hairpin Three', a: 12.6, b: 18.6 },
    { name: 'Falling Run', a: 18.6, b: 25.6, kind: 'drop' },
    { name: 'Last Bale', a: 25.6, b: 29.6 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
