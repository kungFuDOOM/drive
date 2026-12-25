// GPU-accelerated car effects, all pooled in typed arrays (no per-frame allocation, deterministic - no Math.random):
//  * particles: dust (grass / gravel), lock-up tyre smoke        -> ONE GPU-shaded THREE.Points draw call (expanding billowy puffs)
//  * skid marks: ring buffer of soft-edged quads on asphalt      -> ONE mesh
//  * sparks: HDR plasma streaks + High-only 100% GPU-simulated ballistic spark layer (0 CPU physics loop)
//  * spray: GPU-shaded sunlit rooster-tail mist behind rear tyres + High-only wingtip condensation vortices
//  * gpuRain: High-only 100% GPU-simulated 3D falling rain sheet (0 CPU loop, 0 buffer uploads; hidden when dry or < High)
// The simulation state (car.lockup, car.wheelSlip, car.surface, car.scrape, car.cHit, race.wetness, ...) drives emission.
import * as THREE from 'three';
import { WHEEL_POS } from './cars.js';

export const MAX_PARTICLES = 384;
export const MAX_MARKS = 640;
export const MAX_SPARKS = 192;
export const MAX_GPU_SPARKS = 512;
export const MAX_SPRAY = 448;
const GPU_RAIN_COUNT = 640;

const SPARK_SCALE = [0.45, 0.75, 1.0];
const SPRAY_SCALE = [0.26, 0.54, 1.0]; // Low / Medium keep their old emission rate; High gets the dense plume
const SMOKE_SCALE = [0.5, 0.75, 1.0];
const SPRAY_CAP = [96, 200, MAX_SPRAY];

/** deterministic 0..1 hash of two integers */
export function hash01(a, b) {
  let h = (Math.imul(a | 0, 0x27d4eb2d) ^ Math.imul((b | 0) + 0x165667b1, 0x85ebca6b)) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d) >>> 0; h ^= h >>> 12;
  return ((h >>> 0) % 65536) / 65536;
}

const SURF = {
  grass: { r: 0.45, g: 0.36, b: 0.22, a: 0.5, rate: 0.35, life: 0.9, up: 1.6, size: 1.05 },
  gravel: { r: 0.62, g: 0.5, b: 0.34, a: 0.55, rate: 0.5, life: 1.1, up: 2.2, size: 1.15 },
};

// world x / z of wheel hub h ([x left, z fwd]) for a pose r with sin / cos of its heading; module-level (no closures per frame)
const hubX = (r, cs, sn, h) => r.x + cs * h[0] + sn * h[1];
const hubZ = (r, cs, sn, h) => r.z - sn * h[0] + cs * h[1];

/** GPU procedural volumetric-feel puff shader for smoke/dust and wet spray (expanding size, rotated soft lobes, sun top-lit shading). */
function makePuffMaterial({ baseSize = 1.2, grow = 1.6, opacity = 1.0, fog = false, mist = false, near = [1.5, 4.5] }) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uScale: { value: 360.0 },
      uBaseSize: { value: baseSize },
      uGrow: { value: grow },
      uOpacity: { value: opacity },
      uHigh: { value: 1.0 },
      uTime: { value: 0.0 },
      uSunCol: { value: new THREE.Vector3(1.0, 0.96, 0.88) },
      uSkyCol: { value: new THREE.Vector3(0.55, 0.65, 0.78) },
      uFogCol: { value: new THREE.Vector3(0.55, 0.68, 0.82) },
      uFogNear: { value: 260.0 },
      uFogFar: { value: 1200.0 },
      uUseFog: { value: fog ? 1.0 : 0.0 },
      uMist: { value: mist ? 1.0 : 0.0 },
      uNear: { value: new THREE.Vector2(near[0], near[1]) }, // puffs melt away between these distances (m) so they never cover the view
    },
    vertexShader: `
      attribute vec4 color;
      attribute vec4 aMeta; // x = age01 (0..1), y = sizeScale, z = seed (0..1), w = rotDir (-1..1)
      uniform float uScale, uBaseSize, uGrow, uTime, uHigh;
      uniform vec2 uNear;
      varying vec4 vCol;
      varying vec4 vMeta;
      varying float vDist;
      void main() {
        vCol = color;
        vMeta = aMeta;
        vec3 pos = position;
        // Subtle GPU curl drift as puffs age on High
        if (uHigh > 0.5 && color.a > 0.001) {
          float ph = aMeta.z * 6.28318 + uTime * 2.2;
          float sw = aMeta.x * 0.28;
          pos.x += sin(ph) * sw;
          pos.z += cos(ph * 1.13) * sw;
        }
        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        vDist = -mv.z;
        float growth = 0.62 + aMeta.x * uGrow;
        float sz = uBaseSize * max(0.25, aMeta.y) * growth;
        vCol.a *= smoothstep(uNear.x, uNear.y, vDist);
        // the cap follows the frame height on High, so puffs keep their size at 1440p / 4K
        gl_PointSize = vCol.a > 0.001 ? clamp(sz * uScale / max(1.0, vDist), 1.0, uHigh > 0.5 ? max(140.0, uScale * 0.36) : 140.0) : 0.0;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform float uOpacity, uHigh, uFogNear, uFogFar, uUseFog, uMist;
      uniform vec3 uSunCol, uSkyCol, uFogCol;
      varying vec4 vCol;
      varying vec4 vMeta;
      varying float vDist;
      void main() {
        if (vCol.a <= 0.002) discard;
        vec2 p = gl_PointCoord - 0.5;
        float r2 = dot(p, p);
        if (r2 > 0.25) discard;
        // Rotate puff per particle over its lifetime so consecutive puffs never look identical
        float ang = vMeta.z * 6.28318 + vMeta.x * 1.7 * vMeta.w;
        float ca = cos(ang), sa = sin(ang);
        vec2 rp = mat2(ca, -sa, sa, ca) * p;
        float density;
        if (uHigh > 0.5) {
          // 3-lobe feathered cloud puff with soft internal turbulence
          float d0 = smoothstep(0.46, 0.04, length(rp));
          float d1 = smoothstep(0.32, 0.02, length(rp - vec2(0.14, 0.08)));
          float d2 = smoothstep(0.30, 0.02, length(rp - vec2(-0.13, -0.09)));
          float d3 = smoothstep(0.26, 0.02, length(rp - vec2(-0.07, 0.14)));
          density = clamp(d0 * 0.62 + (d1 + d2 + d3) * 0.28, 0.0, 1.0);
          if (uMist > 0.5) {
            // Finer feathered mist wisps for wet spray
            float wisps = 0.85 + 0.15 * sin(rp.x * 18.0 + vMeta.z * 9.0) * cos(rp.y * 16.0);
            density *= wisps;
          }
        } else {
          // Fast smooth radial puff on Low / Medium
          density = smoothstep(0.5, 0.06, sqrt(r2));
          density *= density;
        }
        // Soft top-lit / bottom-shaded self-lighting so smoke & spray read as 3D volumes
        float topLit = clamp(0.55 - p.y * 1.15, 0.0, 1.0);
        vec3 lit = mix(uSkyCol * 0.62, uSunCol * 1.08, topLit);
        vec3 rgb = vCol.rgb * mix(vec3(1.0), lit, uHigh > 0.5 ? 0.58 : 0.25);
        if (uUseFog > 0.5) {
          float f = smoothstep(uFogNear, uFogFar, vDist);
          rgb = mix(rgb, uFogCol, f);
        }
        float alpha = vCol.a * density * uOpacity;
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(rgb, alpha);
      }`,
  });
}

