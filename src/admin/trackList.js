// Every circuit there is, for the track tester: the main game's and every daily-only map, scheduled or not. Pure.
import { TRACKS, findTrack } from '../tracks/index.js';
import { DAILY_ONLY_TRACKS, dailyTracks } from '../tracks/daily/index.js';
import { dailyMap } from '../daily/schedule.js';
import { addDays } from '../daily/date.js';

export const SCHEDULE_DAYS = 14;
const LOOK_AHEAD = 120;

export const allTrackIds = () => [...TRACKS.map((t) => t.id), ...Object.keys(DAILY_ONLY_TRACKS)];

/** The maps of today and the days after it. */
export const scheduleAhead = (todayId, count = SCHEDULE_DAYS) => Array.from({ length: count }, (_, i) => dailyMap(addDays(todayId, i)));

/** [{ id, name, dailyOnly, next: the next day (from today) it is the daily, or null }]. Downloads the daily-only maps. */
export async function trackList(todayId) {
  const ahead = scheduleAhead(todayId, LOOK_AHEAD);
  return Promise.all(allTrackIds().map(async (id) => {
    const dailyOnly = dailyTracks.has(id);
    if (dailyOnly) await dailyTracks.load(id);
    return { id, name: findTrack(id)?.name ?? id, dailyOnly, next: ahead.find((m) => m.trackId === id)?.dayId ?? null };
  }));
}
