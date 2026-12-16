// Circuit Day pit row: a modern paddock. Concrete apron, aluminium pit-wall rail, a metal
// canopy lip, and (on Medium/High) the lane gantries and a board on every bay.
import { PIT_ROW } from '../../track.js';
import { TEAMS } from '../../teams.js';
import {
  apron, bay, boardStations, eave, eavesLamps, row, segments, speedBars, speedBoard, wallCaps, wallD,
  EAVE_D, FACE_D, ROW_S0, ROW_S1,
} from './place.js';

const LOOK = {
  citadel: { lip: 0xc5ccd4, stripe: 0x8d2a22, apron: 0x8e8a82, lipStain: 0x5c5852 },
  millpond: { lip: 0xf7f4ee, stripe: 0x2f6b4f, apron: 0xa3aea0, lipStain: 0x6d8a74 },
  torii: { lip: 0xd23b2c, stripe: 0x1a120e, apron: 0xc4b8a8, lipStain: 0x8a4038 },
};

const SIGN = { post: 0x9aa1ab, rim: 0xc41a14, plate: 0xf4f1ea, ink: 0x14161c, metal: 0.55, rough: 0.38 };
const STEEL = 0xd7dbe2;
const LAMP = 0xffe7a8;

function lookOf(id) { return LOOK[id] || LOOK.citadel; }

export function paintPitLane(ctx) {
  const g = row(ctx);
  const look = lookOf(g.id);
  apron(g, look.apron, look.lipStain);
  for (const s of boardStations(g.T)) speedBars(g, s);
}

function gantry(g, s) {
  const dW = wallD(g.T, s);
  if (!dW) return;
  const dA = g.T.halfAt(s) + PIT_ROW.garage - 0.85;
  const mid = (dW + dA) / 2;
  g.props.surface(0.62, 0.34);
  g.put(g.hi, s, dW, 3.3, 0.2, 4.7, 0.2, STEEL);
  g.put(g.hi, s, dA, 2.85, 0.24, 5.7, 0.24, 0x3a4048);
  g.put(g.hi, s, mid, 5.55, dA - dW, 0.16, 0.28, STEEL);
  g.props.surface();
  const hw = g.T.halfAt(s);
  g.put(g.hi, s, hw + PIT_ROW.lane, 5.34, 0.5, 0.12, 0.26, LAMP);
  g.put(g.hi, s, hw + PIT_ROW.box, 5.34, 0.5, 0.12, 0.26, LAMP);
}

function toriiGate(g, s) {
  const hw = g.T.halfAt(s);
  const d0 = hw + FACE_D - 1.45, d1 = hw + FACE_D - 0.15, mid = (d0 + d1) / 2, span = d1 - d0 + 0.35;
  g.put(g.hi, s, d0, 2.15, 0.2, 4.3, 0.2, 0xd23b2c);
  g.put(g.hi, s, d1, 2.15, 0.2, 4.3, 0.2, 0xd23b2c);
  g.put(g.hi, s, mid, 4.12, span, 0.26, 0.34, 0x1a120e);
  g.put(g.hi, s, mid, 4.48, span + 0.3, 0.14, 0.46, 0xd23b2c);
}

export function dressPit(ctx) {
  const g = row(ctx);
  const look = lookOf(g.id);
  g.props.surface(0.7, 0.32);
  eave(g, g.props, ROW_S0, ROW_S1, EAVE_D + 0.06, 5.28, look.lip, 0.3);
  g.props.surface();
  g.props.surface(0.65, 0.36);
  wallCaps(g, g.props, 0xd5dbe3, 0.1, 0.96);
  g.props.surface();
  wallCaps(g, g.props, look.stripe, 0.04, 1.05, 0.36);
  for (const s of boardStations(g.T)) speedBoard(g, s, SIGN);
  if (g.id === 'citadel') {
    for (const s of [-114, 94]) {
      const d = g.T.halfAt(s) + FACE_D + 0.2;
      g.put(g.facade, s, d, 3.15, 0.55, 6.3, 1.25, 0x7d776c);
      g.put(g.facade, s, d + 0.15, 6.4, 0.75, 0.4, 1.55, 0x5c564e);
    }
  }
  if (!g.hi) { g.props.surface(); g.facade.surface(); return; }
  for (const s of [-52, 28, 76]) gantry(g, s);
  eavesLamps(g, ROW_S0, ROW_S1, 4.85, LAMP);
  for (let k = 0; k < TEAMS.length; k++) {
    const s = bay(g.T, k);
    const d = wallD(g.T, s);
    if (!d) continue;
    const team = TEAMS[k];
    g.put(g.hi, s, d + 0.24, 1.45, 0.07, 0.58, 1.9, team.c1);
    g.put(g.hi, s, d + 0.28, 1.64, 0.035, 0.14, 1.55, team.c2);
    const apron = g.T.halfAt(s) + FACE_D - 0.75;
    g.put(g.hi, s, apron, 0.48, 0.42, 0.96, 2.2, 0x2c3038);
    g.put(g.hi, s + 0.7, apron - 0.05, 1.05, 0.28, 0.22, 0.45, team.c1);
  }
  if (g.id === 'millpond') {
    segments(-80, 80, 16, (a) => {
      const s = a + 8;
      if (Math.abs(s) < 8) return;
      const d = g.T.halfAt(s) + PIT_ROW.asphalt + 0.35;
      g.put(g.hi, s, d, 0.55, 0.14, 1.1, 0.14, 0xf7f4ee);
      g.put(g.hi, s, d, 0.95, 0.18, 0.1, 0.18, 0x2f6b4f);
    });
  }
  if (g.id === 'torii') {
    toriiGate(g, -96);
    toriiGate(g, 100);
    eave(g, g.hi, ROW_S0, ROW_S1, EAVE_D + 0.2, 5.52, 0x1a120e, 0.1);
  }
  g.props.surface();
  g.facade.surface();
  g.hi.surface();
}
