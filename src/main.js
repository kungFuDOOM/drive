import { overheadRig } from './overheadCam.js';
import { chaseStep, overheadFollow, springField } from './chaseCam.js';
import { hapticPulse } from './feel.js';
import { carPose } from './pose.js';
import * as THREE from 'three';
import { Track } from './track.js';
import { trackDef, findTrack, TRACKS, DEFAULT_TRACK, loadQuickplayTracks, quickplayGroups } from './tracks/index.js';
import { Race } from './race.js';
import { makeCar, bodyGeometry, setWheelLod, setBodyLod, setWheelShadow, animateCar, disposeCar, writeWheels, setCarEnv, setCarWet, setCarHigh } from './cars.js';
import { CarFx } from './carFx.js';
import { createLineGuide } from './lineGuideMesh.js';
import { buildBrakeBoards } from './brakeBoards.js';
import { lineGuideEnabled } from './racingLine.js';
import { createTheme } from './themes/index.js';
import { Input, PAD } from './input.js';
import { Audio, musicForState } from './audio.js';
import { PostFx, buildEnv } from './postfx.js';
import { GFX_LEVELS, GFX_PRESETS, normalizeGfx, pixelRatioFor } from './gfx.js';
import { createGfxStore, presetSettings, DETAIL_LEVEL, WEATHER_FX_SCALE, DRAW_DIST_SCALE } from './gfxSettings.js';
import { createGfxMenu } from './gfxMenu.js';
import { FrameStats, ShadowCadence } from './perfStats.js';
import { snapshot, lerpCar, planSteps, STEP } from './interp.js';
import { QualityGovernor } from './quality.js';
import { clamp, wrapAngle, CLASSES } from './physics.js';
import { DIFFICULTY, loadSave, persist, isUnlocked, lockMessage, goalFor, evaluateGoal, recordLap, recordRace, timerSeed, getBest, getTrackBest, recordTrackLap, unlockClass } from './progress.js';
import { esc } from './html.js';
import { loadGhost as readGhost, saveGhost as writeGhost, withLivery, ghostTeam } from './ghostStore.js';
import { liveBoardHtml, resultsTableRows, championMessage } from './liveBoard.js';
import { towerRows, towerHtml } from './timingTower.js';
import { formatTime, formatDelta, currentLapTime, liveSector, sampleGhost } from './timing.js';
import {
  loadCareer, saveCareer, loadGarage, saveGarage, GARAGE_KEY, newCareer, newSeason, nextRound, backdropTrackId, standings, careerGrid,
  applyRaceResult, buyUpgrade, nextUpgradeCost, UPGRADE_KEYS, UPGRADE_MAX, UPGRADE_LABEL, UPGRADE_BLURB,
  careerClass, speedwayPtsNeeded, speedwayOfferEligible, speedwayMissMessage, SPEEDWAY_OFFER_POINTS, SPEEDWAY_RECRUITER,
  acceptSpeedwayOffer, declineSpeedwayOffer,
} from './career.js';
import { createEditor, editEditor, editorTeam, hexStr, SWATCHES, PATTERNS, sanitizeName, nameIssue, packLivery, teamLivery, mergeLivery,
  FINISHES, HELMETS, PLATES, DECALS, DECAL_SLOTS, KIT_PARTS, FINISH_IDS, HELMET_IDS, PLATE_IDS, parseDecals, formatDecals, parseKit, formatKit } from './livery.js';
import { createAccount, playerRedirect, signInPending } from './account/account.js';
import { createProfileUi } from './account/profileUi.js';
import './account/profile.css';
import { NAME_BLOCKED_MSG } from './profanity.js';
import { circuitCard, drawThumb, formatLength } from './menuArt.js';
import { focusMove, menuPadState, risingEdges } from './menuNav.js';
import './front.css';
import './daily/daily.css';
import { createDailyUi } from './daily/ui.js';
import { mountCoinCa } from './coinCa.js';
import { mountHomeTicker } from './homeTicker.js';
import { dailyMap, isPlayable, loadDayTrack } from './daily/schedule.js';
import { dailyTracks } from './tracks/daily/index.js';
import { createOfficialRuns, getOfficial, lapCounts } from './daily/official.js';
import { DAILY_RULES, applyTwist } from './daily/rules.js';
import { loadDailySave, persistDailySave, switchOfficial, clearDailyData, applyLaunchReset, dailyTimerSeed, recordDailyLap, dailyGhostId, pruneDailyGhosts } from './daily/progress.js';
import { lapRows, officialView, runSummary, twistLabel } from './daily/view.js';
import { createDailyApi } from './daily/api.js';
import { loadPlayer } from './daily/identity.js';
import { createSubmitter } from './daily/submit.js';
import { dayId } from './daily/date.js';
import { BOARD_LIMIT, submitLine } from './daily/boardView.js';
import { parseAdminHash } from './daily/adminHash.js';
import { adminApi, parseAdminLaunch } from './daily/adminSession.js';
import { TEST_KIND, savesProgress, testRaceOptions, TEST_NOTICE } from './testMode.js';
import { createReplayUi } from './daily/replayUi.js';
import { BroadcastDirector, broadcastSettings, updateBroadcastSettings, cutsceneDuration, isWetPitCall } from './broadcast.js';
import { eventCues } from './broadcast.js';
import { VoiceQueue } from './voiceQueue.js';
import { BroadcastAudio } from './broadcastAudio.js';
import { Cutscene, cutsceneFrame, cutsceneSubtitle } from './cutscene.js';

const $ = (id) => document.getElementById(id);
const canvas = $('view');
const isTouch = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window;
if (isTouch) document.body.classList.add('touch');

// ---------- renderer: full device resolution, filmic tone mapping, post-processing pipeline (see postfx.js / gfx.js) ----------
// null without WebGL: the menus and boards still work, nothing is drawn in 3D and no session can start.
const renderer = (() => { try { return new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); } catch { return null; } })();
if (renderer) {
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; // applied by the composer's OutputPass
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap; // PCFShadowMap + Vogel disk shadow.radius gives soft penumbras
  renderer.shadowMap.autoUpdate = false; // re-rendered every frame (car shadows must track the interpolated cars on 120 Hz screens)
} else {
  document.body.classList.add('nogl');
  $('noGl').classList.remove('hidden');
}
/** Flash the notice again when something that needs 3D is pressed. */
function flashNoGl() { showTestBanner(''); const el = $('noGl');el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.5, 3200);
const post = renderer && new PostFx(renderer, scene, camera);
scene.environment = post?.env('room') ?? null;

// graphics settings store (persisted in drive-gfx-v1 with one-time fallback from save.settings.gfx)
const store = (() => { try { localStorage.setItem('_t', '1'); localStorage.removeItem('_t'); return localStorage; } catch { return null; } })();
const gfxEnv = { touch: isTouch, width: innerWidth, height: innerHeight };
const gfxStore = createGfxStore(store, gfxEnv);
let gfxSettings = gfxStore.get();
let gfx = gfxSettings.preset;
let drawScale = DRAW_DIST_SCALE[gfxSettings.drawDist] ?? 1;
let rainFxScale = WEATHER_FX_SCALE[gfxSettings.weatherFx] ?? 1;
let urlAutoLock = false;
const fpsBadge = $('fpsBadge');
let fpsBadgeTimer = 0, lastFpsShown = -1;
post?.setConfig(gfxSettings);
// adaptive quality state (detail level may only step below the user's chosen detail ceiling when autoQuality is on)
const initDetail = DETAIL_LEVEL[gfxSettings.detail] ?? 2;
const perf = { level: initDetail, auto: !navigator.webdriver && !!gfxSettings.autoQuality, fps: 60, gov: new QualityGovernor({ level: initDetail, max: initDetail }) };
const shadowCad = new ShadowCadence();
let VW = innerWidth, VH = innerHeight, DPR = 1;
function resize() {
  VW = innerWidth; VH = innerHeight;
  DPR = pixelRatioFor(window.devicePixelRatio || 1, gfxSettings.dprCap);
  renderer?.setPixelRatio(DPR);
  renderer?.setSize(VW, VH, false);
  post?.setSize(VW, VH, DPR);
  camera.aspect = VW / VH; camera.updateProjectionMatrix();
}
/** Vertical FOV that keeps at least `hfovMin` degrees of horizontal view (portrait phones). */
function fovFor(base, hfovMin, cap) {
  const a = Math.max(camera.aspect, 0.2);
  const v = 2 * Math.atan(Math.tan(hfovMin * Math.PI / 360) / a) * 180 / Math.PI;
  return clamp(Math.max(base, v), base, cap);
}
function onResize() { resize(); layoutCarousel(); }
addEventListener('resize', onResize); onResize();

// ---------- game objects ----------
const input = new Input();
const audio = new Audio();
const voice = new BroadcastAudio(audio);
let director = new BroadcastDirector(), intro = null, voiceTime = 0, captionUntil = 0, captionChannel = null;
const currentBroadcastOpts = () => ({ ...broadcastSettings(opts) });
const voiceQueue = new VoiceQueue();
voice.onCancel = (channel) => director.release(channel, voiceTime);
const save = loadSave(store);
let garage = loadGarage(store);
let career = loadCareer(store);
if (career) garage = { driver: { ...career.driver }, team: career.team };
const opts = { ...broadcastSettings(), mode: 'race', difficulty: 'normal', cls: 'gp', laps: 3, weather: 'auto', track: DEFAULT_TRACK, vibration: false, ...(save.settings || {}) };
opts.vibration = !!opts.vibration; // Off unless explicitly saved on
if (opts.mode !== 'career') opts.mode = 'race'; // older saves may remember 'tt', which has no menu tab now
Object.assign(opts, broadcastSettings(opts));
voice.setSettings(opts);
const savedTrack = opts.track; // a daily-only map in the save is restored once its chunk has loaded
opts.track = trackDef(opts.track).id;
let track = new Track(trackDef(opts.track));
let theme = createTheme(track.themeId);
theme.build(scene, track);
const ghosts = {}; // `${trackId}:${cls}` -> ghost data (best lap recording)

let race = null, meshes = [], ghostMesh = null, ghost = null;
const CAM_MODES = ['chase', 'overhead', 'full'], CAM_LABEL = { chase: 'CHASE', overhead: 'TOP', full: 'MAP' };
let camMode = 'chase';
const camW = { chase: 1, overhead: 0, full: 0 }; // blend weights, eased toward the active mode
let snapCam = false; // next camera update converges fully (instant switches / screenshots)
let holdSim = false; // test hook: freeze the simulation (screenshots)
let state = 'menu', finishedShown = false, goal = null, goalBefore = null;
const dailySave = loadDailySave(store);
applyLaunchReset(store, dailySave); // Daily #1: forget this device's old daily records, once
let dailyRun = null; // the daily run being driven: { dayId, trackId, twist, lapStartedAt, counted: per completed lap, sent: the newest best lap's submitter entry, improved }
const dailyApi = createDailyApi(), dailyPlayer = loadPlayer(store);
const dailySubmitter = createSubmitter({ api: dailyApi, player: dailyPlayer, onAnswer: (e) => officialRuns.answered(e), livery: () => carLivery() });
const officialRuns = createOfficialRuns({ save: dailySave, persist: () => persistDailySave(store, dailySave), api: dailyApi, submitter: dailySubmitter, playerId: () => dailyPlayer.id });
let testRun = null; // the admin test session being driven: { trackId, weather }
let rankAsk = 0; // which result screen is waiting for a leaderboard answer
let sessionKind = 'quick', careerApplied = false, editorReturn = 'menu', editorState = null;
let previewRenderer = null, previewScene = null, previewCam = null, previewCar = null;
const carFx = new CarFx(); carFx.addTo(scene); // pooled smoke / dust / skids / sparks / wet spray
let lineGuide = null, boards = null, guideShown = false;
const cam = { x: 0, y: 10, z: 0, yaw: 0, ly: 0 };
let fovKick = 0, kerbWas = false, popTimer = 0, bannerTimer = 0, lastLights = -1, fxSpeed = 0, fxBoost = 0, fxTurnVel = 0;
let hitJolt = 0, hitSide = 1, kerbRumble = 0;
const _fxOpts = { wetness: 0, rain: 0, night: false };
const _sunProj = new THREE.Vector3(), _camFwd = new THREE.Vector3(), _fxSkyCol = new THREE.Color();
let wxRain = -1, wxWet = -1, litN = -1, litGo = null, mmTimer = 0, shake = 0, lastSect = -1, sectTimer = 0, msgTimer = 0, splitTimer = 0, hudTimer = 0, resultsTimer = null;
const secBox = [...document.querySelectorAll('#secs span')];

function clearCars() {
  for (const m of meshes) { scene.remove(m.group); disposeCar(m); } meshes = [];
  if (ghostMesh) { scene.remove(ghostMesh.group); disposeCar(ghostMesh); ghostMesh = null; }
  carFx.clear();
}
/** the colour guide: Easy / Normal(Medium) default on, Hard never (even if saved on). Only the menu / pause toggle changes it. */
const guideOn = () => lineGuideEnabled(opts.difficulty, opts.lineGuide);
function applyGuide() {
  const on = guideOn() && !!lineGuide;
  lineGuide?.setEnabled(on && !!race);
  for (const id of ['optLine']) { const el = $(id); if (el) seg(id).forEach((b) => b.classList.toggle('sel', (b.dataset.v === 'on') === guideOn())); }
  const hard = opts.difficulty === 'hard';
  for (const id of ['rowLine', 'pLine']) $(id)?.classList.toggle('na', hard);
  if ($('pLine')) $('pLine').textContent = hard ? 'LINE: NONE (HARD)' : 'LINE: ' + (guideOn() ? 'ON' : 'OFF');
  $('optLine') && seg('optLine').forEach((b) => (b.disabled = hard));
}
function setLineGuide(on) {
  if (opts.difficulty === 'hard') { applyGuide(); return false; }
  opts.lineGuide = !!on;
  persistSettings();
  applyGuide(); return guideOn();
}
function persistSettings() {
  if (!store) return;
  save.settings = {
    ...(save.settings || {}),
    mode: opts.mode, difficulty: opts.difficulty, cls: opts.cls, laps: opts.laps,
    weather: opts.weather, track: opts.track, lineGuide: opts.lineGuide, vibration: !!opts.vibration, gfx: opts.gfx, ...broadcastSettings(opts),
  };
  persist(store, save);
}
function identity() {
  if (career) return { driver: career.driver, team: career.team };
  return garage;
}
function currentTeam() {
  const idn = identity(), liv = idn.team.livery || {};
  return editorTeam(createEditor({
    driver: idn.driver.name, name: idn.team.name, tag: idn.team.tag,
    ...liv, number: idn.driver.number,
  }));
}
/** The livery on the player's car right now, as it is stored with a daily lap and the profile. */
function carLivery() {
  return teamLivery(currentTeam());
}
const SCREEN_IDS = ['menu', 'results', 'pause', 'daily', 'leaderboard', 'career', 'standings', 'upgrades', 'editor', 'recruit', 'replay', 'profile'];
function hideScreens() {
  for (const id of SCREEN_IDS) $(id)?.classList.add('hidden');
  replayUi?.close();
  closeHelp();
  closeGfxMenu(false);
}
function disposeDecor() {
  if (lineGuide) { scene.remove(lineGuide.mesh); lineGuide.mesh.geometry.dispose(); lineGuide.mesh.material.dispose(); lineGuide = null; }
  if (boards) { scene.remove(boards.mesh); boards.mesh.geometry.dispose(); boards.mesh.material.dispose(); boards = null; }
}
/**
 * Swap the circuit and its theme. Rebuilds scenery; driving code is untouched.
 * `remember` writes the quick-race picker. The career hub passes false so the backdrop
 * can show the next round without changing the track the menu would load.
 */
