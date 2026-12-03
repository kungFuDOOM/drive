// Daily map `pinatapass`: a daily-only anticlockwise fiesta road course (original).
// Off the high shelf and down into the Bullring, a long banked bowl the grandstands wrap, then a walled
// chicane and a crest that stays north of the bowl. Marigolds, bunting and the stadium all key off the banking.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Fiesta Mile (pit straight, on the shelf)
  [0, 16, 0, 10, 15], [130, 16, 0, 10, 15], [255, 16, 0, 10, 15],
  // Sol Sweep: fast left, the shelf starts to fall away. Stays on the east side.
  [318, 15.5, 12, 9, 15], [372, 14.4, 55, 9, 15], [414, 12.8, 118, 9, 14], [432, 10.5, 182, 8.5, 13],
  // Shelf Drop
  [412, 7.6, 234, 8.5, 12], [368, 5.2, 276, 9, 11],
  // The Bullring: long banked left along the north of the bowl, then down its west wall
  [305, 4, 308, 10.5, 10], [235, 3.5, 304, 10.5, 10], [175, 3.5, 262, 10.5, 9], [140, 3.6, 210, 10.5, 9], [155, 4.4, 158, 10, 10],
  // Cantina Chicane: climbs away to the west, never folding back onto the bowl
  [100, 6.5, 128, 8, 9], [40, 9, 168, 7.5, 6.5], [72, 11.4, 228, 7.5, 6.5], [8, 13.4, 286, 7.5, 7],
  // Mariachi Rise: the crest, north of the bowl
  [-48, 15.2, 345, 9, 14], [-120, 16.4, 378, 9, 14], [-190, 16, 356, 9, 14],
  // West Drop
  [-220, 13.2, 318, 8.5, 12], [-258, 10.2, 250, 8, 11], [-242, 8.4, 185, 8, 12], [-275, 12.4, 135, 8.5, 13],
  // Last Piñata: short apex west of the mile, then back to the line
  [-310, 15.2, 92, 9, 14], [-365, 16, 30, 9.5, 15], [-290, 16, 3, 10, 15],
  // (Fiesta Mile, before the line)
  [-165, 16, 0, 10, 15], [-80, 16, 0, 10, 15],
];
const M = CP.length;
export default {
  id: 'pinatapass',
  name: 'Piñata Pass',
  blurb: 'Fiesta road course: off the shelf into the banked Bullring, then the Cantina chicane and a crest climb.',
  theme: 'fiesta',
  seed: 77,
  points: CP,
  // The Bullring only. Negative: a left-hander, high side on the outside where the stands go.
  banking: [{ a: 8.4, b: 14.2, deg: -16, ramp: 46 }],
  sections: [
    { name: 'Fiesta Mile', a: 28.2, b: M + 2.5, kind: 'straight' },
    { name: 'Sol Sweep', a: 2.5, b: 6.6, kind: 'flowing' },
    { name: 'Shelf Drop', a: 6.6, b: 8.5, kind: 'drop' },
    { name: 'The Bullring', a: 8.5, b: 13.6, kind: 'flowing' },
    { name: 'Cantina Chicane', a: 13.6, b: 17.6 },
    { name: 'Mariachi Rise', a: 17.6, b: 20.6, kind: 'climb' },
    { name: 'West Drop', a: 20.6, b: 24.6, kind: 'drop' },
    { name: 'Last Piñata', a: 24.6, b: 28.2 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
