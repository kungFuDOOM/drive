// Forest pit row: a timber porch over the garages, a log rail on the divider, and an earth apron.
// Dripwood is moss-dark, Ardenne is a hunting lodge, Moss Hollow is birch and green.
import {
  apron, bay, boardStations, eave, eavesLamps, row, segments, slope, soffit, speedBars, speedBoard, wallCaps, wallD,
  EAVE_D, FACE_D, ROW_S0, ROW_S1,
} from './place.js';

const LOOK = {
  dripwood: {
    roof: 0x1c3326, soffit: 0x241c16, fascia: 0x3a2c22, band: 0x2c4a30, apron: 0x4a4036, lip: 0x2a241c, rail: 0x3e2e22,
    sign: { post: 0x3a2c22, rim: 0x1e3328, plate: 0xe7dcc4, ink: 0x1a140e, metal: 0, rough: 0.84 },
  },
  ardenne: {
    roof: 0x6b4632, soffit: 0x3a2a1e, fascia: 0x8a6244, band: 0x7a5340, apron: 0x6a5844, lip: 0x5c4030, rail: 0x5a4030,
    sign: { post: 0x6b4632, rim: 0x3a2a1e, plate: 0xf0e2c4, ink: 0x2a1c14, metal: 0, rough: 0.8 },
  },
  mosshollow: {
    roof: 0x2a4a34, soffit: 0x1e2c22, fascia: 0xd2c4a4, band: 0x3d6b3a, apron: 0x5a6450, lip: 0x6a8a58, rail: 0xcbb892,
    sign: { post: 0xd2c4a4, rim: 0x2a4a34, plate: 0xf3efe4, ink: 0x1c2418, metal: 0, rough: 0.78 },
  },
};

function lookOf(id) { return LOOK[id] || LOOK.dripwood; }

export function paintPitLane(ctx) {
  const g = row(ctx);
  const look = lookOf(g.id);
  apron(g, look.apron, look.lip);
  for (const s of boardStations(g.T)) speedBars(g, s);
}

export function dressPit(ctx) {
  const g = row(ctx);
  const look = lookOf(g.id);
  g.facade.surface(0, 0.88);
  slope(g.facade, g.T, g.at, ROW_S0, ROW_S1, FACE_D + 0.05, 6.72, EAVE_D, 5.58, look.roof);
  soffit(g.facade, g.T, g.at, ROW_S0, ROW_S1, FACE_D + 0.05, 6.56, EAVE_D, 5.42, look.soffit);
  g.facade.surface();
  g.props.surface(0, 0.84);
  eave(g, g.props, ROW_S0, ROW_S1, EAVE_D, 5.4, look.fascia, 0.34);
  eave(g, g.props, ROW_S0, ROW_S1, FACE_D + 0.22, 3.92, look.band, 0.14);
  wallCaps(g, g.props, look.rail, 0.14, 0.98);
  g.props.surface();
  for (const s of boardStations(g.T)) speedBoard(g, s, look.sign);
  if (!g.hi) { g.props.surface(); g.facade.surface(); return; }
  eavesLamps(g, ROW_S0, ROW_S1, 5.05, 0xffd08a);
  segments(ROW_S0, ROW_S1, 8, (a, c) => {
    const s = (a + c) / 2;
    g.put(g.hi, s, g.T.halfAt(s) + EAVE_D + 0.48, 5.22, 0.1, 0.42, 0.16, look.fascia);
  });
  for (let k = 0; k < 9; k++) {
    const s = bay(g.T, k) + 8;
    const d = g.T.halfAt(s) + FACE_D + 0.28;
    g.put(g.hi, s, d, 2.0, 0.1, 3.4, 1.05, k % 2 ? look.roof : look.fascia);
  }
  if (g.id === 'ardenne') {
    const s = -88;
    const d = g.T.halfAt(s) + FACE_D + 1.45;
    g.put(g.hi, s, d, 8.35, 1.05, 3.5, 1.05, 0x6a5348);
    g.put(g.hi, s, d, 10.25, 1.3, 0.32, 1.3, 0x3a2c22);
  }
  if (g.id === 'mosshollow') {
    const p = g.T.pit;
    segments(p.laneStart + 26, p.laneEnd - 36, 12, (a, c) => {
      const s = (a + c) / 2;
      const d = wallD(g.T, s);
      if (!d) return;
      g.put(g.hi, s, d, 1.5, 0.16, 1.2, 0.16, 0xe6dcc6);
    });
  }
  if (g.id === 'dripwood') {
    for (const s of [-100, 90]) {
      const d = g.T.halfAt(s) + FACE_D - 1.15;
      g.put(g.hi, s, d, 0.28, 0.7, 0.28, 1.4, 0x3a4a32);
      g.put(g.hi, s, d, 0.62, 0.9, 0.4, 1.15, 0x2a3a28);
    }
  }
  g.props.surface();
  g.facade.surface();
  g.hi.surface();
}
