// Daily map `mosshollow`: a daily-only tight, twisty FOREST circuit (original): an anticlockwise run of quick direction changes down a wooded gully, a stream-side hairpin, a bridge crest and a flowing climb back to the line.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Hollow Straight (pit straight)
  [0, 8, 0, 9.5, 13], [110, 8, 0, 9.5, 13], [215, 8, 0, 9.5, 13],
  // Fern Zigzag
  [278, 8, -10, 8, 10], [341, 8, -20, 8, 10], [355, 8, -52, 8, 10], [315, 9, -108, 8, 10], [323, 10, -154, 8, 10], [360, 10.7, -180, 8, 10], [397, 11.3, -206, 8, 10], [398, 12, -246, 8, 10], [327, 13, -299, 8, 10], [271, 14, -337, 8, 10],
  // Stream Hairpin
  [225, 12, -365, 8, 10], [179, 10, -393, 8, 10], [125, 8, -387, 8, 10], [80, 6, -348, 8, 10], [26, 4, -342, 8, 10],
  // Bridge Crest
  [-18, 4.7, -368, 8, 10], [-61, 5.3, -393, 8, 10], [-120, 6, -394, 8, 10], [-190, 8, -356, 8, 10], [-242, 10, -314, 8, 10],
  // Moss Climb
  [-298, 8, -251, 8, 10], [-340, 6, -197, 8, 10], [-385, 4.5, -133, 8, 10], [-402, 3, -71, 8, 10],
  // Last Log
  [-398, 5.5, -34, 8, 10], [-361, 8, 0, 8, 10], [-272, 8, 0, 8, 10],
  // (Hollow Straight, before the line)
  [-180, 8, 0, 9.5, 13], [-90, 8, 0, 9.5, 13],
];
const M = CP.length;
export default {
  id: 'mosshollow',
  name: 'Moss Hollow',
  blurb: 'Tight, twisty forest gully: quick direction changes, a stream-side hairpin and a flowing climb home.',
  theme: 'forest',
  seed: 33,
  points: CP,
  sections: [
    { name: 'Hollow Straight', a: 29.6, b: M + 2.6, kind: 'straight' },
    { name: 'Fern Zigzag', a: 2.6, b: 12.6 },
    { name: 'Stream Hairpin', a: 12.6, b: 17.6, kind: 'drop' },
    { name: 'Bridge Crest', a: 17.6, b: 22.6 },
    { name: 'Moss Climb', a: 22.6, b: 26.6, kind: 'climb' },
    { name: 'Last Log', a: 26.6, b: 29.6 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
