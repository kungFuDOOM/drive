// Pit-row variety and the start-gantry legs. Everything here is procedural boxes, merged into
// the theme's existing builders, so the row adds no draw calls. The Low preset only keeps one
// prop per bay; the rest sit on the hi-detail mesh, which Low hides.
import { wrapDelta } from '../physics.js';
import { PIT_ROW } from '../track.js';
import { bake, BOX, mergeGeometries } from './builder.js';

/** Metres past the white line on the grandstand side. The beam only spans the circuit. */
export const GANTRY_OUTER_OFFSET = 2.55;
/** Gantry foot, full width. This is the part a car can reach. */
export const GANTRY_FOOT = 1.45;
/**
 * Pit-side leg, metres past the white line. Just on the track side of the divider
 * (PIT_ROW.wall), so the foot is not in the pit lane and the beam stays short.
 */
export const GANTRY_PIT_OFFSET = PIT_ROW.wall - 0.25 - GANTRY_FOOT / 2;
/** Outer half-width of a car (tyre plus a little). */
export const PIT_CAR_HALF = 1.4;
/** Gap kept between that half-width and the gantry foot. */
export const PIT_POLE_MARGIN = 1.2;

/** Lateral offsets of the two start-gantry legs (left / pit side positive). */
export function gantryLegOffsets(half) {
  return { pit: half + GANTRY_PIT_OFFSET, outer: -(half + GANTRY_OUTER_OFFSET) };
}

/**
 * Smallest gap (m) between the pit-lane path and the pit-side gantry foot.
 * The path is the lane centre and the box line, both of which cars actually drive.
 */
export function pitGantryClearance(track) {
  const leg = gantryLegOffsets(track.halfAt(0)).pit;
  const pole = track.at(0, leg);
  const foot = GANTRY_FOOT / 2;
  const L = track.length;
  const pit = track.pit;
  let min = Infinity;
  for (let i = 0; i < track.n; i++) {
    const u = wrapDelta(i * track.ds, L);
    if (u < pit.entry || u > pit.exit) continue;
    const s = i * track.ds;
    const lane = track.laneD(i);
    const box = track.boxD(i);
    const laneP = track.at(s, lane);
    const boxP = track.at(s, box);
    const laneGap = Math.hypot(laneP.x - pole.x, laneP.z - pole.z) - PIT_CAR_HALF - foot;
    const boxGap = Math.hypot(boxP.x - pole.x, boxP.z - pole.z) - PIT_CAR_HALF - foot;
    if (laneGap < min) min = laneGap;
    if (boxGap < min) min = boxGap;
  }
  return min;
}

const TYRE = 0x16181c;
const STEEL = 0x8e949c;
const INK = 0x1c1e24;
const SKIN = 0xf1c9a0;
const PAPER = 0xe4e0d6;
const SIGN = 0xc41a14;

/** One prop on every preset, two more that only Medium and High draw. */
const KITS = [
  { low: 'tyres', hi: ['fuel', 'cart'] },
  { low: 'fuel', hi: ['screen', 'lolly'] },
  { low: 'screen', hi: ['tyres', 'board'] },
  { low: 'cart', hi: ['fuel', 'lolly'] },
  { low: 'lolly', hi: ['tyres', 'screen'] },
  { low: 'board', hi: ['cart', 'fuel'] },
  { low: 'tyres', hi: ['screen', 'cart'] },
  { low: 'fuel', hi: ['lolly', 'board'] },
  { low: 'screen', hi: ['tyres', 'lolly'] },
  { low: 'cart', hi: ['fuel', 'board'] },
];

function tone(hex, k) {
  const r = Math.min(255, Math.round(((hex >> 16) & 255) * k));
  const g = Math.min(255, Math.round(((hex >> 8) & 255) * k));
  const b = Math.min(255, Math.round((hex & 255) * k));
  return (r << 16) | (g << 8) | b;
}

function put(b, track, s, d, y, w, h, l, yaw, col) {
  const p = track.at(s, d);
  b.box(p.x, p.y + y, p.z, w, h, l, yaw, col);
}