function setTrack(id, remember = true) {
  const def = trackDef(id);
  if (track && track.id === def.id && theme && theme.name === def.theme) {
    if (remember) opts.track = def.id;
    return track;
  }
  clearCars();
  disposeDecor();
  const level = perf.level;
  theme?.dispose();
  track = new Track(def);
  theme = createTheme(def.theme);
  theme.build(scene, track);
  applyThemeGfx(level);
  rebuildMinimap();
  rebuildTrackBox();
  if (remember) opts.track = def.id;
  return track;
}
/** Career hub and standings show the next round's circuit, not whichever track was loaded last. */
function focusCareerCircuit() {
  if (!career) return;
  const id = backdropTrackId(career);
  if (id) setTrack(id, false);
}
function buildGhostMesh() {
  if (ghostMesh) { scene.remove(ghostMesh.group); disposeCar(ghostMesh); }
  ghostMesh = makeCar(opts.cls, ghostTeam(ghost, race.player.team), false, true, race.player.teamIndex);
  ghostMesh.group.visible = false; scene.add(ghostMesh.group);
}
function startRace(o = {}) {
  if (!renderer) { flashNoGl(); return null; }
  voice.stopAll(); director.stop(); voiceQueue.clear();
  cancelIntro();
  const { grid, playerTeam, driver, keepCareer, restore, rng, daily, test, ...rest } = o;
  sessionKind = test ? TEST_KIND : daily ? 'daily' : keepCareer ? 'career' : 'quick';
  testRun = test || null;
  showTestBanner(test ? TEST_NOTICE : '');
  dailyRun = daily ? { ...daily, lapStartedAt: null, counted: [], sent: null, improved: false } : null; // each lap's start time decides whether it counts
  Object.assign(opts, rest);
  if (opts.mode !== 'race' && opts.mode !== 'tt') opts.mode = 'race';
  if (!isUnlocked(save, opts.cls)) opts.cls = 'gp';
  if (!track || track.id !== trackDef(opts.track).id) setTrack(opts.track);
  clearTimeout(resultsTimer);
  clearCars();
  race = new Race(track, {
    mode: opts.mode, difficulty: opts.difficulty, cls: opts.cls, laps: opts.laps, weather: opts.weather,
    best: test ? {} : daily ? dailyTimerSeed(dailySave, daily.dayId) : timerSeed(save, opts.cls), rng, grid, playerTeam: playerTeam || currentTeam(), driver: driver || null,
  });
  if (daily) applyTwist(race, daily.twist);
  if (test) applyTwist(race, test.weather);
  race.cars.forEach((c) => {
    const m = makeCar(c.cls.id, c.team, c.isPlayer, false, c.teamIndex);
    m.st = {}; m.setTire(c.tire);
    scene.add(m.group); meshes.push(m); c.mesh = m;
  });
  disposeDecor();
  lineGuide = createLineGuide(track, race.cls); scene.add(lineGuide.mesh);
  if (!boards || boards.cls !== race.cls.id) { if (boards) scene.remove(boards.mesh); boards = buildBrakeBoards(track, race.cls); boards.cls = race.cls.id; scene.add(boards.mesh); }
  applyGuide();
  theme.setCars(meshes);
  ghost = race.solo && !daily && !test ? readGhost(store, ghosts, ghostTrackId(), opts.cls) : null; // daily races show no ghost car
  if (ghost) buildGhostMesh();
  goal = sessionKind === 'career' ? { kind: 'pos', target: 10, text: track.name } : daily || test ? null : goalFor(opts, save);
  state = 'racing'; finishedShown = false; careerApplied = false; lastSect = -1; lastLights = -1; fovKick = 0; fxSpeed = 0; popTimer = 0;
  for (const id of ['banner', 'flag']) $(id).classList.remove('on'); $('posPop').classList.remove('on');
  hideScreens();
  $('hud').classList.remove('hidden');
  $('goal') && ($('goal').textContent = sessionKind === 'career' ? `ROUND ${career.round + 1}/${career.calendar.length}  ${track.name.toUpperCase()}` : daily ? dailyGoalText() : test ? TEST_NOTICE : 'GOAL: ' + goal.text);
  $('bAuto').classList.toggle('hidden', !!daily); // daily times are driven by hand
  $('board').classList.toggle('hidden', race.solo);
  $('bEnd')?.classList.toggle('hidden', !race.solo);
  $('pos').classList.toggle('tt', race.solo);
  resetSectors();
  if (new URLSearchParams(location.search).get('rain') === '1') race.setRain(true);
  theme.setWeather({ rain: race.rain, wetness: race.wetness }); setCarEnv(scene.environment); setCarWet(race.wetness); theme.setStartLights(0, false);
  director = new BroadcastDirector({ solo: race.solo });
  voiceTime = 0; captionUntil = 0; captionChannel = null;
  hideVoiceCaption();
  const p = race.player; cam.init = false; cam.yaw = p.theta; cam.x = p.x; cam.z = p.z; cam.y = p.y + 6; cam.ly = p.y;
  Object.assign(ov, { x: p.x, y: p.y, z: p.z, yaw: p.theta, xV: 0, yV: 0, zV: 0, lastX: undefined }); shadowCad.force();
  resnap(); acc = 0;
  paintHudNow();
  audio.init(); audio.newRace(); syncMusic();
  setAutopilot(false); setMsg(race.solo ? 'GET READY' : 'GET READY', 3);
  if (cutsceneDuration(opts.mode, opts) > 0) beginIntro();
  voice.setSettings(opts);
  applyBroadcastControls();
  if (restore) { Object.assign(opts, restore); applyGuide(); }
  persistSettings();
  return race;
}
function setMsg(t, secs = 2.5) { $('msg').textContent = t; msgTimer = secs; }
function setAutopilot(on) { if (!race || (on && sessionKind === 'daily')) return; race.autopilot = on; $('bAuto').classList.toggle('on', on); }
/** cycle chase -> overhead -> full-track; `instant` snaps (screenshots) instead of the smooth dramatic zoom */
function setCamera(mode, instant = false) {
  if (typeof mode === 'string' && mode === 'top') mode = 'overhead';
  if (!CAM_MODES.includes(mode)) return camMode;
  camMode = mode;
  if (instant) { for (const k of CAM_MODES) camW[k] = k === mode ? 1 : 0; snapCam = true; }
  const b = $('bCam'); b.classList.toggle('on', mode !== 'chase'); b.textContent = CAM_LABEL[mode];
  return camMode;
}
function toggleCamera() { return setCamera(CAM_MODES[(CAM_MODES.indexOf(camMode) + 1) % CAM_MODES.length]); }
function setMute(m) { audio.setMuted(m); $('bMute').classList.toggle('on', m); $('bMute').textContent = m ? 'MUTE' : 'SND'; applyBroadcastControls(); }
function applyBroadcastControls() {
  if (!$('optCutscene')) return;
  $('optCutscene').textContent = opts.cutscenes ? 'INTRO ON' : 'INTRO OFF';
  $('optCutscene').classList.toggle('sel', opts.cutscenes); $('optCutscene').setAttribute('aria-pressed', String(opts.cutscenes));
  const off = opts.voiceMuted || opts.voiceVolume === 0;
  $('optVoiceMute').textContent = opts.voiceMuted ? 'VOICE OFF' : 'VOICE ON';
  $('optVoiceMute').classList.toggle('sel', !opts.voiceMuted); $('optVoiceMute').setAttribute('aria-pressed', String(!opts.voiceMuted));
  $('voiceLevel').value = String(Math.round(opts.voiceVolume * 100));
  $('voiceLevel').setAttribute('aria-valuetext', Math.round(opts.voiceVolume * 100) + ' percent');
  $('voiceLevelValue').textContent = off ? 'MUTED' : Math.round(opts.voiceVolume * 100) + '%';
  voice.setSettings(opts);
  for (const id of ['optRaceMusic', 'pRaceMusic']) {
    $(id).textContent = audio.raceMusic ? 'RACE MUSIC ON' : 'RACE MUSIC OFF';
    $(id).setAttribute('aria-pressed', String(audio.raceMusic));
  }
  $('optRaceMusic').classList.toggle('sel', audio.raceMusic);
}
function toggleRaceMusic() { audio.setRaceMusic(!audio.raceMusic); syncMusic(); applyBroadcastControls(); }
for (const id of ['optRaceMusic', 'pRaceMusic']) $(id).addEventListener('click', toggleRaceMusic);
function applyVibration() {
  const on = !!opts.vibration;
  if ($('optVibe')) seg('optVibe').forEach((b) => b.classList.toggle('sel', (b.dataset.v === 'on') === on));
}
function setVibration(on) {
  opts.vibration = !!on;
  persistSettings();
  applyVibration();
  return opts.vibration;
}
function setBroadcastOption(patch) { Object.assign(opts, updateBroadcastSettings(opts, patch)); persistSettings(); applyBroadcastControls(); }
$('optCutscene').addEventListener('click', () => setBroadcastOption({ cutscenes: !opts.cutscenes }));
$('optVoiceMute').addEventListener('click', () => setBroadcastOption({ voiceMuted: !opts.voiceMuted }));
$('voiceLevel').addEventListener('input', (e) => { audio.init(); voice.unlock().catch(() => false); setBroadcastOption({ voiceVolume: +e.target.value / 100 }); });
setMute(audio.muted);
function resetSectors() { secBox.forEach((b, i) => { b.className = ''; b.textContent = 'S' + (i + 1); }); $('split').textContent = ''; }

/** `view`: 'setup' returns to the race setup; anything else (including a click event) shows the home view. */
function showMenu(view) {
  cancelIntro(true);
  voice.stopAll(); director.stop(); voiceQueue.clear();
  hideVoiceCaption();
  document.body.classList.remove('pit-box');
  clearTimeout(resultsTimer);
  state = 'menu';
  showTestBanner('');
  if (parseAdminHash(location.hash, dailyUi.today())) history.replaceState(null, '', location.pathname + location.search);
  hideScreens();
  $('hud').classList.add('hidden');
  $('menu').classList.remove('hidden');
  $('menu').dataset.view = view === 'setup' ? 'setup' : 'home';
  $('again-btn')?.classList.remove('hidden');
  if ($('menu-btn')) $('menu-btn').textContent = 'MENU';
  dailyUi.render();
  if (opts.track !== track.id) setTrack(opts.track);
  theme.setWeather({ rain: 0, wetness: 0 }); setCarEnv(scene.environment); setCarWet(0); // menus start dry unless a race is set to rain
  refreshMenu();
  focusPrimary();
  syncMusic();
  if ($('menu').dataset.view === 'home') dailyUi.refreshBoard();
}
/** From the home view's mode cards. */
function openSetup(mode) {
  opts.mode = mode;
  persistSettings();
  $('menu').dataset.view = 'setup';
  refreshMenu();
  focusPrimary();
}
for (const b of document.querySelectorAll('[data-open]')) b.addEventListener('click', () => openSetup(b.dataset.open));
$('setupBack').addEventListener('click', () => showMenu());

// ---------- daily ----------
const ghostTrackId = () => (dailyRun ? dailyGhostId(dailyRun.dayId) : track.id);
mountCoinCa({ el: $('coinCa'), addr: $('coinCaAddr'), short: $('coinCaShort'), copy: $('coinCaCopy') });
mountHomeTicker($('homeTicker'));
const dailyUi = createDailyUi({
  $, getSave: () => dailySave, onPlay: (id) => startDaily(id),
  onDayChange: () => { if (state === 'daily') showDaily(); else if (state === 'leaderboard') showLeaderboard(); else if (state === 'menu') dailyUi.refreshBoard(); },
  api: dailyApi, player: dailyPlayer, officialRuns,
});
function showDaily() { showDailyScreen('daily'); }
/** Today's full leaderboard, open to everyone from the main menu. */
function showLeaderboard() { showDailyScreen('leaderboard'); }
function showDailyScreen(id) {
  cancelIntro(true);
  voice.stopAll(); director.stop(); voiceQueue.clear();
  hideVoiceCaption();
  clearTimeout(resultsTimer);
  dailyUi.render();
  clearCars(); lineGuide?.setEnabled(false);
  showDailyBackdrop();
  showOnly(id);
  focusPrimary();
  dailyUi.refreshBoard();
}
/** Today's circuit behind the Daily screen (the menu's own track choice is kept). */
function showDailyBackdrop() {
  const day = dailyUi.today(), { trackId } = dailyMap(day);
  if (!findTrack(trackId)) { loadDayTrack(day, day).then((ok) => { if (ok && (state === 'daily' || state === 'leaderboard') && findTrack(trackId)) showDailyBackdrop(); }); return; }
  setTrack(trackId, false);
  const dRain = dailyMap(day).twist === 'rain' ? 1 : 0;
  theme.setWeather({ rain: dRain, wetness: dRain }); setCarEnv(scene.environment); setCarWet(dRain);
}
function dailyGoalText() {
  const counts = lapCounts(dailyRun.dayId, dailyRun.lapStartedAt ?? Date.now());
  return `${counts ? 'BEST LAP COUNTS' : 'UNOFFICIAL'}  ·  ${twistLabel(dailyRun)}`;
}
/** The result screen's leaderboard: the line on how the lap just sent did (or where you stand), then the board. */
async function showDailyRank(run) {
  const ask = ++rankAsk, el = $('resRank');
  const past = !!run && !run.sent && run.dayId !== dailyUi.today();
  el.classList.toggle('hidden', !run || past);
  $('resBoard').classList.toggle('hidden', !run);
  $('results').classList.toggle('daily', !!run);
  if (!run) return;
  const show = (text) => { if (ask === rankAsk) el.textContent = text; };
  const standing = () => officialView(dailySave, run.dayId).line.toUpperCase();
  dailyUi.drawResultBoard(run.dayId, null);
  if (run.sent) {
    show(submitLine(run.sent));
    await dailySubmitter.finish(run.sent); // retries a failed send, once
    show(submitLine(run.sent));
  } else {
    show('CHECKING THE LEADERBOARD…');
    await dailySubmitter.settled(); // a best lap still on its way should be on the board
  }
  const result = await dailyApi.leaderboard(run.dayId, dailyPlayer.id, BOARD_LIMIT);
  officialRuns.board(run.dayId, result);
  if (ask !== rankAsk) return;
  dailyUi.drawResultBoard(run.dayId, result);
  if (run.sent?.official) return;
  // not confirmed by the send itself: the board is the truth
  const me = result.ok ? result.data.me : null;
  if (!run.sent) show(me ? `YOUR ${officialView(dailySave, run.dayId, me).line.toUpperCase()}` : result.ok ? standing() : 'LEADERBOARD UNAVAILABLE');
  else if (me?.time_ms === run.sent.run.timeMs) show(`LEADERBOARD: YOU ARE #${me.rank}`);
  if (state === 'results') drawDailyResult(); // the server may have disagreed about the day's best
}
/** Title, times, verdict and lap labels of a daily result. */
function drawDailyResult() {
  const laps = race.player.lapTimes;
  const daily = runSummary(dailySave, dailyRun, laps, dailyUi.today());
  $('resTitle').textContent = daily.title;
  $('resSum').innerHTML = `<span>${esc(daily.bestLabel)}</span><span class="big">${daily.best}</span>`;
  $('resGoal').textContent = daily.verdict; $('resGoal').className = daily.kind === 'official' ? 'ok' : 'no';
  $('resMsg').innerHTML = [`${esc(track.name.toUpperCase())}  ·  ${twistLabel(dailyRun)}  ·  ${dailyRun.dayId}`, esc(daily.extra), daily.streakLine].filter(Boolean).join('<br>');
  $('restable').innerHTML = laps.length
    ? lapRows(dailySave, dailyRun, laps).map((r) => `<tr class="${r.best ? 'me' : ''}"><td>LAP ${r.lap}</td><td>${r.time}</td><td>${r.label}</td></tr>`).join('')
    : '<tr><td>No completed laps</td></tr>';
  $('again-btn').textContent = 'RETRY';
}
/** Race the map of `id` (today or a recent day) through the normal time-trial flow. */
function startDaily(id) {
  const todayId = dailyUi.today();
  if (!isPlayable(id, todayId)) { showDaily(); return null; }
  const map = dailyMap(id);
  if (!findTrack(map.trackId)) { // a daily-only map still downloading: never race a stand-in circuit
    const from = state;
    loadDayTrack(id, todayId).then((ok) => {
      if (state !== from) return;
      if (ok && findTrack(map.trackId)) startDaily(id);
      else { $('dailyStatusNote').textContent = 'Could not load this map. Check your connection and try again.'; }
    });
    return null;
  }
  pruneDailyGhosts(store, todayId);
  const restore = { mode: opts.mode, cls: opts.cls, laps: opts.laps, track: opts.track, difficulty: opts.difficulty, weather: opts.weather };
  return startRace({ ...DAILY_RULES, track: map.trackId, weather: map.twist, daily: map, restore });
}
/** RETRY / RESTART: a daily run repeats the same day, even if the reset has passed since it began. */
function restartSession() {
  if (sessionKind === TEST_KIND && testRun) return startTest(testRun);
  if (sessionKind === 'career') return startCareerRace(); // the round only advances when results are shown
  return sessionKind === 'daily' && dailyRun ? startDaily(dailyRun.dayId) : startRace();
}
$('dailyEntry').addEventListener('click', showDaily);
$('dailyBack').addEventListener('click', showMenu);
function closeLeaderboard() { showMenu(); setMenuFocus($('heroBoardBtn'), menuNavUsed); }
$('heroBoardBtn').addEventListener('click', showLeaderboard);
$('lbBack').addEventListener('click', closeLeaderboard);
$('lbRefresh').addEventListener('click', () => dailyUi.refreshBoard());
dailyUi.render();

// ---------- owner replay (#admin-replay): not linked from anywhere in the game ----------
function loadReplayMap(map) {
  setTrack(map.trackId, false);
  lineGuide?.setEnabled(false);
  const rRain = map.twist === 'rain' ? 1 : 0;
  theme.setWeather({ rain: rRain, wetness: rRain }); setCarEnv(scene.environment); setCarWet(rRain);
  theme.setStartLights(0, false);
  return track;
}
var replayUi = createReplayUi({ $, api: dailyApi, storage: store, scene, camera, loadMap: loadReplayMap, onExit: () => exitReplay() }); // var: hideScreens() reads it
let replayFromAdmin = false;
function exitReplay() { if (replayFromAdmin) location.assign('./admin.html'); else showMenu(); }
/** `from`: a signed-in row loader (links from admin.html); without it the replay asks for the owner key. */
function showReplay(id, from = null) {
  replayFromAdmin = !!from;
  if (!renderer) { flashNoGl(); return; } // the replay is all 3D
  cancelIntro(true);
  voice.stopAll(); director.stop(); voiceQueue.clear();
  hideVoiceCaption();
  clearTimeout(resultsTimer);
  const hash = location.hash;
  // an admin may replay the 23:45 window's next-day runs, so its own day counts as reachable
  loadDayTrack(id, from && id > dailyUi.today() ? id : dailyUi.today()).then((ok) => {
    if (location.hash !== hash) return;
    if (!ok || !findTrack(dailyMap(id).trackId)) { showMenu(); return; }
    clearCars(); lineGuide?.setEnabled(false);
    showOnly('replay');
    replayUi.open(id, from);
  });
}
// ---------- links from admin.html (?admintest= / ?adminreplay=): only for a signed-in admin ----------
function showTestBanner(text) { const el = $('testBanner'); el.textContent = text; el.classList.toggle('hidden', !text); }
/** A test session: any circuit, solo, nothing sent to a leaderboard and nothing saved. */
function startTest(test) {
  const restore = { mode: opts.mode, cls: opts.cls, laps: opts.laps, track: opts.track, difficulty: opts.difficulty, weather: opts.weather };
  return startRace({ ...testRaceOptions(test), restore });
}
async function followAdminLaunch() {
  const launch = parseAdminLaunch(location.search);
  if (!launch) return;
  showTestBanner('CHECKING ADMIN SIGN-IN…');
  const api = await adminApi(store);
  // the dev server may test tracks without signing in (it can already preview them with ?autostart=1)
  if (!api && !(import.meta.env.DEV && launch.kind === 'test')) { showTestBanner('ADMIN LINK: SIGN IN ON ADMIN.HTML, THEN OPEN IT AGAIN'); return; }
  if (launch.kind === 'replay') { showReplay(launch.dayId, () => api.adminDayPaths(launch.dayId, launch.runId)); return; }
  if (dailyTracks.has(launch.trackId)) await dailyTracks.load(launch.trackId);
  if (!findTrack(launch.trackId)) { showTestBanner(`COULD NOT LOAD TRACK “${launch.trackId.toUpperCase()}”`); return; }
  startTest(launch);
}

