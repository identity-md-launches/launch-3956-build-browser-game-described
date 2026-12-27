// The window box. A seed from the squirrel goes in the soil, the rinse water
// from the brush jar goes on it, and the flower comes up in that colour. Its
// petals make a new paint for the palette.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { Batch, block, matte, roughen, tinted } from './build';
import { speckle, wood } from './textures';
import { backOut, clamp01, lerp, makeRng, smooth } from './util';

/** Seconds from the first water to the open flower. */
export const FLOWER_TIME = 32;
const POUR_TIME = 1.7;
const STEMS = 5;
const RAIN_COLOUR = new THREE.Color(0xe6ecfa);
const CAN_REST = new THREE.Vector3(1.13, 0.87, -3.4);

export type Stage = 'bare' | 'sown' | 'growing' | 'bloom';
interface Bed {
  at: THREE.Vector3;
  stage: Stage;
  /** 0 to 1 from sprout to open flower. */
  grown: number;
  color: THREE.Color;
  name: string;
  /** Seconds since something last happened here, for the little jump that answers it. */
  since: number;
  green: THREE.Mesh;
  petals: THREE.InstancedMesh;
  petalMaterial: THREE.MeshStandardMaterial;
  hearts: THREE.InstancedMesh;
  mound: THREE.Mesh;
  group: THREE.Group;
  stems: Array<{ x: number; z: number; h: number; lean: number }>;
}
export interface Picked { color: THREE.Color; name: string }
export interface Garden {
  beds: readonly { readonly at: THREE.Vector3; readonly stage: Stage; readonly name: string }[];
  sow(index: number): void;
  /** Tip the can over a bed. The seed takes the water's colour. False if the can is already on its way there. */
  water(index: number, color: THREE.Color, name: string): boolean;
  pick(index: number): Picked;
  /** What is in the can by the window. */
  fill(color: THREE.Color): void;
  clear(): void;
  /** Flowers already open, for the title screen. */
  dress(colors: readonly THREE.Color[]): void;
  /** Moves everything on. opened gives the beds that have just come into flower. */
  update(dt: number, clock: number, raining: boolean): { opened: number[]; pouring: THREE.Vector3 | null };
}

