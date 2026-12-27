// The player: walking, looking, the brush in hand, and what the eye rests on.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { InputState, Kit } from '../platform/kit/types';
import { matte } from './build';
import { buildBrush, type Wall } from './studio';
import { flannel, speckle } from './textures';
import { clamp, ease } from './util';

const RADIUS = 0.27;
const EYE_HEIGHT = 1.62;
export const WALK = 2.5;

export interface Target {
  id: 'pigment' | 'jar' | 'brush' | 'squirrel' | 'bob' | 'fire' | 'hook' | 'acorn' | 'bed' | 'well' | 'board';
  index: number;
  at: THREE.Vector3;
  /** How wide it is to aim at, and from how far it can be reached, in metres. */
  radius: number;
  reach: number;
}

/** A rounded limb from one point to another. */
function limb(from: readonly [number, number, number], to: readonly [number, number, number], radius: number, end = radius): THREE.BufferGeometry {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const way = b.clone().sub(a);
  const length = way.length();
  const turn = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), way.normalize());
  const middle = a.clone().add(b).multiplyScalar(0.5);
  const parts = [new THREE.CylinderGeometry(end, radius, length, 14, 1, true), new THREE.SphereGeometry(radius, 14, 10).translate(0, -length / 2, 0), new THREE.SphereGeometry(end, 14, 10).translate(0, length / 2, 0)];
  return mergeGeometries(parts).applyQuaternion(turn).translate(middle.x, middle.y, middle.z);
}

/** The painter's own hand: a soft leather glove round the handle, and a flannel cuff. */
function buildHand(kit: Kit): THREE.Group {
  const leather = matte(speckle(kit, 451, 40, 256, [0.86, 0.84, 0.8], [1, 1, 1], 0.7), 0xa3703f, 0.62, 0.35);
  const check = matte(flannel(kit), 0xffffff, 0.95, 1.5);
  const glove = mergeGeometries([
    new THREE.SphereGeometry(0.034, 18, 14).scale(0.92, 1.25, 0.8).rotateZ(0.35).translate(0.03, -0.142, 0.004),
    // Thumb and first finger pinch the handle; the others curl under it.
    limb([0.036, -0.128, 0.022], [0.02, -0.09, 0.03], 0.0125, 0.0115), limb([0.02, -0.09, 0.03], [-0.004, -0.062, 0.019], 0.0115, 0.0095),
    limb([0.04, -0.12, 0.004], [0.034, -0.076, 0.012], 0.012, 0.0108), limb([0.034, -0.076, 0.012], [0.007, -0.044, 0.013], 0.0108, 0.009),
    limb([0.036, -0.12, -0.014], [0.02, -0.082, -0.02], 0.0118, 0.0105), limb([0.02, -0.082, -0.02], [-0.008, -0.07, -0.006], 0.0105, 0.0092),
    limb([0.03, -0.145, -0.022], [-0.002, -0.114, -0.02], 0.0112, 0.01), limb([-0.002, -0.114, -0.02], [-0.012, -0.106, 0.002], 0.01, 0.0088),
    limb([0.026, -0.165, -0.018], [0.002, -0.142, -0.016], 0.0102, 0.009), limb([0.002, -0.142, -0.016], [-0.006, -0.136, 0.002], 0.009, 0.008),
    limb([0.038, -0.165, 0.002], [0.062, -0.225, -0.004], 0.026, 0.0235),
  ]);
  const sleeve = mergeGeometries([limb([0.066, -0.236, -0.005], [0.15, -0.5, -0.02], 0.034, 0.05), new THREE.TorusGeometry(0.032, 0.0065, 8, 24).rotateX(Math.PI / 2).rotateZ(0.31).translate(0.063, -0.226, -0.004)]);
  const group = new THREE.Group();
  group.add(new THREE.Mesh(glove, leather), new THREE.Mesh(sleeve, check));
  return group;
}

export class Painter {
  readonly position = new THREE.Vector3();
  yaw = 0;
  pitch = 0;
  /** True on the frame a foot comes down. */
  stepped = false;
  private velocity = new THREE.Vector3();
  private stride = 0;
  /** Seconds before looking counts: capturing the mouse can report one great jump. */
  private settling = 0;
  private bob = 0;
  private hands = new THREE.Group();
  private brushes: Array<{ group: THREE.Group; tip: THREE.MeshStandardMaterial }>;
  private dabbing = 0;
  private swap = 1;
  private sway = { x: 0, y: 0 };
  private direction = new THREE.Vector3();
  private toward = new THREE.Vector3();

  constructor(private kit: Kit, readonly camera: THREE.PerspectiveCamera, private walls: readonly Wall[]) {
    this.brushes = [0, 1, 2, 3].map((i) => buildBrush(kit, i));
    this.brushes.forEach((b, i) => {
      b.group.visible = i === 0;
      b.group.traverse((o) => { o.castShadow = false; });
      this.hands.add(b.group);
    });
    this.hands.add(buildHand(kit));
    this.hands.scale.setScalar(0.82);
    camera.add(this.hands);
    camera.rotation.order = 'YXZ';
  }

