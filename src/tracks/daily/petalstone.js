// Daily map `petalstone`: a daily-only STREET circuit round a white-marble capital in cherry-blossom week (original). A broad parade
// avenue, square city corners, a climb to Laurel Circle round the obelisk, the long run beside the reflecting pool and a tight way home.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Parade Avenue (pit straight)
  [0, 4, 0, 10, 8], [110, 4, 0, 10, 8], [215, 4, 0, 10, 8],
  // Treasury Corner: square right
  [268, 4, 2, 9, 10], [294, 4, 16, 8.5, 8], [300, 4, 45, 8.5, 7], [300, 4.5, 105, 8.5, 6.5],
  // Archive Jog: right then left between the museums
  [292, 5, 138, 8, 7], [266, 5, 150, 8, 7], [236, 5.5, 158, 8, 7], [224, 6, 188, 8, 7], [224, 7, 232, 8, 6.5],
  // Capitol Rise: left, and climb to the circle
  [236, 8, 262, 8, 8], [266, 9, 276, 8, 7], [315, 11, 278, 8, 7],
  // Laurel Circle: flick left, then a long right round the obelisk, flick left out
  [350, 12, 264, 8.5, 7], [385, 12.5, 250, 9, 8], [424, 12.5, 261, 9, 8], [448, 12.5, 294, 9, 8], [446, 12, 335, 9, 8],
  [420, 11.5, 365, 9, 8], [390, 11, 382, 8.5, 7], [376, 10, 410, 8.5, 7],
  // Terrace Drop: right and downhill onto the pool road
  [352, 8, 436, 8.5, 9], [315, 6, 445, 9, 9],
  // Mirror Mile: flat out beside the reflecting pool, with the Fountain Chicane half way
  [230, 4, 445, 9.5, 7], [130, 4, 445, 9.5, 7], [86, 4, 443, 8, 9], [62, 4, 429, 7.5, 8], [32, 4, 427, 7.5, 8], [8, 4, 441, 8, 9],
  [-40, 4, 445, 9.5, 7], [-120, 4, 445, 9.5, 8],
  // Embassy Row: right at the end of the pool and north
  [-168, 4, 443, 9, 12], [-196, 4, 424, 8.5, 9], [-200, 4, 390, 8.5, 7], [-200, 4.5, 305, 8.5, 6.5],
  // Lantern Steps: left then right
  [-210, 5, 273, 8, 7], [-238, 5, 259, 8, 7], [-304, 5, 252, 8, 7], [-334, 5, 236, 8, 8], [-346, 5, 204, 8.5, 7],
  [-348, 4.5, 130, 8.5, 7], [-346, 4, 66, 8.5, 8],
  // Marble Sweep: the tight final right back onto the avenue
  [-336, 4, 31, 9, 9], [-310, 4, 7, 9.5, 9], [-272, 4, 0, 10, 8],
  // (Parade Avenue, before the line)
  [-180, 4, 0, 10, 8], [-90, 4, 0, 10, 8],
];
const M = CP.length;
export default {
  id: 'petalstone',
  name: 'Petalstone Parade',
  blurb: 'Street circuit through a marble capital in blossom: Laurel Circle, the Mirror Mile and a tight run home.',
  theme: 'capital',
  seed: 57,
  points: CP,
  sections: [
    { name: 'Parade Avenue', a: 45, b: M + 2.6, kind: 'straight' },
    { name: 'Treasury Corner', a: 2.6, b: 6.4 },
    { name: 'Archive Jog', a: 6.4, b: 11.4 },
    { name: 'Capitol Rise', a: 11.4, b: 14.6, kind: 'climb' },
    { name: 'Laurel Circle', a: 14.6, b: 22.4, kind: 'flowing' },
    { name: 'Terrace Drop', a: 22.4, b: 24.6, kind: 'drop' },
    { name: 'Mirror Mile', a: 24.6, b: 26.4, kind: 'straight' },
    { name: 'Fountain Chicane', a: 26.4, b: 30.6 },
    { name: 'Embassy Row', a: 30.6, b: 36 },
    { name: 'Lantern Steps', a: 36, b: 41.6 },
    { name: 'Marble Sweep', a: 41.6, b: 45 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
