// The painted things as they stand in the valley. Each springs up when it is
// painted, in its colour, and then lives there: trees sway, clouds drift,
// chimneys smoke and windows light at dusk.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { block, matte, roughen } from './build';
import { EYE, horizonAt, landHeight, onCanvas, standAt, canvasRay, groundAt } from './land';
import { MOUNTAIN_SPREAD, ridge, type Kind, type Placed } from './painting';
import { isLeafy } from './pigments';
import { glow, puff, speckle, wood } from './textures';
import { backOut, clamp, clamp01, lerp, makeRng, smooth } from './util';

const TREES = 130;
const CLOUDS = 34;
const PUFFS = 11;
const CABINS = 10;
const MOUNTAINS = 8;
const GROW = 1.5;
const MOUNTAIN_Z = -372;

interface Instance { x: number; y: number; z: number; size: number; turn: number; age: number; at: number }

/** Things of one shape, drawn together, each growing from nothing when it is added. The oldest makes room when full. */
class Stand {
  readonly meshes: THREE.InstancedMesh[] = [];
  readonly items: Instance[] = [];
  private next = 0;
  private matrix = new THREE.Matrix4();
  private spin = new THREE.Quaternion();
  private at = new THREE.Vector3();
  private scale = new THREE.Vector3();

  constructor(parent: THREE.Object3D, private room: number, parts: Array<{ geometry: THREE.BufferGeometry; material: THREE.Material }>) {
    for (const part of parts) {
      const mesh = new THREE.InstancedMesh(part.geometry, part.material, room);
      mesh.count = 0;
      mesh.frustumCulled = false;
      mesh.setColorAt(0, new THREE.Color(1, 1, 1));
      parent.add(mesh);
      this.meshes.push(mesh);
    }
  }

  add(x: number, y: number, z: number, size: number, turn: number, colors: THREE.Color[]): Instance {
    const at = this.next % this.room;
    this.next += 1;
    const item: Instance = { x, y, z, size, turn, age: 0, at };
    this.items[at] = item;
    this.meshes.forEach((mesh, i) => {
      mesh.count = Math.min(this.room, this.next);
      mesh.setColorAt(at, colors[Math.min(i, colors.length - 1)]);
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    });
    this.place(item, 0.001);
    return item;
  }

  clear(): void {
    this.items.length = 0;
    this.next = 0;
    for (const mesh of this.meshes) mesh.count = 0;
  }

  update(dt: number): void {
    for (const item of this.items) {
      if (item.age >= GROW) continue;
      item.age = Math.min(GROW, item.age + dt);
      this.place(item, Math.max(0.001, backOut(item.age / GROW)));
    }
  }

  private place(item: Instance, grown: number): void {
    const s = item.size * grown;
    this.spin.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, item.turn);
    this.matrix.compose(this.at.set(item.x, item.y, item.z), this.spin, this.scale.set(s * (2 - grown), s, s * (2 - grown)));
    for (const mesh of this.meshes) {
      mesh.setMatrixAt(item.at, this.matrix);
      mesh.instanceMatrix.needsUpdate = true;
    }
  }
}

/** Shade a shape's points between a dark and a light, by a rule. Instance colours multiply this. */
function shade(g: THREE.BufferGeometry, rule: (x: number, y: number, z: number) => number): THREE.BufferGeometry {
  const p = g.attributes.position;
  const c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i += 1) c.fill(rule(p.getX(i), p.getY(i), p.getZ(i)), i * 3, i * 3 + 3);
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return g;
}