/** Open the replay if the address asks for it; leave it if the address no longer does. */
function followHash() {
  const hit = parseAdminHash(location.hash, dailyUi.today());
  if (hit) showReplay(hit.dayId);
  else if (state === 'replay') showMenu();
}
addEventListener('hashchange', followHash);

function beginIntro() {
  // The countdown is held until the eight-second (or short time-trial) reveal finishes.
  race.autopilot = false;
  intro = new Cutscene(opts.mode, opts);
  if (!intro.active) return;
  state = 'cinematic'; syncMusic();
  const round = sessionKind === 'career' && career ? nextRound(career) : null;
  $('introLocation').textContent = track.name.toUpperCase();
  $('introDetails').textContent = cutsceneSubtitle(theme, race, round);
  $('introShot').textContent = race.solo ? 'TIME TRIAL  ·  YOUR CAR' : `GRID ${race.cars.length}  ·  YOUR START P${race.player.pos}`;
  $('introEyebrow').textContent = race.solo ? 'DRIVEGP  ·  THE PERFECT LAP' : 'DRIVEGP  ·  RACE DAY';
  $('introTitleCard').hidden = false;
  $('broadcastIntro').classList.remove('hidden');
  document.body.classList.add('intro-active');
  refreshIntroCaptionPosition();
  const line = eventCues({ type: 'intro' }, { solo: race.solo, intro: true })[0];
  line.caption = `${track.name.toUpperCase()}  /  ${race.solo ? 'ONE CAR. ONE CLEAR TRACK.' : 'THE GRID IS READY.'}`;
  director.pending.announcer = line;
  updateBroadcast(0);
}

function cancelIntro(silent = false) {
  if (!intro) return;
  intro = null;
  $('broadcastIntro').classList.add('hidden');
  document.body.classList.remove('intro-active');
  document.body.classList.remove('intro-has-caption');
  if (!silent) hideVoiceCaption();
}

function finishIntro(skipped = false) {
  if (!intro) return;
  if (skipped) intro.skip();
  cancelIntro();
  if (!race) return;
  state = 'racing'; acc = 0; last = performance.now(); msgTimer = skipped ? 3 : 1.5;
  hideVoiceCaption();
  resnap(); snapCam = true; paintHudNow();
  syncMusic();
  if (!race.solo) setMsg(skipped ? 'GET READY' : 'LIGHTS NEXT', 2);
  // The same old Race countdown / random lights-out code runs from the beginning.
  if (new URLSearchParams(location.search).get('holdvideo') === '1') holdSim = true;
}

function skipIntro() {
  if (!intro || !intro.active) return false;
  voice.unlock().catch(() => false);
  voice.stopAll(); director.stop(); voiceQueue.clear();
  input.keys.clear(); input.takeActions();
  finishIntro(true); return true;
}

function showVoiceCue(line) {
  showVoiceCaption(line);
  voice.play(line, {
    onStart: (_cue, duration) => director.release(line.channel, voiceTime + duration),
  });
}

function showVoiceCaption(line, seconds = 4.8) {
  const el = $('voiceCaption');

  el.classList.remove('hidden'); el.dataset.channel = line.channel;
  el.dataset.muted = String(audio.muted || opts.voiceMuted || opts.voiceVolume === 0);
  el.querySelector('.voice-speaker').textContent = line.speaker || (line.channel === 'engineer' ? 'PIT WALL' : 'RACE CONTROL');
  const caption = line.id === 'radio_box_box' && input.pitKey ? `${line.caption}  ·  PRESS ${input.pitKey} TO PIT` : line.caption;
  el.querySelector('.voice-text').textContent = caption.toUpperCase();
  el.querySelector('.voice-sr').textContent = `${line.speaker || 'RACE CONTROL'}: ${caption}`;
  captionChannel = line.channel; captionUntil = voiceTime + seconds;
  refreshIntroCaptionPosition();
}

function hideVoiceCaption(channel) {
  if (channel && captionChannel !== channel) return;
  $('voiceCaption').classList.add('hidden'); $('voiceCaption').dataset.channel = '';
  captionChannel = null; captionUntil = 0;
  refreshIntroCaptionPosition();
}

function refreshIntroCaptionPosition() {
  const cap = $('voiceCaption');
  if (intro && !cap.classList.contains('hidden')) $('broadcastIntro').appendChild(cap);
  else if (cap.parentElement !== $('app')) $('app').appendChild(cap);
}

function updateBroadcast(dt) {
  voiceTime += dt;
  if (state === 'racing' && !race.solo && race.phase !== 'countdown') {
    const p = race.player;
    director.telemetry({
      phase: race.phase, player: p, rain: race.rain, wetness: race.wetness,
      rainTarget: race.rainTarget, rainIn: race.rainAt - race.time, ambientRain: theme.style?.ambientRain,
      gaps: race.phase === 'racing' ? race.gaps(p) : {}, leaderId: race.order[0]?.id,
      time: voiceTime,
    }, voiceTime);
  }
  const p = race?.player;
  if (p && (p.pit?.request || p.pit?.stage > 0 || p.tire === 'wet')) {
    director.dropPending(isWetPitCall);
    voiceQueue.drop(isWetPitCall);
  }
  // Single shared gate: while anything speaks or waits, the director holds new lines back (busy for both channels).
  const speaking = voice.isPlaying('announcer') || voice.isPlaying('engineer');
  const hold = speaking || voiceQueue.length > 0;
  for (const line of director.tick(voiceTime, hold ? { announcer: true, engineer: true } : {})) voiceQueue.enqueue(line, voiceTime);
  if (!speaking) { const line = voiceQueue.next(voiceTime); if (line) showVoiceCue(line); }
  if (captionChannel && voiceTime > captionUntil && !voice.isPlaying(captionChannel)) hideVoiceCaption();
}

// Audio unlock is permanently bound to real keyboard/pointer gestures, including iOS taps.
addEventListener('pointerdown', () => { audio.init(); voice.unlock().catch(() => false); }, { capture: true });
addEventListener('keydown', () => { audio.init(); voice.unlock().catch(() => false); }, { capture: true });
// Backgrounding (app switch, lock screen): silence everything at once and pause a live race. It stays paused on
// return. Window blur is deliberately not handled here.
function onPageHidden() { audio.setHidden(true); if (state === 'racing') setPaused(true); }
function onPageShown() { if (!document.hidden) audio.setHidden(false); }
document.addEventListener('visibilitychange', () => { if (document.hidden) onPageHidden(); else onPageShown(); });
addEventListener('pagehide', onPageHidden);
addEventListener('pageshow', onPageShown);
// iOS can leave the context 'interrupted' after returning until a gesture resumes it.
for (const type of ['touchstart', 'touchend', 'pointerdown', 'keydown']) addEventListener(type, onPageShown, { capture: true, passive: true });
// Capture before driving controls: no steering, pause, throttle or gamepad action leaks through a skip.
addEventListener('keydown', (e) => { if (state !== 'cinematic' || e.repeat) return; e.preventDefault(); e.stopImmediatePropagation(); skipIntro(); }, { capture: true });
document.addEventListener('pointerdown', (e) => { if (state !== 'cinematic') return; e.preventDefault(); e.stopImmediatePropagation(); skipIntro(); }, { capture: true });

function setPaused(on) {
  if (on && state === 'cinematic') skipIntro();
  if (!race || (state !== 'racing' && state !== 'paused')) return;
  if (!on) closeGfxMenu(false);
  if (on) { voice.stopAll(); voiceQueue.clear(); }
  state = on ? 'paused' : 'racing'; syncMusic();
  $('pause').classList.toggle('hidden', !on);
  $('finish-btn').classList.toggle('hidden', !race.solo);
  if (on) setMenuFocus($('resume-btn'), false);
}

// ---------- menu ----------
const seg = (id) => [...$(id).querySelectorAll('button')];
function paintChip(id, color, color2) {
  const el = $(id); if (!el) return;
  const a = hexStr(color);
  el.style.background = color2 == null ? a : `linear-gradient(135deg, ${a} 58%, ${hexStr(color2)} 58%)`;
}
let pickerTracks = TRACKS; // Quick Play list; grows to all 25 once the daily-only maps have loaded
function buildTrackCards() {
  const root = $('optTrack');
  root.innerHTML = pickerTracks.map((t) => {
    const card = circuitCard(t);
    return `<button type="button" class="tcard nav" data-v="${t.id}" data-tag="${card.tag.id}"><canvas class="thumb" width="168" height="112" aria-hidden="true"></canvas><span class="tmeta"><b>${esc(t.name.toUpperCase())}</b><span class="tag">${esc(card.tag.label)}</span><span class="len">${esc(formatLength(card.length))}</span><span class="tbest" data-best></span></span></button>`;
  }).join('');
  for (const btn of root.querySelectorAll('.tcard')) {
    const card = circuitCard(trackDef(btn.dataset.v));
    drawThumb(btn.querySelector('canvas'), card.samples, card.tag);
  }
  fillTrackSelect();
}
function fillTrackSelect() {
  const sel = $('trackSelect');
  if (!sel) return;
  const { main, daily } = quickplayGroups(pickerTracks);
  sel.replaceChildren();
  for (const [label, list] of [['Main', main], ['Daily', daily]]) {
    if (!list.length) continue;
    const group = document.createElement('optgroup');
    group.label = label;
    for (const t of list) {
      const opt = document.createElement('option');
      opt.value = t.id;
      opt.textContent = t.name.toUpperCase();
      group.append(opt);
    }
    sel.append(group);
  }
  syncTrackSelect();
}
function syncTrackSelect() {
  const sel = $('trackSelect');
  if (sel && sel.value !== opts.track && [...sel.options].some((o) => o.value === opts.track)) sel.value = opts.track;
}
buildTrackCards();
loadQuickplayTracks().then((all) => {
  if (all.length <= pickerTracks.length) return;
  pickerTracks = all;
  buildTrackCards();
  if (state === 'menu' && opts.track === DEFAULT_TRACK && savedTrack !== opts.track && findTrack(savedTrack)) setTrack(savedTrack);
  refreshMenu();
});
function layoutCarousel() {
  const root = $('optTrack');
  if (!root) return;
  const cards = [...root.querySelectorAll('.tcard')];
  if (!cards.length) return;
  const sel = Math.max(0, cards.findIndex((c) => c.dataset.v === opts.track));
  const reach = 0;
  const n = cards.length;
  cards.forEach((c, i) => {
    let d = i - sel;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    const visible = Math.abs(d) <= reach;
    c.classList.toggle('ghost', visible && d !== 0);
    c.classList.toggle('away', !visible);
    c.tabIndex = visible ? 0 : -1;
    c.style.setProperty('--d', String(d));
  });
}
function updateTrackBests() {
  for (const btn of $('optTrack').querySelectorAll('.tcard')) {
    const tb = getTrackBest(save, btn.dataset.v, opts.cls);
    const el = btn.querySelector('[data-best]');
    if (el) el.textContent = 'BEST ' + (tb ? formatTime(tb.bestLap) : '--:--.---');
  }
}
function refreshMenu() {
  const sync = (id, v) => seg(id).forEach((b) => b.classList.toggle('sel', b.dataset.v === String(v)));
  sync('optMode', opts.mode); sync('optDiff', opts.difficulty); sync('optClass', opts.cls); sync('optLaps', opts.laps); sync('optWeather', opts.weather); sync('optTrack', opts.track);
  seg('optMode').forEach((b) => b.setAttribute('aria-selected', b.classList.contains('sel') ? 'true' : 'false'));
  const careerMode = opts.mode === 'career';
  $('rowLaps').classList.toggle('hidden', careerMode);
  $('rowTrack').classList.toggle('hidden', careerMode);
  $('rowClass').classList.toggle('hidden', careerMode);
  const locked = !isUnlocked(save, 'speedway');
  $('clsSpeedway').classList.toggle('locked', locked);
  $('clsSpeedway').textContent = locked ? 'SPEEDWAY [LOCKED]' : 'SPEEDWAY';
  const team = currentTeam();
  paintChip('teamSwatch', team.c1, team.c2);
  $('teamLabel').textContent = team.name;
  if (careerMode) {
    const n = career ? nextRound(career) : null;
    const who = career ? `${career.driver.name} · ${career.team.name}` : 'Create a driver and a team';
    const nxt = n ? trackDef(n.id).name : career?.complete ? 'Season complete' : 'A season across every circuit';
    $('goalBox').innerHTML = `<b>CAREER</b> ${esc(who)}<br>${esc(nxt)}`;
    $('start-btn').textContent = career ? 'CAREER' : 'NEW CAREER';
  } else {
    const g = goalFor(opts, save), b = getBest(save, opts.cls);
    $('goalBox').innerHTML = `<b>GOAL</b> ${g.text}` + (b && isFinite(b.bestLap ?? NaN) ? `<br>Best lap (${opts.cls.toUpperCase()}): ${formatTime(b.bestLap)}` : '');
    $('start-btn').textContent = 'START';
  }
  $('menuMsg').textContent = !careerMode && locked ? lockMessage('speedway') : '';
  updateTrackBests();
  layoutCarousel();
  syncTrackSelect();
  applyGuide();
  applyBroadcastControls();
}
function stepTrack(delta) {
  if (opts.mode === 'career') return;
  const i = Math.max(0, pickerTracks.findIndex((t) => t.id === opts.track));
  opts.track = pickerTracks[(i + delta + pickerTracks.length) % pickerTracks.length].id;
  setTrack(opts.track);
  persistSettings();
  refreshMenu();
}
for (const [id, key] of [['optMode', 'mode'], ['optDiff', 'difficulty'], ['optClass', 'cls'], ['optLaps', 'laps'], ['optWeather', 'weather'], ['optTrack', 'track']]) {
  $(id).addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (key === 'cls' && !isUnlocked(save, b.dataset.v)) { $('menuMsg').textContent = lockMessage(b.dataset.v); return; }
    opts[key] = key === 'laps' ? +b.dataset.v : b.dataset.v;
    if (key === 'track') { setTrack(opts.track); persistSettings(); }
    refreshMenu();
  });
}
$('optLine').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && !b.disabled) setLineGuide(b.dataset.v === 'on'); });
$('optGfx')?.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) applyGfx(b.dataset.v); });
$('optVibe')?.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setVibration(b.dataset.v === 'on'); });
applyVibration();
if (normalizeGfx(gfxSettings.preset)) opts.gfx = gfxSettings.preset;
applySettings(gfxSettings, null, false);
gfxStore.subscribe((next, prev) => applySettings(next, prev, true));
$('pLine').addEventListener('click', () => setLineGuide(!guideOn()));
$('start-btn').addEventListener('click', () => { if (opts.mode === 'career') openCareer(); else startRace(); });
$('team-btn').addEventListener('click', () => showEditor('menu'));
$('trackPrev').addEventListener('click', () => stepTrack(-1));
$('trackNext').addEventListener('click', () => stepTrack(1));
$('trackSelect').addEventListener('change', () => {
  const id = $('trackSelect').value;
  if (opts.mode === 'career' || id === opts.track || !pickerTracks.some((t) => t.id === id)) return;
  opts.track = id;
  setTrack(id);
  persistSettings();
  refreshMenu();
});

