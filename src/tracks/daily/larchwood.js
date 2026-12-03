// Daily map `larchwood`: a daily-only ALPINE sprint (original), Spielberg in character only.
// A walled right starts a steep drag, a summit hairpin, a kinked blind plunge (the signature) and a
// banked carousel off the meadow. The timber lodge sits in that meadow, beside the hairpin.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Lodge Straight (pit straight, valley floor)
  [0, 0, 0, 9.5, 15], [130, 0, 0, 9.5, 15], [260, 0, 0, 9.5, 15],
  // Bell Turn: walls close in as the road leaves the valley
  [332, 4, 14, 8, 7], [392, 11, 62, 7.5, 6.5], [428, 19, 128, 7.5, 7],
  // Uphill Drag, switchbacking but staying on the east wall
  [404, 27, 196, 8, 12], [338, 34, 246, 7.5, 11], [268, 39, 228, 7.5, 11], [210, 43, 276, 7.5, 11], [168, 45.5, 338, 8, 12],
  // Summit Hairpin
  [118, 46, 392, 8.5, 12], [55, 46, 366, 8.5, 12], [82, 44, 308, 8, 11],
  // Ridge
  [140, 42, 270, 8, 13], [100, 39, 236, 8, 12],
  // Pine Plunge: a blind left-right, always falling toward the valley (x keeps decreasing)
  [48, 34, 214, 7.5, 9], [5, 28, 188, 7.5, 8], [-42, 22, 208, 7.5, 8], [-92, 16, 176, 8, 10],
  [-142, 10, 152, 8.5, 13], [-198, 5, 122, 9, 15],
  // Cowbell Carousel: fast banked right along the valley
  [-255, 2.4, 86, 9.5, 16], [-312, 0.8, 46, 9.5, 15], [-268, 0, 8, 9.5, 15],
  // (Lodge Straight, before the line)
  [-175, 0, 0, 9.5, 15], [-85, 0, 0, 9.5, 15],
];
const M = CP.length;
export default {
  id: 'larchwood',
  name: 'Larchwood Sprint',
  blurb: 'Alpine sprint: a walled climb, the summit hairpin, a blind kinked plunge and the banked Cowbell Carousel.',
  theme: 'alpine',
  seed: 52,
  points: CP,
  // Cowbell Carousel: right-hander off the plunge, eased out before the straight
  banking: [{ a: 21.4, b: 25.2, deg: 13, ramp: 40 }],
  sections: [
    { name: 'Lodge Straight', a: 25.4, b: M + 2.5, kind: 'straight' },
    { name: 'Bell Turn', a: 2.5, b: 5.6 },
    { name: 'Uphill Drag', a: 5.6, b: 10.6, kind: 'climb' },
    { name: 'Summit Hairpin', a: 10.6, b: 13.6 },
    { name: 'Ridge', a: 13.6, b: 15.6, kind: 'straight' },
    { name: 'Pine Plunge', a: 15.6, b: 21.4, kind: 'drop' },
    { name: 'Cowbell Carousel', a: 21.4, b: 25.4, kind: 'flowing' },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
