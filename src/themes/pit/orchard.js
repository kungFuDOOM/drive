// Orchard pit row: the garages are a cider barn. A pitched roof and a cupola, white girts on red
// boards, hay on the apron, crates and pumpkins at the doors. Low keeps the roof, the girts, the
// cupola, one hay bale per bay and the speed board. Crates, braces and the per-map press or silo
// are hi-detail.
import { apronD, apronSpots, limiterSpots, placeSpots, railSpot, speedBoardSpots, withFrame } from './clear.js';

const BARN = 0xa83a28;
const CREAM = 0xf2e8d4;
const BARK = 0x4a3830;
const HAY = 0xd8ac4c;
const HAY_DARK = 0xc4963a;
const APPLE = 0xd81c14;
const GOLD = 0xf0bc2a;
const PUMPKIN = 0xf07814;
const STRAW = 0xc4a46a;

const BOARD = { board: 0xf3ead6, ink: 0x6a2218, rim: 0xa83a28 };

function loose(track, id) {
  const spots = [];
  const add = (mesh, s, d, y, w, h, l, col) => spots.push({ mesh, s, d, y, w, h, l, col });
  for (let k = 0; k < 10; k++) {
    const base = track.pit.boxStart + k * track.pit.boxStep;
    const s = base - 1.15;
    const d = apronD(track, s, 0.85);
    const hay = k % 2 ? HAY : HAY_DARK;
    add('prop', base + 4.05, apronD(track, base, 2.4), 0.46, 0.85, 0.7, 1.15, hay);
    const kind = k % 3;
    if (kind === 0) {
      add('hi', s, d, 0.32, 0.7, 0.48, 0.55, 0x8a6844);
      add('hi', s, d, 0.66, 0.22, 0.22, 0.22, APPLE);
      add('hi', s + 0.18, d, 0.64, 0.18, 0.18, 0.18, GOLD);
      add('hi', s - 0.16, d + 0.12, 0.62, 0.16, 0.16, 0.16, APPLE);
    } else if (kind === 1) {
      add('hi', s, d, 0.28, 0.55, 0.42, 0.55, PUMPKIN);
      add('hi', s + 0.28, d + 0.05, 0.2, 0.4, 0.32, 0.4, 0xe0620c);
      add('hi', s, d, 0.52, 0.08, 0.16, 0.08, 0x3a6a28);
    } else {
      add('hi', s, d, 0.4, 0.62, 0.7, 0.62, 0x7a5a3a);
      add('hi', s, d, 0.8, 0.7, 0.1, 0.7, CREAM);
    }
  }
  if (id === 'cider') {
    const s = track.pit.boxStart + 4;
    const d = apronD(track, s, 0.75);
    add('hi', s, d, 0.45, 0.7, 0.85, 0.7, 0x6a4030);
    add('hi', s, d, 1.0, 0.85, 0.22, 0.85, 0x8a5a38);
    add('hi', s + 0.55, d, 0.55, 0.5, 0.7, 0.5, 0xc4a46a);
    add('hi', s, d, 1.35, 0.12, 0.55, 0.12, BARK);
  } else if (id === 'haywire') {
    for (const s of [-68, 88]) {
      const d = apronD(track, s, 2.2);
      add('hi', s, d, 0.46, 0.9, 0.7, 1.2, HAY);
      add('hi', s, d, 1.12, 0.75, 0.65, 1.0, HAY_DARK);
    }
  }
  return spots;
}

export function orchardSpots(track, id) {
  return [
    ...apronSpots(track, STRAW, 0xd4b27a),
    ...limiterSpots(track, CREAM, BARN),
    railSpot(track, CREAM),
    ...speedBoardSpots(track, BOARD),
    ...loose(track, id),
  ];
}

function barnX(ctx, s) {
  const d = apronD(ctx.track, s, 0.45);
  const brace = (s0, y0, s1, y1) => {
    const dx = s1 - s0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
    const ox = (-dy / len) * 0.13, oy = (dx / len) * 0.13;
    const at = (ss, yy) => { const p = ctx.track.at(ss, d); return [p.x, p.y + yy, p.z]; };
    const A = at(s0 + ox, y0 + oy), B = at(s1 + ox, y1 + oy), C = at(s1 - ox, y1 - oy), D = at(s0 - ox, y0 - oy);
    ctx.hi.quad(A, B, C, D, CREAM);
    ctx.hi.quad(A, D, C, B, CREAM);
  };
  brace(s - 1.7, 0.75, s + 1.7, 3.2);
  brace(s - 1.7, 3.2, s + 1.7, 0.75);
}

export function dressPit(ctx) {
  ctx = withFrame(ctx);
  ctx.facade.surface();
  ctx.hi.surface();
  ctx.props.surface();
  placeSpots(ctx, orchardSpots(ctx.track, ctx.id));
  const p = (a, y, f) => ctx.Lp(a, y, f);
  const A = p(9.1, 6.68, -104), B = p(9.1, 6.68, 104), C = p(6.35, 7.6, 104), D = p(6.35, 7.6, -104);
  ctx.facade.quad(A, B, C, D, BARK);
  ctx.facade.quad(A, D, C, B, 0x3a2c24);
  ctx.LB(ctx.facade, 9.28, 5.55, 0, 0.14, 0.22, 206, CREAM);
  ctx.LB(ctx.facade, 9.28, 1.05, 0, 0.12, 0.18, 206, CREAM);
  ctx.LB(ctx.facade, 9.28, 3.2, -104, 0.16, 5.4, 0.22, CREAM);
  ctx.LB(ctx.facade, 9.28, 3.2, 104, 0.16, 5.4, 0.22, CREAM);
  // cupola on the upper roof, off to the side of race control
  ctx.LB(ctx.facade, 1.2, 11.25, 38, 2.3, 2.5, 2.3, CREAM);
  ctx.LB(ctx.facade, 1.2, 12.65, 38, 3.0, 0.4, 3.0, BARK);
  ctx.LB(ctx.facade, 1.2, 13.0, 38, 1.15, 0.32, 1.15, BARN);
  ctx.LB(ctx.facade, 1.55, 11.4, 38, 0.08, 0.85, 0.7, 0x9ec8e4);
  for (let k = 0; k < 10; k++) {
    const s = ctx.track.pit.boxStart + k * ctx.track.pit.boxStep;
    barnX(ctx, s);
  }
  if (ctx.id === 'haywire') {
    ctx.LB(ctx.hi, -2.2, 11.3, 96, 2.3, 2.6, 2.3, 0xe7dfd0);
    ctx.LB(ctx.hi, -2.2, 12.75, 96, 2.6, 0.32, 2.6, BARN);
    ctx.LB(ctx.hi, -2.2, 13.1, 96, 1.15, 0.4, 1.15, BARN);
  } else if (ctx.id === 'cider') {
    // a white press-house vent over the first bays
    ctx.LB(ctx.hi, 7.4, 7.15, -48, 0.35, 0.7, 6.5, CREAM);
  }
}
