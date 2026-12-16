// Alpine pit row: a chalet roof with a snow sheet, a timber rail capped in snow, and a salted apron.
// Highpine is dark timber under a thick snow lip. Larchwood is larch-orange with a thin crust.
import {
  apron, bay, boardStations, eave, eavesLamps, row, slope, soffit, speedBars, speedBoard, wallCaps,
  EAVE_D, FACE_D, ROW_S0, ROW_S1,
} from './place.js';

const LOOK = {
  highpine: {
    roof: 0x3e2a1c, soffit: 0x2a1c14, fascia: 0x4a3024, snow: 0xf7fbff, apron: 0xd0dae6, lip: 0xeef3f8,
    rail: 0x3a281c, band: 0x8b1e1e, snowLift: 0.16, pine: 0x1c6b38,
    sign: { post: 0x3e2a1c, rim: 0x16181c, plate: 0xf0c84a, ink: 0x14161c, metal: 0, rough: 0.74 },
  },
  larchwood: {
    roof: 0xc4844a, soffit: 0x8a5a32, fascia: 0xe0b06a, snow: 0xf4f8fc, apron: 0xe2e7ee, lip: 0xf7fbff,
    rail: 0x8a5a32, band: 0xe6c15a, snowLift: 0.06, pine: 0x2e8a46,
    sign: { post: 0xc4844a, rim: 0x3a2a1c, plate: 0xf6d76a, ink: 0x24180e, metal: 0, rough: 0.7 },
  },
};

function lookOf(id) { return LOOK[id] || LOOK.highpine; }

export function paintPitLane(ctx) {
  const g = row(ctx);
  const look = lookOf(g.id);
  apron(g, look.apron, look.lip);
  for (const s of boardStations(g.T)) speedBars(g, s);
}

function pine(g, s, col) {
  const d = g.T.halfAt(s) + FACE_D - 1.25;
  g.put(g.hi, s, d, 0.45, 0.16, 0.9, 0.16, 0x4a3828);
  g.put(g.hi, s, d, 1.55, 1.25, 1.15, 1.25, col);
  g.put(g.hi, s, d, 2.45, 0.9, 1.0, 0.9, col);
  g.put(g.hi, s, d, 3.25, 0.5, 0.8, 0.5, col);
  g.put(g.hi, s, d, 0.2, 1.55, 0.16, 1.55, 0xf7fbff, 1 << 5);
}

export function dressPit(ctx) {
  const g = row(ctx);
  const look = lookOf(g.id);
  const lift = look.snowLift;
  g.facade.surface(0, 0.86);
  slope(g.facade, g.T, g.at, ROW_S0, ROW_S1, FACE_D + 1.05, 10.12, EAVE_D, 5.82, look.roof);
  soffit(g.facade, g.T, g.at, ROW_S0, ROW_S1, FACE_D + 1.05, 9.96, EAVE_D, 5.66, look.soffit);
  g.facade.surface();
  g.props.surface(0, 0.62);
  slope(g.props, g.T, g.at, ROW_S0, ROW_S1, FACE_D + 0.75, 10.26 + lift, EAVE_D + 0.42, 6.06 + lift, look.snow);
  g.props.surface(0, 0.84);
  eave(g, g.props, ROW_S0, ROW_S1, EAVE_D, 5.62, look.fascia, 0.38);
  eave(g, g.props, ROW_S0, ROW_S1, EAVE_D, 5.28, look.band, 0.1);
  wallCaps(g, g.props, look.rail, 0.12, 0.97);
  g.props.surface(0, 0.55);
  wallCaps(g, g.props, look.snow, 0.07, 1.08, 0.4);
  g.props.surface();
  for (const s of boardStations(g.T)) speedBoard(g, s, look.sign);
  if (!g.hi) { g.props.surface(); g.facade.surface(); return; }
  eavesLamps(g, ROW_S0, ROW_S1, 5.15, 0xffe2a0);
  for (let k = 0; k < 9; k++) {
    const s = bay(g.T, k) + 8;
    const d = g.T.halfAt(s) + FACE_D + 0.26;
    g.put(g.hi, s - 0.42, d, 2.25, 0.08, 1.7, 0.5, look.fascia);
    g.put(g.hi, s + 0.42, d, 2.25, 0.08, 1.7, 0.5, look.band);
  }
  for (let k = 0; k < 10; k++) {
    const s = bay(g.T, k);
    g.put(g.hi, s, g.T.halfAt(s) + EAVE_D + 0.98, 6.42, 0.26, 0.2, 0.85, look.band);
  }
  pine(g, -100, look.pine);
  pine(g, 92, look.pine);
  g.props.surface();
  g.facade.surface();
  g.hi.surface();
}
