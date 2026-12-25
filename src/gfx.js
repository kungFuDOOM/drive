// Graphics quality presets (Low / Medium / High). Pure data + picking logic, no WebGL, so it is unit-testable.
export const GFX_LEVELS = ['low', 'medium', 'high'];
export const GFX_LABEL = { low: 'LOW', medium: 'MED', high: 'HIGH' };

/**
 * dprCap: max device pixel ratio; shadow: sun shadow map size; ao: 'none' | 'gtao' (+ aoScale = fraction of full res);
 * shadowHalf: chase-camera sun shadow half-extent in m (smaller = sharper texels); shadowRadius: PCF penumbra in shadow texels; shadowHz: sun shadow re-render rate when the governor sits on the lowest level (higher levels render every frame);
 * wheelLod: 1 = low-poly wheels (20 segments, 2 shoulder rings), 0 = full; bodyLod: 1 = lighter single-loft car body (< 1400 tris), 0 = full 2x loft; bloomMin: bloom is skipped when strength x mood < this;
 * bloom: { strength, radius, threshold (in displayed linear HDR: ~1.0 = only emissives bloom), scale } (scale = fraction of full res); aa: 'fxaa' | 'smaa'; props: theme prop density level (0..2).
 */
export const GFX_PRESETS = {
  low: { dprCap: 1, shadow: 1024, shadowHalf: 50, shadowRadius: 1, shadowHz: 30, wheelLod: 1, bodyLod: 1, bloomMin: 0.15, ao: 'none', aoScale: 0, bloom: { strength: 0.32, radius: 0.2, threshold: 1.0, scale: 0.35 }, aa: 'fxaa', props: 0 },
  medium: { dprCap: 1.5, shadow: 1536, shadowHalf: 45, shadowRadius: 2, shadowHz: 60, wheelLod: 0, bodyLod: 0, bloomMin: 0.15, ao: 'gtao', aoScale: 0.5, bloom: { strength: 0.38, radius: 0.32, threshold: 1.0, scale: 0.5 }, aa: 'smaa', props: 1 },
  high: { dprCap: 2, shadow: 3072, shadowHalf: 34, shadowRadius: 3.6, shadowHz: 60, wheelLod: 0, bodyLod: 0, bloomMin: 0.15, ao: 'gtao', aoScale: 1, bloom: { strength: 0.46, radius: 0.42, threshold: 1.0, scale: 1 }, aa: 'smaa', props: 2 },
};

export const normalizeGfx = (v) => (GFX_LEVELS.includes(v) ? v : null);
export const gfxIndex = (v) => Math.max(0, GFX_LEVELS.indexOf(v));

/** Phones and small touch screens start on Low, tablets on Medium, everything else on High. */
export function defaultGfx({ touch = false, width = 1280, height = 720 } = {}) {
  if (!touch) return 'high';
  return Math.min(width, height) <= 520 || Math.max(width, height) <= 960 ? 'low' : 'medium';
}

/** Effective pixel ratio: the device's, capped by the preset or an explicit numeric cap. */
export const pixelRatioFor = (dpr, gfx) => {
  const cap = typeof gfx === 'number' ? gfx : (gfx && typeof gfx === 'object' ? gfx.dprCap : GFX_PRESETS[gfx]?.dprCap);
  return Math.max(1, Math.min(dpr || 1, cap ?? 1));
};
