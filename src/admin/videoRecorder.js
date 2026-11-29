// Records a day's fastest laps as one video, in the browser: the circuit and the replay's cars are drawn with
// WebGL, copied under the broadcast graphics onto a 2D canvas, and that canvas goes to MediaRecorder. Nothing is
// sent anywhere. Loaded only when the admin asks for a video (it brings three.js and the themes with it).
import * as THREE from 'three';
import { Track } from '../track.js';
import { findTrack } from '../tracks/index.js';
import { dailyTracks } from '../tracks/daily/index.js';
import { createTheme } from '../themes/index.js';
import { PostFx } from '../postfx.js';
import { GFX_PRESETS } from '../gfx.js';
import { carPose } from '../pose.js';
import { springField } from '../chaseCam.js';
import { dailyMap, dailyNumber } from '../daily/schedule.js';
import { formatDay } from '../daily/date.js';
import { twistLabel } from '../daily/view.js';
import { runPose } from '../daily/replayModel.js';
import { createReplayCars } from '../daily/replayCars.js';
import { LEAD_S, leaderIndex, videoPlan } from './videoModel.js';
import { drawOverlay } from './videoOverlay.js';

export const WIDTH = 1280, HEIGHT = 720;
const FPS = 30, BITS_PER_SECOND = 8_000_000, GFX = 'medium', FOV = 58;
const RELOCATE_M = 30;  // as in the replay screen: a pose this far from its hinted track sample is searched for again
// the camera rides along the road behind the followed car (so it stays between the walls), high enough to see the pack
const CAM_BACK = 17, CAM_UP = 6.2, LOOK_AHEAD = 7, LOOK_UP = 0.6;
const CUT_EASE = 3;     // 1/s: how fast the camera glides over to the next car when its car finishes

