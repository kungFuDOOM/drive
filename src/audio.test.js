import { describe, it, expect, afterEach } from 'vitest';
import { gearModel, GEARS, engineGain, musicForState, ENGINE_LEVEL, MUSIC_GAIN, Audio, v10Rpm, v10FiringHz, v10Voice, V10_IDLE_RPM, V10_LIMITER_RPM } from './audio.js';

describe('gear model', () => {
  it('has 7 gears, rpm rises within a gear and drops on upshift', () => {
    let gear = 0, prev = gearModel(0, 90, 0), drops = 0, maxG = 0;
    for (let v = 0; v <= 90; v += 0.1) {
      const m = gearModel(v, 90, gear);
      if (m.gear > gear) { expect(m.rpm).toBeLessThan(prev.rpm - 0.2); drops++; }
      gear = m.gear; maxG = Math.max(maxG, gear); prev = m;
      expect(m.rpm).toBeGreaterThanOrEqual(0.19); expect(m.rpm).toBeLessThanOrEqual(1);
    }
    expect(maxG).toBe(GEARS - 1); expect(drops).toBe(GEARS - 1);
  });
});

describe('engine loudness', () => {
  const oldFull = 0.08 + 0.08 + 0.03; // throttle 1, rpm 1, before ENGINE_LEVEL
  it('is 1.75x the old mix and stays under the 0.5 master with both oscillators', () => {
    expect(ENGINE_LEVEL).toBe(1.75);
    expect(engineGain(1, 1)).toBeCloseTo(oldFull * 1.75);
    expect(engineGain(0, 0)).toBeCloseTo(0.08 * 1.75);
    // saw + square can add before eg; master is 0.5
    expect(engineGain(1, 1) * 2 * 0.5).toBeLessThan(1);
  });
  it('is silent when off, and still ducks for the radio and the upshift cut', () => {
    expect(engineGain(1, 1, 1, 0, false)).toBe(0);
    expect(engineGain(1, 1, 0.15)).toBeCloseTo(oldFull * 0.15 * ENGINE_LEVEL);
    expect(engineGain(1, 1, 1, 1)).toBeCloseTo(oldFull * (1 - 0.55) * ENGINE_LEVEL);
  });
});

describe('v10 engine', () => {
  it('idles near 4k and revs to 18.5-19k, at five firing pulses per revolution', () => {
    expect(v10Rpm(0)).toBe(V10_IDLE_RPM);
    expect(v10Rpm(0.2)).toBe(V10_IDLE_RPM);
    expect(v10Rpm(1)).toBe(V10_LIMITER_RPM);
    expect(v10Rpm(1)).toBeGreaterThanOrEqual(18500);
    expect(v10Rpm(1)).toBeLessThanOrEqual(19000);
    expect(v10FiringHz(18000)).toBeCloseTo(18000 / 60 * 5);
    expect(v10FiringHz(v10Rpm(1))).toBeCloseTo(V10_LIMITER_RPM / 60 * 5);
  });
  it('drops more than a couple of thousand rpm on every upshift', () => {
    let gear = 0, prev = gearModel(0, 90, 0), drops = 0;
    for (let v = 0; v <= 90; v += 0.1) {
      const m = gearModel(v, 90, gear);
      if (m.gear > gear) {
        expect(v10Rpm(prev.rpm) - v10Rpm(m.rpm)).toBeGreaterThan(2000);
        drops++;
      }
      gear = m.gear; prev = m;
    }
    expect(drops).toBe(GEARS - 1);
  });
  it('opens the filter and the whine with rpm, and burbles off the throttle', () => {
    const idle = v10Voice(0.2, 0.2), scream = v10Voice(1, 1);
    expect(scream.filter).toBeGreaterThan(idle.filter + 4000);
    expect(scream.whine).toBeGreaterThan(idle.whine * 3);
    expect(scream.whineGain).toBeGreaterThan(idle.whineGain * 4);
    expect(scream.firing).toBeCloseTo(scream.rpm / 60 * 5);
    const lift = v10Voice(0.85, 0), on = v10Voice(0.85, 1);
    expect(lift.burble).toBeGreaterThan(0);
    expect(on.burble).toBe(0);
    expect(lift.body).toBeLessThan(on.body);
    expect(lift.whineGain).toBeLessThan(on.whineGain);
  });
});

describe('music for each screen', () => {
  it('plays the menu track on menus and results', () => {
    for (const s of ['menu', 'results', 'career', 'standings', 'editor', 'upgrades', 'recruit', 'replay']) expect(musicForState(s, 'done')).toBe('menu');
  });
  it('waits for GO, plays through the race, holds on pause and is off for the intro', () => {
    expect(musicForState('racing', 'countdown')).toBe('off');
    expect(musicForState('racing', 'racing')).toBe('race');
    expect(musicForState('racing', 'done')).toBe('race');
    expect(musicForState('paused', 'racing')).toBe('hold');
    expect(musicForState('cinematic', 'countdown')).toBe('off');
  });
});

