// Helpers for building things out of boards, logs and blocks.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Surface } from './textures';
import { smooth } from './util';

export type Grain = 'x' | 'y' | 'z';

/** A lit material with a surface: the only kind of material solid things use. */
export function matte(s: Surface, color: THREE.ColorRepresentation, roughness: number, bump = 1.2): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ map: s.map, bumpMap: s.bump, bumpScale: bump, color, roughness });
}

/** A block whose texture keeps its size in metres, with the grain along one axis. */
export function block(w: number, h: number, d: number, grain: Grain, perMetre: number, shift = 0, cuts = 1): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(w, h, d, cuts, 1, cuts);
  const pos = g.attributes.position;
  const nor = g.attributes.normal;
  const uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i += 1) {
    const p: Record<Grain, number> = { x: pos.getX(i), y: pos.getY(i), z: pos.getZ(i) };
    const face: Grain = Math.abs(nor.getX(i)) > 0.5 ? 'x' : Math.abs(nor.getY(i)) > 0.5 ? 'y' : 'z';
    const axes: Grain[] = (['x', 'y', 'z'] as Grain[]).filter((a) => a !== face);
    const along = axes.includes(grain) ? grain : axes[1];
    const across = axes[0] === along ? axes[1] : axes[0];
    uv.setXY(i, p[across] * perMetre + shift, p[along] * perMetre + shift * 1.7);
  }
  return g;
}

/** A round log lying along x or z, or standing along y. */
export function log(radius: number, length: number, axis: Grain, shift = 0, sides = 12, cuts = 1): THREE.BufferGeometry {
  const g = new THREE.CylinderGeometry(radius, radius, length, sides, cuts);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getX(i) * 0.7 + shift, uv.getY(i) * length * 0.45 + shift * 2.3);
  if (axis === 'x') g.rotateZ(Math.PI / 2);
  if (axis === 'z') g.rotateX(Math.PI / 2);
  return g;
}

/** Darkens a log of a wall where it lies against the logs above and below it. */
export function grooved(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const n = g.attributes.normal;
  const c = new Float32Array(n.count * 3);
  for (let i = 0; i < n.count; i += 1) c.fill(1 - 0.72 * smooth(0.45, 0.9, Math.abs(n.getY(i))), i * 3, i * 3 + 3);
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return g;
}

/** How much of the room's light reaches a point, 0 to 1, given where it is and how far its surface faces up. */
export type Shade = (x: number, y: number, z: number, up: number) => number;

/** Gathers shapes by material, then makes one mesh of each. */
export class Batch {
  private shapes = new Map<THREE.Material, THREE.BufferGeometry[]>();

  add(material: THREE.Material, geometry: THREE.BufferGeometry, x = 0, y = 0, z = 0, turn = 0): this {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    if (turn) g.rotateY(turn);
    g.translate(x, y, z);
    const list = this.shapes.get(material);
    if (list) list.push(g); else this.shapes.set(material, [g]);
    return this;
  }

  /** With a shade, every shape is also a little lighter or darker than its neighbours, and dark where light would not reach. */
  into(parent: THREE.Object3D, cast = true, receive = true, shade?: Shade): void {
    for (const [plain, list] of this.shapes) {
      let material = plain;
      if (shade) {
        material = plain.clone();
        material.vertexColors = true;
        list.forEach((g, k) => this.shadeShape(g, 0.9 + ((k * 7919) % 97) / 97 * 0.2, shade));
      }
      const mesh = new THREE.Mesh(mergeGeometries(list), material);
      mesh.castShadow = cast;
      mesh.receiveShadow = receive;
      parent.add(mesh);
    }
    this.shapes.clear();
  }

  private shadeShape(g: THREE.BufferGeometry, tone: number, shade: Shade): void {
    const p = g.attributes.position;
    const n = g.attributes.normal;
    const had = g.getAttribute('color');
    const c = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i += 1) c.fill(tone * (had ? had.getX(i) : 1) * shade(p.getX(i), p.getY(i), p.getZ(i), n.getY(i)), i * 3, i * 3 + 3);
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  }
}

/** Push the points of a shape about, so that nothing hand-made is perfectly round. Points that meet stay together. */
export function roughen(g: THREE.BufferGeometry, amount: number, seed: number): THREE.BufferGeometry {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i += 1) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const n = Math.sin(x * 7.1 + seed) * Math.cos(y * 6.3 + seed * 1.7) + Math.sin(z * 8.7 - seed) * 0.6 + Math.sin((x + y + z) * 17 + seed) * 0.35;
    const k = 1 + n * amount;
    p.setXYZ(i, x * k, y * k, z * k);
  }
  g.computeVertexNormals();
  return g;
}

/** A shape painted one colour, moved into place, ready to be merged with others under one vertex-coloured material. */
export function tinted(g: THREE.BufferGeometry, hex: number, x = 0, y = 0, z = 0): THREE.BufferGeometry {
  const out = g.index ? g.toNonIndexed() : g;
  const c = new THREE.Color(hex);
  const colors = new Float32Array(out.attributes.position.count * 3);
  for (let i = 0; i < colors.length; i += 3) colors.set([c.r, c.g, c.b], i);
  out.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return out.translate(x, y, z);
}