// ---------- front-end focus (keyboard + gamepad). Driving input is untouched. ----------
const FRONT = new Set(['menu', 'daily', 'leaderboard', 'career', 'standings', 'recruit', 'profile']);
// Pause and results take the gamepad too (retry and finish without touching the screen). Value: the screen's element id.
const PAD_MODALS = { paused: 'pause', results: 'results' };
let menuNavUsed = false;
let gfxMenu = null;
function gfxMenuOpen() { return !!gfxMenu?.isOpen(); }
function closeGfxMenu(restoreFocus = false) { return !!gfxMenu?.close(restoreFocus); }
function openGfxMenu(opener = null) {
  closeHelp();
  gfxMenu?.open(opener);
}
function helpOpen() { return !$('controls')?.classList.contains('hidden'); }
function closeHelp() {
  const pop = $('controls');
  if (!pop || pop.classList.contains('hidden')) return;
  pop.classList.add('hidden');
  document.querySelectorAll('[data-help]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
}
function openHelp() {
  closeGfxMenu(false);
  $('controls').classList.remove('hidden');
  document.querySelectorAll('[data-help]').forEach((b) => b.setAttribute('aria-expanded', 'true'));
  setMenuFocus($('help-close'), true);
}
gfxMenu = createGfxMenu({
  modal: $('gfxModal'),
  store: gfxStore,
  onFocus: (el) => setMenuFocus(el, menuNavUsed),
  onClose: (ret) => {
    if (ret && !ret.closest?.('.hidden')) setMenuFocus(ret, menuNavUsed);
    else if (state === 'paused') setMenuFocus($('pGfx') || $('resume-btn'), menuNavUsed);
  },
});
function navList() {
  const root = gfxMenuOpen() ? $('gfxModal') : helpOpen() ? $('controls') : $(PAD_MODALS[state] || state);
  if (!root) return [];
  return [...root.querySelectorAll('.nav')].filter((el) => {
    if (el.disabled || el.tabIndex < 0) return false;
    if (el.closest('.hidden')) return false;
    const r = el.getBoundingClientRect();
    return r.width >= 1 && r.height >= 1;
  });
}
function setMenuFocus(el, ring) {
  document.querySelectorAll('.is-focus').forEach((n) => n.classList.remove('is-focus'));
  if (!el) return;
  if (ring) el.classList.add('is-focus');
  try { el.focus({ preventScroll: true }); } catch { /* already detached */ }
}
function focusPrimary() {
  if (!FRONT.has(state) || helpOpen() || gfxMenuOpen()) return;
  const items = navList();
  const el = ['dailyEntry', 'dailyRace', 'lbBack', 'carRace', 'standBack', 'profileCar', 'start-btn'].map((id) => $(id)).find((n) => n && items.includes(n)) || items[0];
  setMenuFocus(el, false);
}
function moveMenuFocus(dir) {
  if (state === 'leaderboard' && !helpOpen() && !gfxMenuOpen() && (dir === 'up' || dir === 'down')) $('lbScroll').scrollBy({ top: dir === 'up' ? -88 : 88 });
  const items = navList();
  if (!items.length) return;
  let idx = items.indexOf(document.activeElement);
  if (idx < 0) idx = items.findIndex((el) => el.classList.contains('is-focus'));
  if (idx < 0) idx = 0;
  const rects = items.map((el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height };
  });
  // LEADERBOARD lies on the hero card, where the spatial rule can step past it: down from the hero always lands on it
  const lb = items.indexOf($('heroBoardBtn'));
  const next = dir === 'down' && lb >= 0 && items[idx] === $('dailyEntry') ? lb : focusMove(rects, idx, dir);
  setMenuFocus(items[next < 0 ? idx : next], true);
  items[next < 0 ? idx : next].scrollIntoView?.({ block: 'nearest' });
}
function menuBack() {
  if (gfxMenuOpen()) { closeGfxMenu(true); return; }
  if (helpOpen()) { closeHelp(); setMenuFocus($('help-btn'), menuNavUsed); return; }
  if (state === 'leaderboard') { closeLeaderboard(); return; }
  if (state === 'standings') { career ? showCareer() : showMenu(); return; }
  if (state === 'recruit') { /* must Accept or Decline */ return; }
  if (state === 'paused') { setPaused(false); return; }
  if (state === 'career' || state === 'daily' || state === 'profile' || (state === 'menu' && $('menu').dataset.view === 'setup')) showMenu();
}
function applyMenuEdge(edge) {
  if (edge === 'a') {
    const items = navList();
    const hit = items.find((el) => el === document.activeElement) || items.find((el) => el.classList.contains('is-focus'));
    (hit || items.find((el) => el.classList.contains('big')) || items[0])?.click();
    return;
  }
  if (edge === 'b') { menuBack(); return; }
  if (edge === 'left' || edge === 'right' || edge === 'up' || edge === 'down') { menuNavUsed = true; moveMenuFocus(edge); }
}
addEventListener('keydown', (e) => {
  const gfxOpen = gfxMenuOpen();
  if (!FRONT.has(state) && !gfxOpen) return;
  const el = document.activeElement;
  // The track menu keeps arrow keys so they change its value. Escape still leaves the screen.
  if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) return;
  if (el?.tagName === 'SELECT' && e.code !== 'Escape') return;
  const dir = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' }[e.code];
  if (dir) { e.preventDefault(); menuNavUsed = true; moveMenuFocus(dir); return; }
  if (e.code === 'Escape') {
    e.preventDefault();
    if (gfxOpen) {
      input.actions = input.actions.filter((a) => a !== 'pause');
      closeGfxMenu(true);
      return;
    }
    menuBack();
  }
});
document.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' || e.pointerType === 'touch') document.querySelectorAll('.is-focus').forEach((n) => n.classList.remove('is-focus'));
});
document.addEventListener('click', (e) => {
  const gfxTrigger = e.target.closest?.('[data-gfx-open], #pGfx');
  if (gfxTrigger) { openGfxMenu(gfxTrigger); return; }
  if (e.target.closest?.('[data-help]')) { openHelp(); return; }
  if (helpOpen() && e.target.id === 'controls') closeHelp();
});
$('help-close').addEventListener('click', closeHelp);
let padPrev = { up: false, down: false, left: false, right: false, a: false, b: false };
let padRepeat = 0, padState = '', padStartPrev = false;
function pollFrontPad(now) {
  const entered = state !== padState;
  padState = state;
  if (!FRONT.has(state) && !PAD_MODALS[state]) { padPrev = { up: false, down: false, left: false, right: false, a: false, b: false }; padStartPrev = false; return; }
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  const cur = { up: false, down: false, left: false, right: false, a: false, b: false };
  let startNow = false;
  for (const p of pads) {
    if (!p || !p.connected) continue;
    const s = menuPadState(p);
    for (const k in cur) cur[k] = cur[k] || s[k];
    if (p.buttons?.[PAD.pause]?.pressed) startNow = true;
  }
  const startEdge = !entered && startNow && !padStartPrev;
  padStartPrev = startNow;
  if (startEdge && gfxMenuOpen()) {
    closeGfxMenu(true);
    padPrev = cur;
    return;
  }
  // arriving on pause / results mid-drive: buttons already held (D-pad steering) must not act until released
  const edges = entered && PAD_MODALS[state] ? [] : risingEdges(padPrev, cur);
  const dir = cur.left ? 'left' : cur.right ? 'right' : cur.up ? 'up' : cur.down ? 'down' : '';
  const fresh = edges.some((e) => e === 'left' || e === 'right' || e === 'up' || e === 'down');
  if (dir && !fresh && now - padRepeat > 220) { edges.push(dir); padRepeat = now; }
  else if (fresh) padRepeat = now;
  padPrev = cur;
  for (const e of edges) applyMenuEdge(e);
}
$('again-btn').addEventListener('click', restartSession);
$('restart-btn').addEventListener('click', restartSession);
$('resume-btn').addEventListener('click', () => setPaused(false));
$('finish-btn').addEventListener('click', () => finishSession());
$('menu-btn').addEventListener('click', () => { if (sessionKind === 'career' && career) continueCareer(); else if (sessionKind === 'daily') showDaily(); else showMenu(); });
$('pmenu-btn').addEventListener('click', showMenu);

// ---------- career / team ----------
let upgradeReturn = 'career';
function showOnly(id) {
  hideScreens();
  showTestBanner('');
  document.body.classList.remove('pit-box');
  $('hud').classList.add('hidden');
  $(id).classList.remove('hidden');
  state = id; syncMusic();
}
function openCareer() {
  if (!career) { showEditor('season'); return; }
  career.difficulty = opts.difficulty;
  career.weather = opts.weather;
  saveCareer(store, career);
  showCareer();
}
function showCareer() {
  if (!career) { showEditor('season'); return; }
  if (speedwayOfferEligible(career)) { showRecruit(); return; }
  const rows = standings(career);
  const me = rows.find((r) => r.player);
  const n = nextRound(career);
  const clsId = careerClass(career);
  $('carTitle').textContent = `SEASON ${career.season}`;
  $('carRound').textContent = career.complete ? 'SEASON COMPLETE' : `ROUND ${n.index + 1} OF ${n.count}  ·  ${trackDef(n.id).name.toUpperCase()}`;
  $('carCal').innerHTML = career.calendar.map((id, i) => {
    const cls = i < career.round || career.complete ? 'done' : i === career.round ? 'now' : '';
    const name = trackDef(id).name;
    return `<li class="${cls}" title="${esc(name)}"><b>${i + 1}</b> ${esc(name)}</li>`;
  }).join('');
  paintChip('carSwatch', career.team.livery.c1, career.team.livery.c2);
  $('carWho').textContent = `${career.driver.name}  #${career.driver.number}  ·  ${career.team.name}`;
  $('carMeta').textContent = `P${me.pos}  ·  ${me.points} PTS  ·  RESEARCH ${career.upgradePoints}  ·  ${DIFFICULTY[career.difficulty].name.toUpperCase()}`;
  $('carClass').textContent = `CLASS  ${clsId.toUpperCase()}`;
  const scout = $('carScout');
  if (clsId === 'gp' && !career.complete) {
    const need = speedwayPtsNeeded(career);
    scout.textContent = need > 0
      ? `Speedway scouts watching: ${need} pts needed`
      : `Speedway scouts watching: threshold met (${SPEEDWAY_OFFER_POINTS} pts)`;
    scout.classList.remove('hidden');
  } else if (clsId === 'gp' && career.complete && !speedwayOfferEligible(career)) {
    scout.textContent = speedwayMissMessage(career);
    scout.classList.remove('hidden');
  } else {
    scout.textContent = '';
    scout.classList.add('hidden');
  }
  seg('carLaps').forEach((b) => b.classList.toggle('sel', +b.dataset.v === career.laps));
  $('carRace').classList.toggle('hidden', !!career.complete);
  $('carRace').textContent = n ? 'RACE' : 'STANDINGS';
  focusCareerCircuit();
  showOnly('career');
  focusPrimary();
}
function startCareerRace() {
  if (!career) return openCareer();
  const n = nextRound(career);
  if (!n) { showStandings(); return; }
  const snap = { mode: opts.mode, cls: opts.cls, laps: opts.laps, track: opts.track, difficulty: opts.difficulty };
  career.difficulty = opts.difficulty;
  career.weather = opts.weather;
  saveCareer(store, career);
  const clsId = careerClass(career);
  const cls = CLASSES[clsId] || CLASSES.gp;
  startRace({
    keepCareer: true, restore: snap, mode: 'race', difficulty: career.difficulty, cls: clsId,
    laps: career.laps, weather: career.weather, track: n.id,
    grid: careerGrid(career, cls),
    driver: { name: career.driver.name, number: career.driver.number },
  });
}
function showStandings() {
  if (!career) return showMenu();
  const rows = standings(career);
  const champ = career.complete ? rows[0] : null;
  $('standHead').textContent = champ
    ? (champ.player ? `SEASON ${career.season} CHAMPION — YOU` : `SEASON ${career.season} CHAMPION — ${champ.name}`)
    : `SEASON ${career.season}  ·  ROUND ${Math.min(career.round + 1, career.calendar.length)}/${career.calendar.length}`;
  const body = rows.map((r) => `<tr class="${r.player ? 'me' : ''}"><td>${r.pos}</td><td><i class="chip" style="background:${hexStr(r.c1)}"></i> ${esc(r.name)} <small>#${r.number}</small></td><td>${esc(r.team)}</td><td>${r.player ? 'YOU' : r.rating}</td><td>${r.points}</td></tr>`).join('');
  $('standTable').innerHTML = `<thead><tr><th>P</th><th>DRIVER</th><th>TEAM</th><th>RTG</th><th>PTS</th></tr></thead><tbody>${body}</tbody>`;
  focusCareerCircuit();
  showOnly('standings');
  focusPrimary();
}
function showUpgrades() {
  if (!career) return showMenu();
  $('upPoints').textContent = `RESEARCH POINTS  ${career.upgradePoints}`;
  $('upList').innerHTML = UPGRADE_KEYS.map((k) => {
    const lv = career.upgrades[k] || 0;
    const cost = nextUpgradeCost(career, k);
    const label = cost == null ? 'MAX' : career.upgradePoints >= cost ? `BUY ${cost}` : `NEED ${cost}`;
    return `<div class="uprow"><b style="width:5.2em">${UPGRADE_LABEL[k]}</b><div class="bar"><i style="width:${(lv / UPGRADE_MAX) * 100}%"></i></div><span>${lv}/${UPGRADE_MAX}</span><button class="btn" data-up="${k}" ${cost == null || career.upgradePoints < cost ? 'disabled' : ''}>${label}</button></div><div class="meta" style="text-align:left">${esc(UPGRADE_BLURB[k])}</div>`;
  }).join('');
  showOnly('upgrades');
}
function continueCareer() {
  upgradeReturn = 'results';
  showUpgrades();
}
function applyIdentity(ed) {
  const { driver, name, tag, ...livery } = ed;
  garage = { driver: { name: driver, number: ed.number }, team: { name, tag, livery } };
  saveGarage(store, garage);
  garage = loadGarage(store);
  if (career) {
    career.driver = { ...garage.driver };
    career.team = garage.team;
    saveCareer(store, career);
    career = loadCareer(store);
  }
}
function showEditor(ret) {
  editorReturn = ret;
  const idn = identity(), liv = idn.team.livery || {};
  editorState = createEditor({
    driver: idn.driver.name, name: idn.team.name, tag: idn.team.tag,
    ...liv, number: idn.driver.number,
  });
  $('edTitle').textContent = ret === 'season' ? 'NEW CAREER' : 'YOUR TEAM';
  $('edSave').textContent = ret === 'season' ? 'START SEASON' : 'DONE';
  $('edDriver').value = editorState.driver;
  $('edTeam').value = editorState.name;
  $('edNumber').value = String(editorState.number);
  $('edMsg').textContent = '';
  edTab = 'team';
  paintEditor();
  showOnly('editor');
  setPreviewTeam(editorTeam(editorState));
}
// which colour each tab's swatches are painting, and the decal slot being filled
const edChannelOf = { paint: 'c1', wheels: 'rim', helmet: 'h1' };
let edTab = 'team', edSlot = 'side';
const choose = (list) => list.map(([v, name]) => `<button data-v="${v}">${name}</button>`).join('');
const mark = (el, value) => el.querySelectorAll('button').forEach((b) => b.classList.toggle('sel', b.dataset.v === value));
function paintEditor() {
  $('edTag').textContent = editorState.tag;
  mark($('edTabs'), edTab);
  for (const p of $('edPanes').querySelectorAll('.ed-pane')) p.classList.toggle('hidden', p.dataset.pane !== edTab);
  for (const box of $('edPanes').querySelectorAll('.ed-colors')) {
    const key = edChannelOf[box.dataset.tab], cur = editorState[key];
    mark(box.querySelector('.ed-chan'), key);
    for (const s of box.querySelectorAll('.swatch')) s.classList.toggle('sel', s.dataset.c === (cur === undefined ? '' : cur.toString(16)));
    box.querySelector('.auto')?.classList.toggle('hidden', box.dataset.tab === 'paint');
    box.querySelector('input').value = hexStr(cur ?? (key === 'h1' ? 0xf2f2f4 : editorState.c2));
  }
  mark($('edPattern'), editorState.pattern);
  mark($('edFinish'), editorState.fin || FINISH_IDS[0]);
  mark($('edHelmet'), editorState.helmet || HELMET_IDS[0]);
  mark($('edPlate'), editorState.plate || PLATE_IDS[0]);
  mark($('edSlot'), edSlot);
  mark($('edDecal'), parseDecals(editorState.dc)[edSlot]);
  const kit = parseKit(editorState.kit);
  for (const el of $('edKit').querySelectorAll('.seg')) mark(el, kit[el.dataset.part]);
}
function previewPatch(patch) {
  editorState = editEditor(editorState, patch);
  paintEditor();
  setPreviewTeam(editorTeam(editorState));
}
$('edPattern').innerHTML = choose(PATTERNS.map((p) => [p.id, p.name]));
$('edFinish').innerHTML = choose(FINISHES);
$('edHelmet').innerHTML = choose(HELMETS);
$('edPlate').innerHTML = choose(PLATES);
$('edSlot').innerHTML = choose(DECAL_SLOTS);
$('edDecal').innerHTML = choose(DECALS);
$('edKit').innerHTML = KIT_PARTS.map(([part, name, list]) => `<div class="opt">${name}<div class="seg" data-part="${part}">${choose(list)}</div></div>`).join('');
for (const box of $('edPanes').querySelectorAll('.ed-colors')) {
  box.querySelector('.swatches').innerHTML = '<button class="swatch auto" data-c="">AUTO</button>'
    + SWATCHES.map((c) => `<button class="swatch" data-c="${c.toString(16)}" style="background:${hexStr(c)}" aria-label="${hexStr(c)}"></button>`).join('')
    + '<input type="color" aria-label="Custom colour" />';
  const set = (value) => previewPatch({ [edChannelOf[box.dataset.tab]]: value });
  box.addEventListener('click', (e) => {
    const chan = e.target.closest('.ed-chan button'), sw = e.target.closest('.swatch');
    if (chan) { edChannelOf[box.dataset.tab] = chan.dataset.v; paintEditor(); } else if (sw) set(sw.dataset.c ? parseInt(sw.dataset.c, 16) : null);
  });
  box.querySelector('input').addEventListener('input', (e) => set(e.target.value));
}
$('edTabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; edTab = b.dataset.v; $('edPanes').scrollTop = 0; paintEditor(); });
for (const id of ['edPattern', 'edFinish', 'edHelmet', 'edPlate']) $(id).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) previewPatch({ [$(id).dataset.key]: b.dataset.v }); });
$('edSlot').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { edSlot = b.dataset.v; paintEditor(); } });
$('edDecal').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) previewPatch({ dc: formatDecals({ ...parseDecals(editorState.dc), [edSlot]: b.dataset.v }) }); });
$('edKit').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  previewPatch({ kit: formatKit({ ...parseKit(editorState.kit), [b.parentElement.dataset.part]: b.dataset.v }) });
});
$('edNumber').addEventListener('input', () => previewPatch({ number: $('edNumber').value }));
function commitEditor() {
  const name = $('edTeam').value, driver = $('edDriver').value;
  const teamIssue = nameIssue(name), driverIssue = nameIssue(driver);
  if (teamIssue || driverIssue) { edTab = 'team'; paintEditor(); }
  if (teamIssue === 'blocked' || driverIssue === 'blocked') { $('edMsg').textContent = NAME_BLOCKED_MSG; return; }
  if (teamIssue === 'short') { $('edMsg').textContent = 'Team name needs 3 to 18 characters'; return; }
  if (driverIssue === 'short') { $('edMsg').textContent = 'Driver name needs 3 to 18 characters'; return; }
  editorState = editEditor(editorState, { name, driver, number: $('edNumber').value });
  applyIdentity(editorState);
  account.save({ livery: carLivery() });
  if (editorReturn === 'profile') { showProfile(); return; }
  if (editorReturn === 'season') {
    career = newCareer({
      driverName: editorState.driver, number: editorState.number,
      team: garage.team, difficulty: opts.difficulty, weather: opts.weather, laps: career?.laps || opts.laps || 4,
    }, garage);
    saveCareer(store, career);
    showCareer();
    return;
  }
  if (editorReturn === 'career' && career) showCareer();
  else showMenu('setup');
}
$('edSave').addEventListener('click', commitEditor);
$('edBack').addEventListener('click', () => { if (editorReturn === 'career' && career) showCareer(); else if (editorReturn === 'profile') showProfile(); else showMenu('setup'); });

