// What was in the valley before anybody painted it: a few old boulders, and
// reeds along the lake.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { matte, roughen } from './build';
import { LAKE, lakeEdge, landHeight } from './land';
import { glow, speckle } from './textures';
import { lerp, makeRng } from './util';

const UP = new THREE.Vector3(0, 1, 0);

export function buildMeadow(kit: Kit, scene: THREE.Scene, wind: { value: number }): void {
  const rand = makeRng(610);
  const matrix = new THREE.Matrix4();
  const spin = new THREE.Quaternion();
  const at = new THREE.Vector3();
  const size = new THREE.Vector3();
  const tint = new THREE.Color();

  const ROCKS = 64;
  const boulder = roughen(new THREE.SphereGeometry(1, 14, 10), 0.11, 3).scale(1.15, 0.72, 0.95);
  const lichen = matte(speckle(kit, 611, 9, 256, [0.5, 0.52, 0.48], [1, 0.98, 0.92], 1.5), 0xffffff, 0.95, 5);
  const rocks = new THREE.InstancedMesh(boulder, lichen, ROCKS);
  const patches = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glow(kit, 1), color: 0x10180c, transparent: true, opacity: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -30 }), ROCKS);
  const slope = new THREE.Vector3();
  for (let i = 0; i < ROCKS; i += 1) {
    // Rocks keep company: most lie near the one before.
    const near = i % 4 !== 0;
    let x = at.x + (rand() - 0.5) * 7;
    let z = at.z + (rand() - 0.5) * 5;
    if (!near || lakeEdge(x, z) < 1.05 || z > -11) {
      do { z = -13 - Math.pow(rand(), 1.3) * 150; x = (rand() * 2 - 1) * (7 - z * 0.62); } while (lakeEdge(x, z) < 1.08);
    }
    const s = (near ? 0.25 + rand() * 0.4 : 0.6 + rand() * 0.7) * (1 - z * 0.006);
    const y = landHeight(x, z);
    at.set(x, y + s * 0.18, z);
    rocks.setMatrixAt(i, matrix.compose(at, spin.setFromEuler(new THREE.Euler((rand() - 0.5) * 0.5, rand() * 6.3, (rand() - 0.5) * 0.4)), size.set(s, s * lerp(0.7, 1.1, rand()), s)));
    rocks.setColorAt(i, tint.setHSL(0.09 + rand() * 0.08, 0.08 + rand() * 0.08, 0.36 + rand() * 0.14));
    slope.set(landHeight(x - 1, z) - landHeight(x + 1, z), 2, landHeight(x, z - 1) - landHeight(x, z + 1)).normalize();
    patches.setMatrixAt(i, matrix.compose(slope.clone().multiplyScalar(0.06).add(new THREE.Vector3(x, y, z)), spin.setFromUnitVectors(UP, slope), size.set(s * 3.6, 1, s * 3.2)));
  }
  patches.renderOrder = 1;
  scene.add(rocks, patches);

  // Reeds: thin leaves with a dark head on some, thickest where the shore curves.
  const REEDS = kit.quality === 'low' ? 260 : 720;
  const points: number[] = [];
  const shades: number[] = [];
  const uvs: number[] = [];
  const normals: number[] = [];
  for (let i = 0; i < 5; i += 1) {
    const a = i * 1.26;
    const x = Math.cos(a) * 0.16;
    const z = Math.sin(a) * 0.16;
    const h = 1.1 + (i % 3) * 0.32;
    const lean = 0.1 + (i % 2) * 0.12;
    for (const s of [1, -1]) {
      points.push(x - s * 0.035, 0, z, x + s * 0.035, 0, z, x + Math.cos(a) * lean, h, z + Math.sin(a) * lean);
      shades.push(0.34, 0.42, 0.2, 0.34, 0.42, 0.2, 0.86, 0.82, 0.46);
      if (i % 2 === 0) {
        const tx = x + Math.cos(a) * lean * 0.8;
        const tz = z + Math.sin(a) * lean * 0.8;
        points.push(tx - s * 0.05, h * 0.78, tz, tx + s * 0.05, h * 0.78, tz, tx, h * 1.12, tz);
        shades.push(0.3, 0.17, 0.08, 0.3, 0.17, 0.08, 0.4, 0.24, 0.12);
      }
    }
  }
  for (let i = 0; i < points.length / 3; i += 1) { normals.push(0, 0.8, 0.6); uvs.push((i % 3) * 0.5, points[i * 3 + 1]); }
  const reed = new THREE.BufferGeometry();
  reed.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  reed.setAttribute('color', new THREE.Float32BufferAttribute(shades, 3));
  reed.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  reed.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  const green = matte(speckle(kit, 612, 18, 128, [0.7, 0.72, 0.6], [1, 1, 0.9]), 0xffffff, 0.9);
  green.vertexColors = true;
  green.onBeforeCompile = (shader) => {
    shader.uniforms.uWind = wind;
    shader.vertexShader = `uniform float uWind;\n${shader.vertexShader}`.replace('#include <begin_vertex>', '#include <begin_vertex>\n  transformed.x += sin(uWind * 1.4 + instanceMatrix[3][0] * 0.5 + instanceMatrix[3][2] * 0.3) * 0.09 * position.y * position.y;');
  };
  const reeds = new THREE.InstancedMesh(reed, green, REEDS);
  for (let i = 0; i < REEDS; i += 1) {
    let x = 0;
    let z = 0;
    let e = 0;
    do {
      const a = rand() * Math.PI * 2;
      const r = 0.9 + rand() * 0.3;
      x = LAKE.x + Math.cos(a) * LAKE.rx * r;
      z = LAKE.z + Math.sin(a) * LAKE.rz * r;
      e = lakeEdge(x, z);
    } while (e < 0.94 || e > 1.07 || Math.sin(Math.atan2(z - LAKE.z, x - LAKE.x) * 7) < -0.25);
    const s = 1 + rand() * 0.9;
    reeds.setMatrixAt(i, matrix.compose(at.set(x, Math.max(landHeight(x, z), LAKE.y - 0.35), z), spin.setFromAxisAngle(UP, rand() * 6.3), size.set(s, s * (0.8 + rand() * 0.5), s)));
    reeds.setColorAt(i, tint.setRGB(0.9 + rand() * 0.3, 0.95 + rand() * 0.2, 0.8 + rand() * 0.2));
  }
  scene.add(reeds);
}