/** An evergreen one metre tall: drooping tiers with ragged hems. */
function evergreenShape(): THREE.BufferGeometry {
  const tiers: THREE.BufferGeometry[] = [];
  const count = 7;
  for (let i = 0; i < count; i += 1) {
    const t = i / (count - 1);
    const radius = lerp(0.235, 0.055, Math.pow(t, 0.85));
    const height = lerp(0.24, 0.2, t);
    const g = new THREE.ConeGeometry(radius, height, 14, 2, true);
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k += 1) {
      const low = 0.5 - p.getY(k) / height;
      const point = k % 2 === 0 ? 1.16 : 0.78;
      const w = lerp(1, point, low);
      p.setXYZ(k, p.getX(k) * w, p.getY(k) - low * low * (k % 2 === 0 ? 0.035 : 0), p.getZ(k) * w);
    }
    // The first and last points of each ring are one point.
    for (let ring = 0; ring < 3; ring += 1) p.setXYZ(ring * 15 + 14, p.getX(ring * 15), p.getY(ring * 15), p.getZ(ring * 15));
    g.rotateY(i * 0.7);
    g.translate(0, 0.19 + t * 0.72, 0);
    g.computeVertexNormals();
    tiers.push(shade(g, (x, _y, z) => lerp(0.4, 1.2, clamp01(Math.hypot(x, z) / radius))));
  }
  return mergeGeometries(tiers);
}

/** A round-headed tree one metre tall. */
function leafyShape(): THREE.BufferGeometry {
  const rand = makeRng(6);
  const heads: THREE.BufferGeometry[] = [];
  const count = 19;
  for (let i = 0; i < count; i += 1) {
    const a = i * 2.4;
    const up = (i + 0.5) / count;
    const r = Math.sin(Math.pow(up, 0.8) * Math.PI) * (0.17 + rand() * 0.05);
    const g = roughen(mergeVertices(new THREE.IcosahedronGeometry(0.075 + rand() * 0.035, 1).deleteAttribute('uv').deleteAttribute('normal')), 0.13, i);
    g.scale(1.15, 0.85, 1.15);
    g.translate(Math.cos(a) * r, 0.36 + up * 0.56, Math.sin(a) * r);
    const n = g.toNonIndexed();
    const p = n.attributes.position;
    const uv = new Float32Array(p.count * 2);
    for (let k = 0; k < p.count; k += 1) { uv[k * 2] = (p.getX(k) + p.getZ(k)) * 3; uv[k * 2 + 1] = p.getY(k) * 3; }
    n.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    heads.push(shade(n, (_x, y) => lerp(0.5, 1.15, smooth(0.4, 0.95, y))));
  }
  return mergeGeometries(heads);
}

function trunkShape(top: number, radius: number): THREE.BufferGeometry {
  const g = new THREE.CylinderGeometry(radius * 0.45, radius, top + 0.06, 7, 1);
  g.translate(0, top / 2 - 0.03, 0);
  return g;
}

function wallsShape(): THREE.BufferGeometry {
  // A gabled log house, one unit to the ridge, with its front toward the cabin's window.
  const shape = new THREE.Shape();
  shape.moveTo(-0.42, 0); shape.lineTo(0.42, 0); shape.lineTo(0.42, 0.52); shape.lineTo(0, 0.98); shape.lineTo(-0.42, 0.52); shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, { depth: 1.2, bevelEnabled: false });
  g.translate(0, 0, -0.6);
  return g;
}

function roofShape(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (const side of [-1, 1]) {
    const g = block(0.76, 0.05, 1.42, 'x', 1.4);
    g.rotateZ(-side * 0.83);
    g.translate(side * 0.25, 0.755, 0);
    parts.push(g.toNonIndexed());
  }
  parts.push(block(0.16, 0.42, 0.16, 'y', 2).translate(0.2, 0.98, -0.25).toNonIndexed());
  return mergeGeometries(parts);
}

