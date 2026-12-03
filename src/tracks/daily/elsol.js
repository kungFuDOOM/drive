// Daily map `elsol`: a daily-only ROAD COURSE on a high plateau at fiesta time (original). Despite "Speedway" it is not an oval. Its
// signature is a packed stadium around The Sunwheel, a banked 215° right-hander. A very long pit straight, a heavy stop into a
// three-part chicane, a quick flat middle, a plunge into the bowl and a slingshot back to the final corner.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Fiesta Straight (pit straight, along the top of the plateau)
  [0, 16, 0, 10, 16], [140, 16, 0, 10, 16], [270, 16, 0, 10, 16],
  // Piñata Chicane: right, left, right, then one long ease into Ribbon Run. Sampled from a smooth curvature profile: one rise and
  // fall per corner with straight-line curvature transitions. The positions are fitted together so the spline adds no extra
  // curvature pulses: reshape them as a set rather than nudging one.
  [380.36, 16, 0.42, 9.25, 15], [394.94, 16, 2.33, 8.75, 14], [402.42, 16, 5.08, 8.5, 13], [407.6, 16, 8.61, 8, 12],
  [412.09, 16, 13.73, 7.75, 11.5], [421.91, 16, 30.11, 7.75, 11.5], [427.65, 16, 35.37, 7.5, 11], [434.73, 16, 38.38, 7.5, 11],
  [452.03, 16, 40.72, 7.5, 11], [458.11, 16, 42.32, 7.5, 11.5], [463.33, 16, 44.56, 7.75, 12], [468.42, 16, 47.73, 7.75, 12.5],
  [473.2, 16, 51.91, 8, 12.5], [477.41, 16, 57.09, 8, 13], [480.79, 16, 63.24, 8, 13.5], [483.12, 16, 70.34, 8.25, 14],
  [484.12, 16, 78.4, 8.25, 14], [483.48, 16, 87.29, 8.5, 14.5], [480.84, 16, 96.82, 8.5, 15], [475.76, 16, 106.73, 8.5, 15],
  [467.73, 16, 116.75, 8.5, 15], [455.88, 16, 126.6, 8.5, 15], [438.79, 16, 135.88, 8.5, 15], [417.4, 16, 142.49, 8.5, 15],
  [391.92, 16, 144.9, 8.5, 15],
  // Ribbon Run: the quick, flat middle, heading back west
  [360, 16, 141, 8.5, 15], [280, 16, 114, 8.5, 15],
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
  banking: [{ a: 37.2, b: 46, deg: 17, ramp: 55 }],
  sections: [
    { name: 'Fiesta Straight', a: 50.4, b: M + 2.45, kind: 'straight' },
    { name: 'Piñata Chicane', a: 2.45, b: 21.8 },
    { name: 'Ribbon Run', a: 21.8, b: 33.5, kind: 'flowing' },
    { name: 'Kite Sweep', a: 33.5, b: 37.6, kind: 'drop' },
    { name: 'The Sunwheel', a: 37.6, b: 45.4, kind: 'flowing' },
    { name: 'Slingshot', a: 45.4, b: 47.5, kind: 'climb' },
    { name: 'Last Dance', a: 47.5, b: 50.4 },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
