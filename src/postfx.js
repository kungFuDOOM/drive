// Post-processing pipeline (EffectComposer): scene -> GTAO -> bloom -> filmic tone map + sRGB -> colour grade / weather overlay -> AA.
// The renderer itself stays at full device resolution (capped DPR per quality preset); there is no low-res target any more.
//
// Exposure lives in the OutputPass (renderer.toneMappingExposure). The bloom threshold is divided by the exposure so it is
// measured in what the viewer sees: with a threshold of ~1.0 only emissive / HDR sources (lamps, neon, sun glints) bloom,
// lit white paint, concrete, road lines and snow (which the themes keep below ~0.85) never do.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { FXAAPass } from 'three/examples/jsm/postprocessing/FXAAPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GFX_PRESETS } from './gfx.js';

/**
 * Display-space grade + weather / speed / motion-blur overlay (runs after tone mapping, so nothing here can bloom or clip in HDR):
 * - Cheap quality-scaled radial speed motion blur + subtle edge chromatic dispersion at top speed / boost (0 taps on Low)
 * - Subtle anamorphic sun glare when driving toward a low clear sun (0 cost on Low / overcast / night)
 * - Filmic split-tone grade (warm sunlit highlights, crisp cool shadows), gentle S-curve contrast, per-theme tint, soft vignette
 * - Multi-layer diagonal rain streaks + subtle wet-lens edge glints, and tapered edge speed lines.
 */
