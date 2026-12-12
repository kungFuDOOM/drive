import { describe, expect, it } from 'vitest';
import { BroadcastDirector, broadcastSettings, updateBroadcastSettings, cutsceneDuration, DEFAULT_BROADCAST, COOLDOWN, MAX_WET_CALLS, isWetPitCall, pitIsNeeded, tyreState, gapLines, eventCues, finishLine, engineerCues, isDryTyreCall, DRY_ADVICE, PIT_QUIET } from './broadcast.js';
import fs from 'node:fs';

const p = (over = {}) => ({ pos: 5, laps: 2, wear: 0.2, tire: 'dry', surface: 'asphalt', v: 30, progress: 1000, lapsDone: 2, pit: { stage: 0, request: false }, ...over });
const g = { ahead: 1.43, behind: 2.72 };
const state = (over = {}) => ({ phase: 'racing', laps: 4, player: p(), rain: 0, wetness: 0, gaps: g, leaderId: 0, time: 55, ...over });

describe('broadcast settings', () => {
  it('has safe opt-in cinema defaults, voice on, and a moderate starting volume', () => {
    expect(broadcastSettings()).toEqual(DEFAULT_BROADCAST);
    expect(broadcastSettings({ voiceVolume: 4, voiceMuted: 'false', cutscenes: 'no' })).toEqual({ voiceVolume: 1, voiceMuted: false, cutscenes: true });
    expect(broadcastSettings({ voiceVolume: null })).toMatchObject({ voiceVolume: 0.75 });
    expect(broadcastSettings({ voiceVolume: NaN })).toMatchObject({ voiceVolume: 0.75 });
    expect(cutsceneDuration('race')).toBeGreaterThanOrEqual(6);
    expect(cutsceneDuration('race')).toBeLessThanOrEqual(10);
    expect(cutsceneDuration('tt')).toBeGreaterThan(0);
    expect(cutsceneDuration('race', { cutscenes: false })).toBe(0);
    expect(cutsceneDuration('tt', { cutscenes: false })).toBe(0);
  });

  it('persists actual toggle and slider values and can round-trip JSON without coercion bugs', () => {
    const out = updateBroadcastSettings({}, { cutscenes: false, voiceVolume: 0.4, voiceMuted: true });
    expect(JSON.parse(JSON.stringify(out))).toEqual({ cutscenes: false, voiceVolume: 0.4, voiceMuted: true });
    expect(updateBroadcastSettings(out, { voiceVolume: 0 })).toMatchObject({ voiceMuted: false, cutscenes: false, voiceVolume: 0 });
    expect(updateBroadcastSettings(out, { voiceMuted: true })).toMatchObject({ voiceMuted: true, cutscenes: false, voiceVolume: 0.4 });
    expect(updateBroadcastSettings(out, { voiceMuted: false, cutscenes: true })).toMatchObject({ voiceMuted: false, cutscenes: true });
  });
});

describe('race engineer pit and tyre judgement', () => {
  it('does not cry box box on good tyres, ordinary worn tyres, or just randomly', () => {
    expect(pitIsNeeded(p(), { laps: 4, wetness: 0, rain: 0 })).toBe(false);
    expect(pitIsNeeded(p({ wear: 0.73 }), { laps: 4 })).toBe(false);
    const radio = engineerCues(state({ player: p({ wear: 0.73 }) }));
    expect(radio.some((q) => q.id === 'radio_box_box')).toBe(false);
    expect(radio.some((q) => q.id === 'radio_tyre_critical')).toBe(true);
  });

  it.each([
    [p({ wear: 0.74 }), { laps: 4 }, true],
    [p({ wear: 0.8 }), { laps: 4 }, true],
    [p({ wear: 0.1 }), { laps: 4, rain: 0.45 }, true],
    [p({ tire: 'wet' }), { laps: 4, rain: 0, wetness: 0.13 }, true],
    [p({ wear: 0.8 }), { laps: 4, rain: 0 }, true],
    [p({ wear: 0.9, laps: 3 }), { laps: 4 }, false],
    [p({ wear: 0.9, finished: true }), { laps: 4 }, false],
    [p({ wear: 0.9, pit: { stage: 1, request: true } }), { laps: 4 }, false],
    [p({ wear: 0.9, pit: { stage: 0, request: true } }), { laps: 4 }, false],
  ])('gates pit call by tyre state, lap, finish, and existing request', (player, race, want) => {
    expect(pitIsNeeded(player, race)).toBe(want);
  });

  it('calls the pits during a decisive weather change but never in time trial', () => {
    const wet = engineerCues(state({ rain: 0.6 }));
    expect(wet.some((q) => q.id === 'radio_box_box')).toBe(true);
    expect(engineerCues(state({ rain: 0.6, solo: true }))).toEqual([]);
    expect(engineerCues(state({ rain: 0.6, phase: 'countdown' }))).toEqual([]);
  });

  it('formats live gap numbers separately from generic pre-rendered voice lines', () => {
    const lines = gapLines(g);
    expect(lines.map((q) => q.id)).toEqual(['radio_gap_ahead', 'radio_gap_behind']);
    expect(lines[0].caption).toBe('GAP AHEAD  +1.4s');
    expect(lines[1].caption).toBe('GAP BEHIND  -2.7s');
    expect(gapLines({})).toEqual([]);
  });
});

