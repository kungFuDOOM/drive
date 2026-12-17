// Track catalog: all circuits are original layouts with made-up names (real-world circuits only inspired corner types / flow).
import { CITADEL } from './citadel.js';
import { HIGHPINE } from './highpine.js';
import { DRIPWOOD } from './dripwood.js';
import { DESERT } from './desert.js';
import { LAMPWICK } from './lampwick.js';
import { COASTAL } from './coastal.js';
import { dailyTracks, DAILY_ONLY_TRACKS } from './daily/index.js';

export const TRACKS = [CITADEL, HIGHPINE, DRIPWOOD, DESERT, LAMPWICK, COASTAL];
export const TRACK_IDS = TRACKS.map((t) => t.id);
export const DEFAULT_TRACK = CITADEL.id;
/** Every id Quick Play offers: the main circuits, then the daily-only maps (fetched by loadQuickplayTracks). */
export const QUICKPLAY_IDS = [...TRACK_IDS, ...Object.keys(DAILY_ONLY_TRACKS)];
/** Split a Quick Play list into main circuits and daily-only maps, keeping list order. */
export function quickplayGroups(tracks) {
  const mainIds = new Set(TRACK_IDS);
  const main = [], daily = [];
  for (const t of tracks) (mainIds.has(t.id) ? main : daily).push(t);
  return { main, daily };
}
/** A circuit or a loaded daily-only map, or null. */
export function findTrack(id) { return TRACKS.find((t) => t.id === id) || dailyTracks.get(id); }
/** Track definition by id (falls back to the default circuit for unknown ids). */
export function trackDef(id) { return findTrack(id) || CITADEL; }
/** Quick Play track list in picker order. Fetches the daily-only chunks; a map that fails to load is left out. */
export async function loadQuickplayTracks() {
  await Promise.all(Object.keys(DAILY_ONLY_TRACKS).map((id) => dailyTracks.load(id)));
  return QUICKPLAY_IDS.map(findTrack).filter(Boolean);
}
export { CITADEL, HIGHPINE, DRIPWOOD, DESERT, LAMPWICK, COASTAL };