const PROPS = {
  tyres(P, c1) {
    for (let r = 0; r < 4; r++) P(0, 0, 0.22 + r * 0.34, 0.92, 0.3, 0.92, r & 1 ? c1 : TYRE);
  },
  fuel(P, c1, c2) {
    P(0, 0, 0.42, 0.62, 0.84, 0.62, c1);
    P(0, 0, 0.9, 0.5, 0.1, 0.5, c2);
    P(0.05, 0, 1.45, 0.12, 1.2, 0.12, STEEL);
    P(-0.28, 0, 1.95, 0.7, 0.08, 0.1, STEEL);
  },
  screen(P, c1, c2) {
    P(0, 0, 0.65, 0.1, 1.3, 0.1, INK);
    P(0, 0, 1.45, 0.08, 0.78, 1.25, c1);
    P(0, 0, 1.45, 0.05, 0.52, 0.95, 0x10161c);
    P(0, 0, 1.78, 0.04, 0.07, 0.7, c2);
  },
  cart(P, c1, c2) {
    P(0, 0, 0.52, 0.7, 0.64, 1.05, c1);
    P(0, 0, 0.88, 0.76, 0.08, 1.12, c2);
    P(0, 0, 0.42, 0.66, 0.08, 0.95, PAPER);
    P(-0.32, 0, 0.18, 0.26, 0.26, 0.2, TYRE);
    P(0.32, 0, 0.18, 0.26, 0.26, 0.2, TYRE);
  },
  lolly(P, c1, c2) {
    P(0, 0, 0.45, 0.32, 0.9, 0.28, INK);
    P(0, 0, 1.12, 0.52, 0.64, 0.3, c1);
    P(0.26, 0, 1.15, 0.14, 0.5, 0.16, c2);
    P(-0.26, 0, 1.15, 0.14, 0.5, 0.16, c2);
    P(0, 0, 1.68, 0.26, 0.26, 0.26, SKIN);
    P(0, 0, 1.05, 0.08, 1.35, 0.08, STEEL);
    P(0, 0, 1.78, 0.62, 0.62, 0.08, SIGN);
    P(0, 0, 1.78, 0.36, 0.36, 0.05, c2);
  },
  board(P, c1, c2) {
    P(0, 0, 1.1, 0.08, 1.9, 1.35, c1);
    P(0, 0, 1.55, 0.05, 0.28, 1.2, c2);
    P(0, 0, 0.85, 0.04, 0.4, 0.48, PAPER);
    P(-0.55, 0, 0.12, 0.1, 0.24, 0.1, INK);
    P(0.55, 0, 0.12, 0.1, 0.24, 0.1, INK);
  },
};

function drawProp(b, track, s, d, yaw, kind, c1, c2) {
  const paint = PROPS[kind];
  if (!paint) throw new Error('unknown pit prop ' + kind);
  const P = (ds, dd, y, w, h, l, col) => put(b, track, s + ds, d + dd, y, w, h, l, yaw, col);
  paint(P, c1, c2);
}

/**
 * One team's bay: team-coloured door and banner on the shared prop mesh, plus a different
 * set of apron props. `hi` is the Medium/High mesh (omitted pieces stay off Low).
 */
export function dressPitBay({ props, hi, track, s, yaw, face, hw, team, index, door }) {
  const c1 = team.c1, c2 = team.c2;
  const wall = tone(c1, 0.86);
  const kit = KITS[index % KITS.length];
  if (props.surface) props.surface();
  if (hi?.surface) hi.surface();
  const doorD = face - 0.15;
  put(props, track, s, doorD, 1.9, 0.4, 3.8, 11.5, yaw, door);
  // back wall proud of the shell, with an accent band and a side stripe so neighbours don't match
  put(props, track, s, doorD - 0.26, 1.85, 0.1, 3.05, 10.2, yaw, wall);
  const bandY = 0.85 + (index % 3) * 0.8;
  put(props, track, s, doorD - 0.34, bandY, 0.06, 0.3, 10.2, yaw, c2);
  const stripe = index % 2 === 0 ? -4.4 : 4.4;
  put(props, track, s + stripe, doorD - 0.34, 1.85, 0.06, 2.4, 0.32, yaw, c2);
  const banner = index % 4;
  const by = 4.35;
  if (banner === 0) {
    put(props, track, s, doorD, 4.2, 0.5, 0.9, 11.5, yaw, c1);
    put(props, track, s, doorD, 4.75, 0.55, 0.26, 11.5, yaw, c2);
  } else if (banner === 1) {
    put(props, track, s - 3.8, doorD, by, 0.5, 0.95, 3.5, yaw, c1);
    put(props, track, s, doorD, by, 0.5, 0.95, 3.5, yaw, c2);
    put(props, track, s + 3.8, doorD, by, 0.5, 0.95, 3.5, yaw, c1);
  } else if (banner === 2) {
    put(props, track, s, doorD, by, 0.5, 0.95, 11.5, yaw, c2);
    put(props, track, s, doorD - 0.08, by, 0.16, 0.5, 4.0, yaw, c1);
  } else {
    put(props, track, s, doorD, by, 0.5, 0.95, 7.8, yaw, c1);
    put(props, track, s - 4.8, doorD, by, 0.5, 0.95, 1.7, yaw, c2);
    put(props, track, s + 4.8, doorD, by, 0.5, 0.95, 1.7, yaw, c2);
  }
  // apron, in front of the garage and clear of the box line
  const apron = hw + PIT_ROW.garage - 1.85;
  drawProp(props, track, s + 2.5, apron, yaw, kit.low, wall, c2);
  if (!hi) return;
  drawProp(hi, track, s - 3.2, apron, yaw, kit.hi[0], wall, c2);
  drawProp(hi, track, s + 5.6, apron, yaw, kit.hi[1], wall, c2);
}