describe('announcer event catalog', () => {
  it('covers start, lead changes, overtakes both ways, fastest lap, off-track, final lap and flag', () => {
    const expected = {
      go: 'announcer_start', leadchange: 'announcer_lead_change', fastest: 'announcer_fastest_lap', offtrack: 'announcer_off_track', finallap: 'announcer_last_lap', winner: 'announcer_winner',
    };
    for (const [type, id] of Object.entries(expected)) {
      const ev = type === 'fastest' ? { type: 'laptime', isBest: true, time: 42.1234 } : { type, car: { isPlayer: false } };
      const [line] = eventCues(ev, { player: p(), solo: false });
      expect(line.id).toBe(id); expect(line.caption.length).toBeGreaterThan(5);
    }
    expect(eventCues({ type: 'poschange', from: 6, to: 5 })[0].id).toBe('announcer_player_overtake');
    expect(eventCues({ type: 'poschange', from: 4, to: 5 })[0].id).toBe('announcer_player_overtaken');
    expect(eventCues({ type: 'finish', car: { isPlayer: true } }, { position: 7 }).map((x) => x.id)).toEqual(['announcer_chequered_flag', 'announcer_finish_points']);
  });

  it('announces winner, podium, points and full finishing position caption without driver-name recordings', () => {
    expect([1, 2, 3, 7, 10].map(finishLine)).toEqual(['announcer_finish_p1', 'announcer_finish_p2', 'announcer_finish_p3', 'announcer_finish_points', 'announcer_finish']);
    expect(eventCues({ type: 'winner', car: { isPlayer: true } })).toEqual([]);
    expect(eventCues({ type: 'go' }, { solo: true })).toEqual([]);
  });
});

