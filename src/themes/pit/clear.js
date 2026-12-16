import { PIT_ROW } from '../../track.js';
import { GANTRY_FOOT, GANTRY_PIT_OFFSET } from '../pitRow.js';

// A loose prop has to stay off the racing surface, the pit-lane path, the boxes and the start-gantry foot.
// Flat paint (speed-limit lines, apron colour) is marked and skips the guard: cars drive over it.

const REACH = 1.45;
const GANTRY_HALF = GANTRY_FOOT / 2 + 0.2;

function signedS(track, s) {
  const L = track.length;
  let u = ((s % L) + L) % L;
  if (u > L * 0.5) u -= L;
  return u;
}

/** True when the lateral band is the merge, where a car sweeps from the straight into the lane. */
function inFlare(track, s) {
  const u = signedS(track, s);
  const pit = track.pit;
  return (u >= pit.entry && u <= pit.laneStart + 12) || (u >= pit.laneEnd - 12 && u <= pit.exit + 4);
}

/**
 * Footprint (s, d, width across the track, length along it) misses every car path.
 * Samples along the footprint so a long rail can't clip the merge at one end.
 */
export function carClears(track, s, d, w, l) {
  const s0 = s - l * 0.5;
  const s1 = s + l * 0.5;
  const d0 = d - w * 0.5;
  const d1 = d + w * 0.5;
  const hit = (a0, a1, b0, b1) => a1 > b0 && a0 < b1;
  for (let k = 0; k <= 4; k++) {
    const ss = s0 + (s1 - s0) * (k / 4);
    const half = track.halfAt(ss);
    const lane = half + PIT_ROW.lane;
    const box = half + PIT_ROW.box;
    if (hit(d0, d1, lane - REACH, lane + REACH)) return false;
    if (hit(d0, d1, box - REACH, box + REACH)) return false;
    if (hit(d0, d1, -half - REACH, half + 0.25)) return false;
    if (inFlare(track, ss) && hit(d0, d1, half + 0.2, lane + REACH)) return false;
    const to0 = Math.abs(signedS(track, ss));
    const gantry = half + GANTRY_PIT_OFFSET;
    if (to0 < 1.4 + l * 0.5 && hit(d0, d1, gantry - GANTRY_HALF, gantry + GANTRY_HALF)) return false;
  }
  return true;
}

/** Nearest 10 km/h to the pit speed limit. These maps all land on 80. */
export function speedLimitKmh(track) {
  return Math.round((track.pit.speed * 3.6) / 10) * 10;
}

const GLYPH = {
  0: ['t', 'b', 'ul', 'ur', 'll', 'lr'],
  6: ['t', 'm', 'b', 'ul', 'll', 'lr'],
  8: ['t', 'm', 'b', 'ul', 'ur', 'll', 'lr'],
};

function glyphBox(part, W, H, t) {
  switch (part) {
    case 't': return { ds: 0, dy: H / 2 - t / 2, l: W, h: t };
    case 'm': return { ds: 0, dy: 0, l: W * 0.92, h: t };
    case 'b': return { ds: 0, dy: -(H / 2 - t / 2), l: W, h: t };
    case 'ul': return { ds: -(W / 2 - t / 2), dy: H / 4, l: t, h: H / 2 };
    case 'ur': return { ds: W / 2 - t / 2, dy: H / 4, l: t, h: H / 2 };
    case 'll': return { ds: -(W / 2 - t / 2), dy: -H / 4, l: t, h: H / 2 };
    case 'lr': return { ds: W / 2 - t / 2, dy: -H / 4, l: t, h: H / 2 };
    default: throw new Error('unknown pit-board stroke ' + part);
  }
}