describe('music bus', () => {
  const timers = [];
  afterEach(() => { for (const t of timers) clearInterval(t); timers.length = 0; });

  function install() {
    const gain = () => ({ gain: { value: 0, calls: 0, setTargetAtTime(v) { this.value = v; this.calls++; }, setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} });
    const param = () => ({ value: 0, setTargetAtTime(v) { this.value = v; }, setValueAtTime(v) { this.value = v; }, exponentialRampToValueAtTime(v) { this.value = v; } });
    const osc = () => ({ type: '', detune: { value: 0 }, frequency: param(), connect() {}, start() {}, stop() {} });
    const ctx = {
      currentTime: 1, sampleRate: 8000, destination: {},
      createGain: gain,
      createBiquadFilter: () => ({ type: '', frequency: param(), Q: param(), connect() {} }),
      createOscillator: osc,
      createWaveShaper: () => ({ curve: null, oversample: 'none', connect() {} }),
      createDynamicsCompressor: () => ({ threshold: { value: 0 }, knee: { value: 0 }, ratio: { value: 1 }, attack: { value: 0 }, release: { value: 0 }, connect() {} }),
      createBuffer: (ch, n) => ({ getChannelData: () => new Float32Array(n) }),
      createBufferSource: () => ({ buffer: null, loop: false, connect() {}, start() {}, stop() {} }),
    };
    globalThis.localStorage = { getItem: () => null, setItem() {} };
    if (!globalThis.window) globalThis.window = globalThis;
    window.AudioContext = function AudioContext() { return ctx; };
    window.webkitAudioContext = window.AudioContext;
    const a = new Audio();
    a.init();
    timers.push(a.timer);
    return a;
  }

  it('closes the music bus without rewinding, and opening it again does not schedule a second copy', () => {
    const a = install();
    expect(a.music).toBe(false);
    expect(a.mg.gain.value).toBe(0);
    a.step = 11;
    a.music = true;
    expect(a.music).toBe(true);
    expect(a.mg.gain.value).toBe(MUSIC_GAIN);
    expect(a.step).toBe(11);
    const calls = a.mg.gain.calls;
    a.music = true;
    expect(a.mg.gain.calls).toBe(calls);
    expect(a.step).toBe(11);
    a.ctx.currentTime = 8;
    a.nextT = 0;
    a._music();
    const stepped = a.step;
    expect(stepped).toBeGreaterThan(11);
    a.music = false;
    expect(a.mg.gain.value).toBe(0);
    expect(a.step).toBe(stepped);
    a._music();
    expect(a.step).toBe(stepped);
    expect(a.nextT).toBeGreaterThanOrEqual(8);
    a.music = true;
    expect(a.step).toBe(stepped);
    expect(a.mg.gain.value).toBe(MUSIC_GAIN);
  });

  it('tunes the saw to the firing rate, cracks on each upshift, and goes silent when the engine is off', () => {
    const a = install();
    expect(a.master.gain.value).toBe(0.5);
    expect(a.comp.ratio.value).toBeGreaterThan(1);
    expect(a.eg.gain.value).toBe(0);
    expect(a.o1.type).toBe('sawtooth');
    expect(a.o2.type).toBe('square');
    expect(a.o3.type).toBe('sine');
    let cracks = 0;
    const blip = a.shiftBlip.bind(a);
    a.shiftBlip = (from, to) => { expect(to).toBeLessThan(from); cracks++; blip(from, to); };
    for (let v = 0; v <= 90; v += 0.1) a.drive({ v, vTop: 90, throttle: 1, on: true, dt: 1 / 60 });
    expect(cracks).toBe(GEARS - 1);
    const firing = v10FiringHz(V10_LIMITER_RPM);
    expect(a.o1.frequency.value).toBeGreaterThan(firing * 0.85);
    expect(a.o2.frequency.value).toBeGreaterThan(a.o1.frequency.value * 1.5);
    expect(a.o3.frequency.value).toBeGreaterThan(a.o1.frequency.value * 4);
    a.drive({ v: 40, vTop: 90, throttle: 0, on: true, dt: 0.05 });
    expect(a.bubG.gain.value).toBeGreaterThan(0);
    const lifted = a.body.gain.value;
    a.drive({ v: 90, vTop: 90, throttle: 1, on: true, dt: 0.2 });
    expect(a.body.gain.value).toBeGreaterThan(lifted);
    a.drive({ v: 90, vTop: 90, throttle: 1, on: false, dt: 0.05 });
    expect(a.eg.gain.value).toBe(0);
    expect(a.bubG.gain.value).toBe(0);
  });
});

describe('chill music loop', () => {
  it('is slow, quiet and spans several sections', async () => {
    const m = await import('./audio.js');
    expect(m.MUSIC_BPM).toBeGreaterThanOrEqual(80); expect(m.MUSIC_BPM).toBeLessThanOrEqual(90);
    expect(m.MUSIC_GAIN).toBeLessThan(0.1);
    expect(m.MUSIC_SECTIONS.length).toBeGreaterThanOrEqual(4);
    expect(new Set(m.MUSIC_SECTIONS.flat()).size).toBeGreaterThanOrEqual(6);
    expect(m.MUSIC_SECTIONS.length * 4).toBe(m.MUSIC_BARS);
  });
});