/** HDR glowing plasma spark streak shader (hot white core + feathered tail that blooms cleanly). */
function makeSparkMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    toneMapped: false,
    vertexShader: `
      attribute vec3 color;
      attribute vec2 uv2;
      varying vec3 vCol;
      varying vec2 vUv;
      void main() {
        vCol = color;
        vUv = uv2;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      varying vec3 vCol;
      varying vec2 vUv;
      void main() {
        // vUv.x = 0..1 across width, vUv.y = 0 (head) .. 1 (tail)
        float across = abs(vUv.x - 0.5) * 2.0;
        float core = exp(-across * across * 4.5);
        float lenFade = (1.0 - smoothstep(0.0, 1.0, vUv.y)) * smoothstep(0.0, 0.08, vUv.y + 0.08);
        float hotHead = exp(-vUv.y * 4.5) * core;
        vec3 c = vCol * (core * lenFade * 0.95 + hotHead * 0.65);
        float a = clamp(core * lenFade, 0.0, 1.0);
        if (a < 0.01) discard;
        gl_FragColor = vec4(c, a);
      }`,
  });
}

/**
 * 100% GPU-simulated ballistic sparks (High only): CPU only writes birth state ONCE into instanced attributes;
 * the vertex shader evaluates exact gravity, ground bounce, analytical velocity stretch, and blackbody color ramp.
 */
