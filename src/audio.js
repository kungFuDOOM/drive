// WebAudio: engine tone, soundtrack, beeps. Created lazily on first user gesture.
const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12);
// Fallback only (soundtrack file failed to load). Chill lo-fi loop: 84 BPM, 4 chords x 1 bar per section, 4 sections (16 bars, ~46 s) before it repeats.
export const MUSIC_BPM = 84;
export const MUSIC_BARS = 16;
// Chord = root (MIDI) + voicing intervals. Warm 7th/9th chords in a mellow register.
const CH = {
  Am9: [57, [0, 3, 7, 10, 14]], Fmaj7: [53, [0, 4, 7, 11, 14]], Cmaj7: [48, [0, 4, 7, 11, 14]], G6: [55, [0, 4, 7, 9, 14]],
  Dm9: [50, [0, 3, 7, 10, 14]], Em7: [52, [0, 3, 7, 10, 14]], Bbmaj7: [46, [0, 4, 7, 11, 14]], E7: [52, [0, 4, 7, 10, 13]],
};
export const MUSIC_SECTIONS = [
  ['Am9', 'Fmaj7', 'Cmaj7', 'G6'],
  ['Dm9', 'G6', 'Cmaj7', 'Am9'],
  ['Fmaj7', 'Em7', 'Dm9', 'Cmaj7'],
  ['Am9', 'Bbmaj7', 'Dm9', 'E7'],
];
const MELODY = [ // semitones above chord root, null = rest; 8 eighth-notes per bar, per section
  [14, null, 12, null, 16, null, 14, null], [null, 12, null, 14, 16, null, 19, null],
  [16, null, null, 14, null, 12, null, null], [19, null, 16, null, 14, null, 12, null],
];
const clamp01 = (x) => Math.max(0, Math.min(1, x));
import { tyreScrub } from './feel.js';
import { MusicPlayer, MENU_TRACK, VOICE_DUCK } from './music.js';
export const GEARS = 7;
/** Fallback synth bus into the 0.5 master. The phrase (`step`) is not reset when it closes. */
export const MUSIC_GAIN = 0.07;
/**
 * Engine bus vs the original mix (0.08 + throttle*0.08 + rpm*0.03). 1.75x: full-throttle peak on `eg`
 * is 0.3325. Saw + square can sum to about 2 before that gain, and the master is 0.5, so the engine
 * still lands near 0.33 at the speakers. Mute zeros the master and is unchanged.
 */
export const ENGINE_LEVEL = 1.75;
/**
 * Which music a screen wants: 'menu', 'race' (from GO until the results), 'hold' (paused, keeps its place)
 * or 'off' (the intro and the countdown, so the voices and start beeps stay clear).
 */
export function musicForState(state, phase) {
  if (state === 'cinematic') return 'off';
  if (state === 'paused') return 'hold';
  if (state === 'racing') return phase === 'countdown' ? 'off' : 'race';
  return 'menu';
}
/** Race music preference. On by default: only a saved '0' turns it off, so a missing or junk value means on. */
export const RACE_MUSIC_KEY = 'racer-race-music';
/**
 * Target for the engine gain node. `cut` is the upshift fuel cut (1 or 0.15). `duck` is voice ducking (0..1).
 * Returns 0 when the engine is off.
 */
export function engineGain(throttle, rpm, cut = 1, duck = 0, on = true) {
  if (!on) return 0;
  const base = (0.08 + clamp01(throttle) * 0.08 + clamp01(rpm) * 0.03) * cut;
  const ducked = duck ? base * (1 - duck * 0.55) : base;
  return Math.max(0, ducked * ENGINE_LEVEL);
}
/**
 * Gear model: 7 gears with shift points at (g+1)/7 of top speed (closer ratios up high). RPM is 0.3..1 across a gear, so it
 * drops on every upshift. `cur` gives downshift hysteresis (down only 6% below the boundary).
 */
export function gearModel(v, vTop, cur = 0) {
  const x = clamp01(Math.max(0, v) / Math.max(1, vTop));
  const edge = (g) => Math.pow((g + 1) / GEARS, 0.85); // upper speed fraction of gear g
  let g = 0;
  while (g < GEARS - 1 && x >= edge(g)) g++;
  if (g < cur && x > edge(cur - 1) - 0.06) g = cur; // hysteresis when braking
  const lo = g ? edge(g - 1) : 0, hi = edge(g);
  const rpm = 0.3 + 0.7 * clamp01((x - lo) / (hi - lo));
  return { gear: g, rpm: g === 0 ? 0.2 + 0.8 * clamp01(x / hi) : rpm };
}