export const GradeShader = {
  uniforms: {
    tDiffuse: { value: null }, res: { value: new THREE.Vector2(1280, 720) }, rain: { value: 0 }, time: { value: 0 }, sat: { value: 1 },
    contrast: { value: 1 }, vignette: { value: 0.18 }, tint: { value: new THREE.Vector3(1, 1, 1) }, speed: { value: 0 },
    blurQuality: { value: 2 }, // 0 = off (Low), 1 = 3 taps (Med), 2 = 7-tap directional/radial motion blur (High)
    boost: { value: 0 }, // 0..1 extra boost / tow punch
    turnVel: { value: 0 }, // smoothed camera yaw rate (-1..1) for directional cornering motion blur on High
    sunPos: { value: new THREE.Vector2(0.5, 0.5) }, sunVis: { value: 0 }, sunCol: { value: new THREE.Vector3(1.0, 0.85, 0.65) },
  },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 res; uniform float rain, time, sat, speed, contrast, vignette, blurQuality, boost, turnVel, sunVis;
    uniform vec3 tint, sunCol; uniform vec2 sunPos; varying vec2 vUv;
    float h11(float n){ return fract(sin(n*91.345)*47453.5453); }
    float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    void main(){
      vec2 dv = (vUv - 0.5) * vec2(res.x / res.y, 1.0);
      float rr = length(dv);
      // Elliptical clarity mask: keeps the centre of the screen and the player car crisp while edges carry motion & rain optics
      vec2 carBias = (vUv - vec2(0.5, 0.44)) * vec2(res.x / res.y * 0.86, 1.15);
      float clearR = length(carBias);
      vec4 s = texture2D(tDiffuse, vUv);
      vec3 c = s.rgb;
      // Quality-scaled speed & cornering motion blur + subtle peripheral chromatic dispersion (0 taps on Low)
      float turnAmt = blurQuality > 1.5 ? min(1.0, abs(turnVel) * 0.55) : 0.0;
      float blurAmt = (speed * 0.72 + boost * 0.48 + turnAmt * 0.24) * smoothstep(0.24, 0.90, clearR);
      if (blurQuality > 0.5 && blurAmt > 0.015) {
        vec2 radDir = (vUv - 0.5) * (0.011 + 0.008 * boost);
        if (blurQuality > 1.5) {
          // 7-tap High quality radial + directional cornering motion blur (centre stays readable)
          vec2 dir = (radDir + vec2(turnVel * 0.009, 0.0)) * blurAmt;
          vec3 acc = c * 0.24;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 0.26, 0.001, 0.999)).rgb * 0.19;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 0.54, 0.001, 0.999)).rgb * 0.16;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 0.84, 0.001, 0.999)).rgb * 0.13;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 1.16, 0.001, 0.999)).rgb * 0.11;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 1.50, 0.001, 0.999)).rgb * 0.08;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 1.86, 0.001, 0.999)).rgb * 0.055;
          acc += texture2D(tDiffuse, clamp(vUv + dir * 0.28, 0.001, 0.999)).rgb * 0.035;
          c = acc;
        } else {
          // 3-tap Medium quality radial motion blur
          vec2 dir = radDir * blurAmt;
          vec3 acc = c * 0.34;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 0.55, 0.001, 0.999)).rgb * 0.30;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 1.15, 0.001, 0.999)).rgb * 0.22;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 1.75, 0.001, 0.999)).rgb * 0.14;
          c = acc;
        }
        // Subtle peripheral chromatic dispersion during high-speed / boost
        float ca = (0.0014 + 0.0022 * boost) * blurAmt;
        if (ca > 0.0004) {
          vec2 caOff = (vUv - 0.5) * ca;
          c.r = mix(c.r, texture2D(tDiffuse, clamp(vUv + caOff, 0.001, 0.999)).r, 0.55);
          c.b = mix(c.b, texture2D(tDiffuse, clamp(vUv - caOff, 0.001, 0.999)).b, 0.55);
        }
      }
      // Subtle sun veil + soft horizontal anamorphic glint when looking toward a low sun (Med/High only)
      if (blurQuality > 0.5 && sunVis > 0.01) {
        vec2 sd = (vUv - sunPos) * vec2(res.x / res.y, 1.0);
        float d = length(sd);
        float veil = exp(-d * 2.2) * 0.095 + exp(-d * 7.5) * 0.11;
        float streak = exp(-abs(sd.y) * 28.0) * exp(-abs(sd.x) * 2.6) * 0.075;
        c += sunCol * (veil + streak) * sunVis;
      }
      // High: gentle clamped sharpen on the clear centre of the frame (car, kerbs, road grain); the blurred edges are left alone
      if (blurQuality > 1.5) {
        vec2 px = 1.0 / res;
        vec3 nb = texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb + texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb
          + texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb + texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb;
        c += clamp((s.rgb - nb * 0.25) * 0.32, -0.045, 0.045) * (1.0 - smoothstep(0.35, 0.8, clearR) * min(1.0, blurAmt * 4.0));
      }
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = max(mix(vec3(l), c, sat), 0.0) * tint;
      // Subtle filmic split-tone: crisp cool shadow depth, warm sunlit highlight sheen
      vec3 coolShad = vec3(0.96, 0.985, 1.03);
      vec3 warmHigh = vec3(1.025, 1.005, 0.975);
      c *= mix(coolShad, warmHigh, smoothstep(0.18, 0.78, l));
      // S-curve around mid grey: deeper shadows, brighter mids, highlights roll off instead of clipping
      vec3 sc = c * c * (3.0 - 2.0 * c);
      c = mix(c, sc, clamp(contrast - 1.0, 0.0, 1.0));
      c *= 1.0 - vignette * smoothstep(0.35, 1.08, rr);
      float unit = res.y / 360.0; // streak geometry scales with the frame height, not with pixels
      if (rain > 0.02) {
        vec2 p = vUv * res / unit; float a = 0.0;
        for (int k = 0; k < 2; k++) {
          float sp = k == 0 ? 3.0 : 5.2, spd = k == 0 ? 105.0 : 165.0, len = k == 0 ? 15.0 : 10.0;
          float u = p.x - p.y * 0.26, w = p.y;
          float col = floor(u / sp), r = h11(col + float(k) * 17.3);
          float edge = abs(fract(u / sp) - 0.5) * sp;
          if (edge < 0.36 && r < rain * 0.42) {
            float q = fract((w + time * spd * (0.8 + r * 0.5)) / (len * (1.8 + r * 2.0)) + r * 9.0);
            float taper = smoothstep(0.0, 0.08, q) * (1.0 - smoothstep(0.08, 0.38, q));
            a = max(a, taper * (1.0 - edge / 0.36));
          }
        }
        // Subtle wet-lens edge bokeh droplets on Med/High during rain
        if (blurQuality > 0.5 && rr > 0.38) {
          vec2 cell = floor(vUv * vec2(26.0, 15.0));
          vec2 cf = fract(vUv * vec2(26.0, 15.0)) - 0.5;
          float rnd = h21(cell);
          float dropLife = fract(time * (0.12 + rnd * 0.14) + rnd * 7.3);
          vec2 jitter = (vec2(h21(cell + 1.7), h21(cell + 9.2)) - 0.5) * 0.45;
          jitter.y -= dropLife * 0.25;
          float rad = 0.09 + rnd * 0.09;
          float dd = length(cf - jitter);
          float drop = smoothstep(rad, rad * 0.25, dd) * smoothstep(0.0, 0.15, dropLife) * (1.0 - smoothstep(0.65, 1.0, dropLife));
          float edgeMask = smoothstep(0.38, 0.85, rr) * step(0.68 - rain * 0.22, rnd);
          float rim = smoothstep(rad * 0.9, rad * 0.45, dd) * smoothstep(rad * 0.15, rad * 0.55, dd);
          c += vec3(0.12, 0.15, 0.19) * (drop * 0.35 + rim * 0.85) * edgeMask * rain;
        }
        c = mix(c, vec3(0.80, 0.86, 0.94), a * 0.24 * rain);
      }
      if (speed > 0.02 || boost > 0.02) {
        float ang = atan(dv.y, dv.x);
        float ray = floor(ang * 72.0), rh = h11(ray + 3.1);
        float rayF = abs(fract(ang * 72.0) - 0.5) * 2.0;
        float ph = fract(rr * 2.1 - time * (2.0 + rh * 1.6 + boost * 1.1) + rh * 7.0);
        float edge = smoothstep(0.45, 0.88, rr);
        float streak = (1.0 - smoothstep(0.14, 0.82, rayF)) * smoothstep(0.0, 0.06, ph) * (1.0 - smoothstep(0.06, 0.28, ph));
        float on = step(1.0 - (speed * 0.46 + boost * 0.24), rh) * streak * edge;
        // Secondary fine outer wind needles on Med/High for richer sense of pace (0 extra texture reads)
        if (blurQuality > 0.5) {
          float ray2 = floor(ang * 136.0), rh2 = h11(ray2 + 19.7);
          float rayF2 = abs(fract(ang * 136.0) - 0.5) * 2.0;
          float ph2 = fract(rr * 3.0 - time * (3.2 + rh2 * 2.1 + boost * 1.4) + rh2 * 13.0);
          float st2 = (1.0 - smoothstep(0.10, 0.68, rayF2)) * smoothstep(0.0, 0.05, ph2) * (1.0 - smoothstep(0.05, 0.22, ph2));
          on = max(on, step(1.0 - (speed * 0.34 + boost * 0.32), rh2) * st2 * smoothstep(0.54, 0.95, rr) * 0.85);
        }
        vec3 lineCol = mix(vec3(0.98, 0.99, 1.0), vec3(1.0, 0.93, 0.78), clamp(boost * 1.1, 0.0, 1.0));
        c = mix(c, lineCol, on * (0.17 * speed + 0.11 * boost));
      }
      // Subtle 8-bit anti-banding dither on High (clears sky/fog gradient steps)
      if (blurQuality > 1.5) {
        c += (h21(gl_FragCoord.xy + fract(time) * 17.0) - 0.5) / 255.0;
      }
      gl_FragColor = vec4(c, s.a);
    }`,
};
/** GTAO that ignores transparent / unlit / shader-driven objects (sky dome, light cones, glass, lamps) so they do not leave AO halos. */
class SceneGTAOPass extends GTAOPass {
  _overrideVisibility() {
    const cache = this._visibilityCache;
    this.scene.traverse((o) => {
      if (!o.visible) return;
      const m = o.material;
      if (o.isPoints || o.isLine || (m && !Array.isArray(m) && (m.transparent || m.isShaderMaterial || m.isMeshBasicMaterial)) || o.userData.noAO) { o.visible = false; cache.push(o); }
    });
  }
}
/**
 * Prefiltered environment map: 'room' studio, 'sky' outdoor day probe, 'night' floodlit night, 'neon' street signs.
 * `spec` (sky only): linear rgb triples { top, bot, gnd, sunCol, cloudCol }, sunDir, cover 0..1, strips: the probe then matches the
 * theme's real sky and weather, so puddles, glass, metal and paint reflect what is actually overhead.
 */
export function buildEnv(pmrem, kind = 'room', spec = null) {
  if (kind === 'neon') {
    const src = new THREE.Scene(); src.background = new THREE.Color(0x080412);
    const sign = (c, x, y, z, w, h, mult = 4.6) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(mult), side: THREE.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); src.add(m);
    };
    // Multi-tier ring of neon signs + overhead street light ribbons so curved car paint, visors and puddles catch vibrant city streaks
    const hues = [0xff2bd6, 0x27f0ff, 0xffa21f, 0xff2bd6, 0x4a6bff, 0x27f0ff, 0xff4a6a, 0x36ffa8];
    for (let k = 0; k < 18; k++) {
      const a = (k - 4 + 0.22 * Math.sin(k * 2.4)) / 18 * Math.PI * 2, r = 13 + (k % 3), big = k % 5 === 0;
      sign(hues[(k * 3) % hues.length], Math.cos(a) * r, 2.0 + ((k * 5) % 7) * 0.95, Math.sin(a) * r, big ? 6.0 : 2.8 + (k % 4) * 0.55, big ? 3.8 : 1.5 + (k % 3) * 0.6);
    }
    // Overhead sodium/cool-white gantry strips so car roofs and noses get crisp longitudinal specular lines
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + 0.4;
      sign(k % 2 ? 0x9fd8ff : 0xff7ae6, Math.cos(a) * 10, 12.5, Math.sin(a) * 10, 10, 1.4, 2.4);
    }
    // The LED ribbon on the street walls: a low broken ring just above the horizon, so it runs along flanks, rims and damp tarmac
    for (let k = 0; k < 14; k++) {
      const a = (k + 0.5) / 14 * Math.PI * 2;
      sign((k >> 1) & 1 ? 0x27f0ff : 0xff2bd6, Math.cos(a) * 11, 0.9, Math.sin(a) * 11, 3.9, 0.32, 3.4);
    }
    const top = new THREE.Mesh(new THREE.PlaneGeometry(44, 44), new THREE.MeshBasicMaterial({ color: 0x2d1852, side: THREE.DoubleSide })); top.position.y = 15; top.rotation.x = Math.PI / 2; src.add(top);
    const bot = new THREE.Mesh(new THREE.PlaneGeometry(44, 44), new THREE.MeshBasicMaterial({ color: 0x160c24, side: THREE.DoubleSide })); bot.position.y = -8; bot.rotation.x = Math.PI / 2; src.add(bot);
    return pmrem.fromScene(src, 0.025).texture;
  } else if (kind === 'night') {
    // Floodlit night circuit: deep indigo zenith, warm-amber horizon bounce, crisp stadium floodlight banks
    const src = new THREE.Scene(); src.background = new THREE.Color(0x060916);
    for (let k = 0; k < 8; k++) {
      const a = k / 8 * Math.PI * 2;
      const warm = k % 2 === 0;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 2.4), new THREE.MeshBasicMaterial({ color: warm ? new THREE.Color(3.8, 3.3, 2.5) : new THREE.Color(2.4, 2.7, 3.6), side: THREE.DoubleSide }));
      m.position.set(Math.cos(a) * 14, 6.5 + (k % 2) * 2.5, Math.sin(a) * 14); m.lookAt(0, 0, 0); src.add(m);
    }
    // Two long light bars overhead (gantry / pit canopy) and the lit sponsor boards along the walls: long highlights instead of dots
    for (const [x, z, w] of [[0, 3.5, 15], [0, -4.5, 12]]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.7), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.9, 2.95, 3.2), side: THREE.DoubleSide }));
      m.position.set(x, 11, z); m.lookAt(0, 0, 0); src.add(m);
    }
    for (let k = 0; k < 10; k++) {
      const a = (k + 0.3) / 10 * Math.PI * 2, m = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 0.5), new THREE.MeshBasicMaterial({ color: new THREE.Color([0xc23022, 0xdcb420, 0x1f52b4, 0xd8d8d4, 0xd4721c][k % 5]).multiplyScalar(1.3), side: THREE.DoubleSide }));
      m.position.set(Math.cos(a) * 13, 0.7, Math.sin(a) * 13); m.lookAt(0, 0, 0); src.add(m);
    }
    const hor = new THREE.Mesh(new THREE.CylinderGeometry(18, 18, 4.5, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0x262044, side: THREE.BackSide }));
    hor.position.y = 1.2; src.add(hor);
    const top = new THREE.Mesh(new THREE.PlaneGeometry(44, 44), new THREE.MeshBasicMaterial({ color: 0x162044, side: THREE.DoubleSide })); top.position.y = 15; top.rotation.x = Math.PI / 2; src.add(top);
    const bot = new THREE.Mesh(new THREE.PlaneGeometry(44, 44), new THREE.MeshBasicMaterial({ color: 0x18120c, side: THREE.DoubleSide })); bot.position.y = -8; bot.rotation.x = Math.PI / 2; src.add(bot);
    return pmrem.fromScene(src, 0.025).texture;
  } else if (kind === 'sky') {
    // Outdoor probe built from the theme's own sky: zenith / horizon colours, cloud masses (cover and colour follow the weather),
    // Mie sun halo, crisp horizon sheen, and ground bounce. Without a spec it is a clear summer sky (car editor preview).
    const P = { top: [0.16, 0.33, 0.78], bot: [0.5, 0.66, 0.86], gnd: [0.2, 0.22, 0.18], sunDir: [-0.5, 0.7, 0.45], sunCol: [1.9, 1.78, 1.54], cloudCol: [0.84, 0.84, 0.84], hor: [0.07, 0.1, 0.07], cover: 0.35, strips: 0.95, ...(spec || {}) };
    const src = new THREE.Scene();
    const dome = new THREE.Mesh(new THREE.SphereGeometry(20, 24, 14), new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: { top: { value: new THREE.Vector3(...P.top) }, bot: { value: new THREE.Vector3(...P.bot) }, gnd: { value: new THREE.Vector3(...P.gnd) }, sunDir: { value: new THREE.Vector3(...P.sunDir).normalize() },
        sunCol: { value: new THREE.Vector3(...P.sunCol) }, cloudCol: { value: new THREE.Vector3(...P.cloudCol) }, hor: { value: new THREE.Vector3(...P.hor) }, cover: { value: P.cover } },
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: `varying vec3 vP; uniform vec3 top, bot, gnd, hor, sunDir, sunCol, cloudCol; uniform float cover;
        void main(){
          vec3 d = normalize(vP); float y = d.y, yu = max(y, 0.0);
          vec3 c = mix(bot, top, pow(yu, 0.42));
          // Crisp bright horizon band makes curved car paint and visors read immediately as glossy outdoor reflections
          float hBand = exp(-abs(y) * 14.0) * 0.22;
          c += bot * hBand;
          vec2 q = d.xz / (yu + 0.25) * 1.6;
          float n = 0.5 + 0.28 * sin(q.x * 1.7 + 1.3) * sin(q.y * 1.3 + 0.7) + 0.22 * sin(q.x * 2.9 - q.y * 2.3 + 2.1);
          float lo = 0.92 - cover - 0.5 * smoothstep(0.82, 0.95, cover), den = smoothstep(lo, lo + 0.3, n) * smoothstep(0.0, 0.2, y);
          c = mix(c, cloudCol, den);
          // Thin uneven skyline in the theme's own scenery colour: the dark line under a bright sky is what makes paint read as a mirror
          float azm = atan(d.z, d.x + 1e-5), ridge = 0.032 + 0.016 * sin(azm * 5.0 + 1.0) + 0.01 * sin(azm * 13.0);
          c = mix(c, hor, 0.8 * (1.0 - smoothstep(ridge, ridge + 0.02, yu)));
          if (y <= 0.0) c = mix(gnd * 0.42, gnd, smoothstep(-0.5, 0.0, y));
          float sd = max(dot(d, sunDir), 0.0);
          c += sunCol * (pow(sd, 16.0) * 0.28 + smoothstep(0.985, 0.997, sd) * 1.6) * (1.0 - den * 0.85);
          gl_FragColor = vec4(c, 1.0);
        }`,
    }));
    src.add(dome);
    // Soft overhead highlight ribbons so clearcoat bodywork catches sweeping automotive reflections (fade out under overcast)
    if (P.strips > 0.01) {
      for (const [x, y, z, w, h] of [[0, 14, 0, 16, 3.2], [11, 6.5, -8, 13, 2.6], [-11, 5.5, 9, 12, 2.2]]) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color().setScalar(P.strips * 1.05), side: THREE.DoubleSide }));
        m.position.set(x, y, z); m.lookAt(0, 0, 0); src.add(m);
      }
    }
    const rt = pmrem.fromScene(src, 0.018);
    dome.geometry.dispose(); dome.material.dispose();
    return rt.texture;
  } else return pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
}
export class PostFx {
  constructor(renderer, scene, camera) {
    this.renderer = renderer; this.scene = scene; this.camera = camera;
    this.preset = null; this.gfx = null; this.config = null; this._topo = null;
    this.w = 1; this.h = 1; this.dpr = 1;
    this.ao = null; this.bloom = null; this.grade = null; this.aaPass = null;
    this.fx = { rain: 0, time: 0, sat: 1, tint: [1, 1, 1], speed: 0, boost: 0, turnVel: 0, blurQuality: 2, sunX: 0.5, sunY: 0.5, sunVis: 0, sunCol: [1, 0.85, 0.65] };
    this.mood = { exposure: 1, bloom: 1, aoBlend: 0.6, contrast: 1.12, sat: 1.1, vignette: 0.18, threshold: 1 };
    this.pmrem = new THREE.PMREMGenerator(renderer); this.envs = {};
  }
  /**
   * cached prefiltered environment: 'room' = neutral studio sheen, 'sky' = daylight, 'night' = floodlit, 'neon' = dark street with signs.
   * With a `spec` ({ key, ...sky colours }, see buildEnv) the probe is theme + weather specific: the last few are kept, older ones are
   * disposed (never the one the scene is using), so a rain front costs a handful of small probe renders and no growing memory.
   */
  env(kind = 'room', spec = null) {
    if (!spec) {
      if (!this.envs[kind]) this.envs[kind] = buildEnv(this.pmrem, kind);
      return this.envs[kind];
    }
    const W = this.wxEnvs || (this.wxEnvs = new Map());
    let tex = W.get(spec.key);
    if (tex) { W.delete(spec.key); W.set(spec.key, tex); return tex; } // refresh LRU order
    tex = buildEnv(this.pmrem, kind, spec); W.set(spec.key, tex);
    for (const [k, t] of W) { if (W.size <= 3) break; if (t === this.scene.environment || t === tex) continue; (t.renderTarget || t).dispose(); W.delete(k); }
    return tex;
  }
  /**
   * Configure AA / AO / Bloom live; only rebuilds the EffectComposer when the pass topology changes.
   * `cfg`: { aa: 'off'|'fxaa'|'smaa', ao: 'off'|'half'|'full', bloom: 'off'|'low'|'high', preset? }
   */
  setConfig(cfg = {}) {
    const aa = cfg.aa === 'off' || cfg.aa === 'fxaa' || cfg.aa === 'smaa' ? cfg.aa : 'smaa';
    const ao = cfg.ao === 'off' || cfg.ao === 'half' || cfg.ao === 'full' ? cfg.ao : 'full';
    const bloom = cfg.bloom === 'off' || cfg.bloom === 'low' || cfg.bloom === 'high' ? cfg.bloom : 'high';
    const bloomSpec = bloom === 'off'
      ? null
      : bloom === 'high'
        ? GFX_PRESETS.high.bloom
        : (cfg.preset === 'low' ? GFX_PRESETS.low.bloom : GFX_PRESETS.medium.bloom);
    const aoScale = ao === 'full' ? 1 : ao === 'half' ? 0.5 : 0;
    const prev = this.config;
    const topo = `${ao !== 'off' ? 1 : 0}:${bloom !== 'off' ? 1 : 0}:${aa}`;
    const sameTopo = !!(this.composer && this._topo === topo);
    this.config = { aa, ao, bloom, aoScale, bloomSpec };
    this.preset = {
      ao: ao === 'off' ? 'none' : 'gtao',
      aoScale,
      aa,
      bloom: bloomSpec,
      bloomMin: GFX_PRESETS.high.bloomMin,
    };
    if (!sameTopo) {
      this.dispose();
      this._topo = topo;
      const r = this.renderer;
      const rt = new THREE.WebGLRenderTarget(this.w, this.h, { type: THREE.HalfFloatType });
      this.composer = new EffectComposer(r, rt);
      this.composer.setPixelRatio(this.dpr);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.ao = null;
      if (ao !== 'off') {
        this.ao = new SceneGTAOPass(this.scene, this.camera, this.w, this.h);
        this._tuneAo(ao);
        this.ao.blendIntensity = this.mood.aoBlend;
        this.composer.addPass(this.ao);
      }
      this.bloom = null;
      if (bloomSpec) {
        this.bloom = new UnrealBloomPass(
          new THREE.Vector2(Math.max(1, Math.round(this.w * bloomSpec.scale)), Math.max(1, Math.round(this.h * bloomSpec.scale))),
          bloomSpec.strength, bloomSpec.radius, bloomSpec.threshold,
        );
        this.composer.addPass(this.bloom);
      }
      this.composer.addPass(new OutputPass()); // ACES filmic + sRGB (reads renderer.toneMapping / toneMappingExposure)
      this.grade = new ShaderPass(GradeShader); this.composer.addPass(this.grade);
      this.aaPass = aa === 'smaa' ? new SMAAPass() : aa === 'fxaa' ? new FXAAPass() : null;
      if (this.aaPass) this.composer.addPass(this.aaPass);
      this.applySize();
      this.setMood(this.mood);
    } else if (!prev || prev.aoScale !== aoScale || prev.bloomSpec !== bloomSpec) {
      if (this.ao) this._tuneAo(ao);
      if (this.bloom && bloomSpec) this.bloom.radius = bloomSpec.radius;
      this.applySize();
      this.setMood(this.mood);
    }
  }
  /** Tune GTAO sampling & denoiser quality: Full (High) gets 16-sample crisp contact AO with main's radius/falloff; Half (Medium) stays fast at 12 samples. */
  _tuneAo(ao) {
    if (!this.ao) return;
    if (ao === 'full') {
      this.ao.updateGtaoMaterial({ radius: 0.72, distanceExponent: 1.6, thickness: 1, scale: 1, samples: 16, distanceFallOff: 0.5, screenSpaceRadius: false });
      this.ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 4, rings: 2, samples: 16 });
    } else {
      this.ao.updateGtaoMaterial({ radius: 0.72, distanceExponent: 1.6, thickness: 1, scale: 1, samples: 12, distanceFallOff: 0.5, screenSpaceRadius: false });
      this.ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 4, rings: 2, samples: 12 });
    }
  }
  /** (re)build the pass chain for a quality preset */
  setGfx(gfx) {
    const p = GFX_PRESETS[gfx] || GFX_PRESETS.high;
    this.gfx = gfx;
    this.setConfig({
      preset: gfx,
      aa: p.aa,
      ao: p.ao === 'none' ? 'off' : p.aoScale < 1 ? 'half' : 'full',
      bloom: p.bloom.scale >= 1 ? 'high' : 'low',
    });
  }
  /** css-pixel size + device pixel ratio (already capped) */
  setSize(w, h, dpr) { this.w = Math.max(1, w); this.h = Math.max(1, h); this.dpr = dpr; if (this.composer) { this.composer.setPixelRatio(dpr); this.applySize(); } }
  applySize() {
    this.composer.setSize(this.w, this.h);
    if (this.ao && this.preset.aoScale < 1) {
      const s = this.preset.aoScale, pw = Math.max(1, Math.round(this.w * this.dpr * s)), ph = Math.max(1, Math.round(this.h * this.dpr * s));
      this.ao.setSize(pw, ph);
    }
    if (this.bloom && this.preset.bloom && this.preset.bloom.scale < 1) {
      const s = this.preset.bloom.scale, pw = Math.max(1, Math.round(this.w * this.dpr * s)), ph = Math.max(1, Math.round(this.h * this.dpr * s));
      this.bloom.setSize(pw, ph);
    }
    this.grade.uniforms.res.value.set(this.w * this.dpr, this.h * this.dpr);
  }
  /** per-theme look: exposure, bloom strength multiplier, AO blend and display grade (saturation / contrast / vignette) */
  setMood(m = {}) {
    const M = this.mood = { ...this.mood, ...m };
    this.renderer.toneMappingExposure = M.exposure;
    if (this.bloom && this.preset?.bloom) { this.bloom.strength = this.preset.bloom.strength * M.bloom; this.bloom.enabled = this.bloom.strength >= (this.preset.bloomMin ?? 0); this.bloom.threshold = this.preset.bloom.threshold * (M.threshold ?? 1) / Math.max(0.05, M.exposure); }
    if (this.ao) this.ao.blendIntensity = M.aoBlend;
    if (this.grade) { const U = this.grade.uniforms; U.contrast.value = M.contrast; U.vignette.value = M.vignette; }
  }
  render(dt) {
    const U = this.grade.uniforms, f = this.fx;
    U.rain.value = f.rain; U.time.value = f.time; U.sat.value = f.sat * this.mood.sat; U.tint.value.set(f.tint[0], f.tint[1], f.tint[2]); U.speed.value = f.speed;
    U.boost.value = f.boost ?? 0;
    U.turnVel.value = f.turnVel ?? 0;
    U.blurQuality.value = f.blurQuality ?? 2;
    U.sunPos.value.set(f.sunX ?? 0.5, f.sunY ?? 0.5);
    U.sunVis.value = f.sunVis ?? 0;
    if (f.sunCol) U.sunCol.value.set(f.sunCol[0], f.sunCol[1], f.sunCol[2]);
    this.composer.render(dt);
  }
  dispose() {
    if (!this.composer) return;
    for (const p of this.composer.passes) p.dispose?.();
    this.composer.renderTarget1.dispose(); this.composer.renderTarget2.dispose();
    this.composer = null; this.ao = null; this.bloom = null; this.grade = null; this.aaPass = null; this._topo = null;
  }
}
