// Daily map `haywire`: a daily-only orchard hillside of SWITCHBACKS (original). A silo hairpin with the
// red barn in its pocket, a terrace between the water mill and the lane barn, a banked hayloft along
// the hill barns, then The Corkscrew: a hook over the crest and a falling run down the open west
// slope. The orchard theme anchors its barns and mill at fixed ground (orchard.js); each corner is
// drawn so that anchor sits just off the asphalt, in view.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Press Straight (pit straight, valley floor). The west barn is just south of Last Bale.
  [0, 8, 0, 10, 18], [100, 8, 0, 10, 18], [155, 8, 0, 10, 18],
  // Gate Bend: fast left, the slope starts
  [315, 9.5, 18, 9, 16], [368, 12, 62, 8.5, 15], [402, 15, 118, 8.5, 14],
  // Silo Hairpin: open left 180. Red barn (380, 190) sits in the pocket.
  [422, 17, 175, 8.5, 14], [428, 19.5, 238, 9, 13], [368, 21.5, 282, 9, 13],
  [305, 23, 258, 8.5, 13], [255, 24, 198, 8.5, 14],
  // Mill Terrace: westbound, mill (-95, 170) to the south, lane barn (-100, 255) to the north
  [170, 25.5, 208, 8.5, 15], [80, 27, 210, 8.5, 15], [0, 28.2, 206, 8.5, 14], [-78, 29.2, 198, 8.5, 13],
  // Mill Switch: right-hander onto the hill. It tops out south of the corkscrew's return.
  [-145, 31, 240, 8.5, 13], [-182, 33, 298, 9, 13], [-128, 34.4, 346, 9, 13], [-42, 35.2, 360, 9, 13],
  // Hayloft: banked. Hill barn (60, 320) and top barn (160, 400) sit off the verge.
  [42, 34.6, 392, 9.5, 14], [96, 32.2, 436, 9.5, 14], [160, 29, 468, 9.2, 14],
  // The Corkscrew: a wide hook off the hayloft, clear of the switch, then down to the join.
  [200, 25, 498, 9, 14], [148, 21, 532, 8.6, 14], [62, 17, 524, 8.4, 14], [-18, 14, 492, 8.2, 14],
  [-125, 11.2, 455, 8.2, 14], [-215, 9.4, 380, 8.4, 15], [-252, 8.4, 265, 8.6, 15], [-246, 8, 165, 9, 16],
  [-252, 8, 86, 9.4, 16],
  [-318, 8, 60, 9.6, 16], [-348, 8, 28, 10, 16],
  [-300, 8, 10, 10, 17], [-250, 8, 0, 10, 18], [-130, 8, 0, 10, 18],
];
const M = CP.length;
export default {
  id: 'haywire',
  name: 'Haywire Switchbacks',
  blurb: 'Orchard hillside: a silo hairpin, the mill terrace, a banked hayloft and The Corkscrew down to the straight.',
  theme: 'orchard',
  seed: 19,
  points: CP,
  // Hayloft and the Corkscrew hairpin: in after the Mill Switch, out on the way down the west slope
  banking: [{ a: 18.3, b: 25.4, deg: 12, ramp: 42 }],
  sections: [
    { name: 'Press Straight', a: 33.4, b: M + 2.4, kind: 'straight' },
    { name: 'Gate Bend', a: 2.4, b: 5.5, kind: 'climb' },
    { name: 'Silo Hairpin', a: 5.5, b: 10.6 },
    { name: 'Mill Terrace', a: 10.6, b: 14.5, kind: 'climb' },
    { name: 'Mill Switch', a: 14.5, b: 18.5 },
    { name: 'Hayloft', a: 18.5, b: 21.6, kind: 'flowing' },
    { name: 'The Corkscrew', a: 21.6, b: 30.2, kind: 'drop' },
    { name: 'Last Bale', a: 30.2, b: 33.4 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
