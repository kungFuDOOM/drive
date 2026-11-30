// Text for the menu hero, Daily screen and result screen. Pure: no DOM, no clock.
import { findTrack } from '../tracks/index.js';
import { formatTime } from '../timing.js';
import { formatDay } from './date.js';
import { TWISTS, dailyMap, dailyNumber, pastMaps } from './schedule.js';
import { getDailyBest, streakStatus } from './progress.js';
import { getOfficial } from './official.js';

export const NOT_RACED = 'Best lap of the day counts — not raced yet';
export const BEST_COUNTS = 'Unlimited attempts. Only a faster lap changes your time';

/** Dripwood-style forest maps always look wet, so their dry days say what is dry: the grip. */
export const twistLabel = (map) => (map.twist === 'dry' && findTrack(map.trackId)?.theme === 'forest' ? 'DRY GRIP' : TWISTS[map.twist].label);
/** A daily-only map has no name until its file has arrived. */
export const trackName = (map) => findTrack(map.trackId)?.name.toUpperCase() ?? 'LOADING…';

function dayRow(save, map) {
  const best = getDailyBest(save, map.dayId);
  return {
    ...map, date: formatDay(map.dayId), track: trackName(map),
    twistLabel: twistLabel(map), best: best ? formatTime(best.time) : null,
  };
}

const lapTime = (ms) => formatTime(ms / 1000);

/**
 * Where today's best lap stands. `me`: this player's row on today's board, if it has been fetched
 * (it carries the live rank). state: 'unraced' | 'pending' | 'official' | 'rejected'.
 */
export function officialView(save, todayId, me = null) {
  const rec = getOfficial(save, todayId);
  // a board still showing a slower time than our unconfirmed or newer lap is behind
  const row = me && !(rec && rec.status !== 'rejected' && rec.timeMs < me.time_ms) ? me : null;
  const timeMs = row?.time_ms ?? rec?.timeMs;
  const rank = row?.rank ?? rec?.rank ?? null;
  const state = row ? 'official' : rec?.status ?? 'unraced';
  if (state === 'unraced') {
    return {
      state, used: false, line: NOT_RACED,
      note: 'Unlimited attempts: your best lap today is the one that counts.', button: 'RACE TODAY',
    };
  }
  let line;
  if (state === 'official') line = `Best today: ${lapTime(timeMs)}${rank == null ? '' : ` · #${rank}`}`;
  else if (state === 'pending') line = `Best today: ${lapTime(timeMs)} · not confirmed yet`;
  else line = rank == null ? 'Your lap did not count' : `Your lap did not count · #${rank}`;
  return { state, used: true, line, note: `${BEST_COUNTS}.`, button: 'RETRY' };
}

/** Everything the menu hero and the Daily screen show for the day `todayId`. */
export function dailyView(save, todayId, me = null) {
  return {
    number: dailyNumber(todayId),
    today: dayRow(save, dailyMap(todayId)),
    official: officialView(save, todayId, me),
    past: pastMaps(todayId).map((m) => dayRow(save, m)),
    streak: streakStatus(save, todayId),
  };
}

const days = (n) => `${n} DAY${n === 1 ? '' : 'S'}`;

/**
 * Result screen for one run (a session from start to FINISH).
 * run: { dayId, sent: the submitter entry of this run's last lap that bettered the day's best, improved: it beat an
 *        earlier time of the day, counted: the start times' verdict per completed lap (true if it began on its day) },
 * lapTimes: its completed laps.
 * kind: 'official' (this run set the day's best) | 'slower' (the best stands) | 'rejected' | 'unused' (no lap yet) | 'past'.
 */
export function runSummary(save, run, lapTimes, todayId) {
  const isToday = run.dayId === todayId;
  const counted = !!run.sent || !!run.counted?.some(Boolean); // a lap begun before midnight counts after it too
  const rec = getOfficial(save, run.dayId);
  const mine = run.sent?.run.timeMs;
  const runBest = lapTimes.length ? Math.min(...lapTimes) : null;
  const best = formatTime(runBest);
  const standing = () => officialView(save, run.dayId).line.toUpperCase();

  const streak = streakStatus(save, todayId);
  const streakLine = !isToday && !counted ? 'PAST DAY: YOUR STREAK IS UNCHANGED'
    : streak.doneToday || (!isToday && streak.current) ? `STREAK ${days(streak.current)}  ·  LONGEST ${days(streak.longest)}`
      : 'COMPLETE A LAP TODAY TO COUNT IT FOR YOUR STREAK';

  if (run.sent) {
    const refused = (run.sent.status === 'sent' && !run.sent.official && run.sent.bestMs !== mine) || rec?.status === 'rejected';
    if (!refused && !(rec && rec.timeMs < mine)) {
      return {
        kind: 'official', title: run.improved ? 'DAILY · NEW BEST' : 'DAILY · BEST LAP', bestLabel: 'YOUR BEST TODAY', best: lapTime(mine),
        verdict: run.improved ? 'NEW BEST: THIS IS NOW YOUR TIME FOR THE DAY' : 'YOUR BEST LAP OF THE DAY COUNTS',
        extra: BEST_COUNTS.toUpperCase(), streakLine,
      };
    }
    return { kind: 'rejected', title: 'DAILY', bestLabel: 'THIS RUN', best, verdict: 'THE SERVER DID NOT COUNT THIS LAP', extra: standing(), streakLine };
  }
  if (!isToday && !counted) {
    return { kind: 'past', title: 'PAST DAILY · UNOFFICIAL', bestLabel: 'THIS RUN (UNOFFICIAL)', best, verdict: 'PAST DAY: UNOFFICIAL, NOTHING IS SENT', extra: '', streakLine };
  }
  if (counted && rec) {
    return { kind: 'slower', title: 'DAILY', bestLabel: 'THIS RUN', best, verdict: 'NO NEW BEST: YOUR FASTEST LAP OF THE DAY STILL COUNTS', extra: standing(), streakLine };
  }
  return {
    kind: 'unused', title: 'DAILY', bestLabel: 'THIS RUN', best,
    verdict: runBest == null ? 'NO COMPLETED LAP YET: YOUR BEST LAP OF THE DAY COUNTS' : 'THIS LAP COULD NOT BE SENT', extra: rec ? standing() : '', streakLine,
  };
}

/** One row per completed lap: the one holding the day's best is marked; laps begun after the day ended are unofficial. */
export function lapRows(save, run, lapTimes) {
  const rec = getOfficial(save, run.dayId);
  const holds = rec && rec.status !== 'rejected'
    ? lapTimes.findIndex((t, i) => run.counted?.[i] && Math.round(t * 1000) === rec.timeMs) : -1;
  return lapTimes.map((t, i) => ({
    lap: i + 1, time: formatTime(t), best: i === holds,
    label: i === holds ? (run.improved ? 'NEW BEST' : 'BEST TODAY') : run.counted?.[i] ? '' : 'UNOFFICIAL',
  }));
}
