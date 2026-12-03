// Daily map `elsol`: a daily-only ROAD COURSE on a high plateau at fiesta time (original). Despite "Speedway" it is not an oval. Its
// signature is a packed stadium around The Sunwheel, a banked 215° right-hander. A very long pit straight, a heavy stop into a
// three-part chicane, a quick flat middle, a plunge into the bowl and a slingshot back to the final corner.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Fiesta Straight (pit straight, along the top of the plateau)
  [0, 16, 0, 10, 16], [140, 16, 0, 10, 16], [270, 16, 0, 10, 16],
  // Piñata Chicane: right, left, right; two matched flicks, then one apex that drives straight out into Ribbon Run
  [366, 16, 0, 9, 15], [400.4, 16, 10.2, 8, 12], [421.5, 16, 40.3, 7.5, 11], [455.2, 16, 55.5, 7.5, 11], [477.8, 16, 87.8, 8, 13],
  // Ribbon Run: the quick, flat middle, heading back west
  [470.2, 16, 122, 8.5, 15], [432, 16, 145, 8.5, 15], [360, 16, 141, 8.5, 15], [280, 16, 114, 8.5, 15],
  [195, 16, 111, 8.5, 15], [105, 16, 138, 8.5, 15], [15, 16, 134, 8.5, 15], [-60, 16, 108, 9, 15],
  // Kite Sweep: a long left over the lip, the road falls away into the stadium
  [-130, 14.5, 106, 9, 14], [-170, 11.5, 122, 9, 13], [-188, 8.5, 155, 9.5, 11], [-179, 6, 200, 10, 8],
  // The Sunwheel: 215° banked right-hander on the floor of the bowl
  [-153, 4.5, 235, 10.5, 8], [-148, 3.5, 276, 10.5, 8], [-167, 3, 312, 10.5, 8], [-203, 3, 334, 10.5, 8],
  [-245, 3.5, 334, 10.5, 8], [-282, 4.5, 315, 10.5, 8], [-305, 5.5, 281, 10.5, 8], [-315, 6.5, 243, 10.5, 8],
  // Slingshot: out of the bowl, climbing back to the plateau
  [-318, 8.5, 190, 9.5, 12], [-324, 11.5, 135, 9, 14],
  // Last Dance: the final right onto the straight
  [-322, 14, 76, 9, 15], [-298, 15.5, 26, 9.5, 16], [-250, 16, 3, 10, 16],
  // (Fiesta Straight, before the line)
  [-160, 16, 0, 10, 16], [-80, 16, 0, 10, 16],
];
const M = CP.length;
export default {
  id: 'elsol',
  name: 'El Sol Speedway', // the player-facing display name: change it here only (every screen reads track.name)
  blurb: 'Fiesta road course on a high plateau: a huge straight, a triple chicane and The Sunwheel, a banked stadium sweeper.',
  theme: 'fiesta',
  seed: 71,
  points: CP,
  // the only banking: eased in over the first part of The Sunwheel and out again before the Slingshot
  banking: [{ a: 19.2, b: 28, deg: 17, ramp: 55 }],
  sections: [
    { name: 'Fiesta Straight', a: 32.4, b: M + 2.6, kind: 'straight' },
    { name: 'Piñata Chicane', a: 2.6, b: 7.5 },
    { name: 'Ribbon Run', a: 7.5, b: 15.5, kind: 'flowing' },
    { name: 'Kite Sweep', a: 15.5, b: 19.6, kind: 'drop' },
    { name: 'The Sunwheel', a: 19.6, b: 27.4, kind: 'flowing' },
    { name: 'Slingshot', a: 27.4, b: 29.5, kind: 'climb' },
    { name: 'Last Dance', a: 29.5, b: 32.4 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
