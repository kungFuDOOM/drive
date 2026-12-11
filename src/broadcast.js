// Deterministic broadcast policy: game events become name-neutral local clips + captions.
import LINES from '../public/audio/vo/lines.json' with { type: 'json' };

export const DEFAULT_BROADCAST = Object.freeze({ cutscenes: true, voiceVolume: 0.75, voiceMuted: false });
export const COOLDOWN = Object.freeze({ announcer: 8, engineer: 12, position: 24, offTrack: 40, tyres: 60, gaps: 64, push: 90, pitDecision: 50, wetWeather: 40 });
export const MAX_WET_CALLS = 2;
/**
 * Slick/wet grip crosses near wetness 0.24 (physics.compoundGrip). Dry tyres are only advised well below it, with no rain at all;
 * once said, the call re-arms only after the track is back at the crossover (or it is really raining again).
 */
export const DRY_ADVICE = Object.freeze({ wetness: 0.14, rain: 0.01, forecast: 45, rearmWetness: 0.24, rearmRain: 0.15, cooldown: 90 });
/** No weather tyre advice for this long after leaving the pits: the driver has just chosen. */
export const PIT_QUIET = 40;
/** Minimum quiet time between any two non-critical lines, shared by both voices (was: none, only per-channel 3-3.7s). */
export const MIN_GAP = 9;
/** After a clip really ends, the next non-critical line waits this long (was 0.8s). */
export const AFTER_CLIP_GAP = 8;
/** Priority at/above which a line (race start, last lap, finish, pit call, tyre/weather warnings) skips the shared gap. */
export const CRITICAL_PRIORITY = 75;
/** Flavour lines are only offered this often; the rest are dropped. */
export const FILLER_CHANCE = 0.3;
const FILLER = (id) => id === 'announcer_lead_change' || id === 'announcer_off_track' || id === 'announcer_fastest_lap' ||
  id === 'radio_position' || id === 'radio_push' || id.startsWith('radio_gap_');
const SPEAKERS = { announcer: 'RACE CONTROL', engineer: 'PIT WALL' };
const clamp01 = (n) => Math.max(0, Math.min(1, n));
const finite = (x) => Number.isFinite(+x) ? +x : 0;

export function broadcastSettings(settings = {}) {
  if (!settings || typeof settings !== 'object') return { ...DEFAULT_BROADCAST };
  return {
    cutscenes: typeof settings.cutscenes === 'boolean' ? settings.cutscenes : true,
    voiceVolume: Number.isFinite(settings.voiceVolume) ? clamp01(settings.voiceVolume) : 0.75,
    voiceMuted: typeof settings.voiceMuted === 'boolean' ? settings.voiceMuted : false,
  };
}
export function updateBroadcastSettings(settings, patch = {}) {
  if (!patch || typeof patch !== 'object') return broadcastSettings(settings);
  // A slider change deliberately unmutes, but an exclusive mute toggle stays reversible.
  if (Object.keys(patch).length === 1 && 'voiceVolume' in patch) patch = { ...patch, voiceMuted: false };
  return broadcastSettings({ ...broadcastSettings(settings), ...patch });
}
export function cutsceneDuration(mode, settings) {
  return broadcastSettings(settings).cutscenes ? mode === 'tt' ? 2.8 : 8.6 : 0;
}
/** Dry enough to advise slicks: nothing falling (including a theme's visual-only rain), none due soon, road clearly dry. */
function trackIsDry(race) {
  return finite(race.rain) < DRY_ADVICE.rain && finite(race.wetness) < DRY_ADVICE.wetness &&
    !(race.rainTarget > 0) && !(race.rainIn <= DRY_ADVICE.forecast) && !(race.ambientRain > 0);
}
/** Must genuinely need service, with enough of the race left to use a new stint. */
export function pitIsNeeded(player, race = {}) {
  if (!player || player.finished || player.pit?.stage > 0 || player.pit?.request) return false;
  if (Number.isFinite(race.laps) && finite(player.laps) >= race.laps - 1) return false;
  return finite(player.wear) >= 0.74 ||
    (player.tire === 'dry' && (finite(race.rain) >= 0.45 || finite(race.wetness) >= 0.32)) ||
    (player.tire === 'wet' && trackIsDry(race));
}
export function tyreState(player) {
  return finite(player?.wear) >= 0.68 ? 'critical' : finite(player?.wear) >= 0.48 ? 'warning' : 'ok';
}
export function gapLines(gaps = {}) {
  const out = [];
  if (Number.isFinite(gaps.ahead)) out.push(cue('radio_gap_ahead', `GAP AHEAD  +${gaps.ahead.toFixed(1)}s`, 35));
  if (Number.isFinite(gaps.behind)) out.push(cue('radio_gap_behind', `GAP BEHIND  -${gaps.behind.toFixed(1)}s`, 35));
  return out;
}
export function finishLine(position) {
  return position === 1 ? 'announcer_finish_p1' : position === 2 ? 'announcer_finish_p2' : position === 3 ? 'announcer_finish_p3' : position <= 8 ? 'announcer_finish_points' : 'announcer_finish';
}
export function isWetPitCall(line) {
  return !!line && (line.wetCall === true || line.id === 'radio_wet_weather');
}
export function isDryTyreCall(line) {
  return !!line && (line.dryCall === true || line.id === 'radio_dry_weather');
}
function cue(id, caption, priority = 30, extra = null) {
  if (!LINES[id]) return null;
  const line = { id, channel: LINES[id].voice, speaker: SPEAKERS[LINES[id].voice], caption: caption || LINES[id].text.toUpperCase(), priority };
  return extra ? { ...line, ...extra } : line;
}

