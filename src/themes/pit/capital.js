// Capital pit row: a stone colonnade under the canopy, a pediment down the row,
// and a speed board on the divider. Embassy Crescent flies flags on the roof.
// Petalstone Parade sets blossom urns between the columns. Urns sit on the apron,
// past the boxes. The rail and the 80 board use the shared PIT_ROW helpers.
import { limiterSpots, placeSpots, railSpot, speedBoardSpots, withFrame } from './clear.js';
import { bayList, gapFs } from './rowKit.js';

const MARBLE = 0xf4f0e6;
const CREAM = 0xfaf7f0;
const INK = 0x2c3440;
const NAVY = 0x24406c;
const PINK = 0xd8628c;
const GOLD = 0xe8bc4c;
const FLAGS = [NAVY, CREAM, PINK, GOLD, 0x2c6b4a, 0x8a3048];
const BOARD = { board: MARBLE, ink: NAVY, rim: GOLD };

export function capitalSpots(track) {
  return [
    railSpot(track, 0xcfc6b4),
    ...speedBoardSpots(track, BOARD),
    ...limiterSpots(track, GOLD, NAVY),
  ];
}

function colonnade(ctx) {
  for (const f of gapFs(ctx)) {
    ctx.LB(ctx.facade, 10.02, 2.35, f, 0.62, 4.3, 0.62, MARBLE);
    ctx.LB(ctx.hi, 10.02, 4.62, f, 0.86, 0.22, 0.86, CREAM);
  }
  ctx.LB(ctx.facade, 10.02, 4.78, 0, 0.78, 0.32, 204, CREAM);
  ctx.LB(ctx.facade, 10.02, 4.96, 0, 0.5, 0.08, 204, GOLD);
}

function pediment(ctx) {
  const f = 56;
  ctx.LB(ctx.facade, 3.6, 10.52, f, 7.4, 1.2, 9.2, MARBLE);
  ctx.LB(ctx.facade, 3.6, 11.32, f, 4.6, 0.5, 5.6, CREAM);
  ctx.LB(ctx.facade, 3.6, 11.72, f, 2, 0.32, 2.4, PINK);
}

function flags(ctx) {
  for (const [i, f] of [-86, -64, 36, 58, 80, 100].entries()) {
    ctx.LB(ctx.facade, 2.2, 12.1, f, 0.12, 4.4, 0.12, INK);
    ctx.LB(ctx.facade, 2.28, 13.55, f + 0.95, 0.05, 1.15, 1.7, FLAGS[i % FLAGS.length]);
  }
}

function urns(ctx) {
  for (const f of gapFs(ctx)) {
    ctx.LB(ctx.hi, 10.85, 0.42, f, 0.62, 0.55, 0.62, MARBLE);
    ctx.LB(ctx.hi, 10.85, 0.95, f, 0.48, 0.55, 0.48, 0xf6a8c6);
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
  placeSpots(ctx, capitalSpots(ctx.track));
  colonnade(ctx);
  pediment(ctx);
  ctx.LB(ctx.facade, 11.8, 4.5, 0, 0.1, 0.1, 204, NAVY);
  ctx.LB(ctx.hi, 11.9, 4.68, 0, 0.06, 0.06, 204, PINK);
  for (const bay of bayList(ctx)) doorFrame(ctx, bay.f, bay.index % 2 ? NAVY : PINK);
  if (ctx.id === 'petalstone') urns(ctx);
  else flags(ctx);
}
