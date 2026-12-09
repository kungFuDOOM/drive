// What the Profile screen shows. Pure: no DOM, no clock.
import { findTrack } from '../tracks/index.js';
import { formatTime } from '../timing.js';
import { addDays, formatDay } from '../daily/date.js';
import { LAUNCH_DAY, dailyMap } from '../daily/schedule.js';
import { getDailyBest, streakStatus } from '../daily/progress.js';

/** Streak over a set of raced day ids, in the same shape as streakStatus. */
export function streakOfDays(ids, todayId) {
  let run = 0, longest = 0, last = null;
  for (const id of [...new Set(ids)].sort()) {
    run = last && addDays(last, 1) === id ? run + 1 : 1;
    longest = Math.max(longest, run);
    last = id;
  }
  return { current: last === todayId || last === addDays(todayId, -1) ? run : 0, longest };
}

/**
 * history: drive_my_history rows when signed in; null shows this device's daily save instead.
 * -> { todayBest, rows (newest first; trackBest marks the fastest on that track), streak: { current, longest } }
 */
export function profileView({ save, history = null, todayId }) {
  const all = history
    ? history.map((r) => ({ dayId: r.day_id, trackId: r.track_id, time: r.time_ms / 1000 }))
    : Object.keys(save.bests).filter((id) => getDailyBest(save, id)).map((id) => ({ dayId: id, trackId: dailyMap(id).trackId, time: save.bests[id].time }));
  const raw = all.filter((r) => r.dayId >= LAUNCH_DAY); // pre-launch records were wiped at launch (Daily #1)
  raw.sort((a, b) => b.dayId.localeCompare(a.dayId));
  const fastest = new Map();
  for (const r of raw) if (!(fastest.get(r.trackId)?.time <= r.time)) fastest.set(r.trackId, r);
  const rows = raw.map((r) => ({
    dayId: r.dayId, date: formatDay(r.dayId), track: findTrack(r.trackId)?.name.toUpperCase() ?? r.trackId.toUpperCase(),
    time: formatTime(r.time), trackBest: fastest.get(r.trackId) === r,
  }));
  // the streak is kept on the device; an account's history can show days raced on another one
  const local = streakStatus(save, todayId), remote = streakOfDays(history ? raw.map((r) => r.dayId) : [], todayId);
  return {
    todayBest: rows.find((r) => r.dayId === todayId)?.time ?? null,
    rows,
    streak: { current: Math.max(local.current, remote.current), longest: Math.max(local.longest, remote.longest) },
  };
}