function windowShape(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const pane = (w: number, h: number, x: number, y: number, z: number, turn: number) => {
    const g = new THREE.PlaneGeometry(w, h);
    g.rotateY(turn);
    g.translate(x, y, z);
    parts.push(g);
  };
  pane(0.17, 0.17, 0.2, 0.32, 0.606, 0);
  pane(0.13, 0.13, 0, 0.66, 0.606, 0);
  pane(0.2, 0.18, 0.426, 0.32, 0.2, Math.PI / 2);
  pane(0.2, 0.18, 0.426, 0.32, -0.25, Math.PI / 2);
  pane(0.2, 0.18, -0.426, 0.32, 0.2, -Math.PI / 2);
  return mergeGeometries(parts);
}

interface Peak { mesh: THREE.Mesh; age: number; height: number; used: boolean }
interface Billow { x: number; y: number; z: number; w: number; h: number; phase: number; age: number; mist: boolean }

export interface Lights { evening: number; cloud: THREE.Color; /** Seconds of wind for each second: more in the shower. */ wind: number }

export class Scenery {
  readonly group = new THREE.Group();
  readonly wind = { value: 0 };
  private cast = { value: new THREE.Vector3(1, 0, 0.5) };
  /** The middle of the flock. */
  readonly flock = new THREE.Vector3();
  private evergreens: Stand;
  private leaves: Stand;
  private houses: Stand;
  private patches: Stand;
  private clouds: THREE.InstancedMesh;
  private billows: Billow[] = [];
  private nextCloud = 0;
  private cloudMaterial: THREE.MeshBasicMaterial;
  private smoke: THREE.InstancedMesh;
  private smokeMaterial: THREE.MeshBasicMaterial;
  private paneMaterial: THREE.MeshStandardMaterial;
  private peaks: Peak[] = [];
  private nextPeak = 0;
  private birds: THREE.Mesh;
  private birdPoints = new THREE.BufferAttribute(new Float32Array(9 * 6 * 3), 3);
  private matrix = new THREE.Matrix4();
  private clock = 0;

  constructor(kit: Kit) {
    const needles = speckle(kit, 31, 36, 256, [0.5, 0.52, 0.46], [1, 1, 0.92], 1.4);
    const leaf = matte(needles, 0xffffff, 0.92, 2);
    leaf.vertexColors = true;
    leaf.side = THREE.DoubleSide;
    const wind = this.wind;
    leaf.onBeforeCompile = (shader) => {
      shader.uniforms.uWind = wind;
      shader.vertexShader = `uniform float uWind;\n${shader.vertexShader}`.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n  float sway = sin(uWind * 1.3 + instanceMatrix[3][0] * 0.13 + instanceMatrix[3][2] * 0.09) + 0.4 * sin(uWind * 3.1 + instanceMatrix[3][0]);\n  transformed.x += sway * 0.012 * position.y * position.y;',
      );
    };
    const bark = matte(speckle(kit, 44, 20, 128, [0.34, 0.24, 0.17], [0.7, 0.55, 0.42]), 0xffffff, 0.95);
    this.evergreens = new Stand(this.group, TREES, [{ geometry: evergreenShape(), material: leaf }, { geometry: trunkShape(0.5, 0.026), material: bark }]);
    this.leaves = new Stand(this.group, TREES, [{ geometry: leafyShape(), material: leaf }, { geometry: trunkShape(0.68, 0.032), material: bark }]);

    // The dark patch under everything that stands on the ground.
    const patch = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    this.patches = new Stand(this.group, TREES * 2 + CABINS, [{
      geometry: patch,
      material: this.shadowMaterial(kit),
    }]);

    const walls = matte(wood(kit, 61, 6, 1.15), 0xffffff, 0.85, 2);
    const roof = matte(wood(kit, 62, 8, 0.62), 0xb9a79a, 0.9, 2);
    this.paneMaterial = new THREE.MeshStandardMaterial({ map: glow(kit, 0.25), color: 0x55422a, emissive: 0xffb454, emissiveIntensity: 0.4, roughness: 0.3 });
    this.houses = new Stand(this.group, CABINS, [{ geometry: wallsShape(), material: walls }, { geometry: roofShape(), material: roof }, { geometry: windowShape(), material: this.paneMaterial }]);