// ---------- profile and optional sign-in ----------
/** The account's livery goes on the car; driver and team names stay as they are on this device. */
function applyProfileLivery(livery) {
  const idn = identity();
  applyIdentity(createEditor({ driver: idn.driver.name, name: idn.team.name, tag: idn.team.tag, number: idn.driver.number, ...mergeLivery(idn.team.livery, livery) }));
  if (state === 'menu') refreshMenu();
}
const account = createAccount({
  player: dailyPlayer,
  redirectTo: playerRedirect(location),
  localLivery: () => (career || store?.getItem(GARAGE_KEY) ? carLivery() : null), // an untouched car is not a choice
  onLivery: applyProfileLivery,
  storage: store,
  onSignedOut: () => {
    clearDailyData(store, dailySave);
    for (const key of Object.keys(ghosts)) if (key.startsWith('daily:')) delete ghosts[key];
    dailyUi.forgetBoard();
    dailyUi.refreshBoard();
  },
  onIdentity: (previousId) => {
    switchOfficial(dailySave, previousId, dailyPlayer.id);
    persistDailySave(store, dailySave);
    profileUi.clear();
    dailyUi.refreshBoard();
  },
  onChange: () => {
    if (document.activeElement !== $('dailyPlayerName')) dailyUi.drawName(); // the account may have brought a name
    if (state === 'profile') profileUi.render();
  },
});
function saveProfileName() {
  dailyUi.drawName();
  account.save({ name: dailyPlayer.name });
}
const profileUi = createProfileUi({
  $, account, player: dailyPlayer, getSave: () => dailySave, getTeam: currentTeam, today: () => dailyUi.today(),
  onName: saveProfileName, onCar: () => showEditor('profile'),
});
function showProfile() {
  showOnly('profile');
  focusPrimary();
  profileUi.refresh();
}
$('dailyPlayerName').addEventListener('change', () => account.save({ name: dailyPlayer.name }));
$('profileEntry').addEventListener('click', showProfile);
$('profileBack').addEventListener('click', () => showMenu());
$('carLaps').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b || !career) return;
  career.laps = +b.dataset.v; saveCareer(store, career); showCareer();
});
$('carRace').addEventListener('click', startCareerRace);
$('carUp').addEventListener('click', () => { upgradeReturn = 'career'; showUpgrades(); });
$('carStand').addEventListener('click', showStandings);
$('carTeam').addEventListener('click', () => showEditor('career'));
$('carMenu').addEventListener('click', showMenu);
$('carSeason').addEventListener('click', () => {
  if (!career) return;
  if (speedwayOfferEligible(career)) { showRecruit(); return; }
  const btn = $('carSeason');
  if (btn.dataset.arm !== '1') { btn.dataset.arm = '1'; btn.textContent = 'CONFIRM'; return; }
  btn.dataset.arm = ''; btn.textContent = 'NEW SEASON';
  newSeason(career); saveCareer(store, career); showCareer();
});
$('standBack').addEventListener('click', () => (career ? showCareer() : showMenu()));
$('standMenu').addEventListener('click', showMenu);
$('upList').addEventListener('click', (e) => {
  const b = e.target.closest('[data-up]'); if (!b || b.disabled || !career) return;
  const res = buyUpgrade(career, b.dataset.up);
  if (res.ok) saveCareer(store, career);
  showUpgrades();
});
$('upDone').addEventListener('click', () => {
  if (upgradeReturn === 'results' && career?.complete) {
    upgradeReturn = 'career';
    if (speedwayOfferEligible(career)) { showRecruit(); return; }
    showStandings();
    return;
  }
  upgradeReturn = 'career';
  if (career) showCareer(); else showMenu();
});


function showRecruit() {
  if (!career || !speedwayOfferEligible(career)) return showCareer();
  const r = SPEEDWAY_RECRUITER;
  const pts = career.points.player || 0;
  paintChip('recruitSwatch', r.livery.c1, r.livery.c2);
  $('recruitWho').textContent = `${r.name}  ·  ${r.tag}`;
  $('recruitHead').textContent = 'SPEEDWAY SEAT OFFERED';
  $('recruitBlurb').textContent = `${r.name} wants you for next season after a ${pts}-point GP campaign. Keep your driver, team name and livery. Upgrades reset for the new class. Accept to race Speedway, or decline and stay in GP.`;
  showOnly('recruit');
  focusPrimary();
}
function onRecruitAccept() {
  if (!career) return showMenu();
  const res = acceptSpeedwayOffer(career);
  if (res.ok && res.unlocked) {
    if (unlockClass(save, 'speedway')) persist(store, save);
  }
  saveCareer(store, career);
  showCareer();
}
function onRecruitDecline() {
  if (!career) return showMenu();
  declineSpeedwayOffer(career);
  saveCareer(store, career);
  showCareer();
}
$('recruitAccept').addEventListener('click', onRecruitAccept);
$('recruitDecline').addEventListener('click', onRecruitDecline);

let previewAngle = null, previewHold = null, previewHigh = null; // screenshot hook: a fixed viewing angle
function ensurePreview() {
  if (previewRenderer) return;
  const c = $('liveryCanvas');
  previewRenderer = new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: false });
  previewRenderer.setPixelRatio(pixelRatioFor(window.devicePixelRatio || 1, gfxSettings.dprCap));
  previewRenderer.toneMapping = THREE.ACESFilmicToneMapping; previewRenderer.toneMappingExposure = 0.95;
  previewRenderer.outputColorSpace = THREE.SRGBColorSpace;
  previewRenderer.shadowMap.enabled = true; previewRenderer.shadowMap.type = THREE.PCFShadowMap;
  // studio turntable: outdoor sky reflections in the paint, key + rim light, soft floor shadow, dark gradient backdrop
  previewScene = new THREE.Scene();
  previewScene.background = new THREE.Color(0x0c1220);
  previewScene.fog = new THREE.Fog(0x0c1220, 18, 34);
  const pm = new THREE.PMREMGenerator(previewRenderer);
  previewScene.environment = buildEnv(pm, 'sky'); previewScene.environmentIntensity = 0.55;
  previewCam = new THREE.PerspectiveCamera(30, 1, 0.1, 40);
  previewScene.add(new THREE.HemisphereLight(0xcfe0ff, 0x202833, 0.6));
  const sun = new THREE.DirectionalLight(0xfff1d6, 3.2); sun.position.set(4, 7, 5); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 20 }); sun.shadow.radius = 3; sun.shadow.bias = -0.0005;
  previewScene.add(sun);
  const rim = new THREE.DirectionalLight(0x9fc4ff, 1.6); rim.position.set(-5, 3, -6); previewScene.add(rim);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(7, 48), new THREE.MeshStandardMaterial({ color: 0x1c2533, roughness: 0.55, metalness: 0 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; previewScene.add(ground);
}
function setPreviewTeam(team) {
  if (!renderer) return; // the editor still works, without the 3D car
  ensurePreview();
  if (previewCar) { previewScene.remove(previewCar.group); disposeCar(previewCar); }
  previewCar = makeCar('gp', team, false, false, 0);
  previewCar.body.geometry = bodyGeometry('gp', team, 0, 0); // the editor close-up always shows the full-detail body
  previewCar.body.castShadow = true;
  previewCar.syncShadow?.(true);
  previewCar.pivot.position.z = -0.3; // nose to tail centred on the turntable axis
  previewScene.add(previewCar.group);
}
function renderPreview() {
  if (state !== 'editor' || !previewCar) return;
  const c = $('liveryCanvas');
  const w = Math.max(2, c.clientWidth | 0), h = Math.max(2, c.clientHeight | 0);
  if (previewRenderer.domElement.width !== w || previewRenderer.domElement.height !== h) {
    previewRenderer.setSize(w, h, false);
    previewCam.aspect = w / h; previewCam.updateProjectionMatrix();
  }
  const t = previewHold ?? performance.now() * 0.001;
  previewCar.group.rotation.y = previewAngle ?? t * 0.7;
  previewCar.wheels.forEach((wheel) => { wheel.spin = t * 2; });
  writeWheels(previewCar);
  // frame the whole car (6.3 m nose to tail) at any yaw: the narrower the panel, the further back. The helmet tab moves in close.
  const aspect = Math.min(1.5, Math.max(0.6, previewCam.aspect)), helmet = edTab === 'helmet';
  const fit = helmet ? 3.6 / Math.min(1, aspect) : 13.2 / aspect;
  const swing = previewAngle === null ? Math.sin(t * 0.15) : 0;
  previewCam.position.set(swing * fit, helmet ? 2.1 : (previewHigh ?? 2.6) * (fit / 8), Math.sqrt(1 - swing * swing) * fit);
  previewCam.lookAt(0, helmet ? 0.9 : 0.45, helmet ? -0.2 : 0);
  // shared car materials carry the main renderer's track env map; the preview context uses its own scene.environment
  setCarEnv(null); setCarWet(0); previewRenderer.render(previewScene, previewCam); setCarEnv(scene.environment); setCarWet(race?.wetness || 0);
}
// one tap = one toggle: bound on pointerup via input.onTap (the synthetic click is swallowed)
input.onTap($('bCam'), toggleCamera);
input.onTap($('bAuto'), () => race && setAutopilot(!race.autopilot));
input.onTap($('bPit'), () => doPit());
input.onTap($('bMute'), () => setMute(!audio.muted));
input.onTap($('bPause'), () => setPaused(state === 'racing'));
input.onTap($('bEnd'), () => finishSession());
input.onTap($('bDry'), () => race?.choosePitTire('dry'));
input.onTap($('bWet'), () => race?.choosePitTire('wet'));
function confirmRadioCall() {
  const mapped = eventCues({ type: 'pitrequest' }, { solo: race?.solo })[0]; if (!mapped) return;
  director.pending.engineer = { id: 'radio_pit_confirmed', channel: 'engineer', speaker: 'PIT WALL', caption: 'PIT CONFIRMED  ·  ENTRY ON YOUR LEFT', priority: 100 };
  updateBroadcast(0);
}
function doPit() {
  if (!race || race.solo) return;
  const p = race.player;
  if (p.pit.stage) return;
  race.requestPit(p, !p.pit.request);
  if (p.pit.request) {
    director.dropPending(isWetPitCall);
    voiceQueue.drop(isWetPitCall);
    confirmRadioCall();
  }
  setMsg(p.pit.request ? 'PIT NEXT LAP' : 'PIT CANCELLED');
}

// ---------- minimap (chase view only; overhead/full views already show the corners) ----------
const mm = $('mm'), mctx = mm.getContext('2d');
let mmBase = null;
function rebuildMinimap() {
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (let i = 0; i < track.n; i++) { x0 = Math.min(x0, track.px[i]); x1 = Math.max(x1, track.px[i]); z0 = Math.min(z0, track.pz[i]); z1 = Math.max(z1, track.pz[i]); }
  const spanX = Math.max(1, x1 - x0), spanZ = Math.max(1, z1 - z0);
  const S = mm.width, pad = 10, sc = Math.min((S - pad * 2) / spanX, (S - pad * 2) / spanZ);
  const ox = (S - spanX * sc) / 2, oz = (S - spanZ * sc) / 2;
  const mapX = (x) => ox + (x - x0) * sc, mapY = (z) => S - (oz + (z - z0) * sc); // north (+z) up
  const c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = '#0c1218'; g.fillRect(0, 0, S, S);
  g.lineJoin = 'round'; g.lineCap = 'round';
  const road = track.themeId === 'desertNight' ? '#e0b15a' : track.themeId === 'neonStreet' ? '#ff7ad4' : track.themeId === 'coastal' ? '#f0d7a4' : track.themeId === 'fiesta' ? '#ffb04a' : ({ spaceport: '#ffd0b0', orchard: '#f0a030', capital: '#ffc4da' })[track.themeId] || '#d5deea';
  const path = () => { g.beginPath(); for (let i = 0; i <= track.n; i += 2) { const k = i % track.n; i ? g.lineTo(mapX(track.px[k]), mapY(track.pz[k])) : g.moveTo(mapX(track.px[k]), mapY(track.pz[k])); } g.closePath(); };
  g.strokeStyle = '#07090c'; g.lineWidth = 11; path(); g.stroke();
  g.strokeStyle = road; g.lineWidth = 7; path(); g.stroke();
  g.fillStyle = '#fff'; g.fillRect(mapX(track.px[0]) - 5, mapY(track.pz[0]) - 1.5, 10, 3);
  mmBase = { c, mapX, mapY };
}
rebuildMinimap();
function drawMinimap() {
  mctx.clearRect(0, 0, mm.width, mm.height);
  mctx.drawImage(mmBase.c, 0, 0);
  // AI cars first, the player on top (no per-frame array copy / sort / colour strings)
  for (let pass = 0; pass < 2; pass++) for (const c of race.cars) {
    if ((pass === 1) !== c.isPlayer) continue;
    const r = c._r || c, x = mmBase.mapX(r.x), y = mmBase.mapY(r.z);
    mctx.fillStyle = '#000'; mctx.beginPath(); mctx.arc(x, y, c.isPlayer ? 7.5 : 5.5, 0, 7); mctx.fill();
    mctx.fillStyle = c.isPlayer ? '#ffe14a' : (c.team._hex ||= hex(c.team.c1)); mctx.beginPath(); mctx.arc(x, y, c.isPlayer ? 5.5 : 3.6, 0, 7); mctx.fill();
  }
}

// ---------- HUD ----------
/** Fill the HUD, standings and minimap right away (race start / intro end). Otherwise the first racing frame shows empty panels
 *  until the 20 Hz HUD tick and 30 Hz minimap tick run, which a slow first frame (software GL, shader compile) makes visible. */
function paintHudNow() { if (!race) return; updateHud(); hudTimer = 0.05; drawMinimap(); mmTimer = 1 / 30; }
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
/** textContent / innerHTML writes only when the value changed (the HUD refreshes at 20 Hz; most fields are static between ticks) */
function setTxt(id, v) { const el = $(id); if (el._v !== v) { el._v = v; el.textContent = v; } }
function setHtml(id, v) { const el = $(id); if (el._v !== v) { el._v = v; el.innerHTML = v; } }
// Career timing tower (left HUD, under #tl): checkpoint gaps from race.tracker, rewritten ~4x/s and only when changed.
let towerMode = 'leader', towerT = -1;
function updateTower() {
  const el = $('tower'), on = sessionKind === 'career' && !race.solo && !!race.tracker;
  if (el.classList.contains('hidden') === on) { el.classList.toggle('hidden', !on); $('board').classList.toggle('hidden', on || race.solo); towerT = -1; }
  if (!on) return;
  if (towerT >= 0 && Math.abs(race.time - towerT) < 0.25) return;
  towerT = race.time;
  // phone landscape / portrait: collapse to top 5 + the player
  const small = window.innerHeight < 520 || window.innerWidth < window.innerHeight;
  const rows = towerRows(race.tracker, race.order, race.track.length, towerMode, small ? 8 : 20, 5);
  setHtml('tower', towerHtml(rows, towerMode));
  const tl = $('tl');
  const top = (tl.offsetTop + tl.offsetHeight + 4) + 'px';
  if (el._top !== top) { el._top = top; el.style.top = top; el.style.setProperty('--tt', top); }
}
// pointerup (mouse + touch, synthetic click swallowed; Enter/Space click with detail 0 still works); the tower is hidden by CSS while the pit tyre picker is open
input.onTap($('tower'), () => { towerMode = towerMode === 'leader' ? 'interval' : 'leader'; towerT = -1; });
function updateHud() {
  const p = race.player, tm = race.lapTimer;
  if (race.solo) { setHtml('pos', 'TIME TRIAL'); setTxt('lap', `L${p.laps + 1}`); }
  else {
    setHtml('pos', `P${p.pos}<small>/${race.cars.length}</small>`);
    setTxt('lap', `LAP ${Math.min(p.laps + 1, race.laps)}/${race.laps}`);
  }
  setTxt('laptime', formatTime(currentLapTime(tm, race.time)));
  setTxt('best', 'BEST ' + formatTime(tm.bestLap));
  secBox.forEach((b, i) => b.classList.toggle('cur', tm.g >= 0 && i === liveSector(tm)));
  setTxt('speed', String(Math.round(Math.max(0, p.v) * 3.6)));
  setTxt('tire', p.tire === 'wet' ? 'W' : 'D'); $('tire').classList.toggle('wet', p.tire === 'wet');
  const wear = $('wearbar').firstElementChild; wear.style.width = (1 - p.wear) * 100 + '%';
  wear.style.background = p.wear > 0.7 ? '#e8472a' : p.wear > 0.45 ? '#f2c230' : '#5de06a';
  $('boostbar').firstElementChild.style.width = p.boost * 100 + '%';
  if (!race.solo) {
    setHtml('board', liveBoardHtml(race.order, p.pos));
  }
  updateTower();
  const gp = $('gaps');
  if (!race.solo && race.phase === 'racing' && !p.finished) {
    const g = race.gaps(p); gp.classList.remove('hidden');
    setTxt('gAhead', g.ahead == null ? '' : '\u25B2 ' + fmtGap(g.ahead, '+'));
    setTxt('gBehind', g.behind == null ? '' : '\u25BC ' + fmtGap(g.behind, '-'));
  } else gp.classList.add('hidden');
  $('bPit').classList.toggle('on', p.pit.request || p.pit.stage > 0);
  $('bPit').classList.toggle('hidden', race.solo);
  setTxt('pitKey', input.pitKey || '');
  $('pitKey').classList.toggle('hidden', !input.pitKey);
  const bc = $('bc'); bc.classList.toggle('hidden', !p.pit.stage);
  document.body.classList.toggle('pit-box', !!p.pit.stage);
  if (p.pit.stage) setTxt('pitmsg', p.pit.stage === 2 ? (p.pit.choice ? 'SERVICE...' : 'CHOOSE TIRES') : p.pit.stage === 1 ? 'PIT LANE - CHOOSE' : 'PIT EXIT');
  $('bDry').classList.toggle('on', p.pit.choice === 'dry'); $('bWet').classList.toggle('on', p.pit.choice === 'wet');
  const padPick = p.pit.stage > 0 && p.pit.stage < 3 && !p.pit.choice && !race.autopilot && !p.finished && !!input.pitKey;
  $('bDry').classList.toggle('hi', padPick && input.pit?.hi === 'dry'); $('bWet').classList.toggle('hi', padPick && input.pit?.hi === 'wet');
  setTxt('pitHint', `◀ ▶ STICK · ${input.pitKey === '□' ? '✕' : 'A'} CONFIRM`);
  $('pitHint').classList.toggle('hidden', !padPick);
  const sec = track.section[p.idx];
  if (sec !== lastSect) { lastSect = sec; $('sect').textContent = track.sections[sec].toUpperCase(); $('sect').classList.add('on'); sectTimer = 3; }
}

// ---------- results ----------
function finishSession() {
  if (!race || state === 'results') return;
  clearTimeout(resultsTimer);
  showResults();
}
function showResults() {
  const p = race.player;
  let title, rows, msgs = [];
  const daily = sessionKind === 'daily';
  if (race.solo) {
    title = 'TIME TRIAL'; $('resSum').innerHTML = '';
    const best = Math.min(...p.lapTimes, Infinity);
    rows = p.lapTimes.map((t, i) => `<tr class="${t === best ? 'me' : ''}"><td>LAP ${i + 1}</td><td>${formatTime(t)}</td><td>${t === best ? 'BEST' : '+' + (t - best).toFixed(3)}</td></tr>`);
    if (!rows.length) rows = ['<tr><td>No completed laps</td></tr>'];
    if (daily) {
      // filled in by drawDailyResult below
    } else if (sessionKind === TEST_KIND) {
      $('resGoal').textContent = TEST_NOTICE; $('resGoal').className = 'no';
    } else {
      if (p.lapTimes.length && race.lapTimer.laps.length && race.lapTimer.bestLap === best && p.recordSet) msgs.push('NEW PERSONAL BEST!');
      const ev = evaluateGoal(goal, { bestLap: best });
      $('resGoal').textContent = ev.text; $('resGoal').className = ev.met ? 'ok' : 'no';
    }
  } else {
    const list = race.results();
    const me = list.find((r) => r.isPlayer);
    title = me.pos === 1 ? 'VICTORY!' : me.pos <= 3 ? 'PODIUM!' : 'RACE RESULTS';
    const pc = race.player.team.c1;
    $('resSum').innerHTML = `<span class="big">P${me.pos}</span><span class="chip" style="background:${hex(pc)}"></span><span>${me.pos === 1 ? formatTime(me.time, false) : '+' + (me.gap ?? 0).toFixed(1) + 's'}</span><span>BEST ${formatTime(me.best, false)}</span>`;
    rows = resultsTableRows(list, formatTime);
    const ev = evaluateGoal(goal, { pos: me.pos });
    $('resGoal').textContent = ev.text; $('resGoal').className = ev.met ? 'ok' : 'no';
    const prog = recordRace(save, { mode: 'race', cls: sessionKind === 'career' ? careerClass(career) : opts.cls, pos: me.pos });
    persist(store, save);
    msgs.push(...prog.messages);
    if (sessionKind === 'career' && career && !careerApplied) {
      careerApplied = true;
      const award = applyRaceResult(career, list.map((r) => ({ id: r.id, pos: r.pos, isPlayer: r.isPlayer })));
      saveCareer(store, career);
      if (award) {
        const row = award.standings.find((r) => r.player);
        msgs.push(`+${award.points} PTS`, `+${award.upgrade} RESEARCH`, `CHAMPIONSHIP P${row.pos} · ${row.points} PTS`);
        if (award.complete) msgs.push(championMessage(award.standings[0]));
        $('resGoal').textContent = `${track.name.toUpperCase()}  +${award.points} PTS`;
      }
    }
  }
  cancelIntro();
  $('resTitle').textContent = title;
  $('restable').innerHTML = rows.join('');
  $('resMsg').innerHTML = msgs.join('<br>');
  $('again-btn').textContent = race.solo ? 'RETRY' : 'RESTART';
  $('again-btn').classList.toggle('hidden', sessionKind === 'career');
  $('menu-btn').textContent = sessionKind === 'career' ? 'CONTINUE' : sessionKind === 'daily' ? 'DAILY' : 'MENU';
  if (daily) drawDailyResult();
  showDailyRank(daily ? dailyRun : null);
  for (const id of ['hud', 'pause']) $(id).classList.add('hidden');
  document.body.classList.remove('pit-box');
  $('results').classList.remove('hidden'); state = 'results'; syncMusic();
  refreshMenu();
  setMenuFocus($(sessionKind === 'career' ? 'menu-btn' : 'again-btn'), false);
}

// ---------- race-feel HUD bits ----------
function showBanner(t) { const b = $('banner'); b.textContent = t; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); }
function flagWave() { const f = $('flag'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); }
function posPopup(from, to) {
  const el = $('posPop'), up = to < from;
  el.textContent = `P${to} ${up ? '\u25B2' : '\u25BC'}`; el.className = 'on ' + (up ? 'up' : 'down'); popTimer = 1.5;
}
/** 5 red lights (one per second), all out = GO. HUD copy of the gantry, top centre. */
function updateLights() {
  const L = $('lights'), n = race.phase === 'countdown' ? race.lights : 0;
  const show = !race.solo && (race.phase === 'countdown' || race.goFlash > 0);
  L.classList.toggle('hidden', !show); document.body.classList.toggle('lit', show);
  L.classList.toggle('go', race.phase !== 'countdown' && race.goFlash > 0);
  L.classList.toggle('fade', race.phase !== 'countdown' && race.goFlash < 0.8);
  if (n !== lastLights) { lastLights = n; [...L.children].forEach((c, i) => c.classList.toggle('on', i < n)); }
}
const _drive = {}; let audioAcc = 0, hapticAt = 0;
function raceFeel(dt) {
  const p = race.player, vT = p.cls.vTop;
  const racing = race.phase === 'racing';
  // FOV punch on boost / in a tow
  const kt = racing ? (p.boosting ? 1 : 0) + Math.min(1, (p.slip || 0) / 0.3) * 0.5 : 0;
  fovKick += (Math.min(1, kt) - fovKick) * (1 - Math.exp(-dt * (kt > fovKick ? 6 : 2.5)));
  // kerb rumble shake (distinct crisp multi-harmonic vibration when riding sawtooth kerbs)
  const onKerb = racing && p.surface === 'kerb' && p.v > 15;
  const kerbTarget = onKerb ? Math.min(1, p.v / 58) : 0;
  kerbRumble += (kerbTarget - kerbRumble) * (1 - Math.exp(-dt * (kerbTarget > kerbRumble ? 18 : 10)));
  if (onKerb) shake = Math.max(shake, 0.1 * Math.min(1, p.v / 60));
  if (onKerb && !kerbWas) audio.beep?.(90, 0.04, 'square', 0.05);
  kerbWas = onKerb;
  // locked tyre / flat spot / wall scrape: a small buzz through the chassis (camera shake, visual only)
  if (racing && p.v > 20) shake = Math.max(shake, 0.105 * p.lockup, 0.055 * p.flat * Math.min(1, p.v / 50));
  if (racing && p.scrape > 0 && p.v > 8) shake = Math.max(shake, 0.14 * Math.min(1, p.v / 55));
  // Short speed/kerb/lock-up rumble, deterministic in physics space (not per rendered frame).
  if (racing && p.v > 65) shake = Math.max(shake, 0.015 * clamp((p.v - 65) / 25, 0, 1));
  if (hitJolt > 0) hitJolt = Math.max(0, hitJolt - dt * 4.8);
  if (racing && opts.vibration && typeof navigator.vibrate === 'function') {
    const pattern = hapticPulse(onKerb, p.lockup, p.v), now = performance.now();
    if (pattern && now - hapticAt > 150) { navigator.vibrate(pattern); hapticAt = now; }
  }
  // speed lines & boost surge: above ~52% of top speed, stronger with boost / tow
  const sp = racing ? clamp((p.v / vT - 0.52) / 0.42, 0, 1) * 0.78 + fovKick * 0.35 : 0;
  const camFx = 0.25 + 0.75 * camW.chase; // overhead/map views: much subtler
  fxSpeed += (Math.min(1, sp) * camFx - fxSpeed) * (1 - Math.exp(-dt * 4.5));
  const bt = racing ? (p.boosting ? 1 : Math.min(1, (p.slip || 0) / 0.3) * 0.45) * camFx : 0;
  fxBoost += (bt - fxBoost) * (1 - Math.exp(-dt * (bt > fxBoost ? 7 : 3)));
  const tvTarget = racing ? clamp((p.yawRate || 0) * 0.52, -1, 1) * camFx : 0;
  fxTurnVel += (tvTarget - fxTurnVel) * (1 - Math.exp(-dt * 7));
  const lat = clamp(p.latFrac || 0, 0, 1.25);
  audioAcc += dt;
  if (audioAcc >= 1 / 62) { const d = _drive; d.dt = audioAcc; audioAcc = 0; d.v = Math.abs(p.v); d.vTop = vT; d.throttle = p.input.throttle; d.brake = p.input.brake; d.lat = lat; d.lock = p.lockup; d.slip = p.wheelSlip; d.slipAngle = p.slipAngle; d.kerb = onKerb; d.on = racing || race.phase === 'countdown'; d.boosting = p.boosting; audio.drive(d); } // engine pitch needs ~60 Hz at most; 90/120 Hz frames skip alternate calls
  // HUD timers
  popTimer -= dt; if (popTimer < 0) $('posPop').classList.remove('on');
}
function fmtGap(g, sign) { return g == null ? '' : `${sign}${g.toFixed(1)}`; }

