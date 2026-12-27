// The company in the cabin: Bob at his easel, and the squirrel on the sill.
// Both are small carved-looking figures, not likenesses.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { matte, roughen } from './build';
import { BOB_AT, BOB_CANVAS, SILL, buildBrush } from './studio';
import { cloth, speckle } from './textures';
import { clamp, ease, smooth } from './util';

const turnTo = (from: number, to: number, rate: number, dt: number): number => {
  const d = Math.atan2(Math.sin(to - from), Math.cos(to - from));
  return from + d * (1 - Math.exp(-rate * dt));
};

export interface Bob {
  head: THREE.Vector3;
  /** Turn to the painter and talk for a while. */
  attend(seconds: number): void;
  /** Lift the brush in a wave. */
  wave(): void;
  tint(color: THREE.Color): void;
  update(dt: number, clock: number, eye: THREE.Vector3): void;
}

export function buildBob(kit: Kit, scene: THREE.Scene): Bob {
  const weave = cloth(kit, 30, 0.22);
  for (const t of [weave.map, weave.bump]) t.repeat.set(3, 3);
  const shirt = matte(weave, 0x8fb4d6, 0.9, 2);
  const denim = matte(weave, 0x3d5277, 0.92, 2.5);
  const skin = matte(speckle(kit, 101, 28, 128, [0.9, 0.86, 0.84], [1, 1, 1], 0.6), 0xe3ab86, 0.65, 0.5);
  const curls = speckle(kit, 102, 14, 256, [0.45, 0.4, 0.36], [1, 0.95, 0.9], 1.7);
  const hair = matte(curls, 0xb0703f, 0.95, 5);
  const leather = matte(speckle(kit, 103, 20, 128, [0.6, 0.6, 0.6], [1, 1, 1]), 0x5a3a26, 0.6);
  const white = matte(speckle(kit, 104, 8, 64, [0.95, 0.95, 0.95], [1, 1, 1]), 0xffffff, 0.3, 0.1);
  const dark = matte(speckle(kit, 105, 8, 64, [0.8, 0.8, 0.8], [1, 1, 1]), 0x2a3a4a, 0.15, 0.1);

  const body = new THREE.Group();
  body.position.copy(BOB_AT);
  scene.add(body);
  const put = (parent: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number): THREE.Mesh => {
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  for (const s of [-1, 1]) {
    put(body, new THREE.CapsuleGeometry(0.083, 0.68, 6, 16), denim, s * 0.1, 0.46, 0);
    put(body, new THREE.CapsuleGeometry(0.06, 0.13, 6, 12).rotateX(Math.PI / 2), leather, s * 0.105, 0.05, 0.05);
  }
  const chest = new THREE.Group();
  chest.position.y = 0.88;
  body.add(chest);
  put(chest, new THREE.CapsuleGeometry(0.175, 0.32, 8, 22).scale(1.08, 1, 0.74), shirt, 0, 0.27, 0);
  put(chest, new THREE.CylinderGeometry(0.178, 0.172, 0.05, 22).scale(1.05, 1, 0.78), leather, 0, 0.03, 0);
  put(chest, new THREE.CylinderGeometry(0.062, 0.075, 0.13, 14), skin, 0, 0.58, 0.005);
  for (const s of [-1, 1]) put(chest, new THREE.BoxGeometry(0.085, 0.025, 0.11).rotateZ(s * 0.6).rotateY(s * 0.4), shirt, s * 0.06, 0.53, 0.07);

  const head = new THREE.Group();
  head.position.set(0, 0.73, 0.015);
  chest.add(head);
  put(head, new THREE.SphereGeometry(0.112, 24, 20).scale(0.93, 1.16, 0.98), skin, 0, 0.01, 0);
  put(head, new THREE.SphereGeometry(0.02, 12, 10).scale(0.85, 1.35, 1.2), skin, 0, -0.005, 0.113);
  for (const s of [-1, 1]) put(head, new THREE.SphereGeometry(0.024, 10, 8).scale(0.5, 1.2, 0.9), skin, s * 0.106, 0, 0);
  const eyes: THREE.Mesh[] = [];
  for (const s of [-1, 1]) {
    eyes.push(put(head, new THREE.SphereGeometry(0.0165, 12, 10), white, s * 0.038, 0.03, 0.092), put(head, new THREE.SphereGeometry(0.0095, 10, 8), dark, s * 0.037, 0.03, 0.103));
    put(head, new THREE.CapsuleGeometry(0.0065, 0.026, 4, 8).rotateZ(Math.PI / 2 - s * 0.16), hair, s * 0.039, 0.061, 0.103);
  }
  // A great round head of curls, and a full beard.
  const locks: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 46; i += 1) {
    const y = 1 - (i / 45) * 1.35;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const a = i * 2.4;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (z > 0.3 && y < 0.52) continue;
    locks.push(roughen(new THREE.SphereGeometry(0.072, 12, 9), 0.05, i).translate(x * 0.135, 0.062 + y * 0.135, z * 0.13 - 0.018));
  }
  put(head, mergeGeometries(locks), hair, 0, 0, 0);
  const beard: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 11; i += 1) {
    const a = ((i - 5) / 5) * 1.45;
    beard.push(roughen(new THREE.SphereGeometry(0.036, 10, 8), 0.05, i + 60).translate(Math.sin(a) * 0.088, -0.068 - Math.cos(a) * 0.026, Math.cos(a) * 0.075 + 0.012));
  }
  const jaw = put(head, mergeGeometries(beard.map((g) => g.toNonIndexed())), hair, 0, 0, 0);
  put(head, mergeGeometries([-1, 1].map((s) => new THREE.CapsuleGeometry(0.0125, 0.034, 4, 8).rotateZ(Math.PI / 2 + s * 0.32).translate(s * 0.024, -0.034, 0.112).toNonIndexed())), hair, 0, 0, 0);
  const mouth = put(head, new THREE.SphereGeometry(0.018, 14, 10).scale(1.25, 1, 0.5), matte(speckle(kit, 106, 8, 64, [0.8, 0.8, 0.8], [1, 1, 1]), 0x5a1f1a, 0.6, 0.2), 0, -0.052, 0.1);

  // Arms: shoulder, elbow, hand.
  const arm = (side: number) => {
    const upper = new THREE.Group();
    upper.position.set(side * 0.215, 0.47, 0);
    chest.add(upper);
    put(upper, new THREE.CapsuleGeometry(0.054, 0.2, 6, 14), shirt, 0, -0.12, 0);
    const lower = new THREE.Group();
    lower.position.y = -0.27;
    upper.add(lower);
    put(lower, new THREE.CapsuleGeometry(0.039, 0.18, 6, 12), skin, 0, -0.11, 0);
    put(lower, new THREE.CylinderGeometry(0.052, 0.05, 0.05, 14), shirt, 0, -0.015, 0);
    put(lower, new THREE.SphereGeometry(0.046, 14, 10).scale(0.85, 1.15, 0.6), skin, 0, -0.245, 0);
    return { upper, lower };
  };
  const right = arm(-1);
  const left = arm(1);
  left.upper.rotation.set(-0.35, 0, 0.12);
  left.lower.rotation.set(-1.25, 0, -0.35);
  const brush = buildBrush(kit, 0);
  brush.group.rotation.x = Math.PI - 0.5;
  brush.group.position.set(0, -0.32, 0.03);
  right.lower.add(brush.group);
  const palette = put(left.lower, new THREE.CylinderGeometry(0.17, 0.17, 0.012, 28).scale(1.3, 1, 0.85), leather, 0.03, -0.27, 0.07);
  palette.rotation.x = 1.35;
  const dots = [0xf6f2e8, 0xf2b91d, 0xb3213c, 0x2458b0, 0x4a7a2c];
  dots.forEach((hex, i) => put(palette, new THREE.SphereGeometry(0.024, 10, 8).scale(1, 0.4, 1), matte(curls, hex, 0.3, 0.5), Math.cos(i * 0.8 + 0.4) * 0.15, 0.01, Math.sin(i * 0.8 + 0.4) * 0.09));

  const toCanvas = Math.atan2(BOB_CANVAS.x - BOB_AT.x, BOB_CANVAS.z - BOB_AT.z);
  body.rotation.y = toCanvas;
  let attending = 0;
  let waving = 0;
  let speaking = 0;
  let headTurn = 0;
  let nod = 0;
  const bob: Bob = {
    head: new THREE.Vector3(BOB_AT.x, 1.62, BOB_AT.z),
    attend(seconds) { attending = Math.max(attending, seconds); },
    wave() { waving = 1.9; },
    tint(color) { brush.tip.color.copy(color); },
    update(dt, clock, eye) {
      attending = Math.max(0, attending - dt);
      const toEye = Math.atan2(eye.x - BOB_AT.x, eye.z - BOB_AT.z);
      const goal = attending > 0 ? toEye : toCanvas;
      body.rotation.y = turnTo(body.rotation.y, attending > 0 ? toCanvas + Math.atan2(Math.sin(toEye - toCanvas), Math.cos(toEye - toCanvas)) * 0.62 : toCanvas, 3, dt);
      const rest = Math.atan2(Math.sin(goal - body.rotation.y), Math.cos(goal - body.rotation.y));
      headTurn = ease(headTurn, clamp(rest, -1.1, 1.1), 5, dt);
      nod = ease(nod, attending > 0 ? Math.sin(clock * 5) * 0.045 : 0.05, 6, dt);
      head.rotation.set(nod, headTurn, Math.sin(clock * 0.7) * 0.025);
      chest.scale.setScalar(1 + Math.sin(clock * 1.4) * 0.006);
      chest.rotation.z = Math.sin(clock * 0.5) * 0.018;
      // Tap, tap, tap at the canvas, then a pause to look at it.
      const working = attending > 0 ? 0 : smooth(-0.2, 0.4, Math.sin(clock * 0.45));
      const tap = Math.sin(clock * 6.5) * 0.09 * working;
      right.upper.rotation.set(ease(right.upper.rotation.x, -0.95 - working * 0.45 + tap, 6, dt), 0, ease(right.upper.rotation.z, -0.2 + Math.sin(clock * 0.8) * 0.16 * working, 6, dt));
      right.lower.rotation.x = ease(right.lower.rotation.x, -1.0 + working * 0.4 + tap, 6, dt);
      waving = Math.max(0, waving - dt);
      if (waving > 0) {
        const up = smooth(0, 0.3, waving) * smooth(1.9, 1.55, waving);
        right.upper.rotation.x = ease(right.upper.rotation.x, -0.95 - up * 1.35, 9, dt);
        right.lower.rotation.x = ease(right.lower.rotation.x, -1 - up * 0.5, 9, dt);
        right.upper.rotation.z = ease(right.upper.rotation.z, -0.2 - up * (0.75 + Math.sin(clock * 9) * 0.26), 12, dt);
      }
      // Words: a few quick syllables, then a breath.
      const word = attending > 0.7 ? Math.max(0, Math.sin(clock * 11) * 0.6 + Math.sin(clock * 17.3) * 0.5) * smooth(-0.75, -0.3, Math.sin(clock * 2.3)) : 0;
      speaking = ease(speaking, word, 22, dt);
      jaw.position.y = -speaking * 0.009;
      mouth.scale.y = 0.25 + speaking * 0.75;
      mouth.position.y = -0.05 - speaking * 0.005;
      left.upper.rotation.x = -0.35 + Math.sin(clock * 0.9) * 0.02;
      const blink = clock % 4.1 < 0.12 ? 0.1 : 0.8;
      for (const e of eyes) e.scale.y = blink;
    },
  };
  return bob;
}

