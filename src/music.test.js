import { describe, it, expect, vi } from 'vitest';
import { Audio } from './audio.js';
import { MusicPlayer, Playlist, RACE_TRACKS, MENU_TRACK, RACE_LEVEL, ENGINE_DUCK, VOICE_DUCK, musicFormats } from './music.js';

function fakeCtx() {
  const param = () => ({ value: 0, setValueAtTime(v) { this.value = v; }, linearRampToValueAtTime(v) { this.value = v; }, setTargetAtTime(v) { this.value = v; }, cancelScheduledValues() {} });
  const sources = [];
  return {
    sources, currentTime: 0,
    createGain: () => ({ gain: param(), connect() {}, disconnect() {} }),
    createBufferSource() {
      const s = { connect() {}, disconnect() {}, start(t, offset) { this.offset = offset; }, stop() { this.stopped = true; } };
      sources.push(s); return s;
    },
    decodeAudioData: async () => ({ duration: 40 }),
  };
}
const ok = async () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(1) });
const settle = () => new Promise((r) => setTimeout(r, 0));
const make = (fetchFile = vi.fn(ok)) => {
  const ctx = fakeCtx();
  return { ctx, fetchFile, p: new MusicPlayer(ctx, {}, { fetchFile, canPlay: () => 'probably', baseUrl: '/drive/', rng: () => 0 }) };
};

describe('race playlist', () => {
  it('uses all three tracks and never repeats back to back, from any start', () => {
    for (const r of [0, 0.4, 0.99]) {
      const list = new Playlist(RACE_TRACKS, () => r), picks = Array.from({ length: 9 }, () => list.next());
      expect(new Set(picks.slice(0, 3)).size).toBe(3);
      picks.slice(1).forEach((t, i) => expect(t).not.toBe(picks[i]));
    }
  });
});

describe('music player', () => {
  it('prefers mp3 and swaps to ogg first when mp3 cannot play', () => {
    expect(musicFormats(() => 'maybe')).toEqual(['mp3', 'ogg']);
    expect(musicFormats(() => '')).toEqual(['ogg', 'mp3']);
  });

  it('fetches lazily: menu first, then only the upcoming race track', async () => {
    const { p, fetchFile } = make();
    expect(fetchFile).not.toHaveBeenCalled();
    p.update('menu'); await settle();
    p.newRace(); await settle();
    expect(fetchFile.mock.calls.map((c) => c[0])).toEqual([`/drive/audio/music/${MENU_TRACK}.mp3`, `/drive/audio/music/${RACE_TRACKS[0]}.mp3`]);
  });

  it('loops the race track, resumes it where it paused, ducks for engine and voice, then returns to the menu', async () => {
    const { p, ctx } = make();
    p.update('menu'); await settle();
    p.newRace(); p.update('off'); await settle();
    expect(p.voice).toBeNull();
    p.update('race', { engine: true });
    expect(p.voice.name).toBe(RACE_TRACKS[0]);
    expect(p.voice.source.loop).toBe(true);
    expect(p.voice.level.gain.value).toBeCloseTo(RACE_LEVEL * ENGINE_DUCK);
    p.update('race', { engine: true, voice: true });
    expect(p.voice.level.gain.value).toBeCloseTo(RACE_LEVEL * ENGINE_DUCK * VOICE_DUCK);
    ctx.currentTime = 50;
    p.update('hold');
    expect(p.voice).toBeNull();
    expect(ctx.sources.at(-1).stopped).toBe(true);
    ctx.currentTime = 90;
    p.update('race', { engine: true });
    expect(p.voice.name).toBe(RACE_TRACKS[0]);
    expect(p.voice.source.offset).toBeCloseTo(10); // 50 s into a 40 s loop
    p.update('menu');
    expect(p.voice.name).toBe(MENU_TRACK);
    p.newRace();
    expect(p.raceTrack).toBe(RACE_TRACKS[1]);
  });

  it('tries ogg when mp3 fails, and asks for the synth only when both fail', async () => {
    const half = make(vi.fn(async (url) => (url.endsWith('.mp3') ? { ok: false } : ok())));
    half.p.update('menu'); await settle();
    expect(half.p.voice.name).toBe(MENU_TRACK);
    expect(half.p.needsFallback()).toBe(false);
    const none = make(vi.fn(async () => { throw new Error('offline'); }));
    none.p.update('menu'); await settle();
    none.p.update('menu'); // per-frame calls do not hammer the network
    expect(none.p.needsFallback()).toBe(true);
    expect(none.fetchFile).toHaveBeenCalledTimes(2);
    none.p.update('off');
    expect(none.p.needsFallback()).toBe(false);
  });
});

describe('gesture gate', () => {
  it('creates no context and loads nothing until init() runs from a gesture', () => {
    globalThis.localStorage = { getItem: () => '1', setItem() {} };
    const had = globalThis.window, AC = vi.fn(), fetchFile = vi.fn();
    globalThis.window = { AudioContext: AC };
    const a = new Audio();
    a.musicOptions = { fetchFile };
    a.setMusic('menu'); a.newRace(); a.setMusic('race');
    expect(AC).not.toHaveBeenCalled();
    expect(fetchFile).not.toHaveBeenCalled();
    expect(a.player).toBeNull();
    expect(a.muted).toBe(true);
    globalThis.window = had;
  });
});
