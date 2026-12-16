// Spaceport pit row: hangar bays under a hazard lip. Gantry Point carries a red service
// tower on the canopy; Orbit Delta carries a chevron and a ring. The tower stands on the
// garage side of the apron, above the cars. Rail, 80 board and entry bars use PIT_ROW.
import { limiterSpots, placeSpots, railSpot, speedBoardSpots, withFrame } from './clear.js';
import { bayList } from './rowKit.js';

const ORANGE = 0xe8622c;
const INK = 0x1b2038;
const WHITE = 0xf4f1ea;
const STEEL = 0x8a909c;
const RED = 0xc2432c;
const BOARD = { board: INK, ink: ORANGE, rim: 0xfff0c8 };

export function spaceportSpots(track) {
  return [
    railSpot(track, STEEL),
    ...speedBoardSpots(track, BOARD),
    ...limiterSpots(track, ORANGE, 0xfff0c8),
  ];
}

function hazard(ctx) {
  ctx.LB(ctx.facade, 11.8, 4.56, 0, 0.12, 0.12, 204, ORANGE);
  for (let f = -100; f <= 100.1; f += 8) ctx.LB(ctx.hi, 11.88, 4.56, f, 0.08, 0.14, 3.3, INK);
}

function ribs(ctx) {
  for (let f = -96; f <= 96.1; f += 16) {
    if (Math.abs(f) < 26) continue;
    ctx.LB(ctx.hi, 1.2, 10.25, f, 11.5, 0.28, 0.4, WHITE);
    ctx.LB(ctx.hi, 1.2, 10.6, f, 7.4, 0.24, 0.4, 0xd8d6d0);
    ctx.LB(ctx.hi, 1.2, 10.88, f, 4, 0.2, 0.4, STEEL);
  }
}

function serviceTower(ctx) {
  const f = 64;
  const a = 10.35;
  for (const [da, df] of [[-1.15, -1.15], [1.15, -1.15], [-1.15, 1.15], [1.15, 1.15]]) {
    ctx.LB(ctx.facade, a + da * 0.12, 9.7, f + df, 0.28, 8.7, 0.28, RED);
  }
  for (const y of [6.6, 9.4, 12.6]) {
    ctx.LB(ctx.facade, a, y, f, 2.6, 0.2, 0.2, RED);
    ctx.LB(ctx.facade, a, y, f, 0.2, 0.2, 2.6, RED);
  }
  ctx.LB(ctx.facade, a + 1.4, 13.85, f, 2.2, 0.26, 0.32, WHITE);
  ctx.LB(ctx.facade, a + 2.2, 13.4, f, 0.32, 0.7, 0.32, ORANGE);
}

function orbitRing(ctx) {
  ctx.LB(ctx.facade, 7.4, 6.15, -40, 2.4, 0.45, 0.35, WHITE);
  ctx.LB(ctx.facade, 8.3, 6.55, -40, 1.5, 0.28, 0.28, 0x3a4278);
  ctx.LB(ctx.facade, 8.9, 6.9, -40, 0.7, 0.18, 0.22, ORANGE);
  const f = -48;
  const y = 12.2;
  const r = 3.2;
  for (let k = 0; k < 8; k++) {
    const ang = (k / 8) * Math.PI * 2;
    ctx.LB(ctx.hi, 2.4 + Math.cos(ang) * r * 0.35, y + Math.sin(ang) * r, f, 0.35, 0.7, 1.5, k % 2 ? WHITE : STEEL);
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
  placeSpots(ctx, spaceportSpots(ctx.track));
  hazard(ctx);
  ribs(ctx);
  for (const bay of bayList(ctx)) {
    ctx.LB(ctx.facade, 9.7, 3.82, bay.f, 0.14, 0.26, 11.2, ORANGE);
    doorFrame(ctx, bay.f, INK);
    ctx.LB(ctx.hi, 9.72, 1.15, bay.f, 0.08, 0.18, 8.4, bay.index % 2 ? ORANGE : 0xfff0c8);
  }
  if (ctx.id === 'orbitdelta') orbitRing(ctx);
  else serviceTower(ctx);
}
