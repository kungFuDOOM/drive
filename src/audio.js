// WebAudio: engine tone, soundtrack, beeps. Created lazily on first user gesture.
import { tyreScrub } from './feel.js';
import { MusicPlayer, MENU_TRACK, VOICE_DUCK } from './music.js';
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
export const GEARS = 7;
/** Fallback synth bus into the 0.5 master. The phrase (`step`) is not reset when it closes. */
export const MUSIC_GAIN = 0.07;
/**
 * Engine bus vs the original mix (0.08 + throttle*0.08 + rpm*0.03). 1.75x: full-throttle peak on `eg`
 * is 0.3325. The V10 layers sum a little over 1 ahead of that gain; a compressor after `eg` keeps the
 * 0.5 master from clipping. Mute still zeros the master.
 */
export const ENGINE_LEVEL = 1.75;
/** 2000s Formula 1 V10. The gear model sits near 0.2 at rest and 1 on the limiter. */
export const V10_IDLE_RPM = 4000;
export const V10_LIMITER_RPM = 19000;

/** Crank rpm for a normalized gear-model reading. */
export function v10Rpm(norm) {
  const x = clamp01((clamp01(norm) - 0.2) / 0.8);
  return V10_IDLE_RPM + x * (V10_LIMITER_RPM - V10_IDLE_RPM);
}
/** Four-stroke V10: ten cylinders, five firing pulses per revolution. */
export function v10FiringHz(rpm) {
  return rpm / 60 * 5;
}
/**
 * Synth targets for one engine update. `norm` is the smoothed gear-model rpm.
 * Whine is a high firing harmonic. The lowpass opens with revs and throttle.
 * Off throttle the body and whine fall back and a slow burble comes up.
 */
