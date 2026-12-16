// Fiesta pit row: a festival paddock. Papel picado along the canopy, a turquoise tile band, marigold
// planters and a pueblo parapet. Low keeps the flags, the band, the rail and one speed board.
// Merlons, planters and the per-map sun, piñata or bell cote are hi-detail.
import { PIT_ROW } from '../../track.js';
import { apronD, apronSpots, limiterSpots, placeSpots, railSpot, speedBoardSpots, withFrame } from './clear.js';

const ADOBE = 0xe9d3b0;
const GOLD = 0xffd21f;
const PINK = 0xe8368f;
const TEAL = 0x16b3a8;
const ORANGE = 0xff9a1f;
const PURPLE = 0x7a4cc4;
const CREAM = 0xfff0d0;
const TERR = 0xc46a48;
const PAPER = [PINK, ORANGE, TEAL, GOLD, PURPLE, CREAM];

const BOARD = { board: 0xfff0d0, ink: 0x1a6eae, rim: 0xe8368f };

function planters(track) {
  const spots = [];
  const add = (s, d, y, w, h, l, col) => spots.push({ mesh: 'hi', s, d, y, w, h, l, col });
  for (let k = 0; k < 10; k++) {
    const s = track.pit.boxStart + k * track.pit.boxStep + (k % 2 ? 1.15 : -1.15);
    const d = apronD(track, s, 0.85);
    const bloom = PAPER[k % PAPER.length];
    add(s, d, 0.28, 0.7, 0.48, 0.48, TERR);
    add(s, d, 0.62, 0.55, 0.28, 0.4, bloom);
    add(s + 0.16, d, 0.78, 0.28, 0.22, 0.28, GOLD);
    add(s - 0.14, d + 0.08, 0.7, 0.22, 0.2, 0.22, 0x3a8a34);
  }
  return spots;
}

function pinata(track) {
  const s = track.pit.boxStart + 4 * track.pit.boxStep;
  const d = apronD(track, s, 2.2);
  const spots = [];
  const add = (ds, y, w, h, l, col) => spots.push({ mesh: 'hi', s: s + ds, d, y, w, h, l, col });
  add(0, 3.25, 0.55, 0.7, 0.42, PINK);
  add(0, 3.65, 0.28, 0.22, 0.28, GOLD);
  for (let i = 0; i < 5; i++) add((i - 2) * 0.14, 2.75, 0.1, 0.28, 0.1, PAPER[i]);
  return spots;
}

export function fiestaSpots(track, id) {
  return [
    ...apronSpots(track, 0xd7a07a, 0xe7c49a),
    ...limiterSpots(track, GOLD, PINK),
    railSpot(track, TEAL),
    ...speedBoardSpots(track, BOARD),
    ...planters(track),
    ...(id === 'pinatapass' ? pinata(track) : []),
  ];
}

function flag(b, track, s, d, y, h, w, col) {
  const a = track.at(s - w / 2, d);
  const c = track.at(s + w / 2, d);
  const A = [a.x, a.y + y, a.z];
  const B = [c.x, c.y + y, c.z];
  const C = [c.x, c.y + y - h, c.z];
  const D = [a.x, a.y + y - h, a.z];
  b.quad(A, B, C, D, col);
  b.quad(A, D, C, B, col);
}

function bunting(ctx, builder, y, h, step, dOff) {
  const track = ctx.track;
  for (let s = -78, i = 0; s <= 92; s += step, i++) {
    const d = track.halfAt(s) + dOff;
    flag(builder, track, s, d, y, h, Math.min(1.15, step * 0.72), PAPER[i % PAPER.length]);
  }
}

export function dressPit(ctx) {
  ctx = withFrame(ctx);
  ctx.facade.surface();
  ctx.hi.surface();
  ctx.props.surface();
  placeSpots(ctx, fiestaSpots(ctx.track, ctx.id));
  // papel picado under the canopy, over the apron and well above the cars
  ctx.LB(ctx.facade, 11.35, 5.02, 0, 0.08, 0.06, 176, 0x4a3428);
  bunting(ctx, ctx.facade, 4.55, 0.85, 3.5, PIT_ROW.garage - 2.35);
  ctx.LB(ctx.facade, 9.45, 0.78, 0, 0.16, 0.22, 204, TEAL);
  ctx.LB(ctx.facade, 8.9, 6.78, 0, 0.35, 0.16, 200, GOLD);
  let i = 0;
  for (let f = -96; f <= 96.1; f += 8, i++) {
    if (ctx.id === 'zocalo' && Math.abs(f) < 3) continue;
    const h = i % 2 ? 0.72 : 0.4;
    const col = i % 2 ? TEAL : ADOBE;
    ctx.LB(ctx.hi, 8.35, 6.72 + h / 2, f, 0.5, h, 1.2, col);
  }
  if (ctx.id === 'pinatapass') bunting(ctx, ctx.hi, 3.85, 0.55, 2.6, PIT_ROW.garage - 2.05);
  else if (ctx.id === 'elsol') {
    ctx.LB(ctx.hi, 9.24, 11.05, 0, 0.1, 2.05, 2.05, GOLD);
    ctx.LB(ctx.hi, 9.32, 11.05, 0, 0.06, 1.05, 1.05, ORANGE);
  } else if (ctx.id === 'zocalo') {
    ctx.LB(ctx.hi, 7.55, 7.6, -1.35, 0.32, 1.75, 0.32, CREAM);
    ctx.LB(ctx.hi, 7.55, 7.6, 1.35, 0.32, 1.75, 0.32, CREAM);
    ctx.LB(ctx.hi, 7.55, 8.55, 0, 0.36, 0.26, 3.3, TEAL);
    ctx.LB(ctx.hi, 7.7, 7.95, 0, 0.28, 0.4, 0.4, GOLD);
    for (let f = -80; f <= 80.1; f += 8) ctx.LB(ctx.hi, 9.72, 0.84, f, 0.08, 0.16, 0.7, f % 16 ? GOLD : TEAL);
  }
}
