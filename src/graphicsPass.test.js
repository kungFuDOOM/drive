import { describe, it, expect, beforeAll } from 'vitest';
import * as THREE from 'three';
import { Track } from './track.js';
import { CITADEL } from './tracks/citadel.js';
import { createCircuitDay } from './themes/circuitDay.js';
import { GradeShader } from './postfx.js';

function stubDocument() {
  const ctx = new Proxy({}, { get: (t, k) => (k === 'measureText' ? () => ({ width: 10 }) : () => {}), set: () => true });
  globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ctx, style: {} }) };
}

describe('graphics pass: foliage wind, animated crowds, waving flags, and speed postfx', () => {
  let scene, theme;
  const allByName = (n) => { const out = []; scene.traverse((o) => { if (o.name === n) out.push(o); }); return out; };

  beforeAll(() => {
    stubDocument();
    scene = new THREE.Scene();
    theme = createCircuitDay();
    theme.build(scene, new Track(CITADEL));
  }, 60000);

  it('foliage wind & crowd animation scale cleanly with quality preset (0 on Low, rising Med -> High, amplified in rain)', () => {
    const { wind, crowdAnim } = theme.group.userData;
    expect(wind).toBeTruthy();
    expect(crowdAnim).toBeTruthy();

    theme.setWeather({ rain: 0, wetness: 0 });
    theme.setQuality(0);
    expect(wind.amt.value).toBe(0);
    expect(crowdAnim.amp.value).toBe(0);

    theme.setQuality(1);
    const medWind = wind.amt.value;
    const medCrowd = crowdAnim.amp.value;
    expect(medWind).toBeGreaterThan(0);
    expect(medCrowd).toBeGreaterThan(0);

    theme.setQuality(2);
    const hiWind = wind.amt.value;
    const hiCrowd = crowdAnim.amp.value;
    expect(hiWind).toBeGreaterThan(medWind);
    expect(hiCrowd).toBeGreaterThan(medCrowd);

    // Rain strengthens foliage gusts on Med/High, stays 0 on Low
    theme.setWeather({ rain: 1, wetness: 1 });
    expect(wind.amt.value).toBeGreaterThan(hiWind * 1.4);
    theme.setQuality(0);
    expect(wind.amt.value).toBe(0);

    // Restore High dry
    theme.setWeather({ rain: 0, wetness: 0 });
    theme.setQuality(2);
  });

  it('crowd keeps exactly 2 InstancedMesh draw calls (body + head) and injects GPU cheer animation shader', () => {
    const crowds = allByName('crowd');
    expect(crowds.length).toBe(2);
    const [body, head] = crowds;
    expect(body.isInstancedMesh).toBe(true);
    expect(head.isInstancedMesh).toBe(true);
    const sh = { uniforms: {}, vertexShader: '#include <common>\n#include <begin_vertex>', fragmentShader: '' };
    body.material.onBeforeCompile(sh, null);
    expect(sh.vertexShader).toContain('uCrowdTime');
    expect(sh.vertexShader).toContain('uCrowdAmp');
    expect(sh.vertexShader).toContain('uCrowdFocus');
    expect(sh.uniforms.uCrowdAmp).toBe(theme.group.userData.crowdAnim.amp);
    expect(() => body.material.customProgramCacheKey()).not.toThrow();
    expect(() => head.material.customProgramCacheKey()).not.toThrow();
    expect(body.material.customProgramCacheKey()).toContain('crowdBody');
    expect(head.material.customProgramCacheKey()).toContain('crowdHead');
  });

  it('theme exposes daytime sun direction & color for postfx sun glare', () => {
    const si = theme.getSunInfo();
    expect(si).toBeTruthy();
    expect(si.night).toBe(false);
    expect(si.dir.length()).toBeCloseTo(1, 3);
    expect(si.sunGlow).toBeGreaterThan(0);
  });

  it('GradeShader exposes preset-scaled blurQuality, boost, speed, and sun glare uniforms', () => {
    for (const k of ['blurQuality', 'boost', 'speed', 'sunPos', 'sunVis', 'sunCol', 'rain']) {
      expect(GradeShader.uniforms[k], k).toBeDefined();
    }
    expect(GradeShader.fragmentShader).toContain('blurQuality > 0.5');
    expect(GradeShader.fragmentShader).toContain('blurQuality > 1.5');
    expect(GradeShader.fragmentShader).toContain('sunVis > 0.01');
  });
});
