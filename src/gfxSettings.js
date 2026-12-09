// Persistent graphics settings store & sanitization. Pure logic (no DOM / Three.js imports), so it is unit-testable.
import { GFX_PRESETS, defaultGfx, normalizeGfx } from './gfx.js';

export const STORAGE_KEY = 'drive-gfx-v1';
export const VERSION = 1;
const LEGACY_SAVE_KEY = 'drive-save-v1';

export const GFX_FIELDS = Object.freeze({
  preset: Object.freeze({ type: 'enum', values: Object.freeze(['low', 'medium', 'high', 'custom']) }),
  dprCap: Object.freeze({ type: 'number', values: Object.freeze([1, 1.5, 2]) }),
  shadows: Object.freeze({ type: 'enum', values: Object.freeze(['off', 'low', 'medium', 'high']) }),
  aa: Object.freeze({ type: 'enum', values: Object.freeze(['off', 'fxaa', 'smaa']) }),
  ao: Object.freeze({ type: 'enum', values: Object.freeze(['off', 'half', 'full']) }),
  bloom: Object.freeze({ type: 'enum', values: Object.freeze(['off', 'low', 'high']) }),
  detail: Object.freeze({ type: 'enum', values: Object.freeze(['low', 'medium', 'high']) }),
  weatherFx: Object.freeze({ type: 'enum', values: Object.freeze(['off', 'reduced', 'full']) }),
  drawDist: Object.freeze({ type: 'enum', values: Object.freeze(['near', 'normal', 'far']) }),
  autoQuality: Object.freeze({ type: 'boolean', values: Object.freeze([false, true]) }),
  showFps: Object.freeze({ type: 'boolean', values: Object.freeze([false, true]) }),
});

export const DETAIL_LEVEL = Object.freeze({ low: 0, medium: 1, high: 2 });
export const WEATHER_FX_SCALE = Object.freeze({ off: 0, reduced: 0.5, full: 1 });
export const DRAW_DIST_SCALE = Object.freeze({ near: 0.7, normal: 1.0, far: 1.3 });

const FIELD_KEYS = Object.freeze(Object.keys(GFX_FIELDS));
// Fields that define a named preset (showFps is an overlay preference, not part of preset identity).
const PRESET_COMPARE_KEYS = Object.freeze([
  'dprCap', 'shadows', 'aa', 'ao', 'bloom', 'detail', 'weatherFx', 'drawDist', 'autoQuality',
]);

function buildPreset(name) {
  const lvl = normalizeGfx(name) || 'high';
  const p = GFX_PRESETS[lvl];
  return {
    preset: lvl,
    dprCap: p.dprCap,
    shadows: lvl,
    aa: p.aa,
    ao: p.ao === 'none' ? 'off' : p.aoScale < 1 ? 'half' : 'full',
    bloom: p.bloom.scale >= 1 ? 'high' : 'low',
    detail: lvl,
    weatherFx: lvl === 'low' ? 'reduced' : 'full',
    drawDist: lvl === 'low' ? 'near' : 'normal',
    autoQuality: lvl !== 'low',
    showFps: false,
  };
}

const PRESET_CACHE = Object.freeze({
  low: Object.freeze(buildPreset('low')),
  medium: Object.freeze(buildPreset('medium')),
  high: Object.freeze(buildPreset('high')),
});

/** Return a fresh settings object matching one of the named presets ('low' | 'medium' | 'high'). */
export function presetSettings(presetName) {
  const lvl = normalizeGfx(presetName) || 'high';
  return { ...PRESET_CACHE[lvl] };
}

/**
 * Device-appropriate defaults using defaultGfx from gfx.js.
 * Accepts either { phone, tablet } booleans or { touch, width, height } viewport hints.
 */
export function defaultSettings(env = {}) {
  if (!env || typeof env !== 'object') return presetSettings(defaultGfx());
  if (env.phone) return presetSettings(defaultGfx({ touch: true, width: 390, height: 844 }));
  if (env.tablet) return presetSettings(defaultGfx({ touch: true, width: 1180, height: 820 }));
  if ('touch' in env || 'width' in env || 'height' in env) {
    return presetSettings(defaultGfx({ touch: !!env.touch, width: env.width, height: env.height }));
  }
  return presetSettings(defaultGfx({ touch: false }));
}

