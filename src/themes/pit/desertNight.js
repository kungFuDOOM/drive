// Desert Night pit row: a floodlit gulf paddock. The light rig is a truss on the canopy,
// just proud of the garage face: a foot, two chords and a lamp head, not a bare pole in the lane.
// Mesa Switch adds a rust band. Oasis Strip adds a rill and lanterns on the apron side of the doors.
import { limiterSpots, placeSpots, railSpot, speedBoardSpots, withFrame } from './clear.js';
import { bayList, gapFs } from './rowKit.js';

const SAND = 0xd7b07a;
const RUST = 0x8a4030;
const STEEL = 0x6a6258;
const INK = 0x2a241c;
const LAMP = 0xfff0c8;
const TEAL = 0x1a90a0;
const GOLD = 0xe8c070;
const BOARD = { board: INK, ink: LAMP, rim: GOLD };

export function desertSpots(track) {
  return [
    railSpot(track, RUST),
    ...speedBoardSpots(track, BOARD),
    ...limiterSpots(track, GOLD, LAMP),
  ];
}

function floodRig(ctx) {
  const spots = gapFs(ctx).filter((f) => Math.abs(f) > 22);
  const pick = [...new Set([
    spots[0],
    spots[Math.floor(spots.length / 3)],
    spots[Math.floor((2 * spots.length) / 3)],
    spots[spots.length - 1],
  ].filter((f) => f != null))].sort((a, b) => a - b);
  const A = 10.35;
  for (const f of pick) {
    ctx.LB(ctx.facade, A, 5.46, f, 0.72, 0.2, 0.72, STEEL);
    ctx.LB(ctx.facade, A, 8.55, f, 0.32, 6.2, 0.32, STEEL);
    ctx.LB(ctx.facade, A + 0.42, 11.32, f, 1.45, 0.3, 0.85, LAMP);
  }
  for (let i = 0; i + 1 < pick.length; i++) {
    const spans = pick[i] < -22 && pick[i + 1] > 22 ? [[pick[i], -24], [24, pick[i + 1]]] : [[pick[i], pick[i + 1]]];
    for (const [u, v] of spans) {
      if (v - u < 6) continue;
      const mid = (u + v) / 2;
      const span = v - u;
      ctx.LB(ctx.facade, A, 11.52, mid, 0.4, 0.26, span, STEEL);
      ctx.LB(ctx.facade, A, 8.15, mid, 0.2, 0.14, span, STEEL);
      ctx.LB(ctx.hi, A, 9.85, mid, 0.1, 0.08, span, 0xc4b090);
    }
  }
}

function doorFrame(ctx, f, col) {
  const a = 9.6;
  const h = 3.5;
  const w = 11.1;
  ctx.LB(ctx.hi, a, h / 2, f - w / 2, 0.1, h, 0.12, col);
  ctx.LB(ctx.hi, a, h / 2, f + w / 2, 0.1, h, 0.12, col);
  ctx.LB(ctx.hi, a, h + 0.02, f, 0.1, 0.12, w, col);
}

export function dressPit(ctx) {
  ctx = withFrame(ctx);
  ctx.facade.surface();
  ctx.hi.surface();
  ctx.props.surface();
  placeSpots(ctx, desertSpots(ctx.track));
  floodRig(ctx);
  ctx.LB(ctx.facade, 11.8, 4.5, 0, 0.12, 0.1, 204, SAND);
  for (const bay of bayList(ctx)) {
    doorFrame(ctx, bay.f, INK);
    ctx.LB(ctx.hi, 9.72, 3.72, bay.f, 0.12, 0.16, 10.6, GOLD);
    ctx.LB(ctx.hi, 9.15, 5.55, bay.f, 0.08, 0.7, 6.4, 0x3a2c22);
  }
  if (ctx.id === 'mesaswitch') {
    ctx.LB(ctx.facade, 9.55, 1.45, 0, 0.16, 2.3, 196, RUST);
    ctx.LB(ctx.facade, 9.62, 2.7, 0, 0.1, 0.16, 196, SAND);
  } else if (ctx.id === 'oasisstrip') {
    ctx.LB(ctx.facade, 10.55, 0.22, 0, 0.55, 0.16, 170, TEAL);
    ctx.LB(ctx.facade, 10.55, 0.34, 0, 0.7, 0.08, 172, SAND);
    for (const bay of bayList(ctx)) ctx.LB(ctx.hi, 11.15, 3.7, bay.f, 0.5, 0.55, 0.5, GOLD);
  } else {
    ctx.LB(ctx.facade, 9.55, 2.55, 0, 0.1, 0.22, 180, GOLD);
  }
}