function makeGpuSparksMesh(maxCount) {
  const base = new THREE.PlaneGeometry(1, 1);
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = base.index;
  geo.attributes.position = base.attributes.position;
  geo.attributes.uv = base.attributes.uv;
  base.dispose();

  const aStartPos = new Float32Array(maxCount * 3);
  const aStartVel = new Float32Array(maxCount * 3);
  const aBirthLifeFloor = new Float32Array(maxCount * 3); // x=birth, y=life, z=floorY
  const aSeed = new Float32Array(maxCount);
  for (let i = 0; i < maxCount; i++) aBirthLifeFloor[i * 3] = -999;

  geo.setAttribute('aStartPos', new THREE.InstancedBufferAttribute(aStartPos, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aStartVel', new THREE.InstancedBufferAttribute(aStartVel, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aBirthLifeFloor', new THREE.InstancedBufferAttribute(aBirthLifeFloor, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(aSeed, 1).setUsage(THREE.DynamicDrawUsage));
  geo.instanceCount = maxCount;

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    toneMapped: false,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      attribute vec3 aStartPos, aStartVel, aBirthLifeFloor;
      attribute float aSeed;
      uniform float uTime;
      varying vec2 vUv;
      varying float vHot;
      void main() {
        vUv = uv;
        float birth = aBirthLifeFloor.x, life = aBirthLifeFloor.y, floorY = aBirthLifeFloor.z;
        float age = uTime - birth;
        if (age < 0.0 || age >= life || life <= 0.001) {
          vHot = 0.0;
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          return;
        }
        float t = age;
        float drag = exp(-1.6 * t);
        float G = 19.5;
        // Analytical ballistic position + single ground bounce reflection on GPU
        vec3 p = aStartPos + aStartVel * ((1.0 - drag) / 1.6);
        p.y = aStartPos.y + aStartVel.y * t - 0.5 * G * t * t;
        vec3 vel = vec3(aStartVel.x * drag, aStartVel.y - G * t, aStartVel.z * drag);
        if (p.y < floorY) {
          float disc = max(0.0, aStartVel.y * aStartVel.y + 2.0 * G * max(0.0, aStartPos.y - floorY));
          float tb = (aStartVel.y + sqrt(disc)) / G;
          float dtB = max(0.0, t - tb);
          float vyB = abs(aStartVel.y - G * tb) * (0.36 + 0.16 * aSeed);
          p.y = max(floorY, floorY + vyB * dtB - 0.5 * G * dtB * dtB);
          vel.y = vyB - G * dtB;
          vel.xz *= 0.78;
        }
        float spd = length(vel);
        vec3 dir = spd > 0.001 ? vel / spd : vec3(0.0, 1.0, 0.0);
        float len = clamp(spd * 0.048, 0.22, 1.45);
        float halfW = 0.024 + 0.012 * aSeed;
        // Camera-facing ribbon aligned along velocity vector
        vec3 toCam = normalize(cameraPosition - p);
        vec3 side = cross(dir, toCam);
        float sl = length(side);
        side = sl > 0.001 ? side / sl : vec3(1.0, 0.0, 0.0);
        // position.y in [-0.5, 0.5]: +0.5 = spark head, -0.5 = trailing tail
        vec3 wPos = p - dir * ((0.5 - position.y) * len) + side * (position.x * halfW * 2.0 * (0.35 + 0.65 * (position.y + 0.5)));
        vHot = clamp(1.0 - age / life, 0.0, 1.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(wPos, 1.0);
      }`,
    fragmentShader: `
      varying vec2 vUv;
      varying float vHot;
      void main() {
        if (vHot <= 0.001) discard;
        float across = abs(vUv.x - 0.5) * 2.0;
        float core = exp(-across * across * 5.0);
        float tail = smoothstep(0.0, 0.92, vUv.y);
        float a = core * tail * vHot;
        if (a < 0.01) discard;
        // Blackbody cooling ramp: blazing HDR white-gold head -> orange-red tail
        float h = vHot * (0.45 + 0.55 * vUv.y);
        vec3 col = vec3(3.6 * h, (1.0 + 1.8 * h) * h, (0.14 + 1.35 * h * h) * h);
        gl_FragColor = vec4(col, a);
      }`,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 5;
  mesh.name = 'gpu-sparks';
  mesh.visible = false;
  mesh.userData.noAO = true;
  return { mesh, aStartPos, aStartVel, aBirthLifeFloor, aSeed };
}

/** 100% GPU-simulated 3D slanted falling rain sheet around the camera (High only, 0 per-frame CPU updates). */
function makeGpuRainMesh(count) {
  const base = new THREE.PlaneGeometry(1, 1);
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = base.index;
  geo.attributes.position = base.attributes.position;
  geo.attributes.uv = base.attributes.uv;
  base.dispose();

  const aRain = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    aRain[i * 4] = hash01(i + 1, 73);
    aRain[i * 4 + 1] = hash01(i + 1, 137);
    aRain[i * 4 + 2] = hash01(i + 1, 251);
    aRain[i * 4 + 3] = hash01(i + 1, 419);
  }
  geo.setAttribute('aRain', new THREE.InstancedBufferAttribute(aRain, 4));
  geo.instanceCount = count;

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uRain: { value: 0 },
      uCamPos: { value: new THREE.Vector3() },
      uWind: { value: new THREE.Vector3(3.2, -26.0, 1.8) },
      uCol: { value: new THREE.Vector3(0.84, 0.90, 0.97) },
    },
    vertexShader: `
      attribute vec4 aRain;
      uniform float uTime, uRain;
      uniform vec3 uCamPos, uWind;
      varying vec2 vUv;
      varying float vAlpha;
      void main() {
        vUv = uv;
        // Active density smoothly follows uRain
        if (aRain.w > uRain || uRain <= 0.03) {
          vAlpha = 0.0;
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          return;
        }
        vec3 box = vec3(38.0, 22.0, 38.0);
        float spd = 0.8 + aRain.w * 0.55;
        vec3 raw = aRain.xyz * box + uWind * (uTime * spd);
        vec3 rel = mod(raw - uCamPos, box) - box * 0.5;
        vec3 wCenter = uCamPos + rel;
        // Fade out inside a 5.5 m shell around the lens so streaks never pop into the camera
        float dist = length(rel);
        float nearFade = smoothstep(4.5, 9.0, dist);
        float farFade = 1.0 - smoothstep(13.0, 20.0, dist);
        vAlpha = nearFade * farFade * (0.20 + 0.28 * aRain.w) * uRain;
        vec3 dir = normalize(uWind);
        vec3 toCam = normalize(uCamPos - wCenter);
        vec3 side = cross(dir, toCam);
        float sl = length(side);
        side = sl > 0.001 ? side / sl : vec3(1.0, 0.0, 0.0);
        float len = 0.72 + aRain.w * 0.55;
        float wid = 0.012 + aRain.w * 0.008;
        vec3 wPos = wCenter + dir * (position.y * len) + side * (position.x * wid);
        gl_Position = projectionMatrix * viewMatrix * vec4(wPos, 1.0);
      }`,
    fragmentShader: `
      uniform vec3 uCol;
      varying vec2 vUv;
      varying float vAlpha;
      void main() {
        if (vAlpha <= 0.003) discard;
        float x = abs(vUv.x - 0.5) * 2.0;
        float y = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.75, 1.0, vUv.y));
        float a = (1.0 - x * x) * y * vAlpha;
        if (a < 0.004) discard;
        gl_FragColor = vec4(uCol, a);
      }`,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 4;
  mesh.name = 'gpu-rain';
  mesh.visible = false;
  mesh.userData.noAO = true;
  return mesh;
}

/** Soft-edged rubber skid mark shader (twin-ribbed tyre contact profile, no hard black blocks). */
function makeSkidMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -6,
    polygonOffsetUnits: -6,
    side: THREE.DoubleSide,
    uniforms: { uOpacity: { value: 0.72 } },
    vertexShader: `
      attribute vec2 uv2;
      attribute float aK; // how hard the tyre was sliding (0..1)
      varying vec2 vUv;
      varying float vK;
      varying vec2 vW;
      void main() {
        vUv = uv2;
        vK = aK;
        vW = position.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform float uOpacity;
      varying vec2 vUv;
      varying float vK;
      varying vec2 vW;
      float h2(vec2 p) { p = fract(p * vec2(0.1031, 0.1173)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
      void main() {
        float x = abs(vUv.x - 0.5) * 2.0;
        // crisp shoulder that never gets thinner than a pixel, so marks stay clean lines at distance
        float fw = clamp(fwidth(x), 0.06, 0.6);
        float edge = 1.0 - smoothstep(0.94 - fw * 1.5, 0.98, x);
        // dark shoulders, lighter middle, and stone tops showing through the rubber
        float rib = 0.8 + 0.2 * smoothstep(0.25, 0.8, x);
        float grain = mix(0.82 + 0.18 * h2(floor(vW * 26.0)), 0.91, smoothstep(0.1, 0.45, fw));
        float a = edge * rib * grain * uOpacity * vK;
        if (a < 0.01) discard;
        gl_FragColor = vec4(0.045, 0.045, 0.055, a);
      }`,
  });
}

export class CarFx {
  constructor(maxParticles = MAX_PARTICLES, maxMarks = MAX_MARKS, maxSparks = MAX_SPARKS, maxSpray = MAX_SPRAY) {
    this.max = maxParticles; this.next = 0; this.counter = 0;
    this.quality = 2; this.weatherScale = 1; this.time = 0;
    this.camX = NaN; this.camZ = NaN; // last camera position (setRenderState): distant cars spend less of the spray pool
    this.sparkScale = SPARK_SCALE[2]; this.smokeScale = SMOKE_SCALE[2]; this.sprayScale = SPRAY_SCALE[2]; this.sprayCap = Math.min(maxSpray, SPRAY_CAP[2]);

    // ---- smoke / dust particles (GPU volumetric-feel puff shader) ----
    this.px = new Float32Array(maxParticles * 3);
    this.vel = new Float32Array(maxParticles * 3);
    this.life = new Float32Array(maxParticles);
    this.life0 = new Float32Array(maxParticles);
    this.a0 = new Float32Array(maxParticles);
    this.col = new Float32Array(maxParticles * 4);
    this.pmeta = new Float32Array(maxParticles * 4);
    this._puffAlive = 0;
    for (let i = 0; i < maxParticles; i++) this.px[i * 3 + 1] = -1000;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.px, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aMeta', new THREE.BufferAttribute(this.pmeta, 4).setUsage(THREE.DynamicDrawUsage));
    this.points = new THREE.Points(g, makePuffMaterial({ baseSize: 1.25, grow: 1.55, opacity: 1.0, fog: false, mist: false }));
    this.points.frustumCulled = false; this.points.renderOrder = 4; this.points.name = 'tyre-fx';
    this.points.userData.noAO = true;

    // ---- skid marks (soft-edged tyre tread shader) ----
    this.maxMarks = maxMarks; this.mnext = 0; this.mCount = 0;
    this.mpos = new Float32Array(maxMarks * 4 * 3);
    this.mk = new Float32Array(maxMarks * 4);
    const muv = new Float32Array(maxMarks * 4 * 2);
    const idx = new Uint16Array(maxMarks * 6);
    for (let i = 0; i < maxMarks; i++) {
      idx.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3], i * 6);
      muv.set([0, 0, 1, 0, 1, 1, 0, 1], i * 8);
    }
    const mg = new THREE.BufferGeometry();
    mg.setAttribute('position', new THREE.BufferAttribute(this.mpos, 3).setUsage(THREE.DynamicDrawUsage));
    mg.setAttribute('uv2', new THREE.BufferAttribute(muv, 2));
    mg.setAttribute('aK', new THREE.BufferAttribute(this.mk, 1).setUsage(THREE.DynamicDrawUsage));
    mg.setIndex(new THREE.BufferAttribute(idx, 1));
    this.marks = new THREE.Mesh(mg, makeSkidMaterial());
    this.marks.frustumCulled = false; this.marks.renderOrder = 1; this.marks.name = 'skid-marks';
    this.marks.userData.noAO = true;
    this.markDirty = false;

    // ---- scraping & contact sparks (HDR plasma glow streaks, 1 draw call, hidden when idle) ----
    this.maxSparks = maxSparks; this.snext = 0; this._sparkAlive = 0;
    this.spos = new Float32Array(maxSparks * 3);
    this.svel = new Float32Array(maxSparks * 3);
    this.slife = new Float32Array(maxSparks);
    this.slife0 = new Float32Array(maxSparks);
    this.sfloor = new Float32Array(maxSparks);
    this.sverts = new Float32Array(maxSparks * 4 * 3);
    this.scols = new Float32Array(maxSparks * 4 * 3);
    const suv = new Float32Array(maxSparks * 4 * 2);
    const sidx = new Uint16Array(maxSparks * 6);
    for (let i = 0; i < maxSparks; i++) {
      sidx.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3], i * 6);
      suv.set([0, 0, 1, 0, 1, 1, 0, 1], i * 8);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(this.sverts, 3).setUsage(THREE.DynamicDrawUsage));
    sg.setAttribute('color', new THREE.BufferAttribute(this.scols, 3).setUsage(THREE.DynamicDrawUsage));
    sg.setAttribute('uv2', new THREE.BufferAttribute(suv, 2));
    sg.setIndex(new THREE.BufferAttribute(sidx, 1));
    this.sparks = new THREE.Mesh(sg, makeSparkMaterial());
    this.sparks.frustumCulled = false; this.sparks.renderOrder = 5; this.sparks.name = 'contact-sparks';
    this.sparks.visible = false; this.sparks.userData.noAO = true;

    // ---- High-only 100% GPU-simulated ballistic sparks (0 per-frame CPU physics) ----
    const gs = makeGpuSparksMesh(MAX_GPU_SPARKS);
    this.gpuSparks = gs.mesh;
    this._gsPos = gs.aStartPos; this._gsVel = gs.aStartVel; this._gsBLF = gs.aBirthLifeFloor; this._gsSeed = gs.aSeed;
    this._gsNext = 0; this._gsDirty = false; this._gsUntil = -1;

    // ---- wet road & rain rooster-tail spray (GPU sunlit mist shader, hidden when dry/off) ----
    this.maxSpray = maxSpray; this.wnext = 0; this._sprayAlive = 0;
    this.wpx = new Float32Array(maxSpray * 3);
    this.wvel = new Float32Array(maxSpray * 3);
    this.wlife = new Float32Array(maxSpray);
    this.wlife0 = new Float32Array(maxSpray);
    this.wa0 = new Float32Array(maxSpray);
    this.wcol = new Float32Array(maxSpray * 4);
    this.wmeta = new Float32Array(maxSpray * 4);
    for (let i = 0; i < maxSpray; i++) this.wpx[i * 3 + 1] = -1000;
    const wg = new THREE.BufferGeometry();
    wg.setAttribute('position', new THREE.BufferAttribute(this.wpx, 3).setUsage(THREE.DynamicDrawUsage));
    wg.setAttribute('color', new THREE.BufferAttribute(this.wcol, 4).setUsage(THREE.DynamicDrawUsage));
    wg.setAttribute('aMeta', new THREE.BufferAttribute(this.wmeta, 4).setUsage(THREE.DynamicDrawUsage));
    this.spray = new THREE.Points(wg, makePuffMaterial({ baseSize: 2.35, grow: 2.1, opacity: 0.78, fog: true, mist: true, near: [2.5, 8] }));
    this.spray.frustumCulled = false; this.spray.renderOrder = 3; this.spray.name = 'wet-spray';
    this.spray.visible = false; this.spray.userData.noAO = true;

    // ---- High-only 100% GPU-simulated 3D falling rain sheet (0 CPU updates) ----
    this.gpuRain = makeGpuRainMesh(GPU_RAIN_COUNT);
  }

  get group() { return this; }
  addTo(scene) {
    scene.add(this.marks); scene.add(this.spray); scene.add(this.points);
    scene.add(this.sparks); scene.add(this.gpuSparks); scene.add(this.gpuRain);
  }
  removeFrom(scene) {
    scene.remove(this.marks); scene.remove(this.spray); scene.remove(this.points);
    scene.remove(this.sparks); scene.remove(this.gpuSparks); scene.remove(this.gpuRain);
  }

  /** Sync viewport height & lighting/fog into GPU particle shaders (call cheaply from main loop). */
  setRenderState({ height = 720, camPos = null, rain = 0, night = false, sunCol = null, skyCol = null, fogCol = null, fogNear = 260, fogFar = 1200 } = {}) {
    const sc = Math.max(120, height * 0.52);
    this.points.material.uniforms.uScale.value = sc;
    this.spray.material.uniforms.uScale.value = sc;
    if (camPos) { this.camX = camPos.x; this.camZ = camPos.z; }
    if (sunCol) {
      this.points.material.uniforms.uSunCol.value.set(sunCol.r, sunCol.g, sunCol.b);
      this.spray.material.uniforms.uSunCol.value.set(sunCol.r, sunCol.g, sunCol.b);
    }
    if (skyCol) {
      this.points.material.uniforms.uSkyCol.value.set(skyCol.r, skyCol.g, skyCol.b);
      this.spray.material.uniforms.uSkyCol.value.set(skyCol.r, skyCol.g, skyCol.b);
    }
    if (fogCol) {
      this.spray.material.uniforms.uFogCol.value.set(fogCol.r, fogCol.g, fogCol.b);
      this.spray.material.uniforms.uFogNear.value = fogNear;
      this.spray.material.uniforms.uFogFar.value = fogFar;
    }
    const grU = this.gpuRain.material.uniforms;
    const rainAmt = this.quality >= 2 ? rain * this.weatherScale : 0;
    this.gpuRain.visible = rainAmt > 0.04;
    if (this.gpuRain.visible) {
      grU.uRain.value = rainAmt;
      if (camPos) grU.uCamPos.value.copy(camPos);
      if (night) grU.uCol.value.set(0.54, 0.62, 0.78);
      else grU.uCol.value.set(0.84, 0.90, 0.97);
    }
  }

  /** Scale spark and wet-spray budgets live with the graphics preset (0 = Low .. 2 = High) and weatherFx scale (0..1). */
  setQuality(level = 2, weatherScale = this.weatherScale) {
    const q = Math.max(0, Math.min(2, Math.round(level)));
    this.quality = q;
    this.weatherScale = Math.max(0, Math.min(1, Number.isFinite(weatherScale) ? weatherScale : 1));
    this.sparkScale = SPARK_SCALE[q];
    this.smokeScale = SMOKE_SCALE[q];
    this.sprayScale = SPRAY_SCALE[q];
    this.sprayCap = Math.min(this.maxSpray, SPRAY_CAP[q]);
    this.spray.material.uniforms.uBaseSize.value = q === 0 ? 1.95 : q === 1 ? 2.15 : 2.35;
    this.points.material.uniforms.uHigh.value = q >= 2 ? 1.0 : 0.0;
    this.spray.material.uniforms.uHigh.value = q >= 2 ? 1.0 : 0.0;
    if (q < 2) {
      this.gpuSparks.visible = false;
      this.gpuRain.visible = false;
    }
    if (this.weatherScale <= 0) {
      this.wlife.fill(0);
      for (let i = 0; i < this.maxSpray; i++) { this.wpx[i * 3 + 1] = -1000; this.wcol[i * 4 + 3] = 0; }
      this._sprayAlive = 0;
      this.spray.visible = false;
      this.gpuRain.visible = false;
      this.spray.geometry.attributes.position.needsUpdate = true;
      this.spray.geometry.attributes.color.needsUpdate = true;
    }
  }

  /** spawn one smoke/dust particle (ring buffer: oldest is recycled) */
  emit(x, y, z, vx, vy, vz, life, r, g, b, a, size = 1.0) {
    const i = this.next; this.next = (this.next + 1) % this.max;
    const o = i * 3, mo = i * 4;
    this.px[o] = x; this.px[o + 1] = y; this.px[o + 2] = z;
    this.vel[o] = vx; this.vel[o + 1] = vy; this.vel[o + 2] = vz;
    this.life[i] = life; this.life0[i] = life; this.a0[i] = a;
    this.col[mo] = r; this.col[mo + 1] = g; this.col[mo + 2] = b; this.col[mo + 3] = a;
    const sd = hash01(this.counter + i, 31);
    this.pmeta[mo] = 0; this.pmeta[mo + 1] = size; this.pmeta[mo + 2] = sd; this.pmeta[mo + 3] = (i & 1) ? 1 : -1;
    return i;
  }

  /** Write one 100% GPU-simulated ballistic spark (High only, 0 per-frame CPU work). */
  _emitGpuSpark(x, y, z, vx, vy, vz, life, floorY, seed) {
    if (this.quality < 2) return;
    const i = this._gsNext; this._gsNext = (i + 1) % MAX_GPU_SPARKS;
    const o = i * 3;
    this._gsPos[o] = x; this._gsPos[o + 1] = y; this._gsPos[o + 2] = z;
    this._gsVel[o] = vx; this._gsVel[o + 1] = vy; this._gsVel[o + 2] = vz;
    this._gsBLF[o] = this.time; this._gsBLF[o + 1] = life; this._gsBLF[o + 2] = floorY;
    this._gsSeed[i] = seed;
    this._gsDirty = true;
    this._gsUntil = Math.max(this._gsUntil, this.time + life + 0.05);
  }

  /** spawn one ballistic spark streak (HDR orange-white, bounces off floorY) */
  emitSpark(x, y, z, vx, vy, vz, life, floorY = 0) {
    const i = this.snext; this.snext = (this.snext + 1) % this.maxSparks;
    const o = i * 3;
    this.spos[o] = x; this.spos[o + 1] = y; this.spos[o + 2] = z;
    this.svel[o] = vx; this.svel[o + 1] = vy; this.svel[o + 2] = vz;
    this.slife[i] = life; this.slife0[i] = life; this.sfloor[i] = floorY;
    if (this.quality >= 2) {
      // two GPU sparks per CPU one: a tight one that follows it and a wilder one that lives longer and skips along the ground
      for (let j = 0; j < 2; j++) {
        const h = hash01(this.counter + i, 173 + j * 58), g = hash01(this.counter + i, 211 + j * 31), w = 1.8 + j * 2.6;
        this._emitGpuSpark(x, y, z, vx * (0.82 + h * 0.36) + (h - 0.5) * w, vy * (0.85 + h * 0.3 + j * 0.25), vz * (0.82 + h * 0.36) + (g - 0.5) * w, life * (0.9 + h * 0.45 + j * 0.55), floorY, h);
      }
    }
    return i;
  }

  /** spawn one wet-road spray mist particle (bounded by preset sprayCap) */
  emitSpray(x, y, z, vx, vy, vz, life, r, g, b, a, size = 1.0) {
    const cap = Math.max(1, this.sprayCap);
    const i = this.wnext % cap; this.wnext = (i + 1) % cap;
    const o = i * 3, mo = i * 4;
    this.wpx[o] = x; this.wpx[o + 1] = y; this.wpx[o + 2] = z;
    this.wvel[o] = vx; this.wvel[o + 1] = vy; this.wvel[o + 2] = vz;
    this.wlife[i] = life; this.wlife0[i] = life; this.wa0[i] = a;
    this.wcol[mo] = r; this.wcol[mo + 1] = g; this.wcol[mo + 2] = b; this.wcol[mo + 3] = a;
    const sd = hash01(this.counter + i, 89);
    this.wmeta[mo] = 0; this.wmeta[mo + 1] = size; this.wmeta[mo + 2] = sd; this.wmeta[mo + 3] = (i & 1) ? 1 : -1;
    return i;
  }

  /** Burst of sparks on a wall impact or car-to-car collision (deterministic, preset-scaled). */
  emitImpact(c, r, power = 0.6, kind = 'wall') {
    if (!c || !r) return;
    const pwr = Math.max(0.15, Math.min(1.5, power || 0.5));
    const count = Math.max(4, Math.round((10 + pwr * 20) * this.sparkScale));
    const sn = Math.sin(r.theta), cs = Math.cos(r.theta), v = Math.abs(c.v || 0);
    const wallSide = r.d >= 0 ? 1 : -1;
    for (let k = 0; k < count; k++) {
      this.counter++;
      const h1 = hash01(this.counter, (c.id || 0) + 19);
      const h2 = hash01(this.counter + 11, (c.id || 0) + 37);
      const h3 = hash01(this.counter + 29, (c.id || 0) + 53);
      const side = kind === 'car' ? (h1 < 0.5 ? -1 : 1) : wallSide;
      const lx = side * (0.95 + h2 * 0.25);
      const lz = kind === 'car' ? (h3 - 0.4) * 3.0 : (h3 - 0.2) * 2.4;
      const wx = r.x + cs * lx + sn * lz;
      const wz = r.z - sn * lx + cs * lz;
      const wy = r.y + 0.22 + h2 * 0.45;
      const outSpd = (3.5 + pwr * 7.5) * (0.45 + h1 * 0.9);
      const fwdSpd = (v * 0.28 + 3) * (h3 - 0.85);
      const vx = -cs * side * outSpd + sn * fwdSpd + (h2 - 0.5) * 4.5;
      const vz = sn * side * outSpd + cs * fwdSpd + (h1 - 0.5) * 4.5;
      const vy = 2.0 + pwr * 4.8 * (0.4 + h2 * 0.85);
      this.emitSpark(wx, wy, wz, vx, vy, vz, 0.22 + 0.28 * h3, r.y + 0.06);
    }
  }

  /** advance all particles, sparks and wet spray by dt (s) */
  update(dt) {
    this.time += dt;
    this.points.material.uniforms.uTime.value = this.time;
    this.spray.material.uniforms.uTime.value = this.time;
    this.gpuSparks.material.uniforms.uTime.value = this.time;
    this.gpuRain.material.uniforms.uTime.value = this.time;

    // 1. smoke & dust (skip GPU buffer uploads when completely idle!)
    const n = this.max, drag = Math.exp(-2.2 * dt);
    let aliveP = 0;
    for (let i = 0; i < n; i++) {
      const L = this.life[i];
      if (L <= 0) continue;
      const o = i * 3, nl = L - dt;
      if (nl <= 0) { this.life[i] = 0; this.px[o + 1] = -1000; this.col[i * 4 + 3] = 0; continue; }
      this.life[i] = nl; aliveP++;
      this.vel[o] *= drag; this.vel[o + 2] *= drag; this.vel[o + 1] = this.vel[o + 1] * drag + 0.7 * dt;
      this.px[o] += this.vel[o] * dt; this.px[o + 1] += this.vel[o + 1] * dt; this.px[o + 2] += this.vel[o + 2] * dt;
      const t = nl / this.life0[i];
      this.pmeta[i * 4] = 1 - t;
      this.col[i * 4 + 3] = this.a0[i] * t * Math.min(1, (1 - t) * 8 + 0.2);
    }
    const wasP = this._puffAlive > 0;
    this._puffAlive = aliveP;
    if (aliveP > 0 || wasP) {
      const g = this.points.geometry;
      g.attributes.position.needsUpdate = true;
      g.attributes.color.needsUpdate = true;
      g.attributes.aMeta.needsUpdate = true;
    }
    if (this.markDirty) { const ga = this.marks.geometry.attributes; ga.position.needsUpdate = true; ga.aK.needsUpdate = true; this.markDirty = false; }

    // 2. ballistic velocity-stretched sparks + High-only GPU spark layer
    const sn = this.maxSparks, sdrag = Math.exp(-1.7 * dt);
    const sv = this.sverts, sc = this.scols;
    let aliveS = 0;
    for (let i = 0; i < sn; i++) {
      const L = this.slife[i];
      const vo = i * 12;
      if (L <= 0) {
        if (sv[vo + 1] > -900) {
          for (let k = 0; k < 12; k += 3) { sv[vo + k] = 0; sv[vo + k + 1] = -1000; sv[vo + k + 2] = 0; sc[vo + k] = sc[vo + k + 1] = sc[vo + k + 2] = 0; }
        }
        continue;
      }
      const o = i * 3, nl = L - dt;
      if (nl <= 0) {
        this.slife[i] = 0;
        for (let k = 0; k < 12; k += 3) { sv[vo + k] = 0; sv[vo + k + 1] = -1000; sv[vo + k + 2] = 0; sc[vo + k] = sc[vo + k + 1] = sc[vo + k + 2] = 0; }
        continue;
      }
      this.slife[i] = nl; aliveS++;
      let vx = this.svel[o] * sdrag, vy = this.svel[o + 1] * sdrag - 18.5 * dt, vz = this.svel[o + 2] * sdrag;
      let px = this.spos[o] + vx * dt, py = this.spos[o + 1] + vy * dt, pz = this.spos[o + 2] + vz * dt;
      const fl = this.sfloor[i];
      if (py < fl) { py = fl; vy = Math.abs(vy) * 0.42; vx *= 0.78; vz *= 0.78; }
      this.spos[o] = px; this.spos[o + 1] = py; this.spos[o + 2] = pz;
      this.svel[o] = vx; this.svel[o + 1] = vy; this.svel[o + 2] = vz;

      const spd = Math.hypot(vx, vy, vz);
      const inv = spd > 1e-4 ? 1 / spd : 0;
      const dx = vx * inv, dy = vy * inv, dz = vz * inv;
      const len = Math.max(0.28, Math.min(1.55, spd * 0.052));
      const tx = px - dx * len, ty = py - dy * len, tz = pz - dz * len;
      // ribbon normal tilted slightly up so streaks stay crisp from both chase and overhead views
      let rx = -dz, rz = dx, rl = Math.hypot(rx, rz);
      if (rl < 1e-3) { rx = 1; rz = 0; rl = 1; }
      rx /= rl; rz /= rl;
      const ry = 0.24;
      const hw = 0.032, tw = 0.010;
      sv[vo] = px + rx * hw; sv[vo + 1] = py + ry * hw; sv[vo + 2] = pz + rz * hw;
      sv[vo + 3] = px - rx * hw; sv[vo + 4] = py - ry * hw; sv[vo + 5] = pz - rz * hw;
      sv[vo + 6] = tx - rx * tw; sv[vo + 7] = ty - ry * tw; sv[vo + 8] = tz - rz * tw;
      sv[vo + 9] = tx + rx * tw; sv[vo + 10] = ty + ry * tw; sv[vo + 11] = tz + rz * tw;

      const t = nl / this.slife0[i];
      const hot = Math.min(1, t * 1.35);
      // HDR head (white-gold > 1.0 triggers bloom on Med/High) cooling to orange-red tail
      const hr = 3.4 * hot, hg = (1.15 + 1.55 * hot) * hot, hb = (0.20 + 1.15 * hot * hot) * hot;
      const tr = 2.0 * hot * hot, tg = 0.54 * hot * hot, tb = 0.06 * hot;
      sc[vo] = hr; sc[vo + 1] = hg; sc[vo + 2] = hb;
      sc[vo + 3] = hr; sc[vo + 4] = hg; sc[vo + 5] = hb;
      sc[vo + 6] = tr; sc[vo + 7] = tg; sc[vo + 8] = tb;
      sc[vo + 9] = tr; sc[vo + 10] = tg; sc[vo + 11] = tb;
    }
    const wasS = this._sparkAlive > 0;
    this._sparkAlive = aliveS;
    this.sparks.visible = aliveS > 0;
    if (aliveS > 0 || wasS) {
      const sg = this.sparks.geometry;
      sg.attributes.position.needsUpdate = true;
      sg.attributes.color.needsUpdate = true;
    }
    const gpuSparkOn = this.quality >= 2 && this.time <= this._gsUntil;
    this.gpuSparks.visible = gpuSparkOn;
    if (this._gsDirty) {
      const gg = this.gpuSparks.geometry;
      gg.attributes.aStartPos.needsUpdate = true;
      gg.attributes.aStartVel.needsUpdate = true;
      gg.attributes.aBirthLifeFloor.needsUpdate = true;
      gg.attributes.aSeed.needsUpdate = true;
      this._gsDirty = false;
    }

    // 3. wet-road & rain rooster-tail spray
    const wn = this.maxSpray, wdrag = Math.exp(-2.8 * dt);
    let aliveW = 0;
    for (let i = 0; i < wn; i++) {
      const L = this.wlife[i];
      if (L <= 0) continue;
      const o = i * 3, nl = L - dt;
      if (nl <= 0) { this.wlife[i] = 0; this.wpx[o + 1] = -1000; this.wcol[i * 4 + 3] = 0; continue; }
      this.wlife[i] = nl; aliveW++;
      this.wvel[o] *= wdrag; this.wvel[o + 2] *= wdrag;
      this.wvel[o + 1] = this.wvel[o + 1] * wdrag + 0.35 * dt;
      this.wpx[o] += this.wvel[o] * dt; this.wpx[o + 1] += this.wvel[o + 1] * dt; this.wpx[o + 2] += this.wvel[o + 2] * dt;
      const t = nl / this.wlife0[i];
      this.wmeta[i * 4] = 1 - t;
      this.wcol[i * 4 + 3] = this.wa0[i] * t * Math.min(1, (1 - t) * 7 + 0.25);
    }
    const wasW = this._sprayAlive > 0;
    this._sprayAlive = aliveW;
    this.spray.visible = aliveW > 0;
    if (aliveW > 0 || wasW) {
      const wg = this.spray.geometry;
      wg.attributes.position.needsUpdate = true;
      wg.attributes.color.needsUpdate = true;
      wg.attributes.aMeta.needsUpdate = true;
    }
  }

  /** number of live smoke/dust particles (tests) */
  alive() { let k = 0; for (let i = 0; i < this.max; i++) if (this.life[i] > 0) k++; return k; }
  /** number of live contact/scrape sparks (tests) */
  aliveSparks() { let k = 0; for (let i = 0; i < this.maxSparks; i++) if (this.slife[i] > 0) k++; return k; }
  /** number of live wet-road spray particles (tests) */
  aliveSpray() { let k = 0; for (let i = 0; i < this.maxSpray; i++) if (this.wlife[i] > 0) k++; return k; }

  /** append one skid quad between two wheel-centre points (a -> b) with half width w, at height y; k0 -> k1 = darkness (0..1) along it */
  mark(ax, az, bx, bz, y, w, k0 = 1, k1 = k0) {
    const dx = bx - ax, dz = bz - az, l = Math.hypot(dx, dz);
    if (l < 1e-4) return;
    const nx = (-dz / l) * w, nz = (dx / l) * w, o = this.mnext * 12;
    const p = this.mpos;
    p[o] = ax + nx; p[o + 1] = y; p[o + 2] = az + nz; p[o + 3] = ax - nx; p[o + 4] = y; p[o + 5] = az - nz;
    p[o + 6] = bx - nx; p[o + 7] = y; p[o + 8] = bz - nz; p[o + 9] = bx + nx; p[o + 10] = y; p[o + 11] = bz + nz;
    const ko = this.mnext * 4; this.mk[ko] = this.mk[ko + 1] = k0; this.mk[ko + 2] = this.mk[ko + 3] = k1;
    this.mnext = (this.mnext + 1) % this.maxMarks; this.mCount = Math.min(this.maxMarks, this.mCount + 1); this.markDirty = true;
  }
  /** continue (k > 0) or end (k <= 0) the skid trail of wheel w at x / z; trail state [x, z, k] x 4 lives on the car's anim */
  _trail(a, w, x, z, y, k, hw) {
    const o = w * 3, T = a.lastMark || (a.lastMark = [NaN, NaN, 0, NaN, NaN, 0, NaN, NaN, 0, NaN, NaN, 0]);
    if (k <= 0) { T[o] = NaN; return; }
    const d = Math.hypot(x - T[o], z - T[o + 1]); // NaN when no trail is open
    if (d < 4) {
      if (d <= 0.6) return;
      this.mark(T[o], T[o + 1], x, z, y, hw, T[o + 2], k);
      T[o + 2] = k;
    } else T[o + 2] = 0; // a fresh trail fades in from nothing
    T[o] = x; T[o + 1] = z;
  }

  clear() {
    this.life.fill(0); this.px.fill(0); for (let i = 0; i < this.max; i++) this.px[i * 3 + 1] = -1000; this.col.fill(0);
    this._puffAlive = 0;
    this.points.geometry.attributes.position.needsUpdate = true; this.points.geometry.attributes.color.needsUpdate = true;
    this.mpos.fill(0); this.mnext = 0; this.mCount = 0; this.markDirty = true;
    this.slife.fill(0); this.sverts.fill(0); this.scols.fill(0);
    for (let i = 0; i < this.maxSparks * 4; i++) this.sverts[i * 3 + 1] = -1000;
    this._sparkAlive = 0; this.sparks.visible = false;
    this.sparks.geometry.attributes.position.needsUpdate = true; this.sparks.geometry.attributes.color.needsUpdate = true;
    for (let i = 0; i < MAX_GPU_SPARKS; i++) this._gsBLF[i * 3] = -999;
    this._gsUntil = -1; this._gsDirty = true; this.gpuSparks.visible = false;
    this.wlife.fill(0); this.wpx.fill(0); for (let i = 0; i < this.maxSpray; i++) this.wpx[i * 3 + 1] = -1000; this.wcol.fill(0);
    this._sprayAlive = 0; this.spray.visible = false; this.gpuRain.visible = false;
    this.spray.geometry.attributes.position.needsUpdate = true; this.spray.geometry.attributes.color.needsUpdate = true;
  }

  dispose() {
    for (const o of [this.points, this.marks, this.sparks, this.gpuSparks, this.spray, this.gpuRain]) {
      o.geometry.dispose();
      o.material.map?.dispose?.();
      o.material.dispose();
    }
  }

  /**
   * Emit this frame's effects for one car. c = game car (v, surface, lockup, wheelSlip, scrape, cHit, boosting, id),
   * r = interpolated render pose ({x,y,z,theta,d}), dt = render frame time, opts = optional { wetness, rain, night }.
   * Per-car fractional emit counters live on `m.anim` (deterministic).
   */
  emitCar(c, m, r, dt, cls = 'gp', opts = null) {
    if (dt <= 0 || m.ghost) return;
    const a = m.anim, hub = WHEEL_POS[cls === 'speedway' ? 'speedway' : 'gp'];
    const st = SURF[c.surface], v = Math.abs(c.v);
    const sn = Math.sin(r.theta), cs = Math.cos(r.theta);
    // dust: rear wheels, grass / gravel
    if (st && v > 5) {
      a.fxDust = (a.fxDust || 0) + dt * st.rate * Math.min(60, v * 1.2);
      while (a.fxDust >= 1) {
        a.fxDust -= 1; this.counter++;
        const w = 2 + (this.counter & 1), h1 = hash01(this.counter, c.id), h2 = hash01(this.counter + 17, c.id);
        this.emit(hubX(r, cs, sn, hub[w]) + (h1 - 0.5) * 0.4, r.y + 0.15, hubZ(r, cs, sn, hub[w]) + (h2 - 0.5) * 0.4, -sn * v * 0.12 + (h1 - 0.5) * 2.5, st.up * (0.5 + h2), -cs * v * 0.12 + (h2 - 0.5) * 2.5, st.life * (0.7 + 0.6 * h1), st.r, st.g, st.b, st.a, st.size * (0.85 + 0.4 * h2));
      }
    }
    // tyre smoke: thick rolling clouds off locked front tyres, thin wisps off the rears when the car slides well past its grip limit
    // (latFrac = cornering demand / grip); no wheelspin puffs (launch is clean). A wet road kills most of it.
    const lock = c.lockup || 0, slide = v > 24 && !st ? Math.max(0, Math.min(1, ((c.latFrac || 0) - 1.35) / 0.9)) : 0;
    const dryK = 1 - 0.75 * Math.min(1, opts?.wetness || 0);
    const smoke = Math.max(lock, slide * 0.45);
    if (smoke > 0.2 && !st) {
      a.fxSmoke = (a.fxSmoke || 0) + dt * (10 + 62 * smoke) * this.smokeScale * dryK;
      while (a.fxSmoke >= 1) {
        a.fxSmoke -= 1; this.counter++;
        const h1 = hash01(this.counter, c.id + 3), h2 = hash01(this.counter + 5, c.id + 3), h3 = hash01(this.counter + 13, c.id + 3);
        const w = (this.counter & 1) + (lock > 0.2 ? 0 : 2), out = w & 1 ? -1 : 1, g = 0.48 + 0.09 * h3;
        const lat = out * (0.5 + h2 * 1.1), carry = v * (0.05 + 0.09 * h1);
        // born at the contact patch, dragged along by the wake, rolling outward and up as it cools
        this.emit(hubX(r, cs, sn, hub[w]) - sn * 0.25, r.y + 0.14 + 0.1 * h3, hubZ(r, cs, sn, hub[w]) - cs * 0.25, sn * carry + cs * lat, 0.45 + h2 * 1.5, cs * carry - sn * lat,
          (0.5 + 0.6 * h1) * (0.7 + 0.3 * smoke), g, g, g + 0.02, 0.36 * Math.min(1, 0.35 + smoke), (0.85 + 0.6 * h2) * (0.8 + 0.35 * smoke));
      }
    }
    // skid marks on tarmac: locked fronts draw dark lines, sliding rears lighter ones; darkness follows how hard the tyre is sliding
    if ((lock > 0.3 || slide > 0.3) && !st) {
      for (let w = 0; w < 4; w++) {
        const x = hubX(r, cs, sn, hub[w]), z = hubZ(r, cs, sn, hub[w]);
        const k = w < 2 ? (lock > 0.3 ? 0.45 + 0.55 * lock : 0) : (slide > 0.3 ? 0.55 * slide : 0);
        this._trail(a, w, x, z, r.y + 0.05 + ((x - r.x) * cs - (z - r.z) * sn) * Math.tan(r.roll || 0), k * dryK, w < 2 ? 0.14 : 0.17);
      }
    } else if (a.lastMark) for (let w = 0; w < 4; w++) a.lastMark[w * 3] = NaN;

    // ---- wall-scrape & car-contact sparks ----
    const scraping = (c.scrape || 0) > 0 && v > 8;
    const rubbing = (c.cHit || 0) > 0.28 && v > 10;
    if (scraping || rubbing) {
      const rate = (scraping ? 26 + Math.min(55, v * 0.85) : 20 + Math.min(38, v * 0.6)) * this.sparkScale;
      a.fxSpark = (a.fxSpark || 0) + dt * rate;
      const wallSide = (r.d ?? c.d ?? 1) >= 0 ? 1 : -1;
      while (a.fxSpark >= 1) {
        a.fxSpark -= 1; this.counter++;
        const h1 = hash01(this.counter, c.id + 41), h2 = hash01(this.counter + 7, c.id + 41), h3 = hash01(this.counter + 19, c.id + 41);
        const side = scraping ? wallSide : (h1 < 0.5 ? -1 : 1);
        const lx = side * (0.98 + h2 * 0.22), lz = (h3 - 0.35) * 2.8;
        const wx = r.x + cs * lx + sn * lz, wz = r.z - sn * lx + cs * lz, wy = r.y + 0.2 + h2 * 0.35;
        const out = 2.0 + h1 * 4.5, back = -(v * (0.28 + 0.22 * h3) + 3.5);
        this.emitSpark(wx, wy, wz, -cs * side * out + sn * back + (h2 - 0.5) * 2.4, 1.3 + h2 * 3.1, sn * side * out + cs * back + (h1 - 0.5) * 2.4, 0.18 + 0.24 * h3, r.y + 0.06);
      }
    } else if (this.quality >= 1 && !st && ((c.surface === 'kerb' && v > 56) || (c.boosting && v > 70) || ((c.longAcc || 0) < -30 && v > 60))) {
      // Titanium skid-block floor sparks: over kerbs, at full boost, and when hard braking presses the nose down (Med/High only)
      const rate = (c.surface === 'kerb' ? 34 : c.boosting ? 18 : 14) * this.sparkScale;
      a.fxFloorSpark = (a.fxFloorSpark || 0) + dt * rate;
      while (a.fxFloorSpark >= 1) {
        a.fxFloorSpark -= 1; this.counter++;
        const h1 = hash01(this.counter, c.id + 71), h2 = hash01(this.counter + 13, c.id + 71);
        const lx = (h1 - 0.5) * 0.55, lz = -1.95 - h2 * 0.35;
        const wx = r.x + cs * lx + sn * lz, wz = r.z - sn * lx + cs * lz, wy = r.y + 0.09;
        const back = -(v * (0.24 + 0.18 * h2) + 4.0);
        this.emitSpark(wx, wy, wz, sn * back + cs * (h1 - 0.5) * 3.6, 0.8 + h2 * 2.4, cs * back - sn * (h1 - 0.5) * 3.6, 0.2 + 0.24 * h1, r.y + 0.05);
      }
    }

    // ---- wet road & rain rooster-tail spray behind rear tyres + diffuser wake (+ High rear-wingtip vortices) ----
    const wetness = opts?.wetness || 0, rain = opts?.rain || 0;
    if (wetness > 0.06 && v > 10 && this.weatherScale > 0 && !st) {
      const wInt = Math.min(1, (wetness - 0.05) / 0.85) * (1 + rain * 0.45);
      const spFrac = Math.min(1, (v - 10) / 65);
      const far = Math.hypot(r.x - this.camX, r.z - this.camZ) > 150 ? 0.35 : 1; // (NaN before the first camera sync -> 1)
      const rate = (14 + 62 * spFrac) * wInt * this.sprayScale * this.weatherScale * far;
      a.fxSpray = (a.fxSpray || 0) + dt * rate;
      const night = !!opts?.night;
      const cr = night ? 0.38 : 0.82, cg = night ? 0.43 : 0.86, cb = night ? 0.52 : 0.91;
      const baseA = Math.min(0.62, (0.24 + 0.30 * spFrac) * Math.min(1, wInt));
      while (a.fxSpray >= 1) {
        a.fxSpray -= 1; this.counter++;
        const h1 = hash01(this.counter, c.id + 97), h2 = hash01(this.counter + 11, c.id + 97), h3 = hash01(this.counter + 23, c.id + 97);
        const slot = this.counter % 3; // left rear, right rear, central diffuser rooster-tail
        let wx, wz;
        if (slot < 2) {
          const h = hub[2 + slot];
          wx = hubX(r, cs, sn, h) - sn * (0.55 + h3 * 0.35) + cs * (h1 - 0.5) * 0.38;
          wz = hubZ(r, cs, sn, h) - cs * (0.55 + h3 * 0.35) - sn * (h1 - 0.5) * 0.38;
        } else {
          wx = r.x - sn * (2.35 + h3 * 0.4) + cs * (h1 - 0.5) * 0.7;
          wz = r.z - cs * (2.35 + h3 * 0.4) - sn * (h1 - 0.5) * 0.7;
        }
        const wy = r.y + (slot === 2 ? 0.42 : 0.28) + h2 * 0.38;
        const back = -(v * (0.14 + 0.08 * h1) + 1.5);
        const lat = (slot === 0 ? 1 : slot === 1 ? -1 : (h1 - 0.5) * 2) * (0.7 + spFrac * 1.45) * (0.5 + h3 * 0.7);
        const up = (slot === 2 ? 1.9 : 1.0) + spFrac * (slot === 2 ? 3.6 : 2.5) + h2 * 1.25; // the diffuser throws the tall rooster tail
        this.emitSpray(wx, wy, wz, sn * back + cs * lat, up, cs * back - sn * lat, 0.34 + 0.34 * h3, cr, cg, cb, baseA * (0.75 + 0.35 * h2), slot === 2 ? 1.15 : 0.92);
      }
      // High-only rear wingtip condensation vortices at high speed in wet air
      if (this.quality >= 2 && v > 56 && wetness > 0.22) {
        a.fxVortex = (a.fxVortex || 0) + dt * 16 * spFrac * this.weatherScale;
        while (a.fxVortex >= 1) {
          a.fxVortex -= 1; this.counter++;
          const side = (this.counter & 1) ? 1 : -1;
          const lx = side * 0.96, lz = -2.45;
          const wx = r.x + cs * lx + sn * lz, wz = r.z - sn * lx + cs * lz;
          this.emitSpray(wx, r.y + 1.02, wz, -sn * v * 0.06, 0.15, -cs * v * 0.06, 0.22, cr, cg, cb, baseA * 0.45, 0.48);
        }
      }
    }
  }
}