function isValidField(key, val) {
  const spec = GFX_FIELDS[key];
  if (!spec) return false;
  if (spec.type === 'boolean') return typeof val === 'boolean';
  if (spec.type === 'number') return typeof val === 'number' && spec.values.includes(val);
  return typeof val === 'string' && spec.values.includes(val);
}

function matchesPreset(settings, presetName) {
  const ref = PRESET_CACHE[presetName];
  if (!ref) return false;
  for (let i = 0; i < PRESET_COMPARE_KEYS.length; i++) {
    const k = PRESET_COMPARE_KEYS[i];
    if (settings[k] !== ref[k]) return false;
  }
  return true;
}

/**
 * Validate every field against GFX_FIELDS, ignoring junk or unknown keys and falling back to `fallback`.
 * If any graphics field diverges from the named preset, `preset` is downgraded to `'custom'`.
 */
export function sanitize(raw, fallback) {
  const base = PRESET_CACHE.high;
  const fb = {};
  const fbSrc = fallback && typeof fallback === 'object' && !Array.isArray(fallback) ? fallback : null;
  for (let i = 0; i < FIELD_KEYS.length; i++) {
    const k = FIELD_KEYS[i];
    fb[k] = fbSrc && isValidField(k, fbSrc[k]) ? fbSrc[k] : base[k];
  }
  if (fb.preset !== 'custom' && !matchesPreset(fb, fb.preset)) fb.preset = 'custom';

  const src = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : null;
  const out = {};
  for (let i = 0; i < FIELD_KEYS.length; i++) {
    const k = FIELD_KEYS[i];
    out[k] = src && isValidField(k, src[k]) ? src[k] : fb[k];
  }
  if (out.preset !== 'custom' && !matchesPreset(out, out.preset)) {
    out.preset = 'custom';
  }
  return out;
}

/**
 * Load settings from storage, with try/catch and a one-time fallback to the legacy `save.settings.gfx`
 * level in `'drive-save-v1'` when `'drive-gfx-v1'` has not been stored yet.
 */
export function load(storage, env) {
  const fb = defaultSettings(env);
  try {
    const raw = storage?.getItem?.(STORAGE_KEY);
    if (raw != null && raw !== '') {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return sanitize(parsed, fb);
      }
      return fb;
    }
  } catch {
    return fb;
  }
  try {
    const legacyRaw = storage?.getItem?.(LEGACY_SAVE_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw);
      const lvl = normalizeGfx(legacy?.settings?.gfx);
      if (lvl) return presetSettings(lvl);
    }
  } catch {
    // Ignore corrupt legacy save or throwing storage.
  }
  return fb;
}

/** Persist sanitized settings (wrapped with `v: VERSION`) to storage. Returns true on success. */
export function save(storage, s) {
  try {
    if (!storage || typeof storage.setItem !== 'function') return false;
    const clean = sanitize(s);
    storage.setItem(STORAGE_KEY, JSON.stringify({ v: VERSION, ...clean }));
    return true;
  } catch {
    return false;
  }
}

/** Reactive settings store backed by storage. */
export function createGfxStore(storage, env) {
  let state = load(storage, env);
  const listeners = new Set();

  const get = () => ({ ...state });

  const commit = (next) => {
    const prev = state;
    let changed = false;
    for (let i = 0; i < FIELD_KEYS.length; i++) {
      const k = FIELD_KEYS[i];
      if (next[k] !== prev[k]) { changed = true; break; }
    }
    state = next;
    save(storage, state);
    if (changed) {
      for (const fn of [...listeners]) fn(get(), { ...prev });
    }
    return get();
  };

  const set = (patch) => {
    if (!patch || typeof patch !== 'object' || Array.isArray(patch)) return get();
    const next = sanitize({ ...state, ...patch }, state);
    return commit(next);
  };

  const applyPreset = (name) => {
    const lvl = normalizeGfx(name);
    if (!lvl) return get();
    const next = { ...presetSettings(lvl), showFps: state.showFps };
    return commit(next);
  };

  const reset = () => commit(defaultSettings(env));

  const subscribe = (fn) => {
    if (typeof fn !== 'function') return () => {};
    listeners.add(fn);
    return () => { listeners.delete(fn); };
  };

  return { get, set, applyPreset, reset, subscribe };
}