// ---------- events/actions ----------
function handleEvents() {
  const p = race.player;
  let someoneWon = false;
  for (const e of race.events) {
    if (e.type === 'finish' && !e.car.isPlayer) { director.event({ type: 'winner', car: e.car }, { player: p, solo: race.solo, position: p.pos }, voiceTime); someoneWon = true; }
    director.event(e, { player: p, solo: race.solo, position: p.pos, mode: race.mode }, voiceTime);
    if (e.type === 'light') audio.beep(440, 0.12);
    else if (e.type === 'go') { audio.beep(880, 0.4); syncMusic(); setMsg('GO!', 1.5); }
    else if (e.type === 'finallap') showBanner('FINAL LAP');
    else if (e.type === 'poschange') posPopup(e.from, e.to);
    else if (e.type === 'rain') setMsg('RAIN STARTING - WET TIRES?', 5);
    else if (e.type === 'hit') {
      if (e.car) carFx.emitImpact(e.car, e.car._r || e.car, e.power, e.kind || 'wall');
      if (e.car?.isPlayer) {
        const imp = Math.min(1, 0.35 + e.power * 0.65);
        shake = Math.max(shake, imp);
        hitJolt = Math.max(hitJolt, imp);
        hitSide = (e.car.d ?? 1) >= 0 ? -1 : 1;
        audio.thump();
      }
    }
    else if (e.type === 'startline') { if (dailyRun) dailyRun.lapStartedAt = Date.now(); resetSectors(); setMsg(race.solo ? 'FLYING LAP' : 'LAP 1', 1.5); }
    else if (e.type === 'sector') {
      const b = secBox[e.sector];
      if (e.sector === 0) resetSectors();
      b.className = e.status; b.textContent = formatTime(e.time, true).slice(2);
      const d = e.delta == null ? 'S' + (e.sector + 1) : `S${e.sector + 1} ${formatDelta(e.delta)}`;
      $('split').textContent = d; $('split').className = e.status; splitTimer = 3;
      audio.beep(e.status === 'purple' ? 1320 : e.status === 'green' ? 1100 : 760, 0.08);
    } else if (e.type === 'laptime') {
      const txt = `${formatTime(e.time)}${e.delta != null ? '  ' + formatDelta(e.delta) : ''}`;
      if (!race.solo && p.finished) { /* finish message below */ } else setMsg((e.isBest ? 'BEST LAP ' : 'LAP ') + txt, 3.5);
      audio.beep(990, 0.15);
      // the daily goes by when a lap STARTED: this one's start, and now as the next one's
      const startedAt = dailyRun?.lapStartedAt;
      if (dailyRun) dailyRun.lapStartedAt = Date.now();
      let rec = false;
      if (!savesProgress(sessionKind)) {
        // admin test session: no records, ghosts or submissions
      } else if (sessionKind === 'daily') {
        rec = recordDailyLap(dailySave, dailyRun.dayId, e, dayId(startedAt)).newBest;
        persistDailySave(store, dailySave);
      } else {
        rec = recordLap(save, opts.cls, e);
        recordTrackLap(save, track.id, race.cls?.id || opts.cls, e);
        persist(store, save);
      }
      if (rec) p.recordSet = true;
      if (e.ghost && rec) {
        const lap = withLivery(e.ghost, p.team);
        writeGhost(store, ghosts, ghostTrackId(), race.cls.id, lap);
        if (race.solo && sessionKind !== 'daily') { ghost = lap; if (ghostMesh) buildGhostMesh(); } // the beaten ghost may have worn another livery
      }
      if (sessionKind === 'daily') { // only a lap that betters the day's best is sent
        const hadBest = !!getOfficial(dailySave, dailyRun.dayId);
        const entry = officialRuns.claim(dailyRun, e.time, e.ghost, startedAt);
        dailyRun.counted.push(lapCounts(dailyRun.dayId, startedAt));
        if (entry) {
          dailyRun.sent = entry; dailyRun.improved ||= hadBest;
          setMsg(`${hadBest ? 'NEW BEST' : 'BEST TODAY'} ${formatTime(e.time)}`, 5);
        }
        $('goal').textContent = dailyGoalText();
      }
    }
    else if (e.type === 'winner') {} // dispatched by the director when a rival takes the flag
    else if (e.type === 'finish' && e.car.isPlayer) { setMsg('FINISH!', 3); audio.beep(1200, 0.5); flagWave(); }
    else if (e.type === 'pit' && e.car.isPlayer) setMsg('TIRES CHANGED', 2);
  }
  race.events.length = 0;
}
/** Controller tyre choice while the car is in the pit lane (see Input.pollPit). */
function pitPadFrame() {
  const p = race?.player;
  if (!p?.pit.stage) { input.pit = null; return; }
  if (state !== 'racing' || race.autopilot || p.finished) { input.holdPit(); return; }
  const pick = input.pollPit();
  // stage 3 (pit exit) has no choice either, but a tyre set there would carry into the next stop
  if (pick.confirm && p.pit.stage < 3 && !p.pit.choice) race.choosePitTire(pick.hi ?? (race.wetness > 0.25 ? 'wet' : 'dry'));
}
function handleActions() {
  for (const a of input.takeActions()) {
    if (a === 'pause') {
      if (gfxMenuOpen()) closeGfxMenu(true);
      else setPaused(state === 'racing');
    }
    else if (state !== 'racing') continue;
    else if (a === 'camera') toggleCamera();
    else if (a === 'autopilot') setAutopilot(!race.autopilot);
    else if (a === 'mute') setMute(!audio.muted);
    else if (a === 'pit') doPit();
    else if (a === 'tire:dry') race.choosePitTire('dry');
    else if (a === 'tire:wet') race.choosePitTire('wet');
  }
}