export interface Squirrel {
  at: THREE.Vector3;
  feed(): void;
  /** A little jump, as when she has something for you. */
  hop(): void;
  update(dt: number, clock: number, eye: THREE.Vector3): void;
}

export function buildSquirrel(kit: Kit, scene: THREE.Scene): Squirrel {
  const fur = matte(speckle(kit, 131, 40, 128, [0.6, 0.55, 0.5], [1, 1, 1], 1.5), 0xb5622c, 0.95, 4);
  const cream = matte(speckle(kit, 132, 40, 128, [0.8, 0.8, 0.78], [1, 1, 1], 1), 0xf0dcc0, 0.95, 3);
  const black = matte(speckle(kit, 133, 8, 64, [0.7, 0.7, 0.7], [1, 1, 1]), 0x17120f, 0.12, 0.1);
  const shell = matte(speckle(kit, 134, 14, 64, [0.7, 0.7, 0.7], [1, 1, 1]), 0x9a6530, 0.5, 1);
  const group = new THREE.Group();
  group.position.copy(SILL);
  scene.add(group);
  const put = (parent: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number): THREE.Mesh => {
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  };
  put(group, new THREE.SphereGeometry(0.075, 18, 14).scale(0.9, 1.25, 1), fur, 0, 0.085, 0);
  put(group, new THREE.SphereGeometry(0.056, 14, 12).scale(0.85, 1.3, 0.8), cream, 0, 0.085, 0.032);
  for (const s of [-1, 1]) put(group, new THREE.SphereGeometry(0.036, 12, 10).scale(0.8, 1, 1.4), fur, s * 0.055, 0.035, 0.02);
  const head = new THREE.Group();
  head.position.set(0, 0.205, 0.03);
  group.add(head);
  put(head, new THREE.SphereGeometry(0.05, 16, 14).scale(0.92, 0.95, 1.12), fur, 0, 0, 0);
  put(head, new THREE.SphereGeometry(0.026, 12, 10).scale(1, 0.8, 1), cream, 0, -0.014, 0.043);
  put(head, new THREE.SphereGeometry(0.0085, 8, 6), black, 0, -0.004, 0.068);
  for (const s of [-1, 1]) {
    put(head, new THREE.SphereGeometry(0.0105, 10, 8), black, s * 0.034, 0.012, 0.036);
    put(head, new THREE.ConeGeometry(0.016, 0.045, 8).rotateZ(-s * 0.2), fur, s * 0.029, 0.058, -0.008);
  }
  const hands = new THREE.Group();
  hands.position.set(0, 0.13, 0.075);
  group.add(hands);
  for (const s of [-1, 1]) put(hands, new THREE.CapsuleGeometry(0.012, 0.045, 4, 8).rotateX(1.1), fur, s * 0.026, 0, -0.012);
  const nut = put(hands, new THREE.SphereGeometry(0.02, 12, 10), shell, 0, 0.008, 0.018);
  nut.visible = false;
  // The tail: a chain of fluff that curls up behind.
  const tail: THREE.Mesh[] = [];
  for (let i = 0; i < 10; i += 1) tail.push(put(group, roughen(new THREE.SphereGeometry(0.03 + Math.sin((i / 9) * Math.PI * 0.85) * 0.038, 12, 10), 0.05, i), fur, 0, 0, 0));
  let eating = 0;
  let hop = 0;
  let face = 0;
  return {
    at: SILL.clone().add(new THREE.Vector3(0, 0.14, 0)),
    feed() { eating = 6; hop = 1; },
    hop() { hop = 0.5; },
    update(dt, clock, eye) {
      eating = Math.max(0, eating - dt);
      hop = Math.max(0, hop - dt * 1.7);
      nut.visible = eating > 0;
      group.position.y = SILL.y + Math.abs(Math.sin(hop * Math.PI * 2)) * 0.09;
      const near = Math.hypot(eye.x - SILL.x, eye.z - SILL.z) < 2.6;
      const look = near ? Math.atan2(eye.x - SILL.x, eye.z - SILL.z) : Math.sin(Math.floor(clock * 0.4) * 2.3) * 1.2;
      face = turnTo(face, look, 7, dt);
      group.rotation.y = face * 0.55;
      head.rotation.set(eating > 0 ? 0.25 + Math.sin(clock * 24) * 0.05 : Math.sin(clock * 1.1) * 0.06, face * 0.45, 0);
      hands.position.y = 0.13 + (eating > 0 ? 0.035 + Math.sin(clock * 24) * 0.004 : 0);
      const flick = Math.max(0, Math.sin(clock * 1.7)) * Math.sin(clock * 13) * 0.12;
      let x = 0;
      let y = 0.04;
      let z = -0.075;
      let a = 0.25;
      for (let i = 0; i < tail.length; i += 1) {
        tail[i].position.set(x, y, z);
        a += i < 6 ? 0.17 + flick * 0.15 : -0.52;
        z -= Math.cos(a) * 0.034;
        y += Math.sin(a) * 0.036 + 0.004;
        x += flick * 0.015 * i;
      }
    },
  };
}