describe('broadcast director queue', () => {
  const st = (over = {}) => state({ leaderId: 0, time: 60, ...over });
  it('queues announcer and position cues separately, then spaces repeat calls', () => {
    const d = new BroadcastDirector({ rng: () => 0 });
    d.event({ type: 'poschange', from: 9, to: 8 }, {}, 0);
    expect(d.pending.announcer.id).toBe('announcer_player_overtake');
    expect(d.pending.engineer).toBeNull(); // the duplicate radio position call was dropped
    d.event({ type: 'poschange', from: 8, to: 7 }, {}, 1);
    expect(d.tick(0, {}).map((q) => q.id)).toEqual(['announcer_player_overtake']);
    expect(d.tick(1, {})).toEqual([]);
  });

  it('prioritizes a true worn-tyre box box above a simultaneous routine gap message', () => {
    const d = new BroadcastDirector({ rng: () => 0 }), worn = st({ player: p({ wear: .8 }), gaps: g });
    d.telemetry(worn, 60); d.telemetry(worn, 61);
    expect(d.pending.engineer.id).toBe('radio_box_box');
    expect(d.tick(61, {}).map((q) => q.id)).toContain('radio_box_box');
    d.telemetry(worn, 65); expect(d.pending.engineer.id).toBe('radio_tyre_critical'); // a useful follow-up, but still queued behind the active call
    d.telemetry(worn, 112); expect(d.pending.engineer.id).toBe('radio_box_box');
  });

  it('starts periodic gap reports at a hundred seconds; pairs left and right sides', () => {
    const d = new BroadcastDirector({ rng: () => 0 });
    const quiet = st({ gaps: { ahead: 1.4, behind: 2.7 } });
    d.telemetry(st({ time: 5 }), 5); expect(d.pending.engineer).toBeNull();
    const clean={...quiet,gaps:{ahead:1.4,behind:1.1}};
    d.telemetry(clean, 100); expect(d.pending.engineer.id).toBe('radio_gap_ahead');
    const first = d.tick(101, {}); expect(first.map((q) => q.id)).toEqual(['radio_gap_ahead']);
    expect(d.pending.engineer).toBeNull();
    d.telemetry(clean, 102); expect(d.pending.engineer).toBeNull(); // quiet for a long while after a gap call
    d.telemetry(clean, 164); expect(d.pending.engineer).toBeNull();
    d.telemetry(clean, 166); expect(d.pending.engineer.id).toBe('radio_gap_behind');
    expect(d.tick(166, {}).map((q) => q.id)).toEqual(['radio_gap_behind']);
    d.telemetry(clean, 229); expect(d.pending.engineer).toBeNull();
    d.telemetry(clean, 231); expect(d.pending.engineer.id).toBe('radio_gap_ahead');
  });

  it('reports individual position updates and off-track excursions once', () => {
    const d = new BroadcastDirector({ rng: () => 0 });
    d.telemetry(st({ time: 10, gaps: {}, leaderId: 1 }), 10);
    expect(d.pending.announcer).toBeNull();
    d.telemetry(st({ time: 20, gaps: {}, leaderId: 0 }), 20);
    expect(d.tick(20, {}).map((q) => q.id)).toEqual(['announcer_lead_change']);
    d.telemetry(st({ time: 25, gaps: {}, player: p({ surface: 'grass' }) }), 25);
    d.telemetry(st({ time: 26, gaps: {}, player: p({ surface: 'grass' }) }), 26);
    expect(d.pending.announcer.id).toBe('announcer_off_track');
  });

  it('maps tyre threshold and final-lap engineer prompts', () => {
    expect(tyreState(p({ wear: .48 }))).toBe('warning');
    expect(tyreState(p({ wear: .68 }))).toBe('critical');
    expect(engineerCues(st()).some((q) => q.id === 'radio_push')).toBe(true);
    expect(engineerCues(st({ finalLap: true })).some((q) => q.id === 'radio_bring_home')).toBe(true);
    expect(eventCues({ type: 'pit', car: { isPlayer: true } })[0].id).toBe('radio_pit_complete');
  });
});

describe('local VO asset and security contract', () => {
  it('shares one catalog between event policy and generated clips', () => {
    const lines = JSON.parse(fs.readFileSync(new URL('../public/audio/vo/lines.json', import.meta.url), 'utf8'));
    const ids = Object.keys(lines);
    expect(ids.length).toBe(29);
    for (const id of ids) {
      const audio = fs.readFileSync(new URL(`../public/audio/vo/${id}.mp3`, import.meta.url));
      expect(audio.length).toBeGreaterThan(1000);
    }
    expect(Object.values(lines).reduce((n, l) => n + l.text.length, 0)).toBeLessThan(3000);
  });
});

describe('reduced chatter', () => {
  it('spaces non-critical lines across both voices, but never delays critical ones', () => {
    const d = new BroadcastDirector({ rng: () => 0 });
    d.event({ type: 'poschange', from: 9, to: 8 }, {}, 0);
    d.event({ type: 'offtrack' }, {}, 0);
    expect(d.tick(0, {}).map((q) => q.id)).toEqual(['announcer_player_overtake']); // one line per slot
    expect(d.tick(3, {})).toEqual([]);
    d.event({ type: 'finallap' }, {}, 4);
    expect(d.tick(4, {}).map((q) => q.id)).toEqual(['announcer_last_lap']);
  });
  it('plays filler only some of the time', () => {
    const never = new BroadcastDirector({ rng: () => 0.99 });
    never.event({ type: 'leadchange' }, {}, 0); never.event({ type: 'offtrack' }, {}, 0);
    expect(never.pending.announcer).toBeNull();
    never.event({ type: 'go' }, {}, 0); expect(never.pending.announcer.id).toBe('announcer_start');
  });
});

