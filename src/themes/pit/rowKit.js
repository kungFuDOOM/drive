// Bay positions in the pit building's local frame. The shared hook does not pass that frame;
// withFrame() rebuilds it, and these helpers only turn a bay into an along-track coordinate.
import { TEAMS } from '../../teams.js';

export function bayList(ctx) {
  const T = ctx.track;
  const th = ctx.yaw;
  const c = T.at(-10, ctx.face + 9);
  const fdx = Math.sin(th);
  const fdz = Math.cos(th);
  return TEAMS.map((team, index) => {
    const s = T.boxU(index);
    const q = T.at(s, ctx.face);
    return { team, index, s, f: (q.x - c.x) * fdx + (q.z - c.z) * fdz };
  });
}

/** Midpoints between garage bays, plus one bay-width outside each end. */
export function gapFs(ctx) {
  const fs = bayList(ctx).map((b) => b.f).sort((a, b) => a - b);
  const g = [];
  for (let i = 0; i + 1 < fs.length; i++) g.push((fs[i] + fs[i + 1]) / 2);
  g.unshift(fs[0] - 8);
  g.push(fs[fs.length - 1] + 8);
  return g;
}
