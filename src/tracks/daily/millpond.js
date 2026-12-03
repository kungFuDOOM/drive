// Daily map `millpond`: a daily-only park circuit round a fairground meadow (original), Albert Park in character only.
// The ferris wheel sits in the infield the lap actually encircles. A lakeside crest, a walled boathouse chicane,
// a real hairpin and a banked jetty sweeper. Not a flat oval.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Parkway (pit straight, grandstands on the right, the wheel ahead in the meadow)
  [0, 2, 0, 10, 15], [120, 2, 0, 10, 15], [240, 2, 0, 10, 15],
  // Gate Sweep: fast right then a long left onto the far bank
  [305, 2.5, 10, 9, 16], [358, 3.5, 52, 9, 16], [388, 5, 118, 9, 15], [372, 7, 182, 9, 14],
  // Boathouse Chicane: walls, a genuine direction change
  [328, 8.5, 222, 7.5, 7], [278, 9.5, 204, 7.5, 6.5], [236, 11, 242, 7.5, 6.5], [188, 12.5, 226, 8, 8],
  // Lakeside Run: the crest along the far bank
  [115, 14.5, 252, 9, 15], [30, 16, 268, 9, 16], [-55, 16, 258, 9, 15], [-135, 14.5, 236, 9, 14],
  // Heron Hairpin
  [-210, 12, 230, 8.5, 11], [-262, 9.5, 188, 8.5, 12], [-236, 7.2, 142, 8, 11], [-180, 6, 148, 8, 12],
  // Reed Esses: one open S east of the hairpin
  [-95, 5.2, 168, 8, 13], [-20, 4.2, 128, 8, 14], [15, 3.4, 82, 8.5, 14], [-55, 2.8, 70, 9, 15],
  // Jetty Carousel
  [-140, 2.4, 78, 9.5, 16], [-225, 2.1, 58, 9.5, 15], [-185, 2, 6, 10, 15],
  [-110, 2, 0, 10, 15], [-50, 2, 0, 10, 15],
];
const M = CP.length;
export default {
  id: 'millpond',
  name: 'Millpond Park',
  blurb: 'Park circuit round the fairground wheel: boathouse walls, Heron Hairpin and a banked jetty sweeper.',
  theme: 'circuitDay',
  seed: 18,
  points: CP,
  // Jetty Carousel: right-hander onto the straight
  banking: [{ a: 23.2, b: 26.4, deg: 10, ramp: 36 }],
  sections: [
    { name: 'Parkway', a: 26.4, b: M + 2.5, kind: 'straight' },
    { name: 'Gate Sweep', a: 2.5, b: 6.6, kind: 'flowing' },
    { name: 'Boathouse Chicane', a: 6.6, b: 10.6 },
    { name: 'Lakeside Run', a: 10.6, b: 14.6, kind: 'straight' },
    { name: 'Heron Hairpin', a: 14.6, b: 18.6 },
    { name: 'Reed Esses', a: 18.6, b: 22.6, kind: 'flowing' },
    { name: 'Jetty Carousel', a: 22.6, b: 26.4, kind: 'flowing' },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