/** The 3D scene of one day's video. draw(clipSeconds, dt) paints one finished frame onto `g`. */
export function createStage(g, { dayId, map, def, runs }) {
  const renderer = new THREE.WebGLRenderer({ canvas: document.createElement('canvas'), antialias: false, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.setPixelRatio(1);
  renderer.setSize(WIDTH, HEIGHT, false);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, WIDTH / HEIGHT, 0.5, 3200);
  const post = new PostFx(renderer, scene, camera);
  scene.environment = post.env('room');
  post.setSize(WIDTH, HEIGHT, 1);
  post.setGfx(GFX);
  const preset = GFX_PRESETS[GFX];
  const track = new Track(def);
  const theme = createTheme(def.theme);
  theme.build(scene, track);
  theme.setQuality(2, preset.shadow, preset.shadowRadius);
  theme.applyMood?.(post);
  theme.setWeather({ rain: 0, wetness: map.twist === 'rain' ? 1 : 0 });
  theme.setStartLights(0, false);
  theme.setPit(null);
  const cars = createReplayCars(runs.map((r) => r.color));
  scene.add(cars.group);

  const info = {
    title: def.name.toUpperCase(),
    subtitle: [dailyNumber(dayId) >= 1 ? `DAILY #${dailyNumber(dayId)}` : 'DAILY', `${formatDay(dayId)}, ${dayId.slice(0, 4)}`, twistLabel(map)].join('  ·  '),
  };
  const hints = runs.map(() => 0), road = { y: 0, pitch: 0, roll: 0 }, pose = {}, v = new THREE.Vector3();
  const side = { d: null }, eye = new THREE.Vector3(), look = new THREE.Vector3(), eyeLag = new THREE.Vector3(), lookLag = new THREE.Vector3();
  const aimed = new THREE.Vector3();
  let followed = -1;

  /** Car i at race time t on the road, or null once its lap is over. */
  function place(i, t) {
    const p = runPose(runs[i], t, pose);
    if (!p) return null;
    let loc = track.locate(p.x, p.z, hints[i], undefined, 30);
    if (Math.hypot(p.x - track.px[loc.i], p.z - track.pz[loc.i]) > RELOCATE_M) loc = track.locateGlobal(p.x, p.z);
    hints[i] = loc.i;
    const { x, z, theta } = p, { s, d, i: idx } = loc;
    carPose(track, s, road, d);
    return { x, y: road.y, z, theta, pitch: road.pitch, s, d };
  }

  return {
    draw(clip, dt) {
      const t = Math.max(0, clip - LEAD_S), leader = leaderIndex(runs, t);
      // once everyone is home, the last car stays on screen where it crossed the line
      const poses = runs.map((r, i) => place(i, i === leader ? Math.min(t, r.time - 0.001) : t));
      poses.forEach((p, i) => cars.set(i, p, 1));
      cars.commit();

      const car = poses[leader];
      if (side.d === null) side.d = car.d; else springField(side, 'd', car.d, 3, dt);
      track.at(car.s - CAM_BACK, side.d * 0.6, eye).y += CAM_UP;
      track.at(car.s + LOOK_AHEAD, side.d * 0.5, look).y += LOOK_UP;
      if (followed >= 0 && followed !== leader) { eyeLag.copy(camera.position).sub(eye); lookLag.copy(aimed).sub(look); }
      followed = leader;
      const fade = Math.exp(-dt * CUT_EASE);
      eye.add(eyeLag.multiplyScalar(fade)); look.add(lookLag.multiplyScalar(fade));
      camera.position.copy(eye); camera.lookAt(aimed.copy(look));
      camera.updateMatrixWorld();

      theme.update(dt, camera, { x: car.x, y: car.y, z: car.z, sx: car.x, sz: car.z, half: preset.shadowHalf, dist: eye.distanceTo(look) });
      const fx = theme.fx, F = post.fx;
      F.speed = 0; F.rain = fx.rain; F.time = fx.time; F.sat = fx.sat; F.tint = fx.tint;
      renderer.shadowMap.needsUpdate = true;
      post.render(dt);
      // copied in the same task as the render, while the WebGL drawing buffer still holds the frame
      g.drawImage(renderer.domElement, 0, 0, WIDTH, HEIGHT);
      const labels = [];
      poses.forEach((p, i) => {
        if (!p) return;
        v.set(p.x, p.y + 1.7, p.z);
        if (v.distanceTo(camera.position) > 160) return;
        v.project(camera);
        if (v.z < 1 && Math.abs(v.x) < 0.96 && Math.abs(v.y) < 0.9) labels.push({ i, x: ((v.x + 1) * WIDTH) / 2, y: ((1 - v.y) * HEIGHT) / 2 });
      });
      drawOverlay(g, WIDTH, { info, runs, t, leader, labels });
    },
    dispose() {
      scene.remove(cars.group); cars.dispose();
      theme.dispose();
      post.dispose();
      renderer.dispose();
      renderer.forceContextLoss(); // a browser only allows a handful of live WebGL contexts
    },
  };
}

/** Runs the clip in real time into a MediaRecorder. Pauses both while the tab is hidden. -> Blob */
function capture(canvas, stage, duration, type, { signal, onTime }) {
  return new Promise((resolve, reject) => {
    const stream = canvas.captureStream(FPS);
    let recorder, frame = 0, clip = 0, last = null, over = false;
    const chunks = [];
    const finish = (error) => {
      if (over) return;
      over = true;
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', onVisibility);
      signal?.removeEventListener('abort', onAbort);
      if (recorder && recorder.state !== 'inactive') recorder.stop();
      for (const track of stream.getTracks()) track.stop();
      if (error) reject(error);
    };
    const onAbort = () => finish(new DOMException('Recording cancelled', 'AbortError'));
    // animation frames stop in a hidden tab, so the recording waits too instead of holding a frozen picture
    const onVisibility = () => {
      if (document.hidden && recorder.state === 'recording') recorder.pause();
      else if (!document.hidden && recorder.state === 'paused') { last = null; recorder.resume(); }
      onTime(clip, document.hidden);
    };
    const tick = (now) => {
      if (over) return;
      try {
        // the clip follows the wall clock, as the recording does: a slow device drops frames but keeps true speed
        const dt = last === null ? 0 : Math.max(0, (now - last) / 1000);
        last = now;
        clip = Math.min(duration, clip + dt);
        stage.draw(clip, Math.min(dt, 0.1));
        onTime(clip, false);
        if (clip < duration) frame = requestAnimationFrame(tick);
        else frame = requestAnimationFrame(() => recorder.stop()); // one more frame for the last picture to be taken
      } catch (e) { finish(e); }
    };
    try {
      stage.draw(0, 0); // compiles the shaders before the clock starts, and gives the stream its first picture
      recorder = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: BITS_PER_SECOND });
      recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      recorder.onerror = (e) => finish(new Error(`The browser's recorder failed: ${e.error?.message || 'unknown error'}`));
      recorder.onstop = () => {
        if (over) return; // cancelled or failed
        if (clip < duration) { finish(new Error('The browser stopped recording early.')); return; }
        finish();
        const blob = new Blob(chunks, { type: (recorder.mimeType || type).split(';')[0] });
        if (blob.size) resolve(blob); else reject(new Error('The browser recorded an empty file.'));
      };
      if (signal?.aborted) { onAbort(); return; }
      signal?.addEventListener('abort', onAbort);
      document.addEventListener('visibilitychange', onVisibility);
      recorder.start(1000);
      if (document.hidden) recorder.pause();
      frame = requestAnimationFrame(tick);
    } catch (e) { finish(e); }
  });
}

/**
 * Record day `dayId` from its drive_admin_day_paths rows onto `canvas` (which shows it as it goes).
 * type: from recordingSupport(). onTime(seconds, duration, paused). Aborting `signal` rejects with AbortError.
 */
export async function recordDayVideo({ canvas, dayId, rows, type, signal, onTime = () => {} }) {
  const map = dailyMap(dayId);
  if (dailyTracks.has(map.trackId)) await dailyTracks.load(map.trackId);
  const def = findTrack(map.trackId);
  if (!def) throw new Error(`Couldn't load the track "${map.trackId}".`);
  const { runs, duration } = videoPlan(rows, def.id);
  if (!runs.length) throw new Error('No readable laps on this day\'s track.');
  signal?.throwIfAborted();
  canvas.width = WIDTH; canvas.height = HEIGHT;
  const stage = createStage(canvas.getContext('2d'), { dayId, map, def, runs });
  try {
    return await capture(canvas, stage, duration, type, { signal, onTime: (t, paused) => onTime(t, duration, paused) });
  } finally {
    stage.dispose();
  }
}
