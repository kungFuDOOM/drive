// Daily map `millpond`: a daily-only fast parkland circuit round a lake (original), Albert Park-flavoured: wide, flat and flowing, an anticlockwise lap of long sweeps with a Boathouse chicane, a hard left at the Heron Hairpin and a quick kink onto the straight.
// control points: [x, y(elevation), z, halfWidth, runoff]
const CP = [
  // Parkway (pit straight)
  [0, 0, 0, 11, 19], [110, 0, 0, 11, 19], [215, 0, 0, 11, 19],
  // Gate Sweep
  [275, 0, -6, 9.5, 16], [345, 0, -40, 9.5, 16], [378, 0, -105, 9.5, 16], [360, 1, -175, 9.5, 16],
  // Boathouse Chicane
  [320, 1, -232, 9.5, 16], [268, 1, -246, 9.5, 16], [230, 1, -278, 9.5, 16], [180, 1, -292, 9.5, 16], [135, 1, -322, 9.5, 16],
  // Lakeside Run
  [60, 0, -336, 9.5, 16], [-30, 0, -336, 9.5, 16], [-110, 0, -322, 9.5, 16],
  // Heron Hairpin
  [-170, 0, -300, 9.5, 16], [-182, 0, -262, 9.5, 16], [-160, 0, -232, 9.5, 16], [-110, 0, -222, 9.5, 16],
  // Reed Bend
  [-60, 0, -205, 9.5, 16], [-30, 0, -168, 9.5, 16], [-55, 0, -120, 9.5, 16], [-130, 0, -95, 9.5, 16],
  // Jetty Sweep
  [-210, 0, -92, 9.5, 16], [-290, 0, -112, 9.5, 16], [-345, 0, -148, 9.5, 16], [-372, 0, -100, 9.5, 16], [-360, 0, -50, 9.5, 16], [-318, 0, -12, 9.5, 16], [-272, 0, 0, 9.5, 16],
  // (Parkway, before the line)
  [-180, 0, 0, 11, 19], [-90, 0, 0, 11, 19],
];
const M = CP.length;
export default {
  id: 'millpond',
  name: 'Millpond Park',
  blurb: 'Wide, flowing lakeside park circuit: long sweeps, the Boathouse chicane and a hard stop at Heron Hairpin.',
  theme: 'circuitDay',
  seed: 18,
  points: CP,
  sections: [
    { name: 'Parkway', a: 29.6, b: M + 2.6, kind: 'straight' },
    { name: 'Gate Sweep', a: 2.6, b: 6.6, kind: 'flowing' },
    { name: 'Boathouse Chicane', a: 6.6, b: 11.6 },
    { name: 'Lakeside Run', a: 11.6, b: 14.6, kind: 'straight' },
    { name: 'Heron Hairpin', a: 14.6, b: 18.6 },
    { name: 'Reed Bend', a: 18.6, b: 22.6, kind: 'flowing' },
    { name: 'Jetty Sweep', a: 22.6, b: 29.6, kind: 'flowing' },
  ],
  pit: { entry: -230, laneStart: -135, laneEnd: 105, exit: 190, speed: 22.5 },
};