/** One shared mapping covers point-to-point simulation events; no real names are ever sent to TTS. */
export function eventCues(event, context = {}) {
  const solo = context.solo ?? context.mode === 'tt';
  const pos = context.position || context.player?.pos || 0;
  switch (event?.type) {
    case 'intro': return [cue(solo ? 'announcer_intro_time_trial' : 'announcer_intro', null, 100)];
    case 'go': return solo ? [] : [cue('announcer_start', null, 100)];
    case 'leadchange': return solo ? [] : [cue('announcer_lead_change')];
    case 'winner': return solo || event.car?.isPlayer ? [] : [cue('announcer_winner', null, 90)];
    case 'poschange': {
      if (solo) return [];
      const up = event.to < event.from;
      return [cue(up ? 'announcer_player_overtake' : 'announcer_player_overtaken', up ? `GREAT MOVE  P${event.to}` : `RIVAL THROUGH  P${event.to}`, 60)];
    }
    case 'laptime': return !solo && event.isBest ? [cue('announcer_fastest_lap', `FASTEST LAP  ${(+event.time || 0).toFixed(3)}s`, 55)] : [];
    case 'offtrack': return solo ? [] : [cue('announcer_off_track')];
    case 'finallap': return solo ? [] : [cue('announcer_last_lap', null, 100)];
    case 'finish': return solo || !event.car?.isPlayer ? [] : [cue('announcer_chequered_flag', null, 100), cue(finishLine(pos), `CHEQUERED FLAG  YOU FINISH P${pos}`, 100)];
    case 'pit': return event.car?.isPlayer ? [cue('radio_pit_complete', null, 100)] : [];
    default: return [];
  }
}

/** Telemetry is pure, so exact wear/weather/lap boundary conditions are tested without a browser. */
export function engineerCues(state = {}) {
  const p = state.player || {};
  if (state.solo || state.phase !== 'racing' || p.finished) return [];
  const out = [];
  const pitting = !!p.pit?.request || finite(p.pit?.stage) > 0;
  const wetTrack = finite(state.rain) >= 0.45 || finite(state.wetness) >= 0.32;
  if (pitIsNeeded(p, state)) {
    const wetOnly = p.tire === 'dry' && finite(p.wear) < 0.74 && wetTrack;
    const dryOnly = p.tire === 'wet' && finite(p.wear) < 0.74;
    out.push(cue('radio_box_box', `BOX BOX  PIT THIS LAP  ·  TYRES ${Math.round(finite(p.wear) * 100)}% WORN`, 100, wetOnly ? { wetCall: true } : dryOnly ? { dryCall: true } : null));
  }
  const tyres = tyreState(p);
  if (tyres !== 'ok') out.push(cue(tyres === 'critical' ? 'radio_tyre_critical' : 'radio_tyre_warning', `${tyres === 'critical' ? 'TYRES CRITICAL' : 'TYRE WEAR'}  ${Math.round(finite(p.wear) * 100)}% WORN`, tyres === 'critical' ? 75 : 45));
  if (!pitting && p.tire === 'dry' && finite(state.rain) >= 0.45) out.push(cue('radio_wet_weather', 'RAIN  ·  WET TYRES ADVISED', 80, { wetCall: true }));
  if (!pitting && p.tire === 'wet' && trackIsDry(state)) out.push(cue('radio_dry_weather', 'TRACK DRYING  ·  DRY TYRES ADVISED', 75));
  if (state.reportGaps) out.push(...gapLines(state.gaps));
  if (state.time >= 50 && finite(state.gaps?.behind) >= 2.2) out.push(cue('radio_push', `PUSH NOW  ·  GAP BEHIND +${state.gaps.behind.toFixed(1)}s`, 40));
  if (state.finalLap) out.push(cue('radio_bring_home', null, 100));
  return out;
}

