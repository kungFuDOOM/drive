// Neon Street pit row: a night paddock. Lampwick wears a casino crown over the first
// bays; Lantern Row hangs paper lanterns under the canopy instead.
// The rail, the 80 board and the entry bars come from the shared pit helpers, so they
// sit on PIT_ROW and stay out of the lane. Bulbs and lanterns are hi-detail.
import { limiterSpots, placeSpots, railSpot, speedBoardSpots, withFrame } from './clear.js';
import { bayList, gapFs } from './rowKit.js';

const MAGENTA = 0xff2bd6;
const CYAN = 0x27f0ff;
const GOLD = 0xffe14a;
const LIME = 0xb6ff3c;
const RED = 0xff3a2a;
const NEON = [MAGENTA, CYAN, GOLD, LIME, RED];
const BOARD = { board: 0x0c1018, ink: CYAN, rim: MAGENTA };

export function neonSpots(track) {
  return [
    railSpot(track, 0x10141c),
    ...speedBoardSpots(track, BOARD),
    ...limiterSpots(track, GOLD, CYAN),
  ];
}

function vegasCrown(ctx) {
  const f = -58;
  const a = 6.4;
  ctx.LB(ctx.facade, a, 11.5, f, 5.2, 3.1, 14, 0x120814);
  ctx.LB(ctx.facade, a, 13.35, f, 2.8, 0.65, 6.4, 0x1a0a18);
  ctx.LB(ctx.hi, a, 13.05, f, 5.5, 0.12, 14.4, MAGENTA);
  ctx.LB(ctx.hi, a, 13.75, f, 3.1, 0.1, 6.8, CYAN);
  ctx.LB(ctx.hi, a + 2.7, 11.6, f, 0.1, 2.6, 14.2, GOLD);
  for (let u = -5.6; u <= 5.61; u += 1.4) {
    ctx.LB(ctx.hi, a + 2.65, 10.4, f + u, 0.2, 0.2, 0.2, ((u + 5.6) / 1.4) % 2 < 1 ? GOLD : MAGENTA);
  }
}

function lanterns(ctx) {
  ctx.LB(ctx.facade, 11.15, 4.55, 0, 0.16, 0.22, 200, 0x3a2a22);
  for (const bay of bayList(ctx)) {
    ctx.LB(ctx.hi, 11.2, 4.15, bay.f, 0.08, 0.55, 0.08, 0x2a2118);
    ctx.LB(ctx.hi, 11.2, 3.55, bay.f, 0.62, 0.72, 0.62, bay.index % 2 ? RED : GOLD);
    ctx.LB(ctx.hi, 11.2, 3.95, bay.f, 0.28, 0.1, 0.28, GOLD);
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
  placeSpots(ctx, neonSpots(ctx.track));
  ctx.LB(ctx.facade, 11.8, 4.48, 0, 0.08, 0.08, 204, CYAN);
  ctx.LB(ctx.hi, 11.86, 4.66, 0, 0.06, 0.06, 204, MAGENTA);
  for (const bay of bayList(ctx)) doorFrame(ctx, bay.f, NEON[bay.index % NEON.length]);
  gapFs(ctx).forEach((f, i) => {
    const team = bayList(ctx)[i % 10].team;
    ctx.LB(ctx.hi, 9.7, 3.3, f, 0.12, 2.4, 0.28, team.c1);
    ctx.LB(ctx.hi, 9.78, 4.2, f, 0.06, 0.35, 0.22, NEON[i % NEON.length]);
  });
  for (let f = -96; f <= 96.1; f += 6) {
    ctx.LB(ctx.hi, 11.9, 4.48, f, 0.14, 0.14, 0.14, (f / 6) % 2 ? GOLD : CYAN);
  }
  if (ctx.id === 'lanternrow') lanterns(ctx);
  else vegasCrown(ctx);
}