  place(x: number, z: number, yaw: number, pitch: number): void {
    this.position.set(x, 0, z);
    this.velocity.set(0, 0, 0);
    this.yaw = yaw;
    this.pitch = pitch;
    this.settling = 0.35;
  }

  hold(kind: number): void {
    this.swap = 0;
    this.brushes.forEach((b, i) => { b.group.visible = i === kind; });
  }

  paint(color: THREE.Color): void { for (const b of this.brushes) b.tip.color.copy(color); }
  dab(): void { this.dabbing = 1; }
  show(visible: boolean): void { this.hands.visible = visible; }

  walk(dt: number, input: InputState, steady: boolean, zoom: number): void {
    // The hand slows a little over the canvas, so small aims are easy on a stick or a thumb.
    const care = (steady && input.device !== 'keyboard' ? 0.6 : 1) * (1 - zoom * 0.6);
    this.settling = Math.max(0, this.settling - dt);
    if (this.settling <= 0) {
      this.yaw -= input.look.x * care;
      this.pitch = clamp(this.pitch + input.look.y * care, -1.35, 1.35);
    }
    const s = Math.sin(this.yaw);
    const c = Math.cos(this.yaw);
    const wx = (c * input.move.x - s * input.move.y) * WALK;
    const wz = (-s * input.move.x - c * input.move.y) * WALK;
    this.velocity.x = ease(this.velocity.x, wx, 10, dt);
    this.velocity.z = ease(this.velocity.z, wz, 10, dt);
    const wasX = this.position.x;
    const wasZ = this.position.z;
    this.position.x += this.velocity.x * dt;
    this.position.z += this.velocity.z * dt;
    for (let pass = 0; pass < 2; pass += 1) for (const w of this.walls) this.pushOut(w);
    // Steps come from ground covered, so walking into a wall is silent and still.
    const moved = Math.hypot(this.position.x - wasX, this.position.z - wasZ);
    const before = this.stride;
    this.stride += moved * 1.55;
    this.stepped = Math.floor(before) !== Math.floor(this.stride);
    this.bob = ease(this.bob, this.kit.reducedMotion || dt <= 0 ? 0 : Math.min(1, moved / dt / WALK), 6, dt);
    this.sway.x = ease(this.sway.x, clamp(input.look.x * 1.2, -0.06, 0.06), 9, dt);
    this.sway.y = ease(this.sway.y, clamp(input.look.y * 1.2, -0.06, 0.06), 9, dt);
  }

  private pushOut(w: Wall): void {
    const p = this.position;
    const nx = clamp(p.x, w.x0, w.x1);
    const nz = clamp(p.z, w.z0, w.z1);
    const dx = p.x - nx;
    const dz = p.z - nz;
    const d = Math.hypot(dx, dz);
    if (d >= RADIUS) return;
    if (d > 0.0001) { p.x = nx + (dx / d) * RADIUS; p.z = nz + (dz / d) * RADIUS; return; }
    const out = [p.x - w.x0, w.x1 - p.x, p.z - w.z0, w.z1 - p.z];
    const least = out.indexOf(Math.min(...out));
    if (least === 0) p.x = w.x0 - RADIUS;
    else if (least === 1) p.x = w.x1 + RADIUS;
    else if (least === 2) p.z = w.z0 - RADIUS;
    else p.z = w.z1 + RADIUS;
  }

  /** Put the camera at the painter's eyes. */
  see(): void {
    this.camera.position.set(this.position.x, EYE_HEIGHT + Math.sin(this.stride * Math.PI * 2) * 0.011 * this.bob, this.position.z);
    this.camera.rotation.set(this.pitch, this.yaw, 0);
  }

  /** The brush in the corner of the view, and its dab toward the canvas. */
  animate(dt: number, clock: number, zoom: number): void {
    this.dabbing = Math.max(0, this.dabbing - dt * 4.2);
    this.swap = Math.min(1, this.swap + dt * 4.5);
    const poke = Math.sin(this.dabbing * Math.PI);
    const narrow = Math.min(1, this.camera.aspect / 1.35);
    const low = 1 - this.swap;
    this.hands.position.set(
      0.23 * narrow - 0.05 * poke - this.sway.x * 0.5,
      -0.17 + Math.sin(clock * 1.3) * 0.003 - Math.abs(Math.sin(this.stride * Math.PI)) * 0.012 * this.bob - low * low * 0.25 - zoom * 0.4 + poke * 0.055 - this.sway.y * 0.4,
      -0.46 - poke * 0.13,
    );
    this.hands.rotation.set(-0.95 - poke * 0.35, 0, 0.42 * narrow + 0.1 + poke * 0.12);
  }

  /** The thing nearest the middle of the view, if it is close enough to touch and nothing nearer is in the way. */
  find(targets: readonly Target[], within: number): Target | null {
    this.camera.getWorldDirection(this.direction);
    let best: Target | null = null;
    let least = 1;
    for (const t of targets) {
      this.toward.copy(t.at).sub(this.camera.position);
      const d = this.toward.length();
      if (d > t.reach || d > within) continue;
      const off = this.direction.angleTo(this.toward) / (Math.atan(t.radius / d) + 0.02);
      if (off < least) { least = off; best = t; }
    }
    return best;
  }
}
