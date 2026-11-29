// The admin page's highlight video, without DOM or three.js: which laps are in it, how long it is, and what
// the browser can record.
import { buildRuns } from '../daily/replayModel.js';

export const VIDEO_TOP = 8;      // cars in the video (5 to 10 reads well)
export const MAX_CLIP_S = 60;    // longer laps are cut here; shorter ones end with the lap, never padded
export const LEAD_S = 2;         // cars held on the line while the graphics are read
export const TAIL_S = 1.5;       // after the last car finishes, to show the final order

/**
 * Rows from drive_admin_day_paths -> { runs (fastest first, names already public), duration (video seconds) }.
 * The server leaves hidden runs out; they are dropped here too, as are laps from any circuit but the day's.
 */
export function videoPlan(rows, trackId, top = VIDEO_TOP) {
  const usable = rows.filter((r) => !r.hidden && r.track_id === trackId);
  const built = buildRuns(usable, top);
  const duration = built.runs.length ? Math.min(MAX_CLIP_S, LEAD_S + built.duration + TAIL_S) : 0;
  return { runs: built.runs, duration };
}

/** The fastest lap still being driven at race time t; the slowest once all are done. Index into runs. */
export function leaderIndex(runs, t) {
  const i = runs.findIndex((r) => t < r.time);
  return i < 0 ? runs.length - 1 : i;
}

// MP4 first (H.264 named outright: a bare 'video/mp4' may be filled with a codec phones can't play), then WebM.
export const VIDEO_TYPES = [
  'video/mp4;codecs=avc1.64001f', 'video/mp4;codecs=avc1.4d401f', 'video/mp4;codecs=avc1.42e01f', 'video/mp4;codecs=avc1', 'video/mp4',
  'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm',
];

/** The first type this MediaRecorder says it can write, or null. */
export const pickVideoType = (Recorder) => VIDEO_TYPES.find((t) => Recorder?.isTypeSupported?.(t)) ?? null;

export const videoExtension = (type) => (type.startsWith('video/mp4') ? 'mp4' : 'webm');
export const videoFileName = (dayId, type) => `drive-${dayId}-top.${videoExtension(type)}`;

/** { type } if this browser can record a canvas, else { error } in plain words. */
export function recordingSupport({ Recorder = globalThis.MediaRecorder, Canvas = globalThis.HTMLCanvasElement } = {}) {
  if (typeof Recorder !== 'function') return { error: 'This browser has no MediaRecorder, so it can\'t record video. Try a current Chrome, Edge, Firefox or Safari.' };
  if (typeof Canvas?.prototype?.captureStream !== 'function') return { error: 'This browser can\'t capture a canvas (no captureStream), so it can\'t record video. Try a current Chrome, Edge or Firefox.' };
  const type = pickVideoType(Recorder);
  return type ? { type } : { error: 'This browser can\'t record MP4 or WebM video. Try a current Chrome or Edge.' };
}
