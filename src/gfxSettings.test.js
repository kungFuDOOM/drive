import { describe, it, expect, vi } from 'vitest';
import { GFX_PRESETS, pixelRatioFor } from './gfx.js';
import {
  STORAGE_KEY,
  VERSION,
  GFX_FIELDS,
  presetSettings,
  defaultSettings,
  sanitize,
  load,
  save,
  createGfxStore,
} from './gfxSettings.js';

function memStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { map.set(k, String(v)); },
    removeItem: (k) => { map.delete(k); },
    _map: map,
  };
}

function throwingStorage() {
  return {
    getItem() { throw new Error('storage blocked'); },
    setItem() { throw new Error('quota exceeded'); },
  };
}

describe('gfxSettings presets & defaults', () => {
  it('exposes storage key, version and all expected field descriptors', () => {
    expect(STORAGE_KEY).toBe('drive-gfx-v1');
    expect(VERSION).toBe(1);
    expect(Object.keys(GFX_FIELDS).sort()).toEqual([
      'aa', 'ao', 'autoQuality', 'bloom', 'detail', 'dprCap', 'drawDist', 'preset', 'shadows', 'showFps', 'weatherFx',
    ]);
  });

  it('presetSettings matches the specified low / medium / high tables and agrees with GFX_PRESETS', () => {
    const low = presetSettings('low');
    expect(low).toEqual({
      preset: 'low', dprCap: 1, shadows: 'low', aa: 'fxaa', ao: 'off', bloom: 'low',
      detail: 'low', weatherFx: 'reduced', drawDist: 'near', autoQuality: false, showFps: false,
    });
    expect(low.dprCap).toBe(GFX_PRESETS.low.dprCap);
    expect(low.aa).toBe(GFX_PRESETS.low.aa);

    const med = presetSettings('medium');
    expect(med).toEqual({
      preset: 'medium', dprCap: 1.5, shadows: 'medium', aa: 'smaa', ao: 'half', bloom: 'low',
      detail: 'medium', weatherFx: 'full', drawDist: 'normal', autoQuality: true, showFps: false,
    });
    expect(med.dprCap).toBe(GFX_PRESETS.medium.dprCap);
    expect(med.aa).toBe(GFX_PRESETS.medium.aa);

    const high = presetSettings('high');
    expect(high).toEqual({
      preset: 'high', dprCap: 2, shadows: 'high', aa: 'smaa', ao: 'full', bloom: 'high',
      detail: 'high', weatherFx: 'full', drawDist: 'normal', autoQuality: true, showFps: false,
    });
    expect(high.dprCap).toBe(GFX_PRESETS.high.dprCap);
    expect(high.aa).toBe(GFX_PRESETS.high.aa);

    // returns fresh copies
    low.dprCap = 2;
    expect(presetSettings('low').dprCap).toBe(1);
  });

  it('defaultSettings maps phone -> low, tablet -> medium, desktop -> high via defaultGfx', () => {
    expect(defaultSettings({ phone: true })).toEqual(presetSettings('low'));
    expect(defaultSettings({ tablet: true })).toEqual(presetSettings('medium'));
    expect(defaultSettings({ phone: false, tablet: false })).toEqual(presetSettings('high'));
    expect(defaultSettings()).toEqual(presetSettings('high'));
    expect(defaultSettings({ touch: true, width: 390, height: 844 })).toEqual(presetSettings('low'));
    expect(defaultSettings({ touch: true, width: 1180, height: 820 })).toEqual(presetSettings('medium'));
    expect(defaultSettings({ touch: false, width: 1440, height: 900 })).toEqual(presetSettings('high'));
  });

  it('pixelRatioFor accepts both preset names and numeric dprCap values', () => {
    expect(pixelRatioFor(3, 'low')).toBe(1);
    expect(pixelRatioFor(3, 1)).toBe(1);
    expect(pixelRatioFor(3, 1.5)).toBe(1.5);
    expect(pixelRatioFor(3, 2)).toBe(2);
    expect(pixelRatioFor(1, 2)).toBe(1);
  });
});

describe('sanitize & custom detection', () => {
  it('validates each enum/bool, ignores junk values and strips unknown keys', () => {
    const fb = presetSettings('medium');
    const clean = sanitize({
      preset: 'ultra',
      dprCap: 3,
      shadows: 'max',
      aa: 'msaa',
      ao: 2,
      bloom: true,
      detail: '',
      weatherFx: 'extreme',
      drawDist: null,
      autoQuality: 'yes',
      showFps: 1,
      extraJunk: 'ignored',
      __proto__: { polluted: true },
    }, fb);
    expect(clean).toEqual(fb);
    expect('extraJunk' in clean).toBe(false);
    expect(({}).polluted).toBeUndefined();
  });

  it('handles non-object / null / array raw inputs safely', () => {
    const fb = presetSettings('low');
    for (const bad of [null, undefined, 42, 'low', true, ['low']]) {
      expect(sanitize(bad, fb)).toEqual(fb);
    }
  });

  it('sets preset to custom when any graphics field diverges from the named preset', () => {
    const high = presetSettings('high');
    expect(sanitize({ ...high, shadows: 'off' }, high).preset).toBe('custom');
    expect(sanitize({ ...high, dprCap: 1 }, high).preset).toBe('custom');
    expect(sanitize({ ...high, aa: 'off' }, high).preset).toBe('custom');
    expect(sanitize({ ...high, ao: 'half' }, high).preset).toBe('custom');
    expect(sanitize({ ...high, bloom: 'off' }, high).preset).toBe('custom');
    expect(sanitize({ ...high, detail: 'medium' }, high).preset).toBe('custom');
    expect(sanitize({ ...high, weatherFx: 'off' }, high).preset).toBe('custom');
    expect(sanitize({ ...high, drawDist: 'far' }, high).preset).toBe('custom');
    expect(sanitize({ ...high, autoQuality: false }, high).preset).toBe('custom');
  });

  it('keeps the named preset when only showFps changes', () => {
    for (const name of ['low', 'medium', 'high']) {
      const p = presetSettings(name);
      const next = sanitize({ ...p, showFps: true }, p);
      expect(next.preset).toBe(name);
      expect(next.showFps).toBe(true);
    }
  });
});

