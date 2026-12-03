// Daily map `tidewall`: a daily-only HARBOUR STREET circuit hugging a walled port town (original), a tight Monaco-style lap: a quay corner, the Beau Rivage climb, a Casino Square chicane, Fairmont Hairpin, a long Tunnel Sweep and the snappy Rascasse hairpin home.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Quay Straight (pit straight)
  [0, 2, 0, 9.5, 11], [110, 2, 0, 9.5, 11], [215, 2, 0, 9.5, 11],
  // Quay Corner
  [275, 2, 3, 8, 8], [318, 2, 22, 8, 8], [338, 2, 62, 8, 8],
  // Beau Rivage
  [340, 8, 115, 8, 8], [325, 14, 165, 8, 8], [336, 19, 215, 8, 8], [330, 22, 262, 8, 8],
  // Casino Square
  [305, 24, 305, 8, 8], [255, 25, 322, 8, 8], [210, 25, 312, 8, 8], [165, 25, 322, 8, 8], [120, 25, 316, 8, 8], [70, 25, 320, 8, 8],
  // Fairmont Hairpin
  [20, 23, 322, 8, 8], [-25, 21, 308, 8, 8], [-48, 19, 280, 8, 8], [-30, 17, 252, 8, 8], [10, 15, 240, 8, 8],
  // Mirabeau
  [70, 13, 238, 8, 8], [120, 12, 244, 8, 8], [160, 11, 236, 8, 8],
  // Portier Hairpin
  [200, 10, 222, 8, 8], [216, 9, 192, 8, 8], [202, 8, 170, 8, 8], [168, 7, 158, 8, 8],
  // Tunnel Sweep
  [110, 6, 158, 8, 8], [40, 5, 164, 8, 8], [-40, 5, 150, 8, 8], [-120, 4, 155, 8, 8], [-200, 4, 170, 8, 8], [-270, 4, 172, 8, 8], [-330, 3, 158, 8, 8],
  // Rascasse
  [-368, 3, 125, 8, 8], [-372, 2, 80, 8, 8], [-345, 2, 35, 8, 8], [-300, 2, 8, 8, 8], [-272, 2, 0, 8, 8],
  // (Quay Straight, before the line)
  [-180, 2, 0, 9.5, 11], [-90, 2, 0, 9.5, 11],
];
const M = CP.length;
export default {
  id: 'tidewall',
  name: 'Tidewall Quay',
  blurb: 'Tight harbour street circuit: the Beau Rivage climb, a casino chicane, the Fairmont Hairpin and the snap of Rascasse.',
  theme: 'coastal',
  seed: 83,
  points: CP,
  sections: [
    { name: 'Quay Straight', a: 39.6, b: M + 2.6, kind: 'straight' },
    { name: 'Quay Corner', a: 2.6, b: 5.6 },
    { name: 'Beau Rivage', a: 5.6, b: 9.6, kind: 'climb' },
    { name: 'Casino Square', a: 9.6, b: 15.6 },
    { name: 'Fairmont Hairpin', a: 15.6, b: 20.6 },
    { name: 'Mirabeau', a: 20.6, b: 23.6, kind: 'drop' },
    { name: 'Portier Hairpin', a: 23.6, b: 27.6 },
    { name: 'Tunnel Sweep', a: 27.6, b: 34.6, kind: 'flowing' },
    { name: 'Rascasse', a: 34.6, b: 39.6, kind: 'drop' },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
