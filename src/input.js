import { JOY, joystickSteer, clampKnob } from './joystick.js';
import { remapStick } from './feel.js';
/**
 * Xbox (standard mapping) driving layout. Every control is read independently each frame, so
 * holding boost (left hand) never affects gas (right trigger).
 *  steer: left stick X / D-pad left+right   gas: RT (7, analog)   brake: LT (6, analog)
 *  boost: LB (4) or LS click (10) or D-pad down (13)
 *  one-shots: X (2) pit, Y (3) camera, View/Back (8) autopilot, Menu/Start (9) pause
 *  pit lane (tyre picker only): left stick highlights DRY / WET, A (0) or X (2) confirms
 */
export const PAD = Object.freeze({ gas: 7, brake: 6, boostButtons: [4, 10, 13], left: 14, right: 15, confirm: 0, pit: 2, camera: 3, autopilot: 8, pause: 9 });
export const TRIGGER_DEADZONE = 0.06;
const trigger = (b) => { const v = b ? (b.value ?? (b.pressed ? 1 : 0)) : 0; return v > TRIGGER_DEADZONE ? v : 0; };
/** Name of the pit button (PAD.pit) on the connected controller: 'X', the square on PlayStation pads, or null without one. */
export function pitPadKey(pads) {
  const p = Array.from(pads || []).find((g) => g && g.connected);
  if (!p) return null;
  return /playstation|dualshock|dualsense|054c/i.test(p.id || '') ? '□' : 'X';
}
/** Left stick travel that moves the pit tyre highlight, and the travel it must fall back under before it can move again. */
export const PIT_STICK = Object.freeze({ push: 0.5, release: 0.3 });
/**
 * Pure step of the pit-lane tyre picker. DRY is left, WET is right; one move per push. The first sample, and the first
 * after a gap (primed false), only records what is already held, so a stick or button carried in does nothing.
 * `confirm` is true on a fresh A or X press.
 */
export function pitPickStep(prev, { x = 0, a = false, xBtn = false }) {
  const primed = !!prev?.primed;
  let hi = prev?.hi ?? null;
  let armed = primed ? prev.armed : Math.abs(x) < PIT_STICK.release;
  if (primed && armed && Math.abs(x) >= PIT_STICK.push) { hi = x < 0 ? 'dry' : 'wet'; armed = false; }
  else if (Math.abs(x) < PIT_STICK.release) armed = true;
  const confirm = primed && ((a && !prev.a) || (xBtn && !prev.xBtn));
  return { primed: true, hi, armed, a, xBtn, confirm };
}
/** Pure read of one gamepad snapshot -> driving axes. */
export function readPad(p) {
  const b = p?.buttons || [];
  let steer = remapStick(p?.axes?.[0] || 0);
  if (b[PAD.left]?.pressed) steer -= 1;
  if (b[PAD.right]?.pressed) steer += 1;
  return {
    steer,
    throttle: trigger(b[PAD.gas]),
    brake: trigger(b[PAD.brake]),
    boost: PAD.boostButtons.some((i) => !!b[i]?.pressed),
  };
}
/**
 * Cancel the browser's default for touches that start or end on a game control, so iOS Safari can't turn a double tap
 * into a text selection / magnifier loupe or a zoom. Pointer events still fire; the synthetic click does not.
 */
