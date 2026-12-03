// Daily map `mosshollow`: a daily-only tight FOREST circuit (original). Dripwood is one flowing valley;
// this one is a gully of direction changes. Bramble into Fern Esses, a drop to the stream, a blind
// log-bridge crest with the fire-tower clearing on the inside, a chicane, and a climb home. The forest
// theme plants its watchtower in the most open ground near the middle, which this loop leaves inside
// Root Hairpin and The Crossing.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Hollow Straight (pit straight, on the ridge above the gully)
  [0, 16, 0, 9.5, 14], [125, 16, 0, 9.5, 14], [245, 16, 0, 9.5, 14],
  // Bramble: fast right, one step up into the trees
  [312, 16.6, 22, 8.6, 12], [358, 17.2, 78, 8.1, 11], [382, 17, 145, 8, 11],
  // Fern Esses: left, right, left, each a little tighter, starting down
  [348, 15.4, 206, 7.8, 10], [286, 13.6, 252, 7.8, 10], [242, 11.6, 310, 7.8, 10],
  [304, 9.4, 362, 8, 11], [366, 7.4, 408, 8, 11],
  // Root Hairpin: down onto the stream bed. The inside of the turn is the tower clearing.
  [402, 5.2, 458, 8.4, 12], [338, 3.2, 498, 8.6, 12], [262, 2.2, 486, 8.4, 12],
  [208, 2.4, 436, 8, 11], [198, 3.4, 372, 8, 11],
  // The Crossing: up over the log bridge (walls close in) and off the far side
  [158, 7.2, 326, 7.7, 8], [114, 12.2, 292, 7.4, 4.2], [68, 14.2, 324, 7.4, 4.2], [36, 10.4, 376, 7.8, 8],
  // Owl Chicane
  [-28, 8.6, 348, 8, 10], [-86, 7.2, 286, 8, 11], [-48, 6.4, 222, 8, 11], [-112, 7.6, 166, 8.3, 12],
  // Moss Climb: flowing uphill, swung wide of the straight so the join stays open
  [-178, 10, 128, 8.6, 13], [-248, 12.4, 108, 9, 14], [-318, 14.4, 78, 9.2, 14],
  // Last Log
  [-352, 16, 36, 9.4, 14], [-318, 16, 8, 9.5, 14], [-230, 16, 0, 9.5, 14], [-115, 16, 0, 9.5, 14],
];
const M = CP.length;
export default {
  id: 'mosshollow',
  name: 'Moss Hollow',
  blurb: 'Twisty forest gully: fern esses, a stream hairpin and a blind crest over the log bridge.',
  theme: 'forest',
  seed: 33,
  points: CP,
  // camber through the hairpin and onto the bridge, gone before Owl Chicane
  banking: [{ a: 11.2, b: 17.2, deg: -8, ramp: 34 }],
  sections: [
    { name: 'Hollow Straight', a: 28.4, b: M + 2.5, kind: 'straight' },
    { name: 'Bramble', a: 2.5, b: 5.6, kind: 'flowing' },
    { name: 'Fern Esses', a: 5.6, b: 10.6, kind: 'esses' },
    { name: 'Root Hairpin', a: 10.6, b: 15.5, kind: 'drop' },
    { name: 'The Crossing', a: 15.5, b: 19.5 },
    { name: 'Owl Chicane', a: 19.5, b: 23.5 },
    { name: 'Moss Climb', a: 23.5, b: 26.6, kind: 'climb' },
    { name: 'Last Log', a: 26.6, b: 28.4 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
