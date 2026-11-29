// What the game page needs for the admin page's links: parse them, and borrow the admin sign-in that admin.html
// keeps on this device (same origin). The server decides who is an admin; nothing here grants anything by itself.
import { API_KEY, createDailyApi } from './api.js';

export const ADMIN_AUTH_KEY = 'drive.admin.auth'; // supabase-js storage key, apart from every game save
const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** { kind: 'test', trackId, weather } | { kind: 'replay', dayId, runId: number | null } | null */
export function parseAdminLaunch(search) {
  const q = new URLSearchParams(search);
  const trackId = q.get('admintest');
  if (trackId) return { kind: 'test', trackId, weather: q.get('weather') === 'rain' ? 'rain' : 'dry' };
  const dayId = q.get('adminreplay');
  if (!DAY.test(dayId || '')) return null;
  const run = Number(q.get('run'));
  return { kind: 'replay', dayId, runId: Number.isSafeInteger(run) && run > 0 ? run : null };
}

/** Links from admin.html to the game page beside it. */
export const testHref = (trackId, weather = 'dry') => `./?${new URLSearchParams({ admintest: trackId, weather })}`;
export const replayHref = (dayId, runId = null) => `./?${new URLSearchParams({ adminreplay: dayId, ...(runId ? { run: String(runId) } : {}) })}`;

/** The saved sign-in's access token, or null if there is none or it has expired. */
export function readAdminToken(storage, now = Date.now()) {
  try {
    const s = JSON.parse(storage?.getItem(ADMIN_AUTH_KEY));
    return s?.access_token && s.expires_at * 1000 > now ? s.access_token : null;
  } catch { return null; }
}

/** The leaderboard client signed in as the saved admin, or null unless the server says this is an admin. */
export async function adminApi(storage, { makeApi = createDailyApi, now = Date.now() } = {}) {
  const token = readAdminToken(storage, now);
  if (!token) return null;
  const api = makeApi({ key: API_KEY, token });
  const answer = await api.isAdmin();
  return answer.ok && answer.data === true ? api : null;
}
