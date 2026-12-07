// The official run of a day: the player's BEST lap that started on that day. Unlimited attempts; only a lap that
// beats the day's best is sent. The server has the last word (one record per player and day, and its leaderboard).
//
// save.official[dayId] = { timeMs, status, rank, run? }
//   'pending'  our best lap, not yet confirmed (`run` is kept so it can be sent again)
//   'official' the server holds this time as our record of the day
//   'rejected' the server would not count our lap, and holds no time of ours that we have seen
import { dayId } from './date.js';

export const getOfficial = (save, id) => save.official?.[id] || null;

/** Does a lap begun at `startedAt` (ms) count for day `id`? Only if it started before that day's Pacific midnight ended it. */
export const lapCounts = (id, startedAt) => Number.isFinite(startedAt) && dayId(startedAt) === id;

/**
 * Server truth from a leaderboard reply: `me` is this player's record. A record only ever gets faster, so a slower
 * `me` is behind what we know (a lap still unconfirmed, or an old reply) and never replaces it.
 */
export function adoptBoard(save, id, me) {
  if (!Number.isFinite(me?.time_ms)) return false;
  const rec = getOfficial(save, id);
  if (rec && rec.status !== 'rejected' && rec.timeMs < me.time_ms) return false;
  save.official[id] = { timeMs: me.time_ms, status: 'official', rank: me.rank };
  return true;
}

/** Apply the answer to a send (a submitter entry). A failed send leaves the lap pending. */
export function applyAnswer(save, entry) {
  const rec = getOfficial(save, entry.run.dayId);
  if (rec?.status !== 'pending' || rec.timeMs !== entry.run.timeMs || entry.status !== 'sent') return false;
  // not stored, but the server has a time at least as good (this lap arrived before, or another one beat it)
  const held = !entry.official && Number.isFinite(entry.bestMs) && entry.bestMs <= rec.timeMs;
  save.official[entry.run.dayId] = {
    timeMs: held ? entry.bestMs : rec.timeMs, status: entry.official || held ? 'official' : 'rejected', rank: entry.rank,
  };
  return true;
}

/** persist(): write the save to storage. */
export function createOfficialRuns({ save, persist, api, submitter, playerId }) {
  const who = () => (typeof playerId === 'function' ? playerId() : playerId); // signing in or out can change it
  let syncing = null;
  return {
    /**
     * A lap of day `map.dayId`, begun at `startedAt` (ms), was just completed. If it started on that day and beats
     * the day's best, it is remembered and sent at once. Returns the submitter entry, else null.
     */
    claim(map, time, ghost, startedAt) {
      if (!lapCounts(map.dayId, startedAt)) return null;
      const best = getOfficial(save, map.dayId);
      if (best && !(Math.round(time * 1000) < best.timeMs)) return null;
      const entry = submitter.submit(map, time, ghost, startedAt);
      if (!entry) return null;
      for (const rec of Object.values(save.official)) delete rec.run; // only the newest unsent lap is kept
      save.official[map.dayId] = { timeMs: entry.run.timeMs, status: 'pending', rank: null, run: entry.run };
      persist();
      return entry;
    },
    /** The submitter's onAnswer. */
    answered(entry) { if (applyAnswer(save, entry)) persist(); },
    /** Take today's leaderboard reply as the truth. */
    board(id, result) { if (result.ok && adoptBoard(save, id, result.data.me)) persist(); },
    /**
     * Send a still unconfirmed best lap of today again (it failed earlier, or the page closed).
     * The board is asked first: if the lap did arrive, there is nothing to send.
     */
    sync(todayId) {
      syncing ||= (async () => {
        await submitter.settled();
        if (getOfficial(save, todayId)?.status !== 'pending') return;
        const asked = who();
        const board = await api.leaderboard(todayId, asked, 1);
        if (!board.ok || who() !== asked) return; // signed in or out meanwhile: that record is not this player's
        this.board(todayId, board);
        const rec = getOfficial(save, todayId);
        if (rec.status === 'pending' && rec.run) await submitter.resend(rec.run).done;
      })().finally(() => { syncing = null; });
      return syncing;
    },
  };
}
