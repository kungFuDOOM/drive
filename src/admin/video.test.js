import { describe, it, expect } from 'vitest';
import { LEAD_S, MAX_CLIP_S, TAIL_S, VIDEO_TOP, leaderIndex, pickVideoType, recordingSupport, videoFileName, videoPlan } from './videoModel.js';
import { runsHtml } from './view.js';
import { encodePath } from '../daily/runPath.js';

const path = encodePath({ hz: 10, time: 20, samples: Array.from({ length: 200 }, (_, i) => [i, 0, 0]) });
const row = (name, time_ms, more = {}) => ({ name, time_ms, track_id: 'lampwick', path, ...more });

describe('highlight video: which laps, and how long', () => {
  it('takes the fastest readable laps of the day\'s track, never a hidden one', () => {
    const rows = Array.from({ length: 12 }, (_, i) => row(`Car ${i}`, 40000 - i * 100));
    rows.push(row('Gone', 11000, { hidden: true }), row('Elsewhere', 12000, { track_id: 'elsol' }), row('Broken', 13000, { path: 'junk' }));
    const { runs } = videoPlan(rows, 'lampwick');
    expect(runs.map((r) => r.name)).toEqual(Array.from({ length: VIDEO_TOP }, (_, i) => `Car ${11 - i}`));
    expect(videoPlan(rows, 'lampwick', 5).runs).toHaveLength(5);
  });
  it('shows only public names', () => {
    const { runs } = videoPlan([row('sh1thead', 30000), row('<b>', 31000), row('', 32000), row('Fine Name', 33000)], 'lampwick');
    expect(runs.map((r) => r.name)).toEqual(['Driver', 'b', 'Driver', 'Fine Name']);
  });
  it('ends with the last lap, and cuts at 60 s', () => {
    expect(videoPlan([row('A', 40000), row('B', 42000)], 'lampwick').duration).toBe(LEAD_S + 42 + TAIL_S);
    expect(videoPlan([row('A', 95000)], 'lampwick').duration).toBe(MAX_CLIP_S);
    expect(videoPlan([], 'lampwick')).toEqual({ runs: [], duration: 0 });
  });
  it('follows the fastest car still on its lap', () => {
    const { runs } = videoPlan([row('A', 40000), row('B', 42000)], 'lampwick');
    expect([0, 39.9, 40, 41.9, 50].map((t) => leaderIndex(runs, t))).toEqual([0, 0, 1, 1, 1]);
  });
});

describe('highlight video: browser support', () => {
  const recorder = (...types) => Object.assign(function MediaRecorder() {}, { isTypeSupported: (t) => types.includes(t) });
  const Canvas = class { captureStream() {} };

  it('prefers H.264 MP4, then WebM, and names the file to match', () => {
    expect(pickVideoType(recorder('video/webm', 'video/mp4;codecs=avc1.42e01f'))).toBe('video/mp4;codecs=avc1.42e01f');
    expect(pickVideoType(recorder('video/webm;codecs=vp8', 'video/webm'))).toBe('video/webm;codecs=vp8');
    expect(pickVideoType(recorder())).toBeNull();
    expect(videoFileName('2026-11-27', 'video/mp4;codecs=avc1')).toBe('drive-2026-11-27-top.mp4');
    expect(videoFileName('2026-11-27', 'video/webm')).toBe('drive-2026-11-27-top.webm');
  });
  it('says what is missing instead of throwing', () => {
    expect(recordingSupport({ Recorder: recorder('video/webm'), Canvas })).toEqual({ type: 'video/webm' });
    expect(recordingSupport({ Recorder: undefined, Canvas }).error).toMatch(/MediaRecorder/);
    expect(recordingSupport({ Recorder: recorder('video/webm'), Canvas: class {} }).error).toMatch(/captureStream/);
    expect(recordingSupport({ Recorder: recorder(), Canvas }).error).toMatch(/MP4 or WebM/);
  });
});

describe('Record video button', () => {
  const run = (hidden) => ({ id: 1, player: 'abcd1234', name: 'A', time_ms: 40000, track_id: 'lampwick', twist: 'dry', official: true, hidden, created_at: '2026-11-27T12:00:00Z' });
  const button = (rows) => runsHtml('2026-11-27', rows, new Map()).match(/<button[^>]*data-video[^>]*>/)[0];
  it('is for the listed day, and off without a visible run', () => {
    expect(button([run(false)])).toContain('data-video="2026-11-27"');
    expect(button([run(false)])).not.toContain('disabled');
    for (const rows of [[], [run(true)]]) expect(button(rows)).toContain('disabled');
  });
});