/** Entry board on every preset, exit board on the hi-detail mesh. Both sit on the pit side of the wall. */
export function speedBoardSpots(track, colors) {
  const n = speedLimitKmh(track);
  const tens = Math.floor(n / 10) % 10;
  const ones = n % 10;
  const spots = [];
  const boardAt = (s, mesh) => {
    const d = track.halfAt(s) + PIT_ROW.wall + PIT_ROW.wallThick + 0.08;
    const y = 1.36;
    const add = (ds, dd, yy, w, h, l, col) => spots.push({ mesh, s: s + ds, d: d + dd, y: y + yy, w, h, l, col });
    add(0, 0, 0, 0.07, 0.8, 1.08, colors.board);
    add(0, 0.04, 0.37, 0.02, 0.06, 1.08, colors.rim);
    add(0, 0.04, -0.37, 0.02, 0.06, 1.08, colors.rim);
    add(-0.51, 0.04, 0, 0.02, 0.74, 0.06, colors.rim);
    add(0.51, 0.04, 0, 0.02, 0.74, 0.06, colors.rim);
    const draw = (digit, ds) => {
      const parts = GLYPH[digit] || ['t', 'b'];
      for (const part of parts) {
        const g = glyphBox(part, 0.26, 0.48, 0.055);
        add(ds + g.ds, 0.055, g.dy, 0.02, g.h, g.l, colors.ink);
      }
    };
    draw(tens, -0.18);
    draw(ones, 0.18);
  };
  boardAt(track.pit.laneStart + 26, 'prop');
  boardAt(track.pit.laneEnd - 36, 'hi');
  return spots;
}

/** Metres past the white line, in front of the garage and clear of a car stopped in its box. */
export function apronD(track, s, inset) {
  return track.halfAt(s) + PIT_ROW.garage - inset;
}

/** Concrete apron colour between the stopped car and the garage doors. */
export function apronSpots(track, inner, outer) {
  const s = 10;
  const l = 148;
  const hw = track.halfAt(s);
  return [
    { mesh: 'facade', s, d: hw + PIT_ROW.box + 2.8, y: 0.07, w: 1.4, h: 0.02, l, col: inner, paint: true, skip: 32 },
    { mesh: 'facade', s, d: hw + PIT_ROW.garage - 2.2, y: 0.07, w: 1.6, h: 0.02, l, col: outer, paint: true, skip: 32 },
  ];
}

/** Two flat bars across the lane where the limiter starts. Paint, not a bump. */
export function limiterSpots(track, a, b) {
  const s = track.pit.laneStart + 22;
  const d = track.halfAt(s) + PIT_ROW.lane;
  const bar = (ds, col) => ({ mesh: 'prop', s: s + ds, d, y: 0.064, w: 5.2, h: 0.012, l: 0.36, col, paint: true, skip: 32 });
  return [bar(0, a), bar(0.72, b)];
}

/** Handrail on top of the divider, clear of both the racing line and the lane. */
export function railSpot(track, col) {
  const s = -1;
  const l = 116;
  return { mesh: 'facade', s, d: track.halfAt(s) + PIT_ROW.wall + PIT_ROW.wallThick * 0.5, y: 0.98, w: 0.1, h: 0.12, l, col };
}

export function putBox(ctx, spot) {
  const { s, d, y, w, h, l, col, paint, skip = 0, mesh } = spot;
  if (!paint && y - h * 0.5 < 2.45 && !carClears(ctx.track, s, d, w, l)) return false;
  const b = mesh === 'hi' ? ctx.hi : mesh === 'prop' ? ctx.props : ctx.facade;
  if (!b) return false;
  const p = ctx.track.at(s, d);
  b.box(p.x, p.y + y, p.z, w, h, l, ctx.yaw, col, skip);
  return true;
}

export function placeSpots(ctx, spots) {
  for (const spot of spots) putBox(ctx, spot);
}

/** The shared hook passes track coordinates, not the building frame. Rebuild that frame here. */
export function withFrame(ctx) {
  if (ctx.LB && ctx.Lp) return ctx;
  const T = ctx.track;
  const th = ctx.yaw;
  const face = ctx.face;
  const c = T.at(-10, face + 9);
  const tf = T.at(-10, face);
  const ul = Math.hypot(tf.x - c.x, tf.z - c.z) || 1;
  const ux = (tf.x - c.x) / ul;
  const uz = (tf.z - c.z) / ul;
  const fdx = Math.sin(th);
  const fdz = Math.cos(th);
  const Lp = (a, y, f) => [c.x + ux * a + fdx * f, c.y + y, c.z + uz * a + fdz * f];
  const LB = (B, a, y, f, w, h, l, col, skip) => {
    const q = Lp(a, y, f);
    B.box(q[0], q[1], q[2], w, h, l, th, col, skip);
  };
  return { ...ctx, Lp, LB };
}