export function v10Voice(norm, throttle = 0, boosting = false) {
  const n = clamp01(clamp01(norm) + (boosting ? 0.03 : 0));
  const rpm = v10Rpm(n);
  const firing = v10FiringHz(rpm);
  const x = clamp01((n - 0.2) / 0.8);
  const thr = clamp01(throttle);
  const lift = 1 - clamp01(thr / 0.45);
  return {
    rpm,
    firing,
    square: firing * 2,
    whine: Math.min(9600, firing * 5.5),
    filter: 900 + x * 5600 + thr * (900 + x * 2600),
    q: 0.65 + x * 0.95,
    hp: 210 + x * 220,
    raspHz: 1500 + x * 4200,
    rasp: (0.035 + x * 0.11) * (0.4 + 0.6 * thr),
    whineGain: (0.018 + x * x * 0.16) * (0.28 + 0.72 * thr),
    body: 1.05 + thr * 0.5,
    burble: lift * 0.16,
    lfo: lift * 0.1,
    burbleHz: 8 + x * 16,
  };
}
/** Asymmetric soft clip. The uneven knee adds even harmonics: the exhaust rasp. */
function exhaustCurve(n = 1024) {
  const c = new Float32Array(n);
  const pos = Math.tanh(3.5), neg = Math.tanh(1.7);
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * 2 - 1;
    const y = Math.tanh((x >= 0 ? 3.5 : 1.7) * x);
    c[i] = x >= 0 ? y / pos : y / neg;
  }
  return c;
}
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
  constructor() { this.ctx = null; this.muted = localStorage.getItem('racer-mute') === '1'; this.raceMusic = localStorage.getItem(RACE_MUSIC_KEY) !== '0'; this.step = 0; this._musicOn = false; this.player = null; this._synthDuck = 1; }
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
    if (this.ctx) { this.ctx.resume?.(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = (this.ctx = new AC());
    this.master = ctx.createGain(); this.master.gain.value = this.muted ? 0 : 0.5; this.master.connect(ctx.destination);
    this._initEngine();
    this._initFx();
    this.mg = ctx.createGain(); this.mg.gain.value = this._musicOn ? MUSIC_GAIN : 0; this.mg.connect(this.master);
    this.nextT = ctx.currentTime + 0.1;
    this.timer = setInterval(() => this._music(), 60);
    this.player = new MusicPlayer(ctx, this.master, this.musicOptions);
    this.player.load(MENU_TRACK);
  }
  setMuted(m) {
    this.muted = m; localStorage.setItem('racer-mute', m ? '1' : '0');
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.5, this.ctx.currentTime, 0.02);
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
    this._noiseBuf = buf;
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true; return src;
  }
  /**
   * V10 engine, built once. Saw at the firing rate, square an octave up, a sine on a high
   * harmonic, band-passed noise, and a waveshaper for rasp. Burble is a slow noise pulse
   * on throttle lift. A compressor after the engine gain is the limiter.
   */
  _initEngine() {
    const ctx = this.ctx;
    const gain = (v) => { const g = ctx.createGain(); g.gain.value = v; return g; };
    const osc = (type) => { const o = ctx.createOscillator(); o.type = type; return o; };
    const filter = (type, freq, q) => {
      const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; if (q != null) f.Q.value = q; return f;
    };
    this.eg = gain(0);
    this.body = gain(1.05);
    this.hp = filter('highpass', 220, 0.7);
    this.ef = filter('lowpass', 1100, 0.7);
    this.shaper = ctx.createWaveShaper(); this.shaper.curve = exhaustCurve(); this.shaper.oversample = '2x';
    this.o1 = osc('sawtooth'); this.o1g = gain(0.92);
    this.o2 = osc('square'); this.o2.detune.value = 8; this.o2g = gain(0.36);
    this.o3 = osc('sine'); this.o3g = gain(0.02);
    this.o1.connect(this.o1g); this.o2.connect(this.o2g);
    this.o1g.connect(this.shaper); this.o2g.connect(this.shaper); this.shaper.connect(this.hp);
    this.o3.connect(this.o3g); this.o3g.connect(this.hp);
    this.hp.connect(this.ef); this.ef.connect(this.body); this.body.connect(this.eg);
    this.nzE = this._noise();
    this.raspF = filter('bandpass', 2200, 1.7); this.raspG = gain(0);
    this.nzE.connect(this.raspF); this.raspF.connect(this.raspG); this.raspG.connect(this.hp);
    this.bubF = filter('lowpass', 280, 0.6); this.bubG = gain(0);
    this.lfo = osc('sine'); this.lfo.frequency.value = 12; this.lfoG = gain(0);
    this.lfo.connect(this.lfoG); this.lfoG.connect(this.bubG.gain);
    this.nzE.connect(this.bubF); this.bubF.connect(this.bubG); this.bubG.connect(this.eg);
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -8; this.comp.knee.value = 6; this.comp.ratio.value = 10;
    this.comp.attack.value = 0.003; this.comp.release.value = 0.08;
    this.eg.connect(this.comp); this.comp.connect(this.master);
    this.o1.start(); this.o2.start(); this.o3.start(); this.lfo.start(); this.nzE.start();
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
    const rawRpm = clamp01(m.rpm + (o.throttle > 0.1 ? 0.04 : -0.03));
    const upshift = m.gear > this.gear && o.on !== false;
    if (upshift) {
      // Fall from the pre-shift revs. The gear model has already stepped down.
      const fromNorm = Math.max(this.rpm, this._modelRpm ?? this.rpm);
      const fromHz = v10FiringHz(v10Rpm(fromNorm)), toHz = v10FiringHz(v10Rpm(rawRpm));
      this.shiftT = 0.05;
      this.shiftBlip(Math.max(fromHz, toHz), Math.min(fromHz, toHz));
    }
    this._modelRpm = m.rpm;
    this.gear = m.gear;
    this.shiftT = Math.max(0, this.shiftT - dtp);
    this.audioSmooth = Math.min(0.25, (this.audioSmooth || 0) + dtp);
    // 55 ms of inertia, and about 16 ms through an upshift so the wail drops instead of gliding.
    const tau = this.shiftT > 0 ? 0.016 : 0.055;
    const rpm = this.rpm + (rawRpm - this.rpm) * (1 - Math.exp(-this.audioSmooth / tau));
    this.audioSmooth = 0; this.rpm = rpm;
    const voice = v10Voice(rpm, o.throttle, o.boosting);
    const glide = this.shiftT > 0 ? 0.01 : 0.03;
    this.o1.frequency.setTargetAtTime(voice.firing, t, glide);
    this.o2.frequency.setTargetAtTime(voice.square, t, glide);
    this.o3.frequency.setTargetAtTime(voice.whine, t, glide);
    this.o3g.gain.setTargetAtTime(voice.whineGain, t, glide);
    this.ef.frequency.setTargetAtTime(voice.filter, t, this.shiftT > 0 ? 0.01 : 0.018);
    this.ef.Q.setTargetAtTime(voice.q, t, 0.03);
    this.hp.frequency.setTargetAtTime(voice.hp, t, 0.04);
    this.raspF.frequency.setTargetAtTime(voice.raspHz, t, 0.03);
    this.raspG.gain.setTargetAtTime(voice.rasp, t, 0.03);
    this.body.gain.setTargetAtTime(voice.body, t, 0.04);
    const alive = o.on !== false;
    this.bubG.gain.setTargetAtTime(alive ? voice.burble : 0, t, 0.05);
    this.lfo.frequency.setTargetAtTime(voice.burbleHz, t, 0.05);
    this.lfoG.gain.setTargetAtTime(alive ? voice.lfo : 0, t, 0.05);
    const cut = this.shiftT > 0 ? 0.15 : 1; // short fuel cut: the shift crackle sits on top of it
    const env = !alive ? 0.02 : this.shiftT > 0 ? 0.008 : o.throttle > 0.5 ? 0.05 : 0.03;
    this.eg.gain.setTargetAtTime(engineGain(o.throttle, rpm, cut, this.voiceDuck || 0, o.on), t, env);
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
  /** Upshift: a falling harmonic whine plus a short raspy noise crack. Both run into the compressor. */
  shiftBlip(fromHz, toHz) {
    if (!this.ctx || !this.comp) return;
    const t = this.ctx.currentTime, ctx = this.ctx;
    const duck = this.voiceDuck ? (1 - this.voiceDuck * 0.55) : 1;
    const top = Math.min(9600, Math.max(90, fromHz * 5.5));
    const bot = Math.min(9000, Math.max(70, toHz * 4.2));
    const o = ctx.createOscillator(), og = ctx.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(top, t);
    o.frequency.exponentialRampToValueAtTime(Math.min(top, bot), t + 0.07);
    og.gain.setValueAtTime(0.16 * duck, t);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
    o.connect(og); og.connect(this.comp); o.start(t); o.stop(t + 0.09);
    if (!this._noiseBuf) return;
    const src = ctx.createBufferSource(), g = ctx.createGain();
    const hp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter();
    src.buffer = this._noiseBuf;
    hp.type = 'highpass'; hp.frequency.value = 1800;
    lp.type = 'lowpass'; lp.frequency.value = 7400;
    g.gain.setValueAtTime(0.26 * duck, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    src.connect(hp); hp.connect(lp); lp.connect(g); g.connect(this.comp);
    src.start(t); src.stop(t + 0.06);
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