// ---------- camera ----------
// chase: behind the car. overhead: angled 3D view (35deg FOV, pitched ~55deg down) that leads the car and slowly
// turns with its heading. full: north-up view of the whole circuit. Modes are blended by eased weights, so
// switching gives a smooth zoom (with a little crane-up arc in the middle).
const ov = { x: 0, y: 0, z: 0, yaw: 0 };
let trackBox = null;
function rebuildTrackBox() {
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (let i = 0; i < track.n; i++) { x0 = Math.min(x0, track.px[i]); x1 = Math.max(x1, track.px[i]); z0 = Math.min(z0, track.pz[i]); z1 = Math.max(z1, track.pz[i]); }
  trackBox = { cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, w: x1 - x0 + 120, h: z1 - z0 + 120 };
}
rebuildTrackBox();
const posV = new THREE.Vector3(), lookV = new THREE.Vector3(), pC = new THREE.Vector3(), lC = new THREE.Vector3(), pO = new THREE.Vector3(), lO = new THREE.Vector3(), pF = new THREE.Vector3(), lF = new THREE.Vector3();
const _rt = new THREE.Vector3(), _up2 = new THREE.Vector3(), _sp = [0, 0, 0], _srt = [0, 0, 0], _sup = [0, 0, 0];
const _dir = new THREE.Vector3(), _pp = new THREE.Vector3();
const viewInfo = { x: 0, y: 0, z: 0, sx: 0, sz: 0, half: 90, dist: 40 };
const smooth01 = (x) => x * x * (3 - 2 * x);
/** distance that puts `width` metres of ground across the frame at the look-at point */
function distFor(fov, width) {
  const hf = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * camera.aspect);
  return (width / 2) / Math.tan(hf / 2);
}
function updateCamera(dt) {
  if (snapCam) { dt = 8; snapCam = false; }
  const p = viewPlayer || race.player;
  for (const k of CAM_MODES) { const t = k === camMode ? 1 : 0; camW[k] += (t - camW[k]) * (1 - Math.exp(-dt * 2.4)); if (Math.abs(t - camW[k]) < 0.003) camW[k] = t; }
  const wc = smooth01(camW.chase), wo = smooth01(camW.overhead), wf = smooth01(camW.full), wsum = wc + wo + wf || 1;
  const nc = wc / wsum, no = wo / wsum, nf = wf / wsum;
  const sp = clamp(p.v / 80, 0, 1);
  springField(cam, 'motionLag', (p.yawRate || 0) * 0.035, 5, dt);
  springField(cam, 'accelFeel', clamp((p.longAcc || 0) / 36, -1, 1), 6, dt);
  const pitZoom = p.pit.stage ? 1 : 0;
  ov.pz = (ov.pz ?? 0) + (pitZoom - (ov.pz ?? 0)) * (1 - Math.exp(-dt * 2.5));
  // -- chase: critically damped follow (offset + heading), height relative to the road under the camera,
  //    pulled in along the car->camera ray when it would leave the wall corridor (see chaseCam.js)
  const chaseFov = fovFor(57.5 + Math.pow(sp, 1.35) * 7.8 + (cam.accelFeel || 0) * 1.4, 62, 92);
  const cr = chaseStep(cam, p, track, dt, { fovDeg: chaseFov, aspect: camera.aspect, motionLag: cam.motionLag });
  pC.fromArray(cr.pos); lC.fromArray(cr.look);
  // Subtle longitudinal G-force camera lag (moves closer under braking; gently stretches back under boost/hard throttle when corridor is clear)
  const brakePull = Math.max(0, -(cam.accelFeel || 0)) * 0.28 * nc;
  const boostLag = (cam.pull > 0.94 ? Math.max(0, (cam.accelFeel || 0) * 0.16 + fovKick * 0.22) : 0) * nc;
  const longShift = brakePull - boostLag;
  if (Math.abs(longShift) > 0.002) {
    _dir.subVectors(lC, pC);
    const dl = _dir.length();
    if (dl > 2.5) pC.addScaledVector(_dir, longShift / dl);
  }
  // -- overhead: rig math lives in overheadCam.js (behind + above, 40deg pitch, fixed FOV); smooth the car/heading it follows
  const portrait = camera.aspect < 1;
  overheadFollow(ov, p, dt);
  const rig = overheadRig({ x: ov.x, y: ov.y, z: ov.z, yaw: ov.yaw, aspect: camera.aspect, zoom: 1 - 0.35 * ov.pz });
  const ovFov = rig.fov, D = rig.distance;
  pO.fromArray(rig.pos); lO.fromArray(rig.target);
  // -- full track: north-up, fitted to the whole circuit
  const fFov = fovFor(35, 30, 55), fPitch = 62 * Math.PI / 180;
  const hf = 2 * Math.atan(Math.tan(fFov * Math.PI / 360) * camera.aspect);
  const DF = Math.max((trackBox.w / 2) / Math.tan(hf / 2), (trackBox.h * Math.sin(fPitch)) / (2 * Math.tan(fFov * Math.PI / 360))) * 1.04;
  pF.set(trackBox.cx, 0, trackBox.cz - Math.cos(fPitch) * DF).setY(Math.sin(fPitch) * DF); lF.set(trackBox.cx, 0, trackBox.cz);
  // -- blend
  posV.set(0, 0, 0).addScaledVector(pC, nc).addScaledVector(pO, no).addScaledVector(pF, nf);
  lookV.set(0, 0, 0).addScaledVector(lC, nc).addScaledVector(lO, no).addScaledVector(lF, nf);
  const dist = nc * 12 + no * D + nf * DF;
  const arc = (1 - Math.max(nc, no, nf)) * dist * 0.35; // crane up mid-transition
  posV.y += arc;
  camera.position.copy(posV);
  let camRollPunch = 0;
  if (shake > 0 || kerbRumble > 0.01 || hitJolt > 0.01) {
    // Continuous displacement, never random frame-to-frame camera jitter. Distance locks the shake to road speed.
    const camScale = nc + (1 - nc) * 0.25;
    const travel = race.time * Math.max(12, Math.abs(p.v));
    if (shake > 0) {
      const amp = shake * shake * camScale;
      camera.position.y += Math.sin(travel * 1.7) * amp * 0.22;
      camera.position.x += Math.sin(travel * 0.63 + 0.4) * amp * 0.08;
      shake = Math.max(0, shake - dt * 5.5);
    }
    if (kerbRumble > 0.01) {
      // Crisp high-frequency sawtooth kerb buzz (vertical + tiny chassis roll tremor)
      const kAmp = kerbRumble * camScale;
      camera.position.y += (Math.sin(travel * 4.4) * 0.026 + Math.sin(travel * 8.9 + 0.7) * 0.011) * kAmp;
      camRollPunch += Math.sin(travel * 4.4 + 0.5) * 0.0055 * kAmp;
    }
    if (hitJolt > 0.01) {
      // Damped directional impact kick + roll jolt on wall/car collisions
      const j = hitJolt * hitJolt * camScale;
      const osc = Math.cos((1 - hitJolt) * 14.0);
      camera.position.x += hitSide * osc * j * 0.14;
      camera.position.y += Math.abs(osc) * j * 0.06;
      camRollPunch += hitSide * osc * j * 0.024;
    }
  }
  camera.lookAt(lookV);
  // The sprung rig supplies the motion lag; this small signed roll follows real yaw + kerb/impact punch, never random steering noise.
  camera.rotateZ(clamp((p.signedLatAcc || 0) * 0.00034 + (p.slipAngle || 0) * 0.17 + camRollPunch, -0.032, 0.032) * nc);
  camera.fov = (chaseFov + fovKick * 5.8) * nc + (ovFov + fovKick * 2.5) * no + fFov * nf; camera.near = Math.max(0.5, dist * 0.12 * (1 - nc)); camera.far = (1500 + dist * 3) * drawScale; camera.updateProjectionMatrix();
  // shadow / fog focus follows what we are looking at
  // chase: a tight preset-sized sun frustum (sharp car shadows) pushed ~35 % of its size ahead of the look point, so it covers
  // what is in view rather than what is behind; overhead / full cams keep their wide frustum
  const sHalf = shadowSpecFor(gfxSettings).half;
  viewInfo.half = clamp(nc * sHalf + no * (portrait ? 125 : 135) + nf * 130, Math.min(60, sHalf), 140);
  _dir.set(lookV.x - posV.x, 0, lookV.z - posV.z);
  const fl = _dir.length(), lead = fl > 1e-3 ? (nc * viewInfo.half * 0.35) / fl : 0;
  viewInfo.x = lookV.x; viewInfo.y = lookV.y; viewInfo.z = lookV.z;
  viewInfo.sx = lookV.x + _dir.x * lead; viewInfo.sz = lookV.z + _dir.z * lead; // shadow focus only (fog, rain stay on the look point)
  viewInfo.dist = posV.distanceTo(lookV);
  mm.classList.toggle('off', nc < 0.6);
  mmOn = nc >= 0.6;
}
let mmOn = true;
/** camera debug numbers, computed on demand (it used to build an object every frame) */
function camDebug() {
  const p = viewPlayer || race?.player; if (!p) return { mode: camMode };
  const d = camera.getWorldDirection(_dir);
  return { mode: camMode, pitchDeg: +(Math.asin(-d.y) * 180 / Math.PI).toFixed(2), height: +(camera.position.y - p.y).toFixed(2),
    distance: +camera.position.distanceTo(_pp.set(p.x, p.y, p.z)).toFixed(2), fov: +camera.fov.toFixed(2),
    behind: +((p.x - camera.position.x) * Math.sin(ov.yaw) + (p.z - camera.position.z) * Math.cos(ov.yaw)).toFixed(2), aspect: +camera.aspect.toFixed(3),
    // car's vertical screen position (% from the top): regression check for the overhead follow lag
    carScreenPct: +((1 - _pp.set(p.x, p.y, p.z).project(camera).y) * 50).toFixed(1) };
}

const ghostLoc = { i: 0 }, _gpose = {};
/** refresh the colour-guide ribbon from the interpolated player pose (typed buffers only) */
function updateGuide() {
  if (!lineGuide || !race) return;
  const p = race.player, vis = guideOn() && state !== 'menu' && !p.pit.stage && race.phase !== 'done' && !p.finished;
  if (lineGuide.mesh.visible !== vis) lineGuide.setEnabled(vis);
  if (vis) lineGuide.update(viewPlayer ? viewPlayer.s : p.s, Math.abs(p.v), p.grip);
}
function syncMeshes(dt, wheelDt = dt) {
  for (const c of race.cars) {
    const m = c.mesh; if (!m) continue;
    const r = lerpCar(c, alpha, c._r || (c._r = {}), track.length);
    m.group.position.set(r.x, r.y, r.z);
    m.group.rotation.y = r.theta;
    if (c.isPlayer && viewPlayer) { viewPlayer.x = r.x; viewPlayer.y = r.y; viewPlayer.z = r.z; viewPlayer.theta = r.theta; viewPlayer.s = r.s; viewPlayer.d = r.d; }
    // visual-only animation (roll / pitch / bob / vibration / steering / true-radius wheel spin / lamps), all low-passed against render time
    const st = m.st;
    st.v = c.v; st.steer = r.steer; st.longAcc = c.longAcc; st.latAcc = c.latAcc || 0; st.surface = c.surface; st.lockup = c.lockup; st.flat = c.flat;
    st.brake = c.brk; st.boosting = !!c.boosting; st.rain = race.rain; st.roll = r.roll; st.pitch = r.pitch; st.s = r.s; st.lift = c.isPlayer ? theme.fx.lift : 0;
    if (m.tire !== c.tire) m.setTire(c.tire);
    animateCar(m, st, wheelDt);
    _fxOpts.wetness = race.wetness;
    _fxOpts.rain = race.rain;
    _fxOpts.night = !!theme.style.night;
    carFx.emitCar(c, m, r, dt, c.cls.id, _fxOpts);
    if (m.mark) { m.mark.visible = camW.chase < 0.5; m.mark.scale.setScalar(1); }
    m.group.scale.setScalar(1 + 3 * camW.full);
  }
  carFx.update(dt);
  if (ghostMesh) {
    // ghost time follows the interpolated render time (race.time only moves in 1/60 s steps)
    const pose = race.phase === 'racing' && race.lapTimer.g >= 0 ? sampleGhost(ghost, currentLapTime(race.lapTimer, race.time - (1 - alpha) * STEP), _gpose) : null;
    ghostMesh.group.visible = !!pose;
    if (pose) {
      const loc = track.locate(pose.x, pose.z, ghostLoc.i, undefined, 30);
      ghostLoc.i = loc.i;
      const gp = carPose(track, loc.s, undefined, loc.d);
      ghostMesh.group.position.set(pose.x, gp.y, pose.z);
      ghostMesh.group.rotation.y = pose.theta;
      ghostMesh.pivot.rotation.x = -gp.pitch; ghostMesh.pivot.rotation.z = gp.roll;
    }
  }
}

// ---------- adaptive quality: step down render height / MSAA / shadow size / prop density when FPS drops ----------
const frameStats = new FrameStats();
let sceneCalls = 0, sceneTris = 0;
function shadowSpecFor(s) {
  if (s.shadows === 'off') return { on: false, size: 0, radius: 1, hz: 60, half: 70 };
  const p = GFX_PRESETS[s.shadows] || GFX_PRESETS.high;
  return { on: true, size: p.shadow, radius: p.shadowRadius, hz: p.shadowHz || 60, half: p.shadowHalf ?? 70 };
}
function applyThemeGfx(level = perf.level) {
  if (!theme) return;
  const sh = shadowSpecFor(gfxSettings);
  theme.setQuality(level, sh.size, sh.radius);
  theme.setShadowLite?.(level === 0 || gfxSettings.shadows === 'low');
  theme.setRainScale?.(rainFxScale);
  theme.setDrawScale?.(drawScale);
  theme.applyMood?.(post);
  setCarEnv(scene.environment);
  if (sh.on) shadowCad.force();
}
function syncGfxUi() {
  if ($('optGfx')) seg('optGfx').forEach((b) => b.classList.toggle('sel', b.dataset.v === gfxSettings.preset));
  if ($('setupGfxBtn')) $('setupGfxBtn').classList.toggle('sel', gfxSettings.preset === 'custom');
  if (fpsBadge) {
    fpsBadge.classList.toggle('hidden', !gfxSettings.showFps);
    if (gfxSettings.showFps) {
      const n = Math.round(perf.fps);
      lastFpsShown = n;
      fpsBadge.textContent = n + ' FPS';
      fpsBadgeTimer = 0.25;
    } else {
      lastFpsShown = -1;
    }
  }
}
function setQuality(level) {
  const detailMax = DETAIL_LEVEL[gfxSettings.detail] ?? 2;
  perf.level = clamp(Math.round(level), 0, detailMax);
  perf.gov.level = perf.level;
  const sh = shadowSpecFor(gfxSettings);
  theme.setQuality(perf.level, sh.size, sh.radius);
  const tier = GFX_PRESETS[GFX_LEVELS[perf.level]]; // the detail tier actually running (the governor may sit below detail)
  const hz = sh.on ? Math.min(sh.hz, tier.shadowHz || 60) : 60;
  shadowCad.interval = 1 / hz;
  theme.setShadowLite?.(perf.level === 0 || gfxSettings.shadows === 'low');
  const lod = tier.wheelLod;
  const hiCars = perf.level >= 2;
  const wShad = hiCars && sh.on;
  setCarHigh(hiCars);
  setWheelShadow(wShad);
  setWheelLod(lod); for (const m of meshes) { m.syncWheelLod?.(); m.syncShadow?.(wShad); } ghostMesh?.syncWheelLod?.();
  setBodyLod(tier.bodyLod); for (const m of meshes) m.syncBodyLod?.(); ghostMesh?.syncBodyLod?.();
  carFx.setQuality(perf.level, rainFxScale);
  if (sh.on) shadowCad.force();
}
function isLowTierBloom(s) { return s.bloom === 'low' && s.preset === 'low'; }
/** Apply a full graphics settings snapshot live without reload. */
function applySettings(next, prev = null, syncSave = true) {
  gfxSettings = next;
  gfx = next.preset;
  drawScale = DRAW_DIST_SCALE[next.drawDist] ?? 1;
  rainFxScale = WEATHER_FX_SCALE[next.weatherFx] ?? 1;

  const detailMax = DETAIL_LEVEL[next.detail] ?? 2;
  perf.gov.max = detailMax;
  perf.auto = !navigator.webdriver && !urlAutoLock && !!next.autoQuality;

  const postChanged = !prev || prev.aa !== next.aa || prev.ao !== next.ao || prev.bloom !== next.bloom || isLowTierBloom(prev) !== isLowTierBloom(next);
  if (postChanged) post?.setConfig(next);

  if (!prev || prev.dprCap !== next.dprCap) {
    resize();
    if (previewRenderer) previewRenderer.setPixelRatio(pixelRatioFor(window.devicePixelRatio || 1, next.dprCap));
  }

  if (!prev || prev.detail !== next.detail || (!next.autoQuality && prev.autoQuality)) {
    setQuality(detailMax);
  } else if (prev.shadows !== next.shadows) {
    setQuality(Math.min(perf.level, detailMax));
  }

  if (!prev || prev.weatherFx !== next.weatherFx) { theme?.setRainScale?.(rainFxScale); carFx.setQuality(perf.level, rainFxScale); }
  if (!prev || prev.drawDist !== next.drawDist) {
    theme?.setDrawScale?.(drawScale);
    camera.far = 1500 * drawScale;
    camera.updateProjectionMatrix();
  }
  if (postChanged) {
    theme?.applyMood?.(post);
    setCarEnv(scene.environment);
  }

  syncGfxUi();

  if (syncSave) {
    const presetName = normalizeGfx(next.preset);
    if (presetName && opts.gfx !== presetName) {
      opts.gfx = presetName;
      persistSettings();
    }
  }
}
/** Graphics quality preset: DPR cap, post chain, shadow size, prop density. Persisted with the other settings. */
function applyGfx(next, remember = true) {
  const lvl = normalizeGfx(next);
  if (!lvl) return gfx;
  if (remember) {
    const s = gfxStore.applyPreset(lvl);
    if (gfxSettings.preset !== s.preset) applySettings(s, gfxSettings, true);
    if (opts.gfx !== lvl) { opts.gfx = lvl; persistSettings(); }
  } else {
    applySettings({ ...presetSettings(lvl), showFps: gfxSettings.showFps }, gfxSettings, false);
  }
  return gfx;
}
function watchPerf(dt) {
  if (dt <= 0) return;
  const inst = 1 / dt;
  perf.fps += (inst - perf.fps) * (1 - Math.exp(-dt / 0.5)); // smoothed fps (~0.5 s time constant)
  if (!perf.auto || state === 'menu' || state === 'paused' || document.hidden) return;
  const lv = perf.gov.update(dt, perf.fps);
  if (lv !== null) setQuality(lv);
}

