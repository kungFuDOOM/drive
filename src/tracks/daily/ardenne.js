// Daily map `ardenne`: a daily-only fast FOREST road course through a deep valley (original), Spa-flavoured: a tight hairpin, a plunge into a compression and the climb out, a long ridge straight, a chicane, a double-apex right, then the quick sweepers home.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Valley Straight (pit straight)
  [0, 14, 0, 10, 15], [110, 14, 0, 10, 15], [215, 14, 0, 10, 15],
  // Source Hairpin
  [270, 14, 2, 8.5, 12], [318, 14, 22, 8.5, 12], [335, 13, 62, 8.5, 12], [320, 12, 100, 8.5, 12], [285, 11, 116, 8.5, 12],
  // Cascade
  [245, 6, 118, 8.5, 12], [212, 2, 112, 8.5, 12], [182, 4, 122, 8.5, 12],
  // Raidillon
  [160, 11, 152, 8.5, 12], [165, 18, 190, 8.5, 12], [182, 23, 240, 8.5, 12], [190, 25, 310, 8.5, 12],
  // Ridge Straight
  [196, 25, 380, 8.5, 12], [200, 24, 440, 8.5, 12],
  // Combes Chicane
  [214, 23, 482, 8.5, 12], [190, 22, 508, 8.5, 12], [205, 21, 534, 8.5, 12],
  // Pouhon
  [170, 19, 566, 8.5, 12], [120, 16, 576, 8.5, 12], [70, 13, 560, 8.5, 12], [30, 10, 525, 8.5, 12], [18, 8, 480, 8.5, 12],
  // Stavelot
  [22, 7, 430, 8.5, 12], [0, 6, 392, 8.5, 12], [-40, 6, 360, 8.5, 12], [-100, 5, 350, 8.5, 12],
  // Blanchimont
  [-170, 5, 350, 8.5, 12], [-250, 5, 325, 8.5, 12], [-320, 4, 275, 8.5, 12], [-360, 4, 215, 8.5, 12],
  // Bus Stop
  [-378, 4, 160, 8.5, 12], [-366, 3, 110, 8.5, 12], [-346, 3, 76, 8.5, 12], [-368, 3, 48, 8.5, 12], [-340, 3, 22, 8.5, 12], [-300, 3, 6, 8.5, 12], [-272, 3, 0, 8.5, 12],
  // (Valley Straight, before the line)
  [-180, 14, 0, 10, 15], [-90, 14, 0, 10, 15],
];
const M = CP.length;
export default {
  id: 'ardenne',
  name: 'Ardenne Ridge',
  blurb: 'Fast forest road course: a hairpin, the Cascade compression and climb, a ridge straight and the double-apex Pouhon.',
  theme: 'forest',
  seed: 91,
  points: CP,
  sections: [
    { name: 'Valley Straight', a: 39.6, b: M + 2.6, kind: 'straight' },
    { name: 'Source Hairpin', a: 2.6, b: 7.6 },
    { name: 'Cascade', a: 7.6, b: 10.6, kind: 'drop' },
    { name: 'Raidillon', a: 10.6, b: 14.6, kind: 'climb' },
    { name: 'Ridge Straight', a: 14.6, b: 16.6, kind: 'straight' },
    { name: 'Combes Chicane', a: 16.6, b: 19.6 },
    { name: 'Pouhon', a: 19.6, b: 24.6, kind: 'flowing' },
    { name: 'Stavelot', a: 24.6, b: 28.6 },
    { name: 'Blanchimont', a: 28.6, b: 32.6, kind: 'flowing' },
    { name: 'Bus Stop', a: 32.6, b: 39.6 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