/** Stall markings on the painted pad. `at` is the theme's (s, d, dy) -> [x,y,z]. */
export function pitBayFloor(mark, at, track, index, accent) {
  const L = track.length;
  const s = ((track.boxU(index) % L) + L) % L;
  const hw = track.halfAt(s);
  const y = 0.058;
  const quad = (s0, d0, s1, d1, col) => {
    if (s1 < s0) { const t = s0; s0 = s1; s1 = t; }
    if (d1 < d0) { const t = d0; d0 = d1; d1 = t; }
    mark.quad(at(s0, d0, y), at(s1, d0, y), at(s1, d1, y), at(s0, d1, y), col);
  };
  const d0 = hw + PIT_ROW.box - 1.25, d1 = hw + PIT_ROW.box + 1.25;
  quad(s - 4.9, d0, s + 4.9, d0 + 0.2, accent);
  quad(s - 4.9, d1 - 0.2, s + 4.9, d1, accent);
  quad(s - 4.9, d0, s - 4.7, d1, PAPER);
  quad(s + 4.7, d0, s + 4.9, d1, PAPER);
  const kind = index % 4;
  const mid = (d0 + d1) / 2;
  if (kind === 0) quad(s - 3.4, mid - 0.14, s + 3.4, mid + 0.14, PAPER);
  else if (kind === 1) {
    for (const o of [-2.1, 0, 2.1]) quad(s + o - 0.26, d0 + 0.4, s + o + 0.26, d1 - 0.4, o === 0 ? accent : PAPER);
  } else if (kind === 2) {
    quad(s - 4.4, d0 + 0.38, s - 2.5, mid - 0.08, accent);
    quad(s + 2.5, mid + 0.08, s + 4.4, d1 - 0.38, PAPER);
  } else {
    quad(s - 4.0, mid - 0.5, s + 4.0, mid - 0.26, PAPER);
    quad(s - 4.0, mid + 0.26, s + 4.0, mid + 0.5, accent);
  }
}

const ROLES = ['tyre', 'tyre', 'tyre', 'tyre', 'jack', 'jack', 'lolly'];
export const CREW_ROLES = ROLES;

/** Suits in the two team colours. Jack men swap the colours; the lollipop man wears a team helmet. */
export function crewPersonGeometry(c1, c2, role) {
  const suit = role === 'jack' ? c2 : c1;
  const arm = role === 'jack' ? c1 : c2;
  const head = role === 'lolly' ? c2 : 0xf4f4f4;
  return mergeGeometries([
    bake(BOX, 0, 0.45, 0, 0x22252d, 0, 0.55, 0.9, 0.35),
    bake(BOX, 0, 1.15, 0, suit, 0, 0.7, 0.8, 0.4),
    bake(BOX, 0.45, 1.2, 0, arm, 0, 0.2, 0.7, 0.25),
    bake(BOX, -0.45, 1.2, 0, arm, 0, 0.2, 0.7, 0.25),
    bake(BOX, 0, 1.85, 0, head, 0, 0.5, 0.45, 0.5),
  ]);
}

/** Team-coloured board on the lollipop. The red lamp in front of it is still the stop/go signal. */
export function lollipopSignGeometry(c1, c2) {
  return mergeGeometries([
    bake(BOX, 0, 1.4, 0, 0x555a66, 0, 0.3, 2.8, 0.3),
    bake(BOX, 0, 2.9, 0, c1, 0, 1.4, 1.4, 0.1),
    bake(BOX, 0, 2.9, 0.04, c2, 0, 0.95, 0.95, 0.06),
    bake(BOX, 0, 2.9, 0.08, 0xf4f4f4, 0, 0.55, 0.55, 0.04),
  ]);
}
