// Shared placement for the circuitDay, forest and alpine pit rows. Every offset is metres past
// the white line and comes from PIT_ROW. Cars drive the lane and the box; anything that stands
// up sits on the divider, or on the apron past the asphalt, short of the garage face.
import { PIT_ROW } from '../../track.js';

export const APRON_D0 = PIT_ROW.asphalt + 0.08;
export const APRON_D1 = PIT_ROW.garage - 0.1;
export const BOARD_D = PIT_ROW.asphalt + 0.55;
export const EAVE_D = PIT_ROW.asphalt + 0.22;
export const FACE_D = PIT_ROW.garage;
export const ROW_S0 = -112;
export const ROW_S1 = 96;
const SKIP_BOTTOM = 1 << 5;

export function boardStations(track) {
  const p = track.pit;
  return [p.laneStart + 16, p.laneEnd - 22];
}

export function segments(s0, s1, step, fn) {
  if (!(s1 > s0)) return;
  for (let s = s0; s < s1 - 0.02; s += step) fn(s, Math.min(s + step, s1));
}

/** Wall-centre lateral, or 0 where the divider is still the low nose or the tail. */
export function wallD(track, s) {
  const L = track.length;
  const ss = ((s % L) + L) % L;
  const i = Math.floor(ss / track.ds) % track.n;
  if (!(track.pitWall[i] > 0) || track.pitWallH[i] < 0.72) return 0;
  return track.pitWall[i] + 0.21;
}

export function bay(track, index) {
  const L = track.length;
  const s = track.boxU(index);
  return ((s % L) + L) % L;
}

export function row(ctx) {
  const T = ctx.track;
  return {
    T,
    id: ctx.id,
    at: ctx.at,
    mark: ctx.mark,
    props: ctx.props,
    hi: ctx.hi,
    facade: ctx.facade,
    put(b, s, d, y, w, h, l, col, skip = 0) {
      const p = T.at(s, d);
      b.box(p.x, p.y + y, p.z, w, h, l, T.thetaAt(s), col, skip);
    },
  };
}

/** Pit-side slope. d0 is the inner (building) edge, d1 the outer eave. Both are past the white line. */
export function slope(b, track, at, s0, s1, d0, y0, d1, y1, col) {
  segments(s0, s1, 12, (a, c) => {
    const A = at(a, track.halfAt(a) + d0, y0);
    const B = at(c, track.halfAt(c) + d0, y0);
    const C = at(c, track.halfAt(c) + d1, y1);
    const D = at(a, track.halfAt(a) + d1, y1);
    b.quad(A, B, C, D, col);
  });
}

export function soffit(b, track, at, s0, s1, d0, y0, d1, y1, col) {
  segments(s0, s1, 12, (a, c) => {
    const A = at(a, track.halfAt(a) + d0, y0);
    const B = at(c, track.halfAt(c) + d0, y0);
    const C = at(c, track.halfAt(c) + d1, y1);
    const D = at(a, track.halfAt(a) + d1, y1);
    b.quad(A, D, C, B, col);
  });
}

export function eave(g, b, s0, s1, d, y, col, h = 0.32) {
  segments(s0, s1, 12, (a, c) => {
    const mid = (a + c) / 2;
    g.put(b, mid, g.T.halfAt(mid) + d, y, 0.16, h, c - a - 0.06, col);
  });
}

export function wallCaps(g, b, col, h, y, w = 0.32) {
  const p = g.T.pit;
  segments(p.laneStart + 22, p.laneEnd - 34, 10, (a, c) => {
    const mid = (a + c) / 2;
    const d = wallD(g.T, mid);
    if (!d) return;
    g.put(b, mid, d, y, w, h, c - a - 0.1, col, SKIP_BOTTOM);
  });
}

export function apron(g, col, lip = null) {
  const p = g.T.pit;
  const y = 0.068;
  segments(p.laneStart + 10, p.laneEnd - 10, 14, (a, c) => {
    const ha = g.T.halfAt(a), hc = g.T.halfAt(c);
    g.mark.quad(
      g.at(a, ha + APRON_D0, y), g.at(c, hc + APRON_D0, y),
      g.at(c, hc + APRON_D1, y), g.at(a, ha + APRON_D1, y), col);
    if (lip == null) return;
    g.mark.quad(
      g.at(a, ha + APRON_D0, y + 0.006), g.at(c, hc + APRON_D0, y + 0.006),
      g.at(c, hc + APRON_D0 + 0.42, y + 0.006), g.at(a, ha + APRON_D0 + 0.42, y + 0.006), lip);
  });
}

const BAR_YEL = 0xe6ba1c, BAR_WHITE = 0xdcdcd6;

export function speedBars(g, s) {
  for (let k = 0; k < 4; k++) {
    const u = s - 2.4 + k * 1.02;
    const hw = g.T.halfAt(u);
    const d0 = hw + PIT_ROW.wall + PIT_ROW.wallThick + 0.55;
    const d1 = hw + PIT_ROW.lane + 2.95;
    g.mark.quad(
      g.at(u, d0, 0.074), g.at(u + 0.4, d0, 0.074),
      g.at(u + 0.4, d1, 0.074), g.at(u, d1, 0.074), k === 0 ? BAR_YEL : BAR_WHITE);
  }
}

function glyph(g, b, s, d, y, col, ch) {
  const W = 0.32, H = 0.56, t = 0.065, face = 0.035;
  const parts = ch === 8 ? ['t', 'm', 'b', 'l', 'r'] : ['t', 'b', 'l', 'r'];
  for (const p of parts) {
    if (p === 't') g.put(b, s, d, y + H / 2 - t / 2, face, t, W, col);
    else if (p === 'm') g.put(b, s, d, y, face, t, W * 0.82, col);
    else if (p === 'b') g.put(b, s, d, y - H / 2 + t / 2, face, t, W, col);
    else if (p === 'l') g.put(b, s + W / 2 - t / 2, d, y, face, H, t, col);
    else g.put(b, s - W / 2 + t / 2, d, y, face, H, t, col);
  }
}

/** White-line offset of the board. The plate faces the lane; "80" is the 22 m/s limit, drawn on the hi mesh. */
export function speedBoard(g, s, pal) {
  const d = g.T.halfAt(s) + BOARD_D;
  g.props.surface(pal.metal ?? 0, pal.rough ?? 0.72);
  g.put(g.props, s, d, 0.62, 0.16, 1.24, 0.16, pal.post);
  g.put(g.props, s, d + 0.06, 1.58, 0.06, 1.62, 1.28, pal.rim);
  g.put(g.props, s, d - 0.02, 1.58, 0.05, 1.4, 1.08, pal.plate);
  g.props.surface();
  if (!g.hi) return;
  // The plate faces the lane. From that side, +s is the right-hand edge, so the 8 sits downstream.
  glyph(g, g.hi, s - 0.24, d - 0.09, 1.6, pal.ink, 8);
  glyph(g, g.hi, s + 0.24, d - 0.09, 1.6, pal.ink, 0);
}

export function eavesLamps(g, s0, s1, y, glow) {
  segments(s0, s1, 16, (a, c) => {
    const s = (a + c) / 2;
    const d = g.T.halfAt(s) + EAVE_D + 1.13;
    g.put(g.hi, s, d, y, 0.32, 0.1, 0.32, 0x241c16);
    g.put(g.hi, s, d, y - 0.12, 0.18, 0.08, 0.18, glow);
  });
}