export function guardTouch(el) {
  if (!el) return;
  const stop = (e) => { if (e.cancelable) e.preventDefault(); };
  for (const t of ['touchstart', 'touchend']) el.addEventListener(t, stop, { passive: false });
}
// Keyboard, gamepad and touch input -> { steer, throttle, brake, boost } + one-shot actions.
export class Input {
  constructor(root = document) {
    this.keys = new Set();
    this.touch = { gas: false, brake: false, boost: false };
    this.actions = []; // queued one-shots: 'camera','autopilot','mute','pit','tire:dry','tire:wet','pause'
    this.padPrev = [];
    this.pit = null; // pit-lane tyre picker state (pitPickStep)
    this.out = { steer: 0, throttle: 0, brake: 0, boost: false };
    const GAME_KEYS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'];
    const typing = () => {
      const el = document.activeElement;
      return !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
    };
    addEventListener('keydown', (e) => {
      if (typing()) return;
      if (e.repeat) return;
      this.keys.add(e.code);
      if (GAME_KEYS.includes(e.code)) e.preventDefault();
      const map = { KeyC: 'camera', KeyT: 'autopilot', KeyM: 'mute', KeyP: 'pit', Digit1: 'tire:dry', Digit2: 'tire:wet', Escape: 'pause' };
      if (map[e.code]) this.actions.push(map[e.code]);
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    this.touch.steer = 0; // analog (floating joystick), -1..1
    this.holds = {};      // data-hold name -> Set of active pointerIds (each finger tracked separately)
    this.joyPointer = null;
    const releaseAll = () => {
      this.keys.clear();
      for (const k in this.touch) this.touch[k] = k === 'steer' ? 0 : false;
      for (const k in this.holds) this.holds[k].clear();
      root.querySelectorAll('[data-hold].down').forEach((el) => el.classList.remove('down'));
      this.joyPointer = null; this.joyHide?.();
    };
    this.releaseAll = releaseAll;
    addEventListener('blur', releaseAll);
    document.addEventListener('visibilitychange', () => { if (document.hidden) releaseAll(); });
    addEventListener('pagehide', releaseAll);

    // ---- iOS double-tap / pinch / gesture suppression ----
    const stop = (e) => e.preventDefault();
    for (const t of ['dblclick', 'gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(t, stop, { passive: false });
    let lastEnd = 0;
    document.addEventListener('touchend', (e) => { const n = performance.now(); if (n - lastEnd < 350) e.preventDefault(); lastEnd = n; }, { passive: false });
    document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
    document.addEventListener('contextmenu', (e) => { if (e.target.closest?.('#hud')) e.preventDefault(); });
    // swallow the synthetic click that follows a handled tap (never double fire touch+click)
    document.addEventListener('click', (e) => {
      if (e.target.closest?.('[data-tap]') && (e.detail !== 0 || performance.now() - this.lastTap < 600)) { e.preventDefault(); e.stopImmediatePropagation(); }
    }, true);
    this.lastTap = -1e9;

    // ---- hold buttons (GAS/BRK/BOOST): Pointer Events, one pointerId per finger ----
    root.querySelectorAll('[data-hold]').forEach((el) => {
      const k = el.dataset.hold, ids = (this.holds[k] = new Set());
      const sync = () => { const v = ids.size > 0; this.touch[k] = v; el.classList.toggle('down', v); };
      el.addEventListener('pointerdown', (e) => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch { /* synthetic */ } ids.add(e.pointerId); sync(); });
      for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(t, (e) => { ids.delete(e.pointerId); sync(); });
      el.addEventListener('contextmenu', (e) => e.preventDefault());
      guardTouch(el);
    });
    guardTouch(root.querySelector('#view'));

    // ---- floating joystick: left ~45% of the screen, horizontal drag -> analog steer ----
    const zone = root.getElementById?.('joyZone') ?? root.querySelector('#joyZone');
    const base = root.querySelector('#joyBase'), knob = root.querySelector('#joyKnob');
    if (zone && base && knob) {
      guardTouch(zone);
      let ox = 0, oy = 0;
      this.joyHide = () => { base.classList.remove('on'); knob.style.transform = 'translate(-50%,-50%)'; this.touch.steer = 0; };
      const move = (e) => {
        const [kx, ky] = clampKnob(e.clientX - ox, e.clientY - oy, JOY.radius);
        knob.style.transform = `translate(calc(-50% + ${kx}px), calc(-50% + ${ky}px))`;
        this.touch.steer = joystickSteer(e.clientX - ox);
      };
      zone.addEventListener('pointerdown', (e) => {
        if (this.joyPointer !== null) return;
        e.preventDefault();
        try { zone.setPointerCapture(e.pointerId); } catch { /* synthetic */ }
        this.joyPointer = e.pointerId;
        const r = zone.getBoundingClientRect();
        ox = Math.max(r.left + JOY.radius + 6, Math.min(r.right - JOY.radius - 6, e.clientX));
        oy = Math.max(JOY.radius + 6, Math.min(innerHeight - JOY.radius - 6, e.clientY));
        base.style.left = ox + 'px'; base.style.top = oy + 'px';
        base.classList.add('on'); move(e);
      });
      zone.addEventListener('pointermove', (e) => { if (e.pointerId === this.joyPointer) move(e); });
      const end = (e) => { if (e.pointerId !== this.joyPointer) return; this.joyPointer = null; this.joyHide(); };
      for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) zone.addEventListener(t, end);
    }
  }
  /** Bind a one-tap action on pointerup (single handler; the synthetic click is swallowed). Keyboard activation (click detail 0) still works. */
  onTap(el, fn) {
    if (!el) return;
    el.dataset.tap = '1';
    guardTouch(el); // the action runs on pointerup, so losing the synthetic click is fine
    let down = false;
    el.addEventListener('pointerdown', (e) => { down = true; e.stopPropagation(); });
    el.addEventListener('pointercancel', () => { down = false; });
    el.addEventListener('pointerleave', () => { down = false; });
    el.addEventListener('pointerup', (e) => { if (!down) return; down = false; e.preventDefault(); e.stopPropagation(); this.lastTap = performance.now(); fn(e); });
    el.addEventListener('click', (e) => { if (e.detail === 0 && performance.now() - this.lastTap > 600) fn(e); });
  }
  poll() {
    const k = this.keys, t = this.touch, o = this.out;
    let steer = (k.has('ArrowRight') || k.has('KeyD') ? 1 : 0) - (k.has('ArrowLeft') || k.has('KeyA') ? 1 : 0);
    steer += t.steer || 0;
    let throttle = k.has('ArrowUp') || k.has('KeyW') || t.gas ? 1 : 0;
    let brake = k.has('ArrowDown') || k.has('KeyS') || t.brake ? 1 : 0;
    let boost = k.has('ShiftLeft') || k.has('ShiftRight') || k.has('KeyB') || t.boost;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const p of pads) {
      if (!p || !p.connected) continue;
      const g = readPad(p);
      steer += g.steer; throttle = Math.max(throttle, g.throttle); brake = Math.max(brake, g.brake); boost = boost || g.boost;
      const prev = this.padPrev[p.index] || [];
      const edge = (i, name) => { if (p.buttons[i]?.pressed && !prev[i]) this.actions.push(name); };
      edge(PAD.camera, 'camera'); edge(PAD.pit, 'pit'); edge(PAD.autopilot, 'autopilot'); edge(PAD.pause, 'pause');
      this.padPrev[p.index] = p.buttons.map((b) => b.pressed);
    }
    o.steer = Math.max(-1, Math.min(1, steer)); o.throttle = throttle; o.brake = brake; o.boost = boost;
    return o;
  }
  /**
   * Gamepad read for the pit lane, where poll() is off: tyre picker only, no driving axes and no queued actions.
   * It keeps poll()'s button history current, so a button still held at pit exit is not seen as a new press.
   */
  pollPit() {
    let x = 0, a = false, xBtn = false;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const p of pads) {
      if (!p || !p.connected) continue;
      const ax = p.axes?.[0] || 0;
      if (Math.abs(ax) > Math.abs(x)) x = ax;
      a = a || !!p.buttons[PAD.confirm]?.pressed;
      xBtn = xBtn || !!p.buttons[PAD.pit]?.pressed;
      this.padPrev[p.index] = p.buttons.map((b) => b.pressed);
    }
    this.pit = pitPickStep(this.pit, { x, a, xBtn });
    return this.pit;
  }
  /** The picker is not being read this frame (pause, autopilot): keep the highlight, ignore whatever is held on return. */
  holdPit() { if (this.pit) this.pit.primed = false; }
  /** Read live, not from poll(): poll() pauses on autopilot and in the pit lane, and the label must still follow the pad. */
  get pitKey() { return pitPadKey(navigator.getGamepads ? navigator.getGamepads() : []); }
  takeActions() { const a = this.actions; this.actions = []; return a; }
}