export function buildGarden(kit: Kit, scene: THREE.Scene): Garden {
  const rand = makeRng(77);
  const planks = matte(wood(kit, 23, 3, 0.95), 0xa9c0b4, 0.8, 2);
  const soil = matte(speckle(kit, 140, 24, 128, [0.45, 0.4, 0.36], [1, 0.95, 0.9], 1.5), 0x8a6448, 1, 5);
  const box = new Batch();
  box.add(planks, block(2.5, 0.25, 0.035, 'x', 1.2), -0.05, 0.6, -4.13).add(planks, block(2.5, 0.25, 0.035, 'x', 1.2, 0.4), -0.05, 0.6, -3.84)
    .add(planks, block(2.5, 0.03, 0.3, 'x', 1.2), -0.05, 0.49, -3.985);
  for (const x of [-1.29, 1.19]) box.add(planks, block(0.035, 0.25, 0.3, 'z', 1.2), x, 0.6, -3.985);
  for (const x of [-0.95, 0.85]) box.add(planks, block(0.05, 0.5, 0.05, 'y', 1.2), x, 0.24, -3.9);
  box.add(soil, roughen(new THREE.BoxGeometry(2.44, 0.05, 0.26, 40, 1, 6), 0.012, 4), -0.05, 0.69, -3.985);
  box.into(scene);

  const leafSkin = speckle(kit, 141, 20, 128, [0.62, 0.7, 0.5], [1, 1, 0.85]);
  const greenery = matte(leafSkin, 0xffffff, 0.8);
  greenery.vertexColors = true;
  const heartMaterial = matte(leafSkin, 0xe9b43a, 0.8);
  const petalSkin = speckle(kit, 142, 10, 128, [0.82, 0.82, 0.82], [1, 1, 1], 0.7);
  const petal = new THREE.SphereGeometry(0.03, 10, 6).scale(0.62, 0.16, 1.1).translate(0, 0, 0.034);
  const ring: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 13; i += 1) {
    const g = petal.clone();
    g.rotateX(i % 2 ? -0.25 : -0.55);
    if (i % 2) g.scale(0.86, 1, 0.86);
    g.rotateY((i / 13) * Math.PI * 2);
    ring.push(g);
  }
  const headShape = mergeGeometries(ring).rotateX(0.55);
  const heartShape = roughen(new THREE.SphereGeometry(0.016, 10, 8), 0.05, 2).scale(1, 0.7, 1).translate(0, 0.008, 0).rotateX(0.55);

  const makeBed = (index: number): Bed => {
    const at = new THREE.Vector3(-0.95 + index * 0.6, 0.71, -3.985);
    const group = new THREE.Group();
    group.position.copy(at);
    scene.add(group);
    const stems = Array.from({ length: STEMS }, (_, i) => ({ x: (i - 2) * 0.075 + (rand() - 0.5) * 0.03, z: (rand() - 0.5) * 0.12, h: 0.17 + rand() * 0.15, lean: (rand() - 0.5) * 0.3 }));
    const parts: THREE.BufferGeometry[] = [];
    for (const s of stems) {
      parts.push(tinted(new THREE.CylinderGeometry(0.0035, 0.006, s.h, 6).translate(0, s.h / 2, 0).rotateZ(s.lean), 0x5d8a3a, s.x, 0, s.z));
      for (let k = 0; k < 3; k += 1) {
        const leaf = new THREE.SphereGeometry(0.03, 8, 5).scale(0.45, 0.12, 1.5).translate(0, 0, 0.045).rotateX(-0.55 - rand() * 0.4).rotateY(rand() * 6.3);
        parts.push(tinted(leaf, k % 2 ? 0x4f7a32 : 0x6f9a44, s.x - Math.sin(s.lean) * s.h * 0.3, s.h * (0.15 + k * 0.17), s.z));
      }
    }
    const green = new THREE.Mesh(mergeGeometries(parts), greenery);
    green.castShadow = true;
    const petalMaterial = matte(petalSkin, 0xffffff, 0.7, 1);
    const petals = new THREE.InstancedMesh(headShape, petalMaterial, STEMS);
    petals.castShadow = true;
    const hearts = new THREE.InstancedMesh(heartShape, heartMaterial, STEMS);
    const mound = new THREE.Mesh(roughen(new THREE.SphereGeometry(0.075, 16, 8), 0.1, index).scale(1.2, 0.4, 0.9), soil);
    mound.receiveShadow = true;
    group.add(green, petals, hearts, mound);
    petals.frustumCulled = false;
    hearts.frustumCulled = false;
    return { at: at.clone().setY(0.82), stage: 'bare', grown: 0, color: new THREE.Color(1, 1, 1), name: '', since: 9, green, petals, petalMaterial, hearts, mound, group, stems };
  };
  const beds = [0, 1, 2, 3].map(makeBed);

  // The watering can, which stands on the sill until it is wanted.
  const enamel = matte(speckle(kit, 143, 18, 128, [0.85, 0.85, 0.85], [1, 1, 1], 0.6), 0x5b8fa3, 0.35, 0.6);
  enamel.side = THREE.DoubleSide;
  const can = new THREE.Group();
  const canParts = new Batch();
  canParts.add(enamel, new THREE.CylinderGeometry(0.06, 0.07, 0.13, 24, 1, true)).add(enamel, new THREE.CylinderGeometry(0.07, 0.07, 0.006, 24), 0, -0.065, 0)
    .add(enamel, new THREE.CylinderGeometry(0.011, 0.018, 0.19, 12).rotateZ(0.95), -0.13, 0.03, 0)
    .add(enamel, new THREE.CylinderGeometry(0.026, 0.012, 0.02, 14).rotateZ(0.95), -0.212, 0.088, 0)
    .add(enamel, new THREE.TorusGeometry(0.055, 0.007, 8, 20, Math.PI * 1.1).rotateZ(-Math.PI * 0.55), 0.06, 0.005, 0)
    .add(enamel, new THREE.TorusGeometry(0.056, 0.006, 8, 20, Math.PI), 0, 0.062, 0);
  canParts.into(can);
  const inCan = matte(petalSkin, 0x9ec6d2, 0.08, 0.2);
  const surface = new THREE.Mesh(new THREE.CircleGeometry(0.058, 20).rotateX(-Math.PI / 2), inCan);
  surface.position.y = 0.035;
  can.add(surface);
  scene.add(can);

  const queue: Array<{ bed: number; color: THREE.Color; name: string; time: number; done: boolean }> = [];
  const rose = new THREE.Vector3();
  const matrix = new THREE.Matrix4();
  const spin = new THREE.Quaternion();
  const turn = new THREE.Euler();
  const place = new THREE.Vector3();
  const size = new THREE.Vector3();

  const start = (bed: Bed, color: THREE.Color, name: string) => {
    if (bed.stage !== 'sown') return;
    bed.stage = 'growing';
    bed.grown = 0.05;
    bed.since = 0;
    bed.color.copy(color);
    bed.name = name;
    // Petals are thin and let light through, so a dark paint still makes a flower that can be seen.
    bed.petalMaterial.color.copy(color).lerp(new THREE.Color(1, 1, 1), 0.08).multiplyScalar(1.25);
  };
  const shape = (bed: Bed, clock: number) => {
    const live = bed.stage === 'growing' || bed.stage === 'bloom';
    const jump = Math.max(0, 1 - bed.since / 0.5);
    bed.green.visible = live;
    bed.petals.visible = live && bed.grown > 0.3;
    bed.hearts.visible = live && bed.grown > 0.9;
    bed.mound.visible = bed.stage !== 'bare';
    bed.mound.scale.setScalar(bed.stage === 'sown' ? backOut(bed.since / 0.45) : 0.8);
    if (!live) return;
    const up = lerp(0.16, 1, smooth(0.04, 0.8, bed.grown)) * (1 + Math.sin(jump * Math.PI) * 0.22);
    bed.green.scale.set(lerp(0.45, 1, bed.grown), up, lerp(0.45, 1, bed.grown));
    bed.group.rotation.z = Math.sin(clock * 1.1 + bed.at.x * 3) * 0.035;
    const open = bed.stage === 'bloom' ? backOut(bed.since / 0.7) : 0;
    const bud = smooth(0.3, 0.85, bed.grown) * 0.3;
    bed.stems.forEach((s, i) => {
      const wide = lerp(0.45, 1, bed.grown);
      place.set((s.x - Math.sin(s.lean) * s.h) * wide, Math.cos(s.lean) * s.h * up, s.z * wide);
      const k = lerp(bud, 1 + (i % 3) * 0.16, open);
      turn.set(0, i * 1.7, -s.lean * 0.5);
      size.set(k * lerp(0.6, 1, open), k * lerp(2.6, 1, open), k * lerp(0.6, 1, open));
      matrix.compose(place, spin.setFromEuler(turn), size);
      bed.petals.setMatrixAt(i, matrix);
      bed.hearts.setMatrixAt(i, matrix);
    });
    bed.petals.instanceMatrix.needsUpdate = true;
    bed.hearts.instanceMatrix.needsUpdate = true;
  };

  return {
    beds,
    sow(index) { const bed = beds[index]; if (bed.stage === 'bare') { bed.stage = 'sown'; bed.since = 0; } },
    water(index, color, name) {
      if (beds[index].stage !== 'sown' || queue.some((q) => q.bed === index)) return false;
      queue.push({ bed: index, color: color.clone(), name, time: 0, done: false });
      return true;
    },
    pick(index) {
      const bed = beds[index];
      bed.stage = 'bare';
      bed.grown = 0;
      bed.since = 0;
      return { color: bed.color.clone(), name: bed.name };
    },
    fill(color) { inCan.color.copy(color); },
    clear() {
      queue.length = 0;
      for (const bed of beds) { bed.stage = 'bare'; bed.grown = 0; bed.since = 9; }
    },
    dress(colors) {
      colors.forEach((c, i) => { const bed = beds[i]; bed.stage = 'sown'; start(bed, c, ''); bed.stage = 'bloom'; bed.grown = 1; bed.since = 9; });
    },
    update(dt, clock, raining) {
      const opened: number[] = [];
      beds.forEach((bed, i) => {
        bed.since += dt;
        if (raining && bed.stage === 'sown') start(bed, RAIN_COLOUR, 'Rain white');
        if (bed.stage === 'growing') {
          bed.grown = Math.min(1, bed.grown + dt / FLOWER_TIME);
          if (bed.grown >= 1) { bed.stage = 'bloom'; bed.since = 0; opened.push(i); }
        }
        shape(bed, clock);
      });
      let pouring: THREE.Vector3 | null = null;
      can.position.copy(CAN_REST);
      can.rotation.set(0, 0, 0);
      const job = queue[0];
      if (job) {
        job.time += dt;
        const bed = beds[job.bed];
        const k = smooth(0, 0.38, job.time) * (1 - smooth(POUR_TIME - 0.4, POUR_TIME, job.time));
        const tip = smooth(0.25, 0.55, job.time) * (1 - smooth(POUR_TIME - 0.6, POUR_TIME - 0.3, job.time));
        can.position.lerp(rose.set(bed.at.x + 0.22, 1.22, -3.93), k);
        can.position.y += Math.sin(k * Math.PI) * 0.12;
        can.rotation.z = tip * 0.85;
        if (tip > 0.6) pouring = rose.set(bed.at.x + 0.22 - Math.cos(0.45 - tip * 0.85) * 0.21 + 0.02, 1.22 - tip * 0.1, -3.96);
        if (!job.done && job.time > 0.6) { job.done = true; start(bed, job.color, job.name); }
        if (job.time >= POUR_TIME) queue.shift();
      }
      return { opened, pouring };
    },
  };
}
