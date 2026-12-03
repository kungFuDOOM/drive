// Daily map `lanternrow`: a daily-only NIGHT STREET circuit through a lit-up old quarter (original), Singapore-flavoured: a grid of hard 90-degree corners, short bursts between them, a hairpin turn-around and a long run along the market.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Lantern Boulevard (pit straight)
  [0, 0, 0, 9, 10], [110, 0, 0, 9, 10], [215, 0, 0, 9, 10],
  // Gate Corner
  [304, 0, 0, 7.5, 7], [330, 0, 26, 7.5, 7],
  // Market Turn
  [330, 0, 94, 7.5, 7], [356, 0, 120, 7.5, 7], [424, 0, 120, 7.5, 7], [450, 0, 146, 7.5, 7],
  // Paper Lane
  [450, 0, 229, 7.5, 7], [424, 0, 255, 7.5, 7], [356, 0, 255, 7.5, 7], [330, 0, 281, 7.5, 7],
  // Dragon Dogleg
  [330, 0, 349, 7.5, 7], [304, 0, 375, 7.5, 7], [220, 0, 375, 7.5, 7], [136, 0, 375, 7.5, 7], [110, 0, 349, 7.5, 7], [110, 0, 261, 7.5, 7], [84, 0, 235, 7.5, 7],
  // Teahouse Squeeze
  [20, 0, 235, 7.5, 7], [-44, 0, 235, 7.5, 7], [-70, 0, 209, 7.5, 7], [-70, 0, 166, 7.5, 7], [-96, 0, 140, 7.5, 7], [-184, 0, 140, 7.5, 7], [-236, 0, 140, 7.5, 7], [-314, 0, 140, 7.5, 7], [-340, 0, 114, 7.5, 7],
  // Last Lantern
  [-340, 0, 26, 7.5, 7], [-314, 0, 0, 7.5, 7], [-272, 0, 0, 7.5, 7],
  // (Lantern Boulevard, before the line)
  [-180, 0, 0, 9, 10], [-90, 0, 0, 9, 10],
];
const M = CP.length;
export default {
  id: 'lanternrow',
  name: 'Lantern Row',
  blurb: 'Tight night street grid: hard right-angles, short bursts and a bold turn-around under the lanterns.',
  theme: 'neonStreet',
  seed: 63,
  points: CP,
  sections: [
    { name: 'Lantern Boulevard', a: 31.6, b: M + 2.6, kind: 'straight' },
    { name: 'Gate Corner', a: 2.6, b: 4.6 },
    { name: 'Market Turn', a: 4.6, b: 8.6 },
    { name: 'Paper Lane', a: 8.6, b: 12.6 },
    { name: 'Dragon Dogleg', a: 12.6, b: 19.6 },
    { name: 'Teahouse Squeeze', a: 19.6, b: 28.6 },
    { name: 'Last Lantern', a: 28.6, b: 31.6 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
