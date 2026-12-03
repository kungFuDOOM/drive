// Daily map `orbitdelta`: a daily-only spaceport TRIANGLE circuit at dusk (original): a huge flat apron straight, a hard turn at the launch complex, a long diagonal runway with a fast kink, a hairpin at the apex and a diagonal sprint home.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Apron Straight (pit straight)
  [0, 3, 0, 11.5, 21], [110, 3, 0, 11.5, 21], [215, 3, 0, 11.5, 21],
  // Launch Corner
  [289, 3, 0, 10, 18], [363, 3, 0, 10, 18], [437, 3, 0, 10, 18], [460, 3, 38, 10, 18], [450, 3, 57, 10, 18], [395, 3, 119, 10, 18],
  // Runway Kink
  [343, 3, 155, 10, 18], [291, 3, 190, 10, 18], [226, 3, 248, 10, 18],
  // Apex Hairpin
  [181, 3.3, 301, 10, 18], [136, 3.7, 354, 10, 18], [76, 4, 363, 10, 18], [59, 4, 352, 10, 18], [-6, 4, 304, 10, 18],
  // Return Runway
  [-81, 3.7, 241, 10, 18], [-156, 3.3, 178, 10, 18], [-226, 3, 124, 10, 18],
  // Last Gantry
  [-292, 3, 75, 10, 18], [-359, 3, 26, 10, 18], [-351, 3, 0, 10, 18], [-272, 3, 0, 10, 18],
  // (Apron Straight, before the line)
  [-180, 3, 0, 11.5, 21], [-90, 3, 0, 11.5, 21],
];
const M = CP.length;
export default {
  id: 'orbitdelta',
  name: 'Orbit Delta',
  blurb: 'Spaceport triangle: apron straight, a fast kinked diagonal runway, the Apex Hairpin and a sprint back down the other side.',
  theme: 'spaceport',
  seed: 88,
  points: CP,
  sections: [
    { name: 'Apron Straight', a: 23.6, b: M + 2.6, kind: 'straight' },
    { name: 'Launch Corner', a: 2.6, b: 8.6 },
    { name: 'Runway Kink', a: 8.6, b: 11.6, kind: 'flowing' },
    { name: 'Apex Hairpin', a: 11.6, b: 16.6 },
    { name: 'Return Runway', a: 16.6, b: 19.6, kind: 'flowing' },
    { name: 'Last Gantry', a: 19.6, b: 23.6 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