export class Audio {
  constructor() { this.ctx = null; this.muted = localStorage.getItem('racer-mute') === '1'; this.raceMusic = localStorage.getItem(RACE_MUSIC_KEY) !== '0'; this.step = 0; this._musicOn = false; this.player = null; this._synthDuck = 1; this.hidden = false; }
  /** Fallback synth loop. Toggling does not rewind `step` or schedule a second copy; the music bus just opens or closes. */
  get music() { return this._musicOn; }
  set music(on) {
    const next = !!on;
    if (this._musicOn === next) return;
    this._musicOn = next;
    if (this.mg && this.ctx) this.mg.gain.setTargetAtTime(next ? MUSIC_GAIN * this._synthDuck : 0, this.ctx.currentTime, 0.02);
  }
  /** Rotate to the next race track and prefetch it. No-op until a gesture has created the context. */
  newRace() { this.player?.newRace(); }
  /** Per-frame soundtrack state, from musicForState. */
  setMusic(mode) {
    if (!this.player) return;
    const voice = !!this.voiceDuck;
    // Race music off silences only the race loop. The playlist and track position are untouched, and the menu loop still plays.
    const want = mode === 'race' && !this.raceMusic ? 'off' : mode;
    this.player.update(want, { engine: want === 'race', voice });
    const on = this.player.needsFallback(), duck = voice ? VOICE_DUCK : 1;
    if (on !== this.music || duck !== this._synthDuck) {
      this._synthDuck = duck;
      if (on !== this.music) this.music = on;
      else if (on) this.mg.gain.setTargetAtTime(MUSIC_GAIN * duck, this.ctx.currentTime, 0.08);
    }
  }
  /** Takes effect on the next setMusic call. */
  setRaceMusic(on) { this.raceMusic = !!on; localStorage.setItem(RACE_MUSIC_KEY, this.raceMusic ? '1' : '0'); }
  init() {
    if (this.ctx) { this.wake(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = (this.ctx = new AC());
    this.master = ctx.createGain(); this.master.gain.value = this._level(); this.master.connect(ctx.destination);
    // engine
    this.eg = ctx.createGain(); this.eg.gain.value = 0;
    this.ef = ctx.createBiquadFilter(); this.ef.type = 'lowpass'; this.ef.frequency.value = 900;
    this.o1 = ctx.createOscillator(); this.o1.type = 'sawtooth';
    this.o2 = ctx.createOscillator(); this.o2.type = 'square';
    this.o1.connect(this.ef); this.o2.connect(this.ef); this.ef.connect(this.eg); this.eg.connect(this.master);
    this.o1.start(); this.o2.start();
    this._initFx();
    this.mg = ctx.createGain(); this.mg.gain.value = this._musicOn ? MUSIC_GAIN : 0; this.mg.connect(this.master);
    this.nextT = ctx.currentTime + 0.1;
    this.timer = setInterval(() => this._music(), 60);
    this.player = new MusicPlayer(ctx, this.master, this.musicOptions);
    this.player.load(MENU_TRACK);
  }
  setMuted(m) {
    this.muted = m; localStorage.setItem('racer-mute', m ? '1' : '0');
    if (this.master) this.master.gain.setTargetAtTime(this._level(), this.ctx.currentTime, 0.02);
    if (!m) this.wake();
  }
  _level() { return this.muted || this.hidden ? 0 : 0.5; }
  /**
   * Resume a suspended or (iOS) 'interrupted' context, unless muted or the page is hidden. It does not
   * check for 'running': a suspend() still in flight reports that, and resume() on a running context is a no-op.
   */
  wake() {
    if (!this.ctx || this.muted || this.hidden || this.ctx.state === 'closed') return Promise.resolve();
    return this.ctx.resume?.()?.catch(() => {}) || Promise.resolve();
  }
  /**
   * Page backgrounded / restored. rAF stops while hidden but the oscillators keep sounding at their last
   * gain, so silence the graph and suspend the context here rather than from the frame loop.
   */
  setHidden(hidden) {
    const was = this.hidden;
    this.hidden = !!hidden;
    if (!this.ctx) return;
    if (this.hidden || was) {
      const t = this.ctx.currentTime;
      // Engine, squeal and kerb are zeroed too, so their old level cannot blip on return.
      if (this.hidden) for (const g of [this.eg, this.sq, this.kr]) { g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(0, t); }
      this.master.gain.cancelScheduledValues(t); this.master.gain.setValueAtTime(this._level(), t);
    }
    if (this.hidden) this.ctx.suspend?.()?.catch(() => {});
    else this.wake();
  }
  _note(freq, t, dur, type, gain) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.mg); o.start(t); o.stop(t + dur + 0.02);
  }
  /** Soft pad voice: detuned triangle pair through a lowpass, slow attack and release. */
  _pad(freq, t, dur, gain) {
    const ctx = this.ctx, g = ctx.createGain(), f = ctx.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 900; f.Q.value = 0.3;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.6); g.gain.setValueAtTime(gain, t + dur - 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.8);
    f.connect(g); g.connect(this.mg);
    for (const d of [-5, 5]) { const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = freq; o.detune.value = d; o.connect(f); o.start(t); o.stop(t + dur + 0.9); }
  }
  /** Soft thump / brush: sine kick with a gentle sweep, or very quiet filtered-noise brushes. */
  _soft(kind, t) {
    const ctx = this.ctx, g = ctx.createGain();
    g.connect(this.mg);
    if (kind === 'kick') {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.18);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.28, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      o.connect(g); o.start(t); o.stop(t + 0.32);
    } else {
      const src = ctx.createBufferSource(); src.buffer = this._brushBuf || (this._brushBuf = this._noise().buffer);
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = 0.5;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(kind === 'snare' ? 0.07 : 0.025, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + (kind === 'snare' ? 0.22 : 0.09));
      src.connect(f); f.connect(g); src.start(t, Math.random()); src.stop(t + 0.25);
    }
  }
  /** Schedules one 8th-note step; `i` counts 8ths over the whole 16-bar cycle. */
  _musicStep(i, t) {
    const bar = Math.floor(i / 8) % MUSIC_BARS, s8 = i % 8;
    const sec = Math.floor(bar / 4), chord = CH[MUSIC_SECTIONS[sec][bar % 4]];
    const spb = 60 / MUSIC_BPM, barLen = spb * 4;
    if (s8 === 0) {
      const [root, iv] = chord;
      for (const k of iv.slice(0, 4 + (sec % 2))) this._pad(NOTE(root + 12 + k), t, barLen - 0.4, 0.07);
      this._note(NOTE(root - 12), t, spb * 1.6, 'sine', 0.55); // mellow bass on the one
    }
    if (s8 === 5) this._note(NOTE(chord[0] - 12 + (sec % 2 ? 7 : 0)), t, spb * 1.2, 'sine', 0.4);
    const m = MELODY[sec][s8];
    if (m != null && bar % 4 !== 3 - (sec % 2)) this._note(NOTE(chord[0] + 12 + m), t, spb * 1.6, 'sine', 0.16);
    if (s8 === 0 && (bar % 2 === 0 || sec > 1)) this._soft('kick', t);
    if (s8 === 4) this._soft('snare', t);
    if (s8 % 2 === 1 && sec > 0) this._soft('tick', t);
  }
  _music() {
    if (!this.ctx || !this.music) { if (this.ctx) this.nextT = Math.max(this.nextT, this.ctx.currentTime); return; }
    const e8 = 60 / MUSIC_BPM / 2;
    while (this.nextT < this.ctx.currentTime + 0.25) {
      const i = this.step++;
      this._musicStep(i, this.nextT);
      this.nextT += e8 * (i % 2 ? 0.92 : 1.08); // light swing
    }
  }
  _noise() {
    const ctx = this.ctx, buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true; return src;
  }
  _initFx() {
    const ctx = this.ctx;
    // tyre squeal: band-passed noise
    this.sq = ctx.createGain(); this.sq.gain.value = 0;
    this.sqf = ctx.createBiquadFilter(); this.sqf.type = 'bandpass'; this.sqf.frequency.value = 2100; this.sqf.Q.value = 6;
    this.nz1 = this._noise(); this.nz1.connect(this.sqf); this.sqf.connect(this.sq); this.sq.connect(this.master); this.nz1.start();
    // kerb rumble: low-passed noise chopped by a fast LFO
    this.kr = ctx.createGain(); this.kr.gain.value = 0;
    this.krm = ctx.createGain(); this.krm.gain.value = 0.5;
    this.krl = ctx.createOscillator(); this.krl.type = 'square'; this.krl.frequency.value = 30;
    const lg = ctx.createGain(); lg.gain.value = 0.5; this.krl.connect(lg); lg.connect(this.krm.gain);
    const kf = ctx.createBiquadFilter(); kf.type = 'lowpass'; kf.frequency.value = 260;
    this.nz2 = this._noise(); this.nz2.connect(kf); kf.connect(this.krm); this.krm.connect(this.kr); this.kr.connect(this.master);
    this.nz2.start(); this.krl.start();
    this.gear = 0; this.shiftT = 0; this.rpm = 0.2; this.lastRpm = 0.2; this.audioSmooth = 0; this.scrub = 0;
  }
  /**
   * Engine/tyre/kerb sound for this frame. o: { v, vTop, throttle, brake, lat (0..1 lateral load), kerb (bool), on, boosting }
   */
  drive(o) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, dtp = Math.max(0.001, o.dt || 1 / 60);
    const m = gearModel(o.v, o.vTop, this.gear);
    if (m.gear > this.gear) { this.shiftT = 0.09; this.shiftBlip(m.gear); }
    this.gear = m.gear;
    this.shiftT = Math.max(0, this.shiftT - dtp);
    const rawRpm = clamp01(m.rpm + (o.throttle > 0.1 ? 0.04 : -0.03));
    this.audioSmooth = Math.min(0.25, (this.audioSmooth || 0) + dtp);
    // 55 ms engine inertia: revs and shifts sound mechanical, not like speedometer zipper noise.

    const rpm = this.rpm + (rawRpm - this.rpm) * (1 - Math.exp(-this.audioSmooth / 0.055));
    this.audioSmooth = 0; this.rpm = rpm;
    const f = 42 + rpm * 168 + (o.boosting ? 8 : 0);
    this.o1.frequency.setTargetAtTime(f, t, 0.03); this.o2.frequency.setTargetAtTime(f * 0.5, t, 0.03);
    this.ef.frequency.setTargetAtTime(450 + rpm * 1100 + o.throttle * 600, t, 0.06);
    const cut = this.shiftT > 0 ? 0.15 : 1; // fuel cut during the shift
    this.eg.gain.setTargetAtTime(engineGain(o.throttle, rpm, cut, this.voiceDuck || 0, o.on), t, this.shiftT > 0 ? 0.01 : 0.08);
    if (!this.sq) return;
    // squeal: hard cornering, tyre scrub (understeer / wheelspin) and especially a locked wheel under braking
    const targetScrub = o.on ? tyreScrub(o.lat || 0, o.slipAngle || 0, Math.max(o.lock || 0, (o.slip || 0) * 0.85)) : 0;
    this.scrub += (targetScrub - this.scrub) * (1 - Math.exp(-dtp / 0.055));
    const squeal = this.scrub;
    this.sq.gain.setTargetAtTime(squeal * squeal * 0.07, t, 0.06);
    this.sqf.frequency.setTargetAtTime(1900 + squeal * 700 + o.v * 3, t, 0.1);
    const k = o.on && o.kerb ? Math.min(1, o.v / 40) : 0;
    this.kr.gain.setTargetAtTime(k * 0.22, t, 0.04);
    this.krl.frequency.setTargetAtTime(14 + o.v * 0.5, t, 0.1);
  }
  /** back-compat wrapper */
  engine(v, vTop, throttle, on) { this.drive({ v, vTop, throttle, brake: 0, lat: 0, kerb: false, on }); }
  /** short upshift "blip" (pitch dip + click) */
  shiftBlip() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = 'square'; o.frequency.setValueAtTime(260, t); o.frequency.exponentialRampToValueAtTime(110, t + 0.07);
    g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.1);
  }
  beep(freq = 660, dur = 0.15, type = 'square', gain = 0.3) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.02);
  }
  thump() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.2);
    g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.3);
  }
}
