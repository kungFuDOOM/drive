// Daily map `cider`: a daily-only parkland road course through autumn orchard country (original). A roller-coaster of short crests
// and dips: The Applecore (blind rise, steep left-right drop) compresses into the Press House Carousel, then a long climb home.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Orchard Straight (pit straight, on top of the ridge)
  [0, 24, 0, 9.5, 17], [110, 24, 0, 9.5, 17], [215, 24, 0, 9.5, 17],
  // Windfall: a fast right that falls away
  [280, 23, 11, 9, 18], [320, 20.5, 47, 9, 18], [327, 17, 102, 9, 17],
  // Pumpkin Rollers: dip, crest, dip
  [316, 14.5, 152, 8.5, 17], [333, 19, 214, 8.5, 17], [350, 15, 272, 8.5, 17],
  [338, 16.5, 324, 9, 17], [297, 19.5, 355, 9, 17],
  // Hayride: west along the hollow, then up to the blind crest
  [232, 16, 362, 8.5, 16], [168, 19.5, 346, 8.5, 16], [105, 20.5, 358, 8.5, 16], [48, 25.5, 361, 8.5, 15],
  // The Applecore: over the top, down through left then right
  [10, 25.5, 362, 8.5, 14], [-19, 22, 378, 8.5, 15], [-37, 17, 410, 8.5, 15], [-66, 12, 431, 9, 16],
  // Press House Carousel: constant-radius right, down into the bottom and back up
  [-110, 8.5, 438, 9.5, 17], [-148, 6.5, 428, 9.5, 17], [-175, 6, 401, 9.5, 17], [-185, 7, 363, 9.5, 17],
  [-175, 8.5, 325, 9.5, 17], [-148, 10, 298, 9.5, 17], [-110, 11, 288, 9.5, 17],
  // Mill Race: right-hand run past the barns, then a left that doubles back to the water mill
  [-55, 11.5, 285, 9, 16], [-20, 11, 266, 8.5, 15], [-14, 10, 237, 8.5, 15], [-37, 9, 214, 8.5, 15], [-80, 8, 207, 9, 16],
  [-170, 6.5, 215, 9, 17], [-265, 6, 222, 9, 17], [-338, 7, 207, 9, 18],
  // Cider Climb: the long uphill drag home
  [-382, 9, 172, 9.5, 17], [-399, 13, 122, 9.5, 17], [-399, 17.5, 74, 9.5, 17],
  // Last Pressing: the final right onto the straight
  [-381, 20.5, 31, 9.5, 17], [-342, 22.5, 7, 9.5, 17], [-285, 23.7, 0, 9.5, 17],
  // (Orchard Straight, before the line)
  [-200, 24, 0, 9.5, 17], [-100, 24, 0, 9.5, 17],
];
const M = CP.length;
export default {
  id: 'cider',
  name: 'Cider Hollow',
  blurb: 'Autumn orchard roller-coaster: blind drops, The Applecore, the Press House Carousel and a long climb home.',
  theme: 'orchard',
  seed: 29,
  points: CP,
  sections: [
    { name: 'Orchard Straight', a: 39, b: M + 2.4, kind: 'straight' },
    { name: 'Windfall', a: 2.4, b: 6, kind: 'flowing' },
    { name: 'Pumpkin Rollers', a: 6, b: 10.6, kind: 'flowing' },
    { name: 'Hayride', a: 10.6, b: 14.6 },
    { name: 'The Applecore', a: 14.6, b: 18.6, kind: 'drop' },
    { name: 'Press House Carousel', a: 18.6, b: 25.4, kind: 'flowing' },
    { name: 'Mill Race', a: 25.4, b: 32.6 },
    { name: 'Cider Climb', a: 32.6, b: 35.8, kind: 'climb' },
    { name: 'Last Pressing', a: 35.8, b: 39 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