describe('wet weather pit call budget and cancellation', () => {
  const rainState = (over = {}) => state({ rain: 0.65, wetness: 0.4, gaps: {}, time: 10, ...over });

  it('tags only weather-driven wet calls and gates them on pit request or pit lane', () => {
    const dryRain = engineerCues(rainState({ player: p({ wear: 0.2, tire: 'dry' }) }));
    const wetBox = dryRain.find((q) => q.id === 'radio_box_box');
    const wetWarn = dryRain.find((q) => q.id === 'radio_wet_weather');
    expect(wetBox?.wetCall).toBe(true);
    expect(wetWarn?.wetCall).toBe(true);
    expect(isWetPitCall(wetBox)).toBe(true);
    expect(isWetPitCall(wetWarn)).toBe(true);

    const wornInRain = engineerCues(rainState({ player: p({ wear: 0.8, tire: 'dry' }) }));
    const wornBox = wornInRain.find((q) => q.id === 'radio_box_box');
    expect(wornBox?.wetCall).toBeUndefined();
    expect(isWetPitCall(wornBox)).toBe(false);

    const dryOnWets = engineerCues(state({ rain: 0, wetness: 0.05, player: p({ wear: 0.2, tire: 'wet' }) }));
    const dryBox = dryOnWets.find((q) => q.id === 'radio_box_box');
    expect(dryBox?.wetCall).toBeUndefined();
    expect(isWetPitCall(dryBox)).toBe(false);

    const requested = engineerCues(rainState({ player: p({ pit: { stage: 0, request: true } }) }));
    expect(requested.some(isWetPitCall)).toBe(false);

    const inLane = engineerCues(rainState({ player: p({ pit: { stage: 1, request: false } }) }));
    expect(inLane.some(isWetPitCall)).toBe(false);
  });

  it('plays at most 2 spaced wet calls over several minutes of sustained rain and 0 after', () => {
    const d = new BroadcastDirector({ rng: () => 0 });
    const wetCalls = [];
    for (let t = 0; t <= 300; t += 1) {
      d.telemetry(rainState({ time: t }), t);
      for (const line of d.tick(t, {})) {
        if (isWetPitCall(line)) wetCalls.push({ t, id: line.id });
      }
    }
    expect(wetCalls.length).toBe(MAX_WET_CALLS);
    expect(wetCalls[1].t - wetCalls[0].t).toBeGreaterThanOrEqual(30);
    expect(wetCalls[1].t - wetCalls[0].t).toBeLessThanOrEqual(45);

    // Same cap when only radio_wet_weather is eligible (for example on the last lap).
    const d2 = new BroadcastDirector({ rng: () => 0 });
    const warnOnly = [];
    for (let t = 0; t <= 300; t += 1) {
      d2.telemetry(rainState({ time: t, player: p({ laps: 3 }), laps: 4 }), t);
      for (const line of d2.tick(t, {})) {
        if (isWetPitCall(line)) warnOnly.push({ t, id: line.id });
      }
    }
    expect(warnOnly.length).toBe(MAX_WET_CALLS);
    expect(warnOnly[1].t - warnOnly[0].t).toBeGreaterThanOrEqual(30);
    expect(warnOnly[1].t - warnOnly[0].t).toBeLessThanOrEqual(45);
  });

  it('does not count offered-but-blocked wet calls against the budget', () => {
    const d = new BroadcastDirector({ rng: () => 0 });
    for (let t = 0; t < 20; t += 1) {
      d.telemetry(rainState({ time: t }), t);
      expect(d.tick(t, { announcer: true, engineer: true })).toEqual([]);
    }
    expect(d.wetCalls).toBe(0);

    const first = d.tick(20, {});
    expect(first.filter(isWetPitCall)).toHaveLength(1);
    expect(d.wetCalls).toBe(1);

    for (let t = 60; t < 75; t += 1) {
      d.telemetry(rainState({ time: t }), t);
      expect(d.tick(t, { announcer: true, engineer: true })).toEqual([]);
    }
    expect(d.wetCalls).toBe(1);

    const second = d.tick(75, {});
    expect(second.filter(isWetPitCall)).toHaveLength(1);
    expect(d.wetCalls).toBe(2);

    d.telemetry(rainState({ time: 200 }), 200);
    expect(d.tick(200, {}).filter(isWetPitCall)).toEqual([]);
  });

  it.each([
    ['pit request', { pit: { stage: 0, request: true } }],
    ['pit lane', { pit: { stage: 1, request: false } }],
    ['wet tyres', { tire: 'wet' }],
  ])('stops immediately and drops a pending second call on %s', (_label, patch) => {
    const d = new BroadcastDirector({ rng: () => 0 });
    d.telemetry(rainState({ time: 0 }), 0);
    expect(d.tick(0, {}).filter(isWetPitCall)).toHaveLength(1);

    // Queue a pending second wet call while the channel is busy.
    d.telemetry(rainState({ time: 45 }), 45);
    expect(isWetPitCall(d.pending.engineer)).toBe(true);
    expect(d.tick(45, { announcer: true, engineer: true })).toEqual([]);

    // Player resolves the situation before the pending call can speak.
    d.telemetry(rainState({ time: 46, player: p(patch) }), 46);
    expect(isWetPitCall(d.pending.engineer)).toBe(false);
    expect(d.tick(47, {}).filter(isWetPitCall)).toEqual([]);

    // No further wet calls while the condition holds.
    for (let t = 48; t <= 160; t += 5) {
      d.telemetry(rainState({ time: t, player: p(patch) }), t);
      expect(d.tick(t, {}).filter(isWetPitCall)).toEqual([]);
    }
  });

  it('allows up to 2 wet calls again after the track dries and a new rain event begins', () => {
    const d = new BroadcastDirector({ rng: () => 0 });
    const firstEvent = [];
    for (let t = 0; t <= 150; t += 1) {
      d.telemetry(rainState({ time: t }), t);
      for (const line of d.tick(t, {})) if (isWetPitCall(line)) firstEvent.push(line);
    }
    expect(firstEvent).toHaveLength(MAX_WET_CALLS);

    // Partial lull does not reset the event while wetness remains >= 0.14.
    d.telemetry(state({ rain: 0.02, wetness: 0.2, gaps: {}, time: 160 }), 160);
    d.telemetry(rainState({ time: 170 }), 170);
    expect(d.tick(170, {}).filter(isWetPitCall)).toEqual([]);

    // Full drying resets the rain event counter.
    d.telemetry(state({ rain: 0.02, wetness: 0.1, gaps: {}, time: 180 }), 180);
    expect(d.wetCalls).toBe(0);

    const secondEvent = [];
    for (let t = 190; t <= 340; t += 1) {
      d.telemetry(rainState({ time: t }), t);
      for (const line of d.tick(t, {})) if (isWetPitCall(line)) secondEvent.push(line);
    }
    expect(secondEvent).toHaveLength(MAX_WET_CALLS);
  });

  it('still plays a worn-tyre radio_box_box after the wet call budget is exhausted', () => {
    const d = new BroadcastDirector({ rng: () => 0 });
    const wetCalls = [];
    for (let t = 0; t <= 100; t += 1) {
      d.telemetry(rainState({ time: t }), t);
      for (const line of d.tick(t, {})) if (isWetPitCall(line)) wetCalls.push(line);
    }
    expect(wetCalls).toHaveLength(MAX_WET_CALLS);

    d.telemetry(rainState({ time: 110, player: p({ wear: 0.8, tire: 'dry' }) }), 110);
    const worn = d.tick(110, {});
    expect(worn.map((q) => q.id)).toContain('radio_box_box');
    expect(isWetPitCall(worn[0])).toBe(false);
  });
});

