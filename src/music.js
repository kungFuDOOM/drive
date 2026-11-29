// Soundtrack player: pre-rendered loops in public/audio/music, lazy-loaded and looped gaplessly through Web Audio.
export const MENU_TRACK = 'menu-wave';
export const RACE_TRACKS = ['race-night', 'race-chase', 'race-cruise'];
/** Per-track gain into the 0.5 master. The race files are about 2 LU louder than the menu file. */
export const MENU_LEVEL = 0.32;
export const RACE_LEVEL = 0.24;
/** Extra trims: the engine runs under race music, and the announcer / pit wall must stay clear. */
export const ENGINE_DUCK = 0.8;
export const VOICE_DUCK = 0.35;
export const RACE_FADE_IN = 0.4;
const FADE_IN = { menu: 0.8, race: RACE_FADE_IN, resume: 0.2 };
const FADE_OUT = { menu: 0.6, race: 0.6, off: 0.3, hold: 0.08 };

/** Steps through the race tracks in order from a random start, so a track never plays twice in a row. */
export class Playlist {
  constructor(tracks = RACE_TRACKS, rng = Math.random) { this.tracks = tracks; this.i = Math.floor(rng() * tracks.length) % tracks.length; }
  next() { const t = this.tracks[this.i]; this.i = (this.i + 1) % this.tracks.length; return t; }
}

/** mp3 first, ogg as the fallback; swapped if the browser says it cannot play mp3. */
export function musicFormats(canPlay) {
  const probe = canPlay || ((type) => (typeof document === 'undefined' ? 'maybe' : document.createElement('audio').canPlayType?.(type) ?? 'maybe'));
  return probe('audio/mpeg') ? ['mp3', 'ogg'] : ['ogg', 'mp3'];
}

/**
 * Modes: 'menu' (menu loop), 'race' (current race loop), 'hold' (paused: keep the position), 'off' (intro, countdown).
 * Only constructed once an AudioContext exists, i.e. after a user gesture, so nothing is fetched at boot.
 */
export class MusicPlayer {
  constructor(ctx, out, { fetchFile = (...a) => fetch(...a), canPlay, baseUrl = import.meta.env?.BASE_URL || '/drive/', rng } = {}) {
    this.ctx = ctx; this.out = out; this.fetchFile = fetchFile; this.formats = musicFormats(canPlay);
    this.baseUrl = baseUrl.endsWith('/') ? baseUrl : baseUrl + '/';
    this.playlist = new Playlist(RACE_TRACKS, rng);
    this.raceTrack = null; this.mode = 'off'; this.duck = { engine: false, voice: false };
    this.buffers = new Map(); this.pending = new Map(); this.failed = new Set(); this.offsets = new Map();
    this.voice = null; // the one audible (or fading in) track
  }

  /** A race is starting: rotate, rewind, and fetch its track now so it is ready at GO. */
  newRace() {
    if (this.voice && this.voice.name !== MENU_TRACK) this._stop(FADE_OUT.off);
    this.raceTrack = this.playlist.next();
    this.offsets.delete(this.raceTrack);
    this.failed.delete(this.raceTrack); // a new race retries a file that failed before
    for (const name of this.buffers.keys()) if (name !== MENU_TRACK && name !== this.raceTrack) this.buffers.delete(name); // decoded audio is large
    this.load(this.raceTrack);
  }

  wanted() { return this.mode === 'menu' ? MENU_TRACK : this.mode === 'race' ? this.raceTrack : null; }

  /** True when the wanted file could not be loaded, so the procedural loop should cover for it. */
  needsFallback() { const name = this.wanted(); return !!name && this.failed.has(name); }

  /** Safe to call every frame. */
  update(mode, { engine = false, voice = false } = {}) {
    const entered = mode !== this.mode;
    this.mode = mode; this.duck.engine = engine; this.duck.voice = voice;
    if (entered && mode === 'menu') this.failed.delete(MENU_TRACK);
    if (mode === 'race' && !this.raceTrack) this.newRace();
    this._apply();
  }

  level(name) {
    const race = name !== MENU_TRACK;
    return (race ? RACE_LEVEL : MENU_LEVEL) * (race && this.duck.engine ? ENGINE_DUCK : 1) * (this.duck.voice ? VOICE_DUCK : 1);
  }

  _apply() {
    const name = this.wanted();
    if (this.voice && this.voice.name !== name) this._stop(FADE_OUT[this.mode]);
    if (!name) return;
    if (this.voice) {
      const level = this.level(name);
      if (level !== this.voice.target) { this.voice.target = level; this.voice.level.gain.setTargetAtTime(level, this.ctx.currentTime, 0.08); }
    } else if (this.buffers.has(name)) this._start(name);
    else if (!this.failed.has(name)) this.load(name);
  }

  _start(name) {
    const ctx = this.ctx, t = ctx.currentTime, buffer = this.buffers.get(name);
    const source = ctx.createBufferSource(); source.buffer = buffer; source.loop = true;
    const fade = ctx.createGain(), level = ctx.createGain();
    const offset = this.offsets.get(name) || 0;
    const secs = name === MENU_TRACK ? FADE_IN.menu : offset ? FADE_IN.resume : FADE_IN.race;
    fade.gain.setValueAtTime(0, t); fade.gain.linearRampToValueAtTime(1, t + secs);
    const target = this.level(name); level.gain.value = target;
    source.connect(fade); fade.connect(level); level.connect(this.out);
    source.start(t, offset);
    this.voice = { name, source, fade, level, target, startedAt: t, offset };
  }

  _stop(secs = 0.3) {
    const v = this.voice; if (!v) return;
    this.voice = null;
    const t = this.ctx.currentTime, end = t + secs, dur = v.source.buffer.duration;
    this.offsets.set(v.name, (v.offset + (t - v.startedAt)) % dur);
    const g = v.fade.gain;
    g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, end);
    v.source.onended = () => { v.source.disconnect(); v.level.disconnect(); };
    v.source.stop(end + 0.02);
  }

  /** Resolves true once decoded. Never rejects: a track that fails in both formats is marked for the fallback. */
  load(name) {
    if (this.buffers.has(name)) return Promise.resolve(true);
    if (this.pending.has(name)) return this.pending.get(name);
    const job = (async () => {
      for (const ext of this.formats) {
        try {
          const response = await this.fetchFile(`${this.baseUrl}audio/music/${name}.${ext}`);
          if (!response.ok) continue;
          this.buffers.set(name, await this.ctx.decodeAudioData(await response.arrayBuffer()));
          return true;
        } catch { /* try the other format */ }
      }
      this.failed.add(name);
      return false;
    })().then((ok) => { this.pending.delete(name); this._apply(); return ok; });
    this.pending.set(name, job);
    return job;
  }
}
