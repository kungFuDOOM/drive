// Daily map `pinatapass`: a daily-only anticlockwise FIESTA road course on the mountain shelf (original): a flat-out first sweep, a drop into the Bullring hairpin, a climb through the Cantina Chicane and a long diagonal back to the line.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Fiesta Mile (pit straight)
  [0, 12, 0, 10.5, 18], [110, 12, 0, 10.5, 18], [215, 12, 0, 10.5, 18],
  // Sol Sweep
  [303, 12, -8, 9, 15], [390, 12, -16, 9, 15], [442, 12, -58, 9, 15], [473, 11, -152, 9, 15], [453, 10, -214, 9, 15],
  // Bullring Hairpin
  [372, 8, -276, 9, 15], [317, 6, -268, 9, 15], [273, 4.5, -207, 9, 15], [212, 3, -186, 9, 15],
  // Cantina Chicane
  [148, 4.5, -204, 9, 15], [93, 6, -179, 9, 15], [77, 7.5, -146, 9, 15], [29, 9, -136, 9, 15],
  // Mariachi Rise
  [-15, 10.3, -172, 9, 15], [-59, 11.7, -209, 9, 15], [-128, 13, -247, 9, 15], [-222, 14.5, -278, 9, 15], [-287, 16, -261, 9, 15],
  // Long Diagonal
  [-325, 15.3, -220, 9, 15], [-363, 14.7, -179, 9, 15], [-385, 14, -110, 9, 15],
  // Last Fiesta
  [-375, 13, -39, 9, 15], [-331, 12, 0, 9, 15], [-272, 12, 0, 9, 15],
  // (Fiesta Mile, before the line)
  [-180, 12, 0, 10.5, 18], [-90, 12, 0, 10.5, 18],
];
const M = CP.length;
export default {
  id: 'pinatapass',
  name: 'Piñata Pass',
  blurb: 'Anticlockwise fiesta road course: a flat-out sweep, the Bullring hairpin, a Cantina chicane and a long diagonal home.',
  theme: 'fiesta',
  seed: 77,
  points: CP,
  sections: [
    { name: 'Fiesta Mile', a: 26.6, b: M + 2.6, kind: 'straight' },
    { name: 'Sol Sweep', a: 2.6, b: 7.6, kind: 'flowing' },
    { name: 'Bullring Hairpin', a: 7.6, b: 11.6, kind: 'drop' },
    { name: 'Cantina Chicane', a: 11.6, b: 15.6 },
    { name: 'Mariachi Rise', a: 15.6, b: 20.6, kind: 'climb' },
    { name: 'Long Diagonal', a: 20.6, b: 23.6 },
    { name: 'Last Fiesta', a: 23.6, b: 26.6 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
