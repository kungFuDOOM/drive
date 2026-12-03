// Daily map `orbitdelta`: a daily-only spaceport triangle at dusk (original).
// Apron straight, a rising banked sweeper into the Countdown Esses (the 5-4-3-2-1 boards sit on these apexes),
// a hairpin at the point, then a crested return runway with a fast kink. The rocket pad is the infield.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Apron Straight (pit straight)
  [0, 3, 0, 11, 15], [140, 3, 0, 11, 15], [280, 3, 0, 11, 15], [400, 3, 0, 11, 15],
  // Launch Berm: rises and bends left toward the complex
  [456, 4.8, 8, 10, 14], [470, 7.2, 46, 10, 13], [466, 9.6, 82, 9.5, 12], [474, 10.6, 108, 9, 12],
  // Countdown Esses: apexes are the countdown boards, each bend shorter
  [478, 10.5, 126, 8.5, 11], [546, 9.2, 156, 8.5, 11], [606, 8, 125, 8.5, 10], [657, 7, 157, 8, 10], [699, 6.2, 127, 8, 11],
  // Apex Hairpin
  [748, 5.4, 148, 8.5, 14], [788, 4.6, 192, 9, 16], [762, 4, 242, 9.5, 16], [708, 3.8, 270, 9.5, 15],
  // Return Runway
  [610, 4.2, 252, 10.5, 16], [490, 6, 228, 10.5, 16], [380, 8.5, 198, 10, 14],
  // Orbit Kink: a fast lift over the crest
  [300, 11, 214, 9.5, 13], [225, 9.5, 176, 9.5, 13], [145, 6.5, 148, 10, 15],
  [80, 4.8, 138, 10.5, 16], [0, 3.8, 128, 10.5, 16], [-80, 3.4, 120, 11, 15],
  // Reentry: short apex west of the apron, then straight back to the line
  [-155, 3.1, 88, 11, 15], [-220, 3, 24, 11, 15], [-160, 3, 2, 11, 15],
  // (Apron Straight, before the line)
  [-80, 3, 0, 11, 15],
];
const M = CP.length;
export default {
  id: 'orbitdelta',
  name: 'Orbit Delta',
  blurb: 'Spaceport triangle: a banked launch berm, the Countdown Esses, Apex Hairpin and a crested return kink.',
  theme: 'spaceport',
  seed: 88,
  points: CP,
  // Launch Berm: left-hander, banking eases out before the esses
  banking: [{ a: 4.2, b: 8.4, deg: -12, ramp: 40 }],
  sections: [
    { name: 'Apron Straight', a: 27.2, b: M + 3.4, kind: 'straight' },
    { name: 'Launch Berm', a: 3.4, b: 7.6, kind: 'climb' },
    { name: 'Countdown Esses', a: 7.6, b: 12.8, kind: 'esses' },
    { name: 'Apex Hairpin', a: 12.8, b: 16.8 },
    { name: 'Return Runway', a: 16.8, b: 19.8, kind: 'straight' },
    { name: 'Orbit Kink', a: 19.8, b: 22.8, kind: 'flowing' },
    { name: 'Reentry', a: 22.8, b: 27.2 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