/** Each channel holds one pending cue; another can replace it only with >= priority. */
export class BroadcastDirector {
  constructor({ solo = false, rng = Math.random } = {}) {
    this.solo = solo;
    this.rng = rng;
    this.nextAny = 0; // shared across both voices
    this.pending = { announcer: null, engineer: null };
    this.next = { announcer: 0, engineer: 0 };
    this.lastPlayed = {};
    this.history = {};
    this.lastLeader = null;
    this.wasOff = false;
    this.gapSide = 'ahead';
    this.nextGap = 100;
    this.gapDeadline = 0;
    this.lastGaps = null;
    this.winnerAnnounced = false;
    this.wetEvent = false;
    this.wetCalls = 0;
    this.wetSuppressed = false;
    this.dryCalled = false;
    this.wasInPit = false;
    this.pitQuietUntil = 0;
  }

  dropPending(predicate) {
    if (typeof predicate !== 'function') return 0;
    let dropped = 0;
    for (const c of ['announcer', 'engineer']) {
      if (this.pending[c] && predicate(this.pending[c])) { this.pending[c] = null; dropped++; }
    }
    return dropped;
  }

  /** Only playback dispatch starts cooldowns, not events blocked by an active clip. */
  accept(line, time = 0) {
    if (!line || (this.solo && line.channel === 'engineer')) return false;
    if (isWetPitCall(line) && (this.wetSuppressed || this.wetCalls >= MAX_WET_CALLS)) return false;
    if (FILLER(line.id) && line.priority < CRITICAL_PRIORITY && this.rng() >= FILLER_CHANCE) return false;
    const ready = this.readyFor(line, time);
    if (!ready) return false;
    const previous = this.pending[line.channel];
    if (!previous || line.priority >= previous.priority) { this.pending[line.channel] = line; return true; }
    return false;
  }

  readyFor(line, time) {
    if ((isWetPitCall(line) || isDryTyreCall(line)) && time < this.pitQuietUntil) return false;
    if (isDryTyreCall(line) && (this.dryCalled || time + 1e-6 < (this.history.dryCall ?? -1e9))) return false;
    if (isWetPitCall(line)) {
      if (this.wetSuppressed || this.wetCalls >= MAX_WET_CALLS) return false;
      if (time + 1e-6 < (this.history.wetCall ?? -1e9)) return false;
    }
    let gate = line.id, cooldown = 2;
    const special = {
      announcer_off_track: 40, announcer_lead_change: 32,
      radio_box_box: 50, radio_tyre_warning: 60, radio_tyre_critical: 50,
      radio_wet_weather: COOLDOWN.wetWeather,
      radio_position: 24, radio_push: 90, radio_gap_ahead: 64, radio_gap_behind: 64,
    };
    if (line.id.startsWith('announcer_player_')) { gate = 'overtake'; cooldown = 10; }
    else if (line.id.startsWith('radio_gap_')) { gate = 'gap'; cooldown = 8; }
    else cooldown = special[line.id] || 2;
    return time + 1e-6 >= (this.history[gate] ?? -1e9);
  }

  event(event, context = {}, time = 0) {
    if (event.type === 'winner' && this.winnerAnnounced) return;
    if (event.type === 'winner') this.winnerAnnounced = true;
    for (const line of eventCues(event, context)) this.accept(line, time);
  }

