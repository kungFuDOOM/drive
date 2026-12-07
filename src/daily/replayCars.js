// Cheap cars for the replay: two instanced meshes (coloured body, dark wheels and wings), plus one per livery pattern
// in use for the second colour, so 200 cars stay under 10 draw calls.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const REPLAY_CAR_LENGTH = 5.4;
const box = (w, h, l, x, y, z) => new THREE.BoxGeometry(w, h, l).translate(x, y, z);

const turned = (w, l, x, y, z, angle) => new THREE.BoxGeometry(w, 0.06, l).rotateY(angle).translate(x, y, z);
// Second-colour shapes laid just over the body tops (tub y 0.925, nose 0.725, engine cover 1.2).
const TRIM = {
  stripes: () => [box(0.16, 0.06, 2, -0.15, 0.74, 1.9), box(0.16, 0.06, 2, 0.15, 0.74, 1.9), box(0.22, 0.06, 3, -0.45, 0.94, -0.35), box(0.22, 0.06, 3, 0.45, 0.94, -0.35)],
  chevrons: () => [0.4, -0.7].flatMap((z) => [turned(0.8, 0.28, -0.33, 0.94, z, -0.6), turned(0.8, 0.28, 0.33, 0.94, z, 0.6)]),
  split: () => [box(1.34, 0.06, 1.7, 0, 0.94, -1), box(0.54, 0.06, 0.92, 0, 1.22, -0.6)],
  fade: () => [box(1.34, 0.06, 0.8, 0, 0.94, -1.45), box(1.34, 0.06, 0.3, 0, 0.94, -0.6), box(1.34, 0.06, 0.12, 0, 0.94, -0.1)],
  flash: () => [turned(0.3, 2.4, -0.2, 0.94, -0.3, 0.35), turned(0.14, 2, 0.35, 0.94, -0.6, 0.35)],
  hoops: () => [box(1.34, 0.06, 0.35, 0, 0.94, 0.55), box(1.34, 0.06, 0.35, 0, 0.94, -1.4)],
  checker: () => [0, 1, 2, 3].flatMap((row) => [0, 1].map((col) => box(0.33, 0.06, 0.4, -0.495 + (col * 2 + (row % 2)) * 0.33, 0.94, -1.65 + row * 0.4))),
  pinstripe: () => [-0.55, -0.35, 0.35, 0.55].map((x) => box(0.07, 0.06, 3, x, 0.94, -0.35)),
  halves: () => [box(0.67, 0.06, 3, -0.335, 0.94, -0.35), box(0.28, 0.06, 2, -0.14, 0.74, 1.9)],
  sash: () => [turned(0.55, 1.9, 0, 0.94, -0.4, 0.65)],
  dart: () => [turned(0.28, 1.6, -0.3, 0.94, -0.2, 0.4), turned(0.28, 1.6, 0.3, 0.94, -0.2, -0.4), box(0.4, 0.06, 1.2, 0, 0.74, 2.2)],
  blocks: () => [0, 1, 2, 3].map((i) => box(0.6, 0.06, 0.55, i & 1 ? 0.33 : -0.33, 0.94, 0.7 - i * 0.7)),
  tips: () => [box(0.55, 0.06, 0.8, 0, 0.74, 2.5), box(1.34, 0.06, 0.5, 0, 0.94, -1.6)],
};

/** cars: [{ color: { h, s, l }, livery: { pattern, p2?, c2 } | null }] */
export function createReplayCars(cars) {
  const body = mergeGeometries([box(1.3, 0.55, 3, 0, 0.65, -0.35), box(0.55, 0.35, 2, 0, 0.55, 1.9), box(0.5, 0.3, 0.9, 0, 1.05, -0.6)]);
  const dark = mergeGeometries([
    ...[[-1, 1.55], [1, 1.55], [-1, -1.6], [1, -1.6]].map(([x, z]) => box(0.45, 0.75, 0.95, x * 0.95, 0.4, z)),
    box(2, 0.18, 0.55, 0, 0.35, 2.65), box(1.7, 0.18, 0.5, 0, 1.15, -2.2),
  ]);
  const make = (geo, color, count) => {
    const m = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color, fog: false }), Math.max(1, count));
    m.count = count;
    m.frustumCulled = false; // instances move all over the circuit
    return m;
  };
  const bodies = make(body, 0xffffff, cars.length), darks = make(dark, 0x0b0d10, cars.length);
  const c = new THREE.Color();
  cars.forEach(({ color: { h, s, l } }, i) => bodies.setColorAt(i, c.setHSL(h, s, l, THREE.SRGBColorSpace)));
  const trims = [], trimOf = []; // trimOf[i]: [mesh, slot] for a car with a stored livery
  for (const [pattern, shapes] of Object.entries(TRIM)) {
    const wearing = cars.map((_, i) => i).filter((i) => (cars[i].livery?.p2 || cars[i].livery?.pattern) === pattern);
    if (!wearing.length) continue;
    const mesh = make(mergeGeometries(shapes()), 0xffffff, wearing.length);
    wearing.forEach((i, slot) => { mesh.setColorAt(slot, c.setHex(cars[i].livery.c2)); trimOf[i] = [mesh, slot]; });
    trims.push(mesh);
  }
  const meshes = [bodies, darks, ...trims];
  const group = new THREE.Group();
  group.add(...meshes);
  const o = new THREE.Object3D();
  o.rotation.order = 'YXZ';
  return {
    group,
    /** pose: { x, y, z, theta, pitch }, or null to hide car i. */
    set(i, pose, scale) {
      if (pose) { o.position.set(pose.x, pose.y, pose.z); o.rotation.set(-pose.pitch, pose.theta, 0); o.scale.setScalar(scale); }
      else o.scale.setScalar(0);
      o.updateMatrix();
      bodies.setMatrixAt(i, o.matrix); darks.setMatrixAt(i, o.matrix);
      if (trimOf[i]) trimOf[i][0].setMatrixAt(trimOf[i][1], o.matrix);
    },
    commit() { for (const m of meshes) m.instanceMatrix.needsUpdate = true; },
    dispose() { for (const m of meshes) { m.geometry.dispose(); m.material.dispose(); m.dispose(); } },
  };
}
