// Daily map `embassycrescent`: a daily-only street circuit through a marble capital (original), Paris in character only.
// Sharp avenue corners, a climb into the crescent that wraps the obelisk, the domed assembly on the hill inside it,
// a quai beside the reflecting basins and a walled chicane down to the flags. Runoff stays tight, like a real street.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Avenue of Flags (pit straight)
  [0, 4, 0, 10, 10], [120, 4, 0, 10, 10], [235, 4, 0, 10, 10],
  // Etoile: a square right off the avenue
  [296, 4, 3, 8.5, 8], [334, 4.4, 20, 8, 7], [342, 5.2, 68, 8, 6.5],
  // Rue Nord: walls, climbing
  [340, 7, 132, 8, 6.5], [352, 9.5, 196, 8, 7],
  // Grand Diagonal into the crescent
  [386, 12.5, 248, 8, 7.5],
  // Obelisk Crescent: the road swings round the plaza (obelisk at 392, 315 sits inside)
  [424, 14.5, 278, 8.5, 8], [460, 16, 318, 9, 9], [448, 16.5, 368, 9, 9], [400, 16, 398, 8.5, 8], [338, 15, 392, 8.5, 8],
  // Embassy Hill: the crest, assembly hall in the pocket below the road
  [278, 14, 368, 8, 7.5],
  // Basin Quai: runs just south of the reflecting pools (they sit on z ≈ 470)
  [230, 12.5, 418, 9, 8], [145, 11, 442, 9, 8], [55, 9.5, 438, 8.5, 8], [-25, 8, 412, 8.5, 8],
  // Lantern Chicane: walled S on the drop home
  [-70, 6.4, 348, 7.5, 6.5], [-28, 5.5, 288, 7.5, 6.5], [-88, 4.8, 228, 8, 7], [-145, 4.4, 162, 8, 7],
  // Last Avenue: apex west of the flags, then back toward the line
  [-200, 4.2, 95, 8.5, 8], [-255, 4, 42, 9.5, 9], [-210, 4, 6, 10, 10],
  // (Avenue of Flags, before the line)
  [-130, 4, 0, 10, 10], [-60, 4, 0, 10, 10],
];
const M = CP.length;
export default {
  id: 'embassycrescent',
  name: 'Embassy Crescent',
  blurb: 'Capital streets: a square Etoile, the obelisk crescent, basins along the quai and a walled plunge home.',
  theme: 'capital',
  seed: 36,
  points: CP,
  sections: [
    { name: 'Avenue of Flags', a: 27.2, b: M + 2.5, kind: 'straight' },
    { name: 'Etoile', a: 2.5, b: 5.6 },
    { name: 'Rue Nord', a: 5.6, b: 8.4, kind: 'climb' },
    { name: 'Obelisk Crescent', a: 8.4, b: 13.6, kind: 'flowing' },
    { name: 'Embassy Hill', a: 13.6, b: 15.4, kind: 'climb' },
    { name: 'Basin Quai', a: 15.4, b: 19.4, kind: 'straight' },
    { name: 'Lantern Chicane', a: 19.4, b: 23.6, kind: 'drop' },
    { name: 'Last Avenue', a: 23.6, b: 27.2 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