describe('drying-track tyre advice', () => {
  it('stays quiet in rain and after a stop, then says it once per real drying with a long cooldown', () => {
    const d = new BroadcastDirector({ rng: () => 0 });
    const said = [];
    const onWets = p({ tire: 'wet' }), pitExit = p({ tire: 'wet', pit: { stage: 3, request: false } });
    const run = (from, to, over = {}) => {
      for (let t = from; t < to; t += 1) {
        d.telemetry(state({ player: onWets, gaps: {}, ...over }), t);
        if (d.tick(t, {}).some(isDryTyreCall)) said.push(t);
      }
    };
    run(0, 100, { ambientRain: 0.72 }); // visibly raining, sim track dry
    run(100, 110, { rainIn: 20 }); // rain due
    expect(said).toEqual([]);
    run(110, 111, { player: pitExit });
    run(111, 300);
    expect(said).toEqual([111 + PIT_QUIET]);
    run(300, 310, { wetness: 0.2 }); // hovering near the threshold does not re-arm
    run(310, 400);
    expect(said).toHaveLength(1);
    run(400, 410, { wetness: 0.4 }); // a real new wet spell
    run(410, 420);
    run(420, 421, { wetness: 0.4 }); // and another, inside the cooldown
    run(421, 600);
    expect(said).toHaveLength(3);
    expect(said[2] - said[1]).toBeGreaterThanOrEqual(DRY_ADVICE.cooldown);
  });
});