    const soft = puff(kit);
    this.cloudMaterial = new THREE.MeshBasicMaterial({ map: soft, transparent: true, opacity: 0.62, depthWrite: false, fog: false });
    this.clouds = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), this.cloudMaterial, CLOUDS * PUFFS);
    this.clouds.frustumCulled = false;
    this.clouds.count = 0;
    this.clouds.renderOrder = 2;
    this.group.add(this.clouds);
    this.smokeMaterial = new THREE.MeshBasicMaterial({ map: soft, transparent: true, opacity: 0.22, depthWrite: false });
    this.smoke = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), this.smokeMaterial, CABINS * 8);
    this.smoke.frustumCulled = false;
    this.smoke.count = 0;
    this.smoke.renderOrder = 3;
    this.group.add(this.smoke);

    const rock = speckle(kit, 91, 14, 256, [0.6, 0.6, 0.62], [1, 1, 1], 1.2);
    for (let i = 0; i < MOUNTAINS; i += 1) {
      const material = matte(rock, 0xffffff, 0.95, 6);
      material.vertexColors = true;
      material.fog = true;
      const mesh = new THREE.Mesh(this.mountainShape(i * 2.3 + 0.4), material);
      mesh.visible = false;
      this.group.add(mesh);
      this.peaks.push({ mesh, age: 0, height: 1, used: false });
    }

    const flock = new THREE.BufferGeometry();
    flock.setAttribute('position', this.birdPoints);
    this.birds = new THREE.Mesh(flock, new THREE.MeshBasicMaterial({ color: 0x2b2a30, side: THREE.DoubleSide }));
    this.birds.frustumCulled = false;
    this.birds.visible = false;
    this.group.add(this.birds);
  }

  /**
   * A soft shadow that lies along the slope and points away from the sun, longer as the sun gets lower.
   * The slope travels in the instance colour, which a shadow has no other use for.
   */
  private shadowMaterial(kit: Kit): THREE.MeshBasicMaterial {
    const material = new THREE.MeshBasicMaterial({ map: glow(kit, 1.1), color: 0x10180c, transparent: true, opacity: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -40 });
    const cast = this.cast;
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uCast = cast;
      shader.vertexShader = `uniform vec3 uCast;\n${shader.vertexShader}`.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
  transformed.xz += uCast.xy * max(0.0, dot(transformed.xz, uCast.xy) + 0.1) * uCast.z;
  transformed.y += dot(transformed.xz, (instanceColor.rg - 0.5) * 4.0);`,
      );
      shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', '');
    };
    return material;
  }

  private addShadow(x: number, z: number, lift: number, size: number): void {
    const sx = (landHeight(x + 1.5, z) - landHeight(x - 1.5, z)) / 3;
    const sz = (landHeight(x, z + 1.5) - landHeight(x, z - 1.5)) / 3;
    this.patches.add(x, landHeight(x, z) + lift, z, size, 0, [new THREE.Color(clamp01(sx / 4 + 0.5), clamp01(sz / 4 + 0.5), 1)]);
  }

  /** Point every shadow in the valley away from the sun. */
  shadows(sun: THREE.Vector3): void {
    const flat = Math.max(0.001, Math.hypot(sun.x, sun.z));
    this.cast.value.set(-sun.x / flat, -sun.z / flat, clamp((flat / Math.max(0.05, sun.y)) * 0.75, 0.2, 2.6));
  }

  /** A mountain one unit high whose skyline is the one the painting draws. */
  private mountainShape(seed: number): THREE.BufferGeometry {
    const g = new THREE.PlaneGeometry(2, 1, 72, 26);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i += 1) {
      const t = p.getX(i);
      const k = p.getY(i) + 0.5; // 0 at the foot, 1 at the ridge
      const top = ridge(clamp(t, -1, 1), seed);
      const gully = (Math.sin(t * 19 + k * 5 + seed) * 0.5 + Math.sin(t * 41 - k * 9 + seed) * 0.3 + Math.sin(t * 9 - k * 13) * 0.4) * (1 - k) * k * 0.34;
      const spur = Math.abs(t) * 0.35;
      p.setXYZ(i, t * MOUNTAIN_SPREAD, k * top, (1 - k) * (0.62 - spur) + gully);
    }
    g.computeVertexNormals();
    return g;
  }

  private paintPeak(mesh: THREE.Mesh, color: THREE.Color, seed: number): void {
    const g = mesh.geometry;
    const p = g.attributes.position;
    const n = g.attributes.normal;
    const c = new Float32Array(p.count * 3);
    const snow = new THREE.Color(0.92, 0.94, 1).lerp(color, 0.1);
    const point = new THREE.Color();
    for (let i = 0; i < p.count; i += 1) {
      const y = p.getY(i);
      const x = p.getX(i);
      const line = 0.47 + Math.sin(x * 13 + seed) * 0.08 + Math.sin(x * 31) * 0.05;
      const cover = smooth(line - 0.05, line + 0.16, y + n.getY(i) * 0.22 - Math.abs(n.getX(i)) * 0.12);
      point.copy(color).multiplyScalar(1.3).lerp(snow, cover);
      c[i * 3] = point.r;
      c[i * 3 + 1] = point.g;
      c[i * 3 + 2] = point.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  }

  /** Work out where a dab lands in the valley. Every dab lands somewhere. */
  locate(kind: Kind, u: number, v: number, color: THREE.Color, seed: number): Placed {
    const c = color.clone();
    if (kind === 'cloud') {
      const spot = v < horizonAt(u) - 0.01 ? groundAt(u, v) : null;
      if (spot) {
        const size = clamp(spot.distance * 0.035, 1.6, 7);
        const y = spot.y + size * 0.4;
        const at = onCanvas(spot.x, y, spot.z);
        return { kind, u: at.u, v: at.v, tall: size * 1.5 * at.scale, x: spot.x, y, z: spot.z, size, color: c, seed };
      }
      const ray = canvasRay(u, v);
      const far = 300 / -ray.z;
      const size = 22 + (seed % 7) * 1.6;
      const x = EYE.x + ray.x * far;
      const y = EYE.y + ray.y * far;
      const z = EYE.z + ray.z * far;
      return { kind, u, v, tall: size * onCanvas(x, y, z).scale, x, y, z, size, color: c, seed };
    }
    if (kind === 'mountain') {
      const foot = horizonAt(u) - 0.035;
      const peak = Math.max(v, foot + 0.12);
      const ray = canvasRay(u, foot);
      const far = (EYE.z - MOUNTAIN_Z) / -ray.z;
      const x = EYE.x + ray.x * far;
      const y = EYE.y + ray.y * far;
      const at = onCanvas(x, y, MOUNTAIN_Z);
      const tall = peak - foot;
      return { kind, u, v: foot, tall, x, y, z: MOUNTAIN_Z, size: tall / at.scale, color: c, seed: (this.nextPeak % MOUNTAINS) * 2.3 + 0.4 };
    }
    const spot = standAt(u, v, kind === 'tree' ? 19 : 30);
    const far = clamp01(spot.distance / 160);
    const size = kind === 'tree' ? lerp(4.6, 10.5, Math.pow(far, 0.7)) * (0.82 + ((seed * 7919) % 100) / 270) : lerp(4.6, 7.5, far);
    const at = onCanvas(spot.x, spot.y, spot.z);
    return { kind, u: at.u, v: at.v, tall: size * at.scale, x: spot.x, y: spot.y, z: spot.z, size, color: c, seed };
  }

  add(p: Placed): void {
    if (p.kind === 'tree') {
      const stand = isLeafy(p.color) ? this.leaves : this.evergreens;
      const bark = isLeafy(p.color) ? new THREE.Color(1.5, 1.45, 1.4) : new THREE.Color(1, 1, 1);
      stand.add(p.x, p.y - 0.1, p.z, p.size, p.seed, [p.color.clone().multiplyScalar(1.35), bark]);
      this.addShadow(p.x, p.z, 0.12, p.size * 0.62);
    } else if (p.kind === 'cabin') {
      const turn = Math.atan2(EYE.x - p.x, EYE.z - p.z) - 0.6;
      this.houses.add(p.x, p.y - 0.25, p.z, p.size, turn, [p.color.clone().multiplyScalar(1.5), new THREE.Color(1, 1, 1)]);
      this.addShadow(p.x, p.z, 0.14, p.size * 1.9);
    } else if (p.kind === 'cloud') this.addCloud(p);
    else {
      const peak = this.peaks[this.nextPeak % MOUNTAINS];
      this.nextPeak += 1;
      peak.used = true;
      peak.age = 0;
      peak.height = p.size;
      peak.mesh.position.set(p.x, p.y, p.z + (this.nextPeak % 4) * 3);
      peak.mesh.visible = true;
      this.paintPeak(peak.mesh, p.color, p.seed);
    }
  }

  private addCloud(p: Placed): void {
    const at = this.nextCloud % CLOUDS;
    this.nextCloud += 1;
    const mist = p.z > -292;
    this.billows[at] = { x: p.x, y: p.y, z: p.z, w: p.size * (mist ? 3.2 : 1.9), h: p.size, phase: p.seed % 6.28, age: 0, mist };
    const rand = makeRng(p.seed);
    const c = new THREE.Color();
    for (let i = 0; i < PUFFS; i += 1) {
      const light = 0.78 + (i / PUFFS) * 0.5 + rand() * 0.1;
      c.copy(p.color).multiplyScalar(light);
      this.clouds.setColorAt(at * PUFFS + i, c);
    }
    if (this.clouds.instanceColor) this.clouds.instanceColor.needsUpdate = true;
    this.clouds.count = Math.min(CLOUDS, this.nextCloud) * PUFFS;
  }

  /** Where the painted trees stand. */
  get trees(): ReadonlyArray<{ x: number; z: number }> { return [...this.evergreens.items, ...this.leaves.items]; }
  get treeCount(): number { return this.evergreens.items.length + this.leaves.items.length; }

  clear(): void {
    for (const s of [this.evergreens, this.leaves, this.houses, this.patches]) s.clear();
    this.billows.length = 0;
    this.nextCloud = 0;
    this.clouds.count = 0;
    this.smoke.count = 0;
    this.nextPeak = 0;
    for (const p of this.peaks) { p.used = false; p.mesh.visible = false; }
    this.birds.visible = false;
  }

  update(dt: number, lights: Lights): void {
    this.clock += dt;
    this.wind.value += dt * lights.wind;
    for (const s of [this.evergreens, this.leaves, this.houses, this.patches]) s.update(dt);
    for (const p of this.peaks) {
      if (!p.used || p.age >= 2.6) continue;
      p.age = Math.min(2.6, p.age + dt);
      const k = 1 - Math.pow(1 - p.age / 2.6, 3);
      p.mesh.scale.set(p.height * lerp(0.7, 1, k), Math.max(0.01, p.height * k), p.height * 0.62);
    }
    this.cloudMaterial.color.copy(lights.cloud);
    this.smokeMaterial.color.copy(lights.cloud).multiplyScalar(0.9);
    this.paneMaterial.emissiveIntensity = 0.35 + lights.evening * 2.6;
    this.driftClouds(dt);
    this.driftSmoke();
    this.fly();
  }

  private driftClouds(dt: number): void {
    if (!this.billows.length) return;
    this.billows.forEach((b, at) => {
      b.age += dt;
      const grown = 1 - Math.pow(1 - clamp01(b.age / 2.2), 3);
      const drift = Math.sin(this.clock * 0.045 + b.phase) * (b.mist ? 2 : 5);
      const rand = makeRng(Math.floor(b.phase * 1000) + 7);
      for (let i = 0; i < PUFFS; i += 1) {
        const t = rand() * 2 - 1;
        const lift = b.mist ? rand() * 0.25 : rand() * (1 - t * t) * 0.62;
        const s = b.h * (0.55 + rand() * 0.5) * (1 + Math.sin(this.clock * 0.3 + i + b.phase) * 0.04);
        const wide = b.mist ? (i < 5 ? 3.4 : 0) : 1.45; // mist is a few long, low veils
        this.matrix.makeScale(s * wide * grown + 0.001, s * grown + 0.001, 1);
        this.matrix.setPosition(b.x + drift + t * b.w * 0.5 * grown, b.y - b.h * 0.18 + lift * b.h, b.z + i * 0.12);
        this.clouds.setMatrixAt(at * PUFFS + i, this.matrix);
      }
    });
    this.clouds.instanceMatrix.needsUpdate = true;
  }

  private driftSmoke(): void {
    let n = 0;
    for (const h of this.houses.items) {
      const c = Math.cos(h.turn);
      const s = Math.sin(h.turn);
      const cx = h.x + (0.2 * c - 0.25 * s) * h.size;
      const cz = h.z + (-0.2 * s - 0.25 * c) * h.size;
      for (let i = 0; i < 8; i += 1) {
        const t = (this.clock * 0.09 + i / 8 + h.at * 0.13) % 1;
        const size = h.size * (0.12 + t * 0.75) * Math.min(1, (1 - t) * 3) * (h.age >= GROW ? 1 : 0.001);
        this.matrix.makeScale(size, size, 1);
        this.matrix.setPosition(cx + t * t * h.size * 1.1 + Math.sin(t * 9 + h.at) * h.size * 0.06, h.y + h.size * (1.2 + t * 1.7), cz);
        this.smoke.setMatrixAt(n, this.matrix);
        n += 1;
      }
    }
    this.smoke.count = n;
    if (n) this.smoke.instanceMatrix.needsUpdate = true;
  }

  /** A few birds come once there are trees to come to. */
  private fly(): void {
    this.birds.visible = this.treeCount >= 6;
    const middle = this.clock * 0.09 + 0.48;
    this.flock.set(-8 + Math.cos(middle) * 45 * 1.3, landHeight(-8, -105) + 26 + Math.sin(middle * 3) * 3, -105 + Math.sin(middle) * 45);
    if (!this.birds.visible) return;
    for (let i = 0; i < 9; i += 1) {
      const a = this.clock * 0.09 + i * 0.12;
      const r = 40 + (i % 3) * 5;
      const x = -8 + Math.cos(a) * r * 1.3 + Math.sin(i * 5) * 5;
      const z = -105 + Math.sin(a) * r;
      const y = landHeight(-8, -105) + 24 + Math.sin(a * 3 + i) * 3 + (i % 4) * 1.6;
      const fx = -Math.sin(a) * 1.3;
      const fz = Math.cos(a);
      const flap = Math.sin(this.clock * 7 + i * 1.9) * 0.55 * (Math.sin(this.clock * 0.7 + i) > -0.3 ? 1 : 0.15) + 0.15;
      for (let w = 0; w < 2; w += 1) {
        const side = w ? 1 : -1;
        const o = i * 6 + w * 3;
        this.birdPoints.setXYZ(o, x + fx * 0.5, y, z + fz * 0.5);
        this.birdPoints.setXYZ(o + 1, x - fx * 0.35, y, z - fz * 0.35);
        this.birdPoints.setXYZ(o + 2, x + fz * side * 1.25, y + flap, z - fx * side * 1.25);
      }
    }
    this.birdPoints.needsUpdate = true;
  }
}