// ---------- loop ----------
let last = performance.now(), acc = 0, alpha = 1;
const perfMem = performance.memory || null; // Chrome only: lets perfStats() report JS-heap growth per frame
let viewPlayer = null; // player as rendered this frame (interpolated x/y/z/theta; everything else live)
const resnap = () => { if (race) { for (const c of race.cars) snapshot(c); alpha = 1; } };
/** Menu loop on non-race screens, race loop from GO, held while paused, off for the intro and countdown. */
function syncMusic() { audio.setMusic(musicForState(state, race?.phase)); }
function frame(now) {
  pollFrontPad(now);
  syncMusic();
  requestAnimationFrame(frame);
  if (!renderer) return; // gamepad menus and music above still run
  const rawDt = Math.max(0, (now - last) / 1000), dt = Math.min(0.05, rawDt); last = now;
  // A software GPU can spend well over 500ms on a heavy circuit. Dropping those frames
  // made perfStats() report 0 fps and 0 frames. Only real stalls (backgrounded tab) are ignored.
  if (rawDt > 0 && rawDt < 5) frameStats.add(rawDt * 1000, perfMem ? perfMem.usedJSHeapSize : -1);
  hudTimer -= dt;
  if (race && (state === 'racing' || state === 'paused')) handleActions();
  pitPadFrame();
  if (race && state === 'cinematic') {
    if (holdSim) { /* stationary opening frame for visual tests */ }
    else if (intro?.advance(Math.min(rawDt, 8.5))) finishIntro();
    if (intro) {
      const shot = cutsceneFrame(track, race.player, intro.elapsed, race.mode, opts);
      camera.position.fromArray(shot.position); camera.lookAt(...shot.target);
      camera.fov = shot.fov; camera.near = 0.3; camera.far = 2200 * drawScale; camera.updateProjectionMatrix();
      $('introShot').textContent = shot.phase === 'flyover' ? 'TRACK FLYOVER' : shot.phase === 'grid' ? 'ON THE GRID' : race.solo ? 'YOUR CHALLENGE' : `YOUR CAR  ·  START P${race.player.pos}`;
      $('introTitleCard').hidden = !shot.reveal;
    }
    raceFeel(dt);
  } else if (race && state === 'racing') {
    handleEvents();
    if (holdSim) { acc = 0; resnap(); }
    else {
      // fixed 60 Hz physics (max 5 steps/frame); rendering interpolates between the last two states
      const plan = planSteps(acc, Math.min(0.1, rawDt));
      acc = plan.acc;
      for (let i = 0; i < plan.n; i++) {
        for (const c of race.cars) snapshot(c);
        const p = race.player;
        if (!race.autopilot && !p.finished && !p.pit.stage) { const i = input.poll(), pi = p.input; pi.steer = i.steer; pi.throttle = i.throttle; pi.brake = i.brake; pi.boost = i.boost; }
        race.step(STEP);
      }
      alpha = acc / STEP;
    }
    if (race.rain !== wxRain || race.wetness !== wxWet) { wxRain = race.rain; wxWet = race.wetness; theme.setWeather({ rain: wxRain, wetness: wxWet }); setCarEnv(scene.environment); setCarWet(wxWet, theme.fx.time); } // the env probe & car rain sheen follow the weather
    else if (wxWet > 0.02) setCarWet(wxWet, theme.fx.time);
    const goLit = race.goFlash > 0;
    if (race.lights !== litN || goLit !== litGo) { litN = race.lights; litGo = goLit; theme.setStartLights(litN, litGo); }
    const p = race.player;
    raceFeel(dt); updateLights();
    if (p.finished && !finishedShown) { finishedShown = true; resultsTimer = setTimeout(() => { race.simulateToEnd(); showResults(); }, 2200); }
    if (hudTimer <= 0) { updateHud(); hudTimer = 0.05; }
    sectTimer -= dt; if (sectTimer < 0) $('sect').classList.remove('on');
    splitTimer -= dt; if (splitTimer < 0) $('split').textContent = '';
    msgTimer -= dt; if (msgTimer < 0) $('msg').textContent = race.phase === 'countdown' ? 'GET READY' : '';
    mmTimer -= rawDt; if (mmOn && mmTimer <= 0) { drawMinimap(); mmTimer = 1 / 30; } // 30 Hz is plenty for a 120 px map
  }
  updateBroadcast(state === 'paused' || (race && !race.solo && !intro && race.phase === 'countdown') ? 0 : Math.min(rawDt, 2));
  if (state === 'paused') {
    audio.engine(0, 1, 0, false);
  }
  if (state !== 'racing') { fxSpeed *= 0.8; fxBoost *= 0.8; fxTurnVel *= 0.8; kerbRumble *= 0.8; hitJolt *= 0.8; }
  if (state === 'menu' || state === 'daily' || state === 'leaderboard' || state === 'career' || state === 'standings' || state === 'profile') {
    // idle orbit over whichever circuit this screen is showing
    const t = now / 1000 * 0.08, c = track.at(((t * 300) % track.length));
    camera.position.set(c.x + 40, c.y + 30, c.z + 40); camera.lookAt(c.x, c.y, c.z);
    camera.fov = 58; camera.near = 0.5; camera.far = 1500 * drawScale; camera.updateProjectionMatrix();
    Object.assign(viewInfo, { x: c.x, y: c.y, z: c.z, sx: c.x, sz: c.z, half: 70, dist: 55 });
    theme.setPit(null);
  } else if (state === 'replay' && replayUi.update(Math.min(rawDt, 0.25), viewInfo)) {
    theme.setPit(null);
  } else if (race && state !== 'cinematic') {
    if (viewPlayer?.__src !== race.player) { viewPlayer = Object.create(race.player); viewPlayer.__src = race.player; }
    syncMeshes(state === 'racing' ? dt : 0, state === 'racing' ? Math.min(rawDt, 0.1) : 0); updateGuide(); updateCamera(dt);
    const p = race.player;
    const pitUi = !race.solo && race.phase === 'racing' && !p.pit.stage && (p.wear >= 0.68 || (p.tire === 'dry' && race.wetness >= 0.32) || (p.tire === 'wet' && race.wetness < 0.14));
    document.body.classList.toggle('broadcast-has-pit', pitUi);
    theme.setPit(p.pit.stage || p.pit.request ? { stage: p.pit.stage, request: p.pit.request, serv: p.pit.serv, choice: p.pit.choice, teamIndex: p.teamIndex, colors: { c1: p.team.c1, c2: p.team.c2 }, car: p.mesh } : null);
  }
  if (state === 'editor') renderPreview();
  theme.update(dt, camera, viewInfo);
  {
    const fxo = theme.fx, F = post.fx;
    F.speed = fxSpeed; F.boost = fxBoost; F.turnVel = fxTurnVel;
    F.blurQuality = perf.level; // 0 = Low (0 extra blur/CA/glare/droplet taps), 1 = Med (3-tap), 2 = High (7-tap directional/radial + lens refraction)
    F.rain = fxo.rain * rainFxScale; F.time = fxo.time; F.sat = fxo.sat; F.tint = fxo.tint;
    // Sync GPU particle shaders (sunlit smoke/spray + High-only GPU 3D rain sheet)
    const siAll = theme.getSunInfo?.();
    _fxSkyCol.setHex(theme.style?.hemi?.sky ?? 0xb6d4ff);
    carFx.setRenderState({
      height: VH * DPR,
      camPos: camera.position,
      rain: fxo.rain,
      night: !!theme.style?.night,
      sunCol: siAll?.color || null,
      skyCol: _fxSkyCol,
      fogCol: scene.fog?.color || null,
      fogNear: scene.fog?.near ?? 260,
      fogFar: scene.fog?.far ?? 1200,
    });
    // Project daytime sun into screen UV for tasteful anamorphic sun glare on Med/High (0 cost on Low / night / heavy rain)
    const si = perf.level > 0 ? siAll : null;
    if (si && !si.night && si.sunGlow > 0.05 && fxo.rain < 0.85) {
      camera.getWorldDirection(_camFwd);
      const facing = _camFwd.dot(si.dir);
      if (facing > 0.3) {
        _sunProj.copy(camera.position).addScaledVector(si.dir, 500).project(camera);
        const vis = smooth01(clamp((facing - 0.3) / 0.55, 0, 1)) * (1 - fxo.rain) * Math.min(1, si.sunGlow * 1.1) * 0.55 * (0.35 + 0.65 * camW.chase);
        F.sunX = _sunProj.x * 0.5 + 0.5;
        F.sunY = _sunProj.y * 0.5 + 0.5;
        F.sunVis = vis;
        F.sunCol[0] = si.color.r; F.sunCol[1] = si.color.g; F.sunCol[2] = si.color.b;
      } else F.sunVis = 0;
    } else F.sunVis = 0;
  }
  watchPerf(Math.min(0.5, rawDt));
  if (gfxSettings.showFps && fpsBadge) {
    fpsBadgeTimer -= rawDt;
    if (fpsBadgeTimer <= 0) {
      fpsBadgeTimer = 0.25;
      const n = Math.round(perf.fps);
      if (n !== lastFpsShown) { lastFpsShown = n; fpsBadge.textContent = n + ' FPS'; }
    }
  }
  if (gfxSettings.shadows !== 'off' && ((gfxSettings.shadows !== 'low' && perf.level > 0) || shadowCad.due(rawDt))) renderer.shadowMap.needsUpdate = true;
  renderer.info.autoReset = false; renderer.info.reset();
  post.render(rawDt);
  sceneCalls = renderer.info.render.calls; sceneTris = renderer.info.render.triangles;
}
requestAnimationFrame(frame);
refreshMenu();
focusPrimary();
dailyUi.refreshBoard();
followHash();
followAdminLaunch();
{ // a return from signing in lands on the home screen: show the profile it just signed in to
  const back = /[?&]code=/.test(location.search);
  const returnError = new URLSearchParams(location.search).get('error_description') || new URLSearchParams(location.hash.slice(1)).get('error_description') || '';
  account.init({ pending: signInPending(store, location), returnError }).then(() => {
    if ((back || returnError) && state === 'menu') showProfile();
    else if (state === 'profile') profileUi.refresh();
  });
}

// ---------- test/automation hook ----------
const q = new URLSearchParams(location.search);
if (q.get('touch') === '1') document.body.classList.add('touch');
if (q.get('autostart') === '1') (async () => {
  // dev server only: a daily-only map can be previewed before its day (production never fetches an unscheduled map this way)
  if (import.meta.env.DEV && dailyTracks.has(q.get('track'))) await dailyTracks.load(q.get('track'));
  startRace({
    ...(q.get('mode') ? { mode: q.get('mode') } : {}), ...(q.get('diff') ? { difficulty: q.get('diff') } : {}),
    ...(q.get('cls') ? { cls: q.get('cls') } : {}), ...(q.get('laps') ? { laps: +q.get('laps') } : {}),
    ...(q.get('track') ? { track: q.get('track') } : {}),
    weather: q.get('weather') || 'dry',
  });
  setAutopilot(true); // test convenience only; autopilot is off by default
  const cq = q.get('cam'); if (cq) setCamera(cq, true);
})();
if (q.get('camlog') === '1') setInterval(() => console.log('camlog', JSON.stringify(camDebug())), 1000);
if (q.get('q')) { urlAutoLock = true; perf.auto = false; setQuality(+q.get('q')); }
if (q.get('gfx')) { urlAutoLock = true; perf.auto = false; applyGfx(q.get('gfx'), false); }
window.__game = {
  /** hold the editor car at a yaw (radians) and camera height; null = the turntable */
  previewPose: (angle = null, high = null) => { previewAngle = angle; previewHigh = high; previewHold = angle === null ? null : 0; },
  startLights: () => race ? { phase: race.phase, lights: race.lights, go: race.phase !== 'countdown' && race.goFlash > 0 } : null,
  showResults: () => { if (!race) return; if (!race.solo) race.simulateToEnd(); showResults(); },
  broadcast: () => ({ mode: opts.mode, time: voiceTime, volume: opts.voiceVolume, muted: opts.voiceMuted, masterMuted: audio.muted, cutscenes: opts.cutscenes, introActive: !!intro, introTime: intro?.elapsed || 0, introSkipped: !!intro?.skipped, pending: { ...director.pending }, caption: document.querySelector('#voiceCaption .voice-text')?.textContent || '', channel: captionChannel, played: { ...director.lastPlayed }, degraded: voice.degraded }),
  feel: () => ({ fovKick, fxSpeed, shake }),
  camDebug,
  startRace: (o) => startRace(o), skipIntro, finishIntro, setBroadcastOption,
  setRain: (on) => { race?.setRain(on); if (race) { theme.setWeather({ rain: race.rain, wetness: race.wetness }); setCarEnv(scene.environment); } }, enterPit: () => { race && race.requestPit(race.player, true); },
  fps: () => perf.fps,
  /** colour line guide (test hook): setLineGuide(on) -> effective state (always false on HARD); lineGuide() -> status {enabled, hard, saved, level, reds, yellows, greens, v} */
  setLineGuide, lineGuide: () => ({ enabled: !!lineGuide?.mesh.visible, allowed: guideOn(), hard: opts.difficulty === 'hard', saved: opts.lineGuide, ...(lineGuide?.status || {}) }),
  setVibration, setGfx: applyGfx, gfx: () => gfx, vibration: () => !!opts.vibration,
  getGfxSettings: () => ({ ...gfxSettings }),
  setGfxSettings: (patch) => gfxStore.set(patch),
  applyGfxPreset: (name) => {
    const lvl = normalizeGfx(name);
    if (!lvl) return { ...gfxSettings };
    const next = gfxStore.applyPreset(lvl);
    if (gfxSettings.preset !== next.preset) applySettings(next, gfxSettings, true);
    if (opts.gfx !== lvl) { opts.gfx = lvl; persistSettings(); }
    return { ...gfxSettings };
  },
  carFx, boards: () => boards?.plan || [],
  /** frame-time stats over the last ~240 frames: {frames, avgMs, p95Ms, maxMs, fps, spikes, allocBytesPerFrame (-1 if unsupported)} + render size; reset=true clears the window */
  perfStats: (reset = false) => { const r = { ...frameStats.snapshot(), quality: perf.level, gfx, settings: { ...gfxSettings }, dpr: DPR, canvas: canvas.width + 'x' + canvas.height, drawCalls: sceneCalls, triangles: sceneTris }; if (reset) frameStats.reset(); return r; }, setAutopilot, toggleCamera, setCamera, setQuality, hold: (on = true) => { holdSim = !!on; },
  /** put the player in the pit box in the service state (crew visible, car jacked). hold freezes the sim for screenshots. */
  pitService: (choice = 'dry', serv = 1.2, hold = true) => {
    const p = race.player, T = track, s = T.boxU(p.teamIndex) - 0.6, sw = ((s % T.length) + T.length) % T.length, a = T.at(s, T.boxD(Math.floor(sw / T.ds) % T.n));
    p.x = a.x; p.z = a.z; p.y = a.y; p.theta = T.thetaAt(s); p.s = sw; p.idx = T.locateGlobal(a.x, a.z).i; p.v = 0; p.steer = 0;
    Object.assign(p.pit, { stage: 2, request: true, timer: 0, serv: choice ? serv : 0, choice: choice || null });
    holdSim = hold; cam.init = false; cam.yaw = p.theta; ov.yaw = p.theta; ov.lastX = undefined; resnap(); return { s: sw, x: a.x, z: a.z };
  }, setMute, setPaused, finishSession, showMenu, choosePitTire: (t) => race?.choosePitTire(t),
  /** advance simulation without rendering (seconds) */
  fastForward: (sec) => { for (let t = 0; t < sec; t += 1 / 60) race.step(1 / 60); handleEvents(); resnap(); },
  finishNow: () => { race.autopilot = true; },
  teleport: (s, d = 0) => { const p = race.player, a = track.at(s, d); p.x = a.x; p.y = carPose(track, s, undefined, d).y; p.z = a.z; p.d = d; p.theta = track.thetaAt(s); p.s = s; p.idx = track.locateGlobal(a.x, a.z).i; cam.init = false; cam.yaw = p.theta; resnap(); },
  save, opts, DIFFICULTY,
  get race() { return race; }, get camMix() { return 1 - camW.chase; }, get camMode() { return camMode; }, get quality() { return perf.level; },
  get track() { return track; }, get theme() { return theme; }, get career() { return career; },
  setTrack: (id) => { setTrack(id); persistSettings(); return track.id; },
  showCareer: () => { if (!career) career = newCareer({ difficulty: opts.difficulty, weather: opts.weather }, garage); saveCareer(store, career); showCareer(); },
  showStandings: () => showStandings(),
  showUpgrades: () => { upgradeReturn = 'career'; showUpgrades(); },
  showEditor: () => showEditor('menu'),
  seedCareer: () => {
    career = newCareer({ driverName: 'Casey Morrow', number: 17, team: { name: 'Northline Racing', livery: { pattern: 'chevrons', c1: 0xe8472a, c2: 0xffd24a, c3: 0x15151a, number: 17 } }, difficulty: opts.difficulty || 'normal' });
    const ids = career.rivals.map((r) => r.id);
    const rows = [{ id: 'player', isPlayer: true, pos: 2 }, ...ids.map((id, i) => ({ id, pos: i === 0 ? 1 : i + 2 }))];
    applyRaceResult(career, rows);
    career.upgradePoints = 14;
    saveCareer(store, career);
    garage = { driver: { ...career.driver }, team: career.team };
    saveGarage(store, garage);
    return career;
  },
  /** Mid-GP season with enough points that the scout line is visible. */
  seedCareerScout: () => {
    career = newCareer({ driverName: 'Casey Morrow', number: 17, team: { name: 'Northline Racing', livery: { pattern: 'chevrons', c1: 0xe8472a, c2: 0xffd24a, c3: 0x15151a, number: 17 } }, difficulty: 'normal' });
    const ids = career.rivals.map((r) => r.id);
    const finish = (pos) => {
      const rows = [{ id: 'player', isPlayer: true, pos }];
      let k = 0;
      for (let p = 1; p <= 10; p++) if (p !== pos) rows.push({ id: ids[k++], pos: p });
      applyRaceResult(career, rows);
    };
    finish(2); finish(3); finish(1);
    career.upgradePoints = 20;
    saveCareer(store, career);
    garage = { driver: { ...career.driver }, team: career.team };
    saveGarage(store, garage);
    return career;
  },
  /** Completed GP season at/above the Speedway offer threshold. */
  seedCareerOffer: () => {
    career = newCareer({ driverName: 'Casey Morrow', number: 17, team: { name: 'Northline Racing', livery: { pattern: 'chevrons', c1: 0xe8472a, c2: 0xffd24a, c3: 0x15151a, number: 17 } }, difficulty: 'normal' });
    const ids = career.rivals.map((r) => r.id);
    const finish = (pos) => {
      const rows = [{ id: 'player', isPlayer: true, pos }];
      let k = 0;
      for (let p = 1; p <= 10; p++) if (p !== pos) rows.push({ id: ids[k++], pos: p });
      applyRaceResult(career, rows);
    };
    for (let i = 0; i < 6; i++) finish(2);
    saveCareer(store, career);
    garage = { driver: { ...career.driver }, team: career.team };
    saveGarage(store, garage);
    return career;
  },
  showRecruit: () => showRecruit(),
  showDaily, startDaily, get replay() { return replayUi.state; }, get hasGhost() { return !!ghostMesh; }, get daily() { return { save: dailySave, run: dailyRun, today: dailyUi.today() }; },
  state: () => ({ state, phase: race?.phase, pos: race?.player.pos, lap: race?.player.laps, rain: race?.rain, wet: race?.wetness, tire: race?.player.tire, wear: race?.player.wear, pit: race?.player.pit.stage, autopilot: race?.autopilot, camMix: 1 - camW.chase, cam: camMode, quality: perf.level }),
};