describe('load / save persistence & error handling', () => {
  it('round-trips every preset and custom combination cleanly', () => {
    const st = memStorage();
    for (const name of ['low', 'medium', 'high']) {
      const p = { ...presetSettings(name), showFps: name === 'medium' };
      expect(save(st, p)).toBe(true);
      expect(JSON.parse(st.getItem(STORAGE_KEY)).v).toBe(VERSION);
      expect(load(st, { phone: true })).toEqual(p);
    }
    const custom = sanitize({ ...presetSettings('high'), shadows: 'off', drawDist: 'far', showFps: true });
    expect(custom.preset).toBe('custom');
    expect(save(st, custom)).toBe(true);
    expect(load(st)).toEqual(custom);
  });

  it('falls back once to legacy drive-save-v1 settings.gfx when drive-gfx-v1 is missing', () => {
    const st = memStorage({
      'drive-save-v1': JSON.stringify({ v: 1, settings: { gfx: 'low' } }),
    });
    expect(load(st, { phone: false })).toEqual(presetSettings('low'));

    // Once drive-gfx-v1 exists, legacy drive-save-v1 is ignored
    save(st, presetSettings('high'));
    expect(load(st, { phone: false })).toEqual(presetSettings('high'));
  });

  it('recovers cleanly from corrupt storage JSON or non-object payloads', () => {
    const env = { tablet: true };
    for (const raw of ['{broken', 'null', '123', '"high"', '[1,2,3]']) {
      const st = memStorage({ [STORAGE_KEY]: raw });
      expect(load(st, env)).toEqual(presetSettings('medium'));
    }
    const badLegacy = memStorage({ 'drive-save-v1': '{not-json' });
    expect(load(badLegacy, env)).toEqual(presetSettings('medium'));
  });

  it('handles storage throwing and null/undefined storage without throwing', () => {
    const bad = throwingStorage();
    expect(() => load(bad, { phone: true })).not.toThrow();
    expect(load(bad, { phone: true })).toEqual(presetSettings('low'));
    expect(() => save(bad, presetSettings('high'))).not.toThrow();
    expect(save(bad, presetSettings('high'))).toBe(false);

    expect(load(null, { tablet: true })).toEqual(presetSettings('medium'));
    expect(save(null, presetSettings('high'))).toBe(false);
  });
});

describe('createGfxStore', () => {
  it('supports get, set, applyPreset (preserving showFps), reset, and subscribe', () => {
    const st = memStorage();
    const store = createGfxStore(st, { phone: false });
    expect(store.get()).toEqual(presetSettings('high'));

    const events = [];
    const unsub = store.subscribe((next, prev) => events.push({ next, prev }));

    // Toggling showFps keeps preset
    store.set({ showFps: true });
    expect(store.get().showFps).toBe(true);
    expect(store.get().preset).toBe('high');
    expect(events).toHaveLength(1);

    // Changing a graphics field switches preset to custom
    store.set({ shadows: 'off', weatherFx: 'off' });
    expect(store.get().preset).toBe('custom');
    expect(store.get().shadows).toBe('off');
    expect(store.get().weatherFx).toBe('off');
    expect(events).toHaveLength(2);

    // applyPreset preserves showFps
    store.applyPreset('low');
    expect(store.get()).toEqual({ ...presetSettings('low'), showFps: true });
    expect(events).toHaveLength(3);

    // Invalid preset or junk-only patch is a no-op (does not notify)
    store.applyPreset('ultra');
    store.set({ bloom: 'nope', foo: 'bar' });
    expect(events).toHaveLength(3);

    // reset restores device defaults (including showFps: false)
    store.reset();
    expect(store.get()).toEqual(presetSettings('high'));
    expect(events).toHaveLength(4);

    // Unsubscribe stops notifications
    unsub();
    store.applyPreset('medium');
    expect(store.get().preset).toBe('medium');
    expect(events).toHaveLength(4);

    // Persisted state survives new store instance
    const store2 = createGfxStore(st, { phone: true });
    expect(store2.get()).toEqual(presetSettings('medium'));
  });

  it('continues working in-memory when storage throws on read/write', () => {
    const store = createGfxStore(throwingStorage(), { phone: true });
    expect(store.get()).toEqual(presetSettings('low'));
    store.set({ bloom: 'off', showFps: true });
    expect(store.get().bloom).toBe('off');
    expect(store.get().preset).toBe('custom');
    expect(store.get().showFps).toBe(true);
    store.applyPreset('high');
    expect(store.get()).toEqual({ ...presetSettings('high'), showFps: true });
  });
});
