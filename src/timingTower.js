// F1-style timing tower: checkpoint-based gaps (pure; no DOM). Each car's race time is recorded when it
// crosses fixed progress checkpoints; a gap is the difference of two cars' times at the same checkpoint.
import { esc } from './html.js';
import { colorHex } from './liveBoard.js';

export const CP_STEP = 25; // metres of progress between checkpoints

/** One Float64Array(NaN) of checkpoint times per car, sized for the whole race. */
export function createTracker(nCars, totalLen, step = CP_STEP) {
  const n = Math.ceil(totalLen / step) + 2;
  const t = [];
  for (let i = 0; i < nCars; i++) t.push(new Float64Array(n).fill(NaN));
  return { step, n, t, last: new Float64Array(nCars).fill(-Infinity), lastK: new Int32Array(nCars).fill(-1) };
}

/** Record checkpoint crossings for car i. Time is interpolated within the step (prev progress -> progress). */
export function recordCheckpoints(tr, i, progress, time, dt) {
  const prev = tr.last[i];
  tr.last[i] = progress;
  if (!(prev > -Infinity) || progress <= prev) return;
  const kHi = Math.min(tr.n - 1, Math.floor(progress / tr.step));
  for (let k = Math.max(0, tr.lastK[i] + 1); k <= kHi; k++) {
    const f = (k * tr.step - prev) / (progress - prev);
    if (f < 0 || f > 1) continue; // not crossed in this step
    tr.t[i][k] = time - dt * (1 - f);
    tr.lastK[i] = k;
  }
}

/**
 * Raw time difference (s, a minus b) at the latest checkpoint both cars have recorded; null if there is none yet.
 * Can be <= 0 mid-swap / side by side (order and checkpoint times disagree): gapLabel then uses a distance estimate.
 */
export function checkpointGap(tr, a, b) {
  const k = Math.min(tr.lastK[a], tr.lastK[b]);
  if (k < 0) return null;
  const d = tr.t[a][k] - tr.t[b][k];
  return Number.isNaN(d) ? null : d;
}

/** Distance-based estimate like race.gaps: progress difference over speed. */
export function distanceGap(car, ref) {
  return Math.max(0, ref.progress - car.progress) / Math.max(30, car.v || 0, (ref.v || 0) * 0.8);
}

export function fmtTowerGap(sec) { return sec == null ? '—' : '+' + sec.toFixed(3) + 's'; }

/** Text for a car's gap cell. mode 'leader' = to P1, 'interval' = to the car ahead. Cars carry `_ti` (tracker index). */
export function gapLabel(tr, order, idx, trackLen, mode = 'leader') {
  if (idx === 0) return mode === 'interval' ? 'Interval' : 'LEADER';
  const car = order[idx], ref = order[mode === 'interval' ? idx - 1 : 0];
  const lapsDown = Math.floor((ref.progress - car.progress) / trackLen);
  if (lapsDown >= 1) return lapsDown === 1 ? '+1 LAP' : '+' + lapsDown + ' LAPS';
  const d = checkpointGap(tr, car._ti, ref._ti);
  if (d != null && d >= 0.001) return fmtTowerGap(d);
  return fmtTowerGap(distanceGap(car, ref)); // swap in progress / side by side / no shared checkpoint yet
}

/**
 * Rows for the tower: the whole field when it fits `maxRows`, else the top `top` cars, a divider, then the player.
 * @returns {Array<{divider:true}|{pos:number,tag:string,color:number,me:boolean,gap:string}>}
 */
export function towerRows(tr, order, trackLen, mode, maxRows = 20, top = 5) {
  const n = order.length;
  const pi = Math.max(0, order.findIndex((c) => c.isPlayer));
  const row = (i) => ({ pos: i + 1, tag: order[i].team?.tag ?? '', color: order[i].team?.c1 ?? 0x888888, me: !!order[i].isPlayer, gap: gapLabel(tr, order, i, trackLen, mode) });
  const out = [];
  if (n <= maxRows) { for (let i = 0; i < n; i++) out.push(row(i)); return out; }
  if (pi < top) { for (let i = 0; i <= Math.min(n - 1, top); i++) out.push(row(i)); return out; } // top N + the car behind P5
  for (let i = 0; i < top; i++) out.push(row(i));
  // collapsed: top N, then the player with the car ahead / behind while the row budget (maxRows) allows
  const mid = [pi];
  if (pi - 1 >= top && top + mid.length < maxRows) mid.unshift(pi - 1);
  if (pi + 1 < n && top + mid.length < maxRows) mid.push(pi + 1);
  if (mid[0] > top) out.push({ divider: true });
  for (const i of mid) out.push(row(i));
  return out;
}

export function towerHtml(rows, mode) {
  const head = '<li class="th"><span>' + (mode === 'interval' ? 'Interval' : 'Gap') + '</span></li>';
  return head + rows.map((r) => r.divider ? '<li class="gap" aria-hidden="true">···</li>'
    : '<li class="' + (r.me ? 'me' : '') + '"><b>' + r.pos + '</b><i style="background:' + colorHex(r.color) + '"></i><span class="tg">' + esc(r.tag) + '</span><em>' + esc(r.gap) + '</em></li>').join('');
}