  telemetry(state, time = 0) {
    if (this.solo || state.phase !== 'racing' || state.player?.finished) return;
    const player = state.player || {};
    const dry = finite(state.rain) < 0.05 && finite(state.wetness) < 0.14;
    if (dry) {
      if (this.wetEvent || this.wetCalls > 0) {
        this.wetEvent = false;
        this.wetCalls = 0;
        delete this.history.wetCall;
        delete this.history.radio_wet_weather;
      }
      this.dropPending(isWetPitCall);
    } else if (finite(state.rain) >= 0.45 || finite(state.wetness) >= 0.32) {
      this.wetEvent = true;
    }
    this.wetSuppressed = player.tire === 'wet' || !!player.pit?.request || finite(player.pit?.stage) > 0;
    if (this.wetSuppressed || this.wetCalls >= MAX_WET_CALLS) this.dropPending(isWetPitCall);
    const inPit = finite(player.pit?.stage) > 0;
    if (this.wasInPit && !inPit) this.pitQuietUntil = time + PIT_QUIET;
    this.wasInPit = inPit;
    if (finite(state.rain) >= DRY_ADVICE.rearmRain || finite(state.wetness) >= DRY_ADVICE.rearmWetness) this.dryCalled = false;
    if (player.tire !== 'wet' || inPit || player.pit?.request || !trackIsDry(state)) this.dropPending(isDryTyreCall);
    if (inPit || time < this.pitQuietUntil) this.dropPending((l) => isWetPitCall(l) || isDryTyreCall(l));
    if (state.leaderId !== this.lastLeader) {
      if (this.lastLeader !== null) this.event({ type: 'leadchange' }, state, time);
      this.lastLeader = state.leaderId;
    }
    const off = player.v > 12 && ['grass', 'gravel'].includes(player.surface);
    if (off && !this.wasOff) this.event({ type: 'offtrack' }, state, time);
    this.wasOff = off;
    this.lastGaps = state.gaps;
    // More urgent service/weather messages win. These are offered every frame;
    // acceptance + cues retain the highest-priority eligible message.
    for (const line of engineerCues({ ...state, solo: false, reportGaps: false })) this.accept(line, time);
    if ((this.pending.engineer?.priority ?? 0) <= 45 && time >= this.nextGap && time >= this.gapDeadline && time >= this.next.engineer) {
      const side = this.gapSide, value = state.gaps?.[side];
      if (Number.isFinite(value)) this.accept(gapLines({ [side]: value })[0], time);
    }
  }

  tick(time, busy = {}) {
    if (this.wetSuppressed || this.wetCalls >= MAX_WET_CALLS) this.dropPending(isWetPitCall);
    // One line per slot across both voices: highest priority wins (announcer on ties).
    const open = ['announcer', 'engineer'].filter((c) => {
      const l = this.pending[c];
      if (!l || busy[c]) return false;
      if (l.priority >= CRITICAL_PRIORITY) return true; // critical lines ignore the reserves
      return time >= this.next[c] && time >= this.nextAny;
    });
    if (!open.length) return [];
    const channel = open.reduce((a, b) => (this.pending[b].priority > this.pending[a].priority ? b : a));
    const line = this.pending[channel];
    this.pending[channel] = null;
    this.lastPlayed[channel] = time;
    if (isWetPitCall(line)) {
      this.wetCalls += 1;
      this.wetEvent = true;
      this.history.wetCall = time + COOLDOWN.wetWeather;
    }
    if (isDryTyreCall(line)) {
      this.dryCalled = true;
      this.history.dryCall = time + DRY_ADVICE.cooldown;
    }
    if (line.id.startsWith('radio_gap_')) {
      this.history.gap = time + 64; // no spam even if telemetry is sampled dozens of times/sec
      const playedSide = line.id.endsWith('ahead') ? 'ahead' : 'behind';
      this.gapSide = playedSide === 'ahead' ? 'behind' : 'ahead';
      this.gapDeadline = time + 7; this.nextGap = time + 64;
    } else {
      const gates = { announcer_lead_change: 32, announcer_off_track: 40,
        radio_box_box: 50, radio_tyre_warning: 60, radio_tyre_critical: 50,
        radio_wet_weather: COOLDOWN.wetWeather,
        radio_position: 24, radio_push: 90, radio_pit_confirmed: 25 };
      let gate = line.id;
      if (line.id.startsWith('announcer_player_')) gate = 'overtake';
      this.history[gate] = time + (gates[line.id] || (gate === 'overtake' ? 10 : 2));
    }
    // The real audio callback replaces these conservative reserves.
    this.next[channel] = time + (channel === 'announcer' ? 6 : 7);
    this.nextAny = time + MIN_GAP;
    return [line];
  }

  release(channel, audioEndTime) {
    this.next[channel] = audioEndTime + 0.8;
    this.nextAny = Math.max(this.nextAny, audioEndTime + AFTER_CLIP_GAP);
  }
  stop() { this.pending.announcer = this.pending.engineer = null; }
}
