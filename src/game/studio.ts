// The log cabin: walls, window, deck, hearth, the easel and the paint table.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Batch, block, grooved, log, matte, roughen } from './build';
import { PIGMENTS } from './pigments';
import { cloth, flame, glow, rug, speckle, stone, wood } from './textures';
import { backOut, ease, lerp, makeRng } from './util';

/** A block nobody can walk through, seen from above. */
export interface Wall { x0: number; x1: number; z0: number; z1: number }
export interface Pose { position: THREE.Vector3; quaternion: THREE.Quaternion }

export const CANVAS_W = 1.38;
export const CANVAS_H = 0.92;
export const EASEL = new THREE.Vector3(1.45, 1.52, -1.35);
export const HEARTH = new THREE.Vector3(4.0, 0.5, 0.65);
export const HOOK = new THREE.Vector3(3.7, 2.14, 0.65);
export const SILL = new THREE.Vector3(-1.75, 0.86, -3.36);
export const TABLE = new THREE.Vector3(-0.1, 0.8, -1.35);
export const BOB_AT = new THREE.Vector3(-2.85, 0, -1.9);
export const BOB_CANVAS = new THREE.Vector3(-3.62, 1.5, -2.6);
const EAVE = 2.7;
const RIDGE = 4.4;

/** Corners, and places close to the floor and the roof, get less of the light that fills the room. */
function roomShade(x: number, y: number, z: number, up: number): number {
  const side = 4.5 - Math.abs(x);
  const end = 3.5 - Math.abs(z);
  if (side < -0.2 || end < -0.2 || y < -0.05) return 1;
  const toRoof = RIDGE - (RIDGE - EAVE) * (Math.abs(x) / 4.6) - y;
  if (toRoof < 0.02) return 0.88;
  const wall = Math.max(0, Math.min(side, end));
  let k = 1 - 0.34 * Math.exp(-Math.max(0, side, end) / 0.45);
  if (y < 0.02 && up > 0.5) k *= 1 - 0.5 * Math.exp(-wall / 0.32);
  else k *= 1 - 0.36 * Math.exp(-Math.max(0, y) / 0.2);
  if (wall < 0.3) k *= 1 - 0.34 * Math.exp(-toRoof / 0.3);
  return k;
}

export interface Studio {
  walls: Wall[];
  /** The canvas and its frame, which leave the easel at the end of the day. */
  picture: THREE.Group;
  canvas: THREE.Mesh;
  easelPose: Pose;
  hookPose: Pose;
  pigments: THREE.Vector3[];
  jar: THREE.Vector3;
  brushes: THREE.Vector3[];
  /** The brushes standing in their mugs, hidden while in hand. */
  stood: THREE.Object3D[];
  mixture: THREE.Color;
  water: THREE.Color;
  bobCanvas: THREE.Mesh;
  /** Places on the palette for paint made from petals. */
  wells: THREE.Vector3[];
  /** Put petal paint in a well, or empty it. */
  fillWell(index: number, color: THREE.Color | null): void;
  /** Hang a canvas from an earlier day on the back wall. */
  hangEarlier(slot: number, texture: THREE.Texture): void;
  frame: THREE.Object3D;
  update(dt: number, clock: number, fire: number, evening: number): void;
}

export interface Hole { x0: number; x1: number; y0: number; y1: number }

/** The openings in the front wall: the big window and the door to the deck. */
export const PANE: Hole = { x0: -2.75, x1: 1.95, y0: 0.72, y1: 3.02 };
export const DOOR: Hole = { x0: 2.72, x1: 3.88, y0: 0, y1: 2.2 };
/** How many petal paints the palette has room for. */
export const WELLS = 4;

export function buildStudio(kit: Kit, scene: THREE.Scene, painted: THREE.Texture, bobPainted: THREE.Texture): Studio {
  const rand = makeRng(88);
  const batch = new Batch();
  const logs = matte(wood(kit, 3, 0, 1.0), 0xf6e2c6, 0.82, 3);
  const boards = matte(wood(kit, 8, 5, 0.95), 0xefd9b8, 0.66, 0.9);
  const trim = matte(wood(kit, 12, 0, 1.05), 0xd8b48e, 0.6, 2);
  const pale = matte(wood(kit, 15, 0, 1.2), 0xfbeedb, 0.7, 1.5);
  const rock = matte(stone(kit), 0xc9bfb4, 0.95, 6);
  const weave = cloth(kit, 32, 0.25);
  const iron = matte(speckle(kit, 71, 32, 128, [0.5, 0.5, 0.52], [0.8, 0.8, 0.8]), 0x3a3836, 0.55, 1);
  iron.metalness = 0.6;
  const glaze = speckle(kit, 73, 20, 128, [0.8, 0.8, 0.78], [1, 1, 1], 0.6);
  const shifts = () => rand() * 3;

  // ---- floor, walls and roof -----------------------------------------------
  batch.add(boards, block(9.3, 0.2, 7.3, 'z', 0.6, 0, 16), 0, -0.1, 0);
  const wallX = (z: number, holes: Hole[]) => {
    for (let y = 0.12; y < RIDGE - 0.15; y += 0.27) {
      const half = y < EAVE ? 4.72 : 4.6 * (1 - (y - EAVE) / (RIDGE - EAVE));
      let from = -half;
      const cuts = holes.filter((h) => y > h.y0 && y < h.y1).sort((a, b) => a.x0 - b.x0);
      for (const cut of [...cuts, { x0: half, x1: half, y0: 0, y1: 0 }]) {
        const length = cut.x0 - from;
        if (length > 0.05) batch.add(logs, grooved(log(0.17, length, 'x', shifts(), 12, Math.ceil(length / 1.5))), from + length / 2, y, z);
        from = cut.x1;
      }
    }
  };
  const pane = PANE;
  const door = DOOR;
  wallX(-3.62, [pane, door]);
  wallX(3.62, []);
  for (const x of [-4.62, 4.62]) for (let y = 0.12; y < EAVE + 0.05; y += 0.27) batch.add(logs, grooved(log(0.17, 7.5, 'z', shifts(), 12, 6)), x, y, 0);
  // Boards behind the logs, so that no light gets between them.
  for (const x of [-4.64, 4.64]) batch.add(trim, block(0.12, 3.1, 7.4, 'z', 1), x, 1.22, 0);
  for (const z of [-3.7, 3.6]) {
    const gable = new THREE.Shape([new THREE.Vector2(-4.7, -0.3), new THREE.Vector2(4.7, -0.3), new THREE.Vector2(4.7, EAVE), new THREE.Vector2(0, RIDGE + 0.05), new THREE.Vector2(-4.7, EAVE)]);
    if (z < 0) for (const h of [pane, door]) gable.holes.push(new THREE.Path([new THREE.Vector2(h.x0, h.y0), new THREE.Vector2(h.x1, h.y0), new THREE.Vector2(h.x1, h.y1), new THREE.Vector2(h.x0, h.y1)]));
    batch.add(trim, new THREE.ExtrudeGeometry(gable, { depth: 0.1, bevelEnabled: false }), 0, 0, z);
  }
  const slope = Math.atan2(RIDGE - EAVE, 4.6);
  const span = Math.hypot(RIDGE - EAVE, 4.6) + 0.55;
  for (const side of [-1, 1]) {
    const roof = block(span, 0.12, 8.6, 'x', 0.7);
    roof.rotateZ(-side * slope);
    batch.add(boards, roof, side * (Math.cos(slope) * span * 0.5), RIDGE + 0.08 - Math.sin(slope) * span * 0.5, 0);
    for (let z = -3; z <= 3.01; z += 1.5) {
      const rafter = block(span - 0.5, 0.13, 0.1, 'x', 1, shifts());
      rafter.rotateZ(-side * slope);
      batch.add(trim, rafter, side * (Math.cos(slope) * (span - 0.5) * 0.5), RIDGE - 0.05 - Math.sin(slope) * (span - 0.5) * 0.5, z);
    }
  }
  batch.add(trim, log(0.13, 7.3, 'z'), 0, RIDGE - 0.15, 0);
  for (const z of [-1.6, 1.6]) batch.add(trim, block(9.2, 0.2, 0.18, 'x', 1, z), 0, EAVE + 0.05, z);

  // The big window and its deep sill.
  const wide = pane.x1 - pane.x0;
  const mid = (pane.x0 + pane.x1) / 2;
  const tall = pane.y1 - pane.y0;
  for (const x of [pane.x0, pane.x1]) batch.add(trim, block(0.14, tall + 0.1, 0.42, 'y', 1, shifts()), x, pane.y0 + tall / 2, -3.62);
  batch.add(trim, block(wide + 0.3, 0.14, 0.42, 'x', 1), mid, pane.y1, -3.62);
  batch.add(pale, block(wide + 0.34, 0.08, 0.62, 'x', 1), mid, pane.y0 + 0.04, -3.5);
  for (const x of [pane.x0 + wide / 3, pane.x0 + (wide * 2) / 3]) batch.add(trim, block(0.055, tall, 0.07, 'y', 1, shifts()), x, pane.y0 + tall / 2, -3.66);
  batch.add(trim, block(wide, 0.05, 0.06, 'x', 1), mid, 2.42, -3.66);
  // The doorway, with its door standing open on the deck.
  for (const x of [door.x0, door.x1]) batch.add(trim, block(0.12, 2.25, 0.42, 'y', 1, shifts()), x, 1.12, -3.62);
  batch.add(trim, block(1.4, 0.13, 0.42, 'x', 1), 3.3, 2.22, -3.62);
  batch.add(pale, block(0.07, 2.1, 1.08, 'y', 1.3), 3.98, 1.07, -4.36);

  // ---- the deck ------------------------------------------------------------
  batch.add(boards, block(4.6, 0.14, 3.1, 'x', 0.6), 4.55, -0.09, -5.2);
  for (const x of [2.35, 4.55, 6.75]) batch.add(logs, log(0.09, 1.02, 'y', shifts()), x, 0.45, -6.66);
  for (const z of [-5.2, -3.95]) for (const x of [2.35, 6.75]) batch.add(logs, log(0.09, 1.02, 'y', shifts()), x, 0.45, z);
  batch.add(logs, log(0.075, 4.6, 'x'), 4.55, 0.94, -6.66).add(logs, log(0.05, 4.5, 'x'), 4.55, 0.5, -6.66);
  for (const x of [2.35, 6.75]) batch.add(logs, log(0.075, 2.8, 'z'), x, 0.94, -5.27).add(logs, log(0.05, 2.8, 'z'), x, 0.5, -5.27);
  for (const x of [2.5, 4.55, 6.6]) batch.add(logs, log(0.14, 5, 'y'), x, -2.6, -6.4);
  batch.add(rock, block(9.7, 3, 7.7, 'y', 0.4), 0, -1.71, 0);
  // A bench on the deck to look out from.
  batch.add(pale, block(1.3, 0.07, 0.4, 'x', 1), 5.6, 0.44, -4.35).add(trim, block(0.08, 0.42, 0.36, 'y', 1), 5.1, 0.2, -4.35).add(trim, block(0.08, 0.42, 0.36, 'y', 1), 6.1, 0.2, -4.35);

  // ---- the hearth ----------------------------------------------------------
  batch.add(rock, block(0.75, 0.98, 0.55, 'y', 0.95), 4.12, 0.49, -0.08)
    .add(rock, block(0.75, 0.98, 0.55, 'y', 0.95, 0.3), 4.12, 0.49, 1.38)
    .add(rock, block(0.75, 4.4, 2.01, 'y', 0.95, 0.6), 4.12, 3.16, 0.65)
    .add(rock, block(0.22, 1, 0.94, 'y', 0.95), 4.4, 0.5, 0.65)
    .add(rock, block(0.65, 0.09, 2.1, 'z', 0.95, 0.2), 3.48, 0.035, 0.65);
  // The peg the day's picture goes on.
  batch.add(iron, new THREE.CylinderGeometry(0.014, 0.014, 0.1, 10).rotateZ(Math.PI / 2 - 0.3), HOOK.x + 0.03, HOOK.y + 0.3, HOOK.z);
  batch.add(trim, block(0.34, 0.13, 2.2, 'z', 1), 3.66, 1.42, 0.65);
  for (const [x, z, t] of [[3.98, 0.55, 0.2], [4.05, 0.78, -0.3], [3.95, 0.68, 1.3]] as Array<[number, number, number]>) batch.add(logs, log(0.06, 0.5, 'z', shifts()).rotateX(0.1), x, 0.16 + Math.abs(t) * 0.08, z, t);
  for (const [z, h] of [[-0.12, 0.2], [0.02, 0.13], [1.44, 0.17]] as Array<[number, number]>) batch.add(matteOf(glaze, 0xf0e4c8, 0.5), new THREE.CylinderGeometry(0.035, 0.038, h, 12), 3.62, 1.49 + h / 2, z);
  for (let i = 0; i < 7; i += 1) batch.add(logs, log(0.055, 0.42, 'x', shifts()), 4.05, 0.09 + Math.floor(i / 3) * 0.1, 2.15 + (i % 3) * 0.12 + (Math.floor(i / 3) % 2) * 0.06);

  // ---- furniture -----------------------------------------------------------
  const table = TABLE;
  batch.add(boards, block(1.36, 0.06, 0.72, 'x', 0.8), table.x, table.y - 0.03, table.z).add(trim, block(1.2, 0.1, 0.58, 'x', 1), table.x, table.y - 0.11, table.z);
  for (const x of [-0.58, 0.58]) for (const z of [-0.27, 0.27]) batch.add(trim, block(0.07, 0.74, 0.07, 'y', 1, shifts()), table.x + x, 0.37, table.z + z);
  // Shelves along the back wall, with paint tins, books and jars.
  for (const y of [0.45, 0.95, 1.45]) batch.add(trim, block(2.1, 0.05, 0.36, 'x', 1, y), 1.9, y, 3.25);
  for (const x of [0.87, 2.93]) batch.add(trim, block(0.06, 1.55, 0.36, 'y', 1, x), x, 0.77, 3.25);
  const tins = [0xb3213c, 0x2458b0, 0xf2b91d, 0x4a7a2c, 0xe9e2d0, 0x7a4a6a, 0x3f6f73, 0xc9631f].map((hex) => matteOf(glaze, hex, 0.45));
  for (let i = 0; i < 26; i += 1) {
    const y = [0.475, 0.975, 1.475][i % 3];
    const x = 1.02 + (i / 26) * 1.8 + (rand() - 0.5) * 0.04;
    const mat = tins[Math.floor(rand() * tins.length)];
    if (rand() > 0.45) { const h = 0.2 + rand() * 0.12; batch.add(mat, block(0.05, h, 0.2, 'y', 2), x, y + h / 2, 3.24); } else batch.add(mat, new THREE.CylinderGeometry(0.055, 0.055, 0.13, 14), x, y + 0.065, 3.2);
  }
  // An armchair in the far corner, and a lamp to read by.
  const wool = matte(weave, 0x7c4a3a, 0.95, 4);
  const cushion = matte(weave, 0xd9b47a, 0.95, 4);
  const soft = (w: number, h: number, d: number) => roughen(new THREE.CapsuleGeometry(0.5, 0.35, 6, 14).scale(w, h * 0.74, d), 0.006, 2);
  batch.add(wool, soft(0.95, 0.42, 0.9), -3.15, 0.36, 2.5).add(wool, soft(0.95, 1.05, 0.32), -3.32, 0.75, 2.88, -0.45).add(wool, soft(0.26, 0.62, 0.85), -3.63, 0.46, 2.28, -0.45).add(wool, soft(0.26, 0.62, 0.85), -2.78, 0.46, 2.72, -0.45)
    .add(cushion, soft(0.46, 0.4, 0.18), -3.16, 0.76, 2.62, -0.45);
  batch.add(iron, new THREE.CylinderGeometry(0.17, 0.2, 0.04, 20), -4.05, 0.02, 1.75).add(iron, new THREE.CylinderGeometry(0.016, 0.016, 1.6, 8), -4.05, 0.82, 1.75);
  // Pots with something green in them.
  const clay = matteOf(glaze, 0xb4643e, 0.85);
  const green = matte(speckle(kit, 19, 22, 128, [0.4, 0.5, 0.3], [0.9, 1, 0.7]), 0x6f9a4c, 0.8);
  green.side = THREE.DoubleSide;
  for (const [x, y, z, s] of [[1.5, 0.8, -3.42, 0.75], [-4.1, 0, 0.4, 1.7], [2.42, 0, -3.1, 1.3]] as Array<[number, number, number, number]>) {
    batch.add(clay, new THREE.CylinderGeometry(0.12 * s, 0.085 * s, 0.17 * s, 16), x, y + 0.085 * s, z);
    for (let i = 0; i < 13; i += 1) {
      const leaf = new THREE.SphereGeometry(0.05 * s, 6, 5).scale(0.55, 3.4, 0.14).translate(0, 0.15 * s, 0);
      leaf.rotateZ(0.25 + rand() * 0.75);
      leaf.rotateY(i * 2.4);
      batch.add(green, leaf, x, y + 0.15 * s, z);
    }
  }
  const mat = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 0.025, 64), matte(rug(kit), 0xffffff, 0.98, 5));
  mat.position.set(-0.4, 0.013, 1.35);
  mat.receiveShadow = true;
  scene.add(mat);

  // ---- easels --------------------------------------------------------------
  const facing = Math.atan2(-0.52, 0.85);
  const easel = (at: THREE.Vector3, turn: number) => {
    const s = Math.sin(turn);
    const c = Math.cos(turn);
    const put = (g: THREE.BufferGeometry, x: number, y: number, z: number) => batch.add(pale, g, at.x + x * c + z * s, y, at.z - x * s + z * c, turn);
    for (const side of [-1, 1]) put(block(0.05, 2.15, 0.045, 'y', 1, side).rotateX(-0.12).rotateZ(side * -0.07), side * 0.36, 1.06, -0.02);
    put(block(0.05, 2, 0.045, 'y', 1, 0.4).rotateX(0.32), 0, 0.96, -0.54);
    put(block(1.05, 0.05, 0.12, 'x', 1), 0, at.y - 0.52, 0.04);
    put(block(0.7, 0.05, 0.05, 'x', 1), 0, 0.45, 0.03);
  };
  easel(EASEL, facing);
  const bobTurn = Math.atan2(BOB_AT.x - BOB_CANVAS.x, BOB_AT.z - BOB_CANVAS.z);
  easel(BOB_CANVAS, bobTurn);
  batch.into(scene, true, true, roomShade);

  const linen = cloth(kit, 96, 0.12);
  const canvasMaterial = (map: THREE.Texture) => new THREE.MeshStandardMaterial({ map, color: 0xdedad2, bumpMap: linen.bump, bumpScale: 0.18, roughness: 0.72 });
  const picture = new THREE.Group();
  const canvas = new THREE.Mesh(new THREE.PlaneGeometry(CANVAS_W, CANVAS_H), canvasMaterial(painted));
  canvas.position.z = 0.022;
  canvas.receiveShadow = true;
  const stretcher = new THREE.Mesh(block(CANVAS_W, CANVAS_H, 0.04, 'x', 1), matte(weave, 0xe9dfc8, 0.9));
  stretcher.castShadow = true;
  const frameBatch = new Batch();
  const bar = 0.09;
  for (const s of [-1, 1]) {
    frameBatch.add(trim, block(CANVAS_W + bar * 2, bar, 0.075, 'x', 1.4), 0, s * (CANVAS_H / 2 + bar / 2 - 0.012), 0.016);
    frameBatch.add(trim, block(bar, CANVAS_H, 0.07, 'y', 1.4), s * (CANVAS_W / 2 + bar / 2 - 0.012), 0, 0.016);
  }
  const frame = new THREE.Group();
  frameBatch.into(frame);
  picture.add(canvas, stretcher, frame);
  scene.add(picture);
  const easelPose: Pose = { position: EASEL.clone(), quaternion: new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.12, facing, 0, 'YXZ')) };
  // A little off the stone, so that the peg stays behind the canvas.
  const hookPose: Pose = { position: HOOK.clone().setX(HOOK.x - 0.05), quaternion: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -Math.PI / 2, 0)) };

  const bobCanvas = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.7), canvasMaterial(bobPainted));
  bobCanvas.position.copy(BOB_CANVAS).add(new THREE.Vector3(Math.sin(bobTurn) * 0.03, 0, Math.cos(bobTurn) * 0.03));
  bobCanvas.rotation.set(-0.12, bobTurn, 0, 'YXZ');
  scene.add(bobCanvas);
  const bobBack = new THREE.Mesh(block(1.05, 0.7, 0.03, 'x', 1), matte(weave, 0xe9dfc8, 0.9));
  bobBack.position.copy(BOB_CANVAS);
  bobBack.rotation.copy(bobCanvas.rotation);
  bobBack.castShadow = true;
  scene.add(bobBack);

  // The dark under everything that stands on the floor. Lamplight and sky light come from all round, and only the sun casts.
  const dark: THREE.BufferGeometry[] = [];
  const under = (x: number, z: number, w: number, d: number, turn = 0) => dark.push(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2).rotateY(turn).translate(x, 0.006 + dark.length * 0.0003, z));
  under(table.x, table.z, 2, 1.35);
  for (const x of [-0.58, 0.58]) for (const z of [-0.27, 0.27]) under(table.x + x, table.z + z, 0.34, 0.34);
  under(EASEL.x + 0.12, EASEL.z - 0.2, 1.5, 1.25, facing);
  under(BOB_CANVAS.x - 0.1, BOB_CANVAS.z - 0.1, 1.4, 1.2, bobTurn);
  under(BOB_AT.x, BOB_AT.z, 0.95, 0.85);
  under(BOB_AT.x, BOB_AT.z, 0.55, 0.5);
  under(-3.15, 2.5, 1.9, 1.8, -0.45);
  under(1.9, 3.2, 2.9, 1);
  under(3.6, 0.65, 1.6, 3.1);
  under(4, 2.27, 0.95, 0.8);
  under(-4.05, 1.75, 0.7, 0.7);
  under(-4.1, 0.4, 0.75, 0.75);
  under(2.42, -3.1, 0.6, 0.6);
  under(-0.4, 1.35, 3.3, 3.3);
  under(5.6, -4.35, 1.7, 0.75);
  under(3.98, -4.36, 0.35, 1.4);
  const contact = new THREE.Mesh(mergeGeometries(dark), new THREE.MeshBasicMaterial({ map: glow(kit, 0.9), color: 0x1c0e05, transparent: true, opacity: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
  contact.renderOrder = 1;
  scene.add(contact);

  // ---- the paint table -----------------------------------------------------
  const board = new THREE.Group();
  board.position.set(table.x - 0.02, table.y + 0.1, table.z + 0.1);
  board.rotation.x = 0.36;
  scene.add(board);
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.022, 48).scale(1.12, 1, 0.52), matte(wood(kit, 41, 0, 1.1), 0xd9a066, 0.4, 1));
  plate.castShadow = true;
  plate.receiveShadow = true;
  board.add(plate);
  const paintSkin = speckle(kit, 87, 16, 128, [0.82, 0.82, 0.82], [1, 1, 1], 0.8);
  const heap = (color: THREE.ColorRepresentation, x: number, z: number, r: number, seed: number): THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial> => {
    const material = matte(paintSkin, color, 0.28, 3);
    const mesh = new THREE.Mesh(roughen(new THREE.SphereGeometry(r, 20, 14), 0.07, seed).scale(1, 0.42, 0.9), material);
    mesh.position.set(x, 0.014, z);
    mesh.castShadow = true;
    board.add(mesh);
    return mesh;
  };
  const pigments = PIGMENTS.map((p, i) => {
    const x = -0.42 + i * 0.168;
    const z = -0.1 - Math.sin((i / 5) * Math.PI) * 0.06;
    heap(p.color, x, z, 0.06, i * 3);
    return new THREE.Vector3(x, 0.03, z).applyEuler(board.rotation).add(board.position);
  });
  const mixed = heap(0xd8cdb6, 0.02, 0.1, 0.095, 40).material;
  mixed.roughness = 0.2;
  // Four empty places for paint made from petals.
  const welled = [[-0.36, 0.055], [-0.2, 0.13], [0.24, 0.125], [0.39, 0.045]].map(([x, z], i) => {
    const mesh = heap(0xffffff, x, z, 0.05, 50 + i);
    mesh.visible = false;
    return { mesh, age: 9, at: new THREE.Vector3(x, 0.03, z).applyEuler(board.rotation).add(board.position) };
  });

  // The water jar, and four mugs with a brush in each.
  const jar = new THREE.Vector3(table.x + 0.53, table.y + 0.12, table.z - 0.1);
  const glass = new THREE.MeshStandardMaterial({ map: glaze.map, bumpMap: glaze.bump, color: 0xdfeef0, transparent: true, opacity: 0.28, roughness: 0.26, envMapIntensity: 2.2, depthWrite: false, side: THREE.DoubleSide });
  const jarWall = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.085, 0.24, 24, 1, true), glass);
  jarWall.position.copy(jar);
  const waterMaterial = new THREE.MeshStandardMaterial({ map: glaze.map, bumpMap: glaze.bump, color: 0x9ec6d2, roughness: 0.34, transparent: true, opacity: 0.82 });
  const waterBody = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.079, 0.17, 24), waterMaterial);
  waterBody.position.copy(jar).setY(jar.y - 0.03);
  scene.add(waterBody, jarWall);
  const mugs = new Batch();
  const brushes: THREE.Vector3[] = [];
  const stood: THREE.Object3D[] = [];
  for (let i = 0; i < 4; i += 1) {
    const x = table.x - 0.55 + i * 0.25;
    const z = table.z - 0.25;
    mugs.add(matteOf(glaze, [0x4f7a5a, 0x7f9fc0, 0x8b8791, 0xa8573a][i], 0.4), new THREE.CylinderGeometry(0.05, 0.045, 0.12, 18), x, table.y + 0.06, z);
    const brush = buildBrush(kit, i);
    brush.group.position.set(x, table.y + 0.27, z);
    brush.group.rotation.set(-0.12, i * 0.8, 0.1 - i * 0.07);
    scene.add(brush.group);
    stood.push(brush.group);
    brushes.push(new THREE.Vector3(x, table.y + 0.26, z));
  }
  mugs.into(scene);

  // ---- light and fire ------------------------------------------------------
  const flameMap = flame(kit);
  const flames: THREE.Sprite[] = [];
  for (let i = 0; i < 6; i += 1) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameMap, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, color: 0xffffff }));
    s.center.set(0.5, 0.05);
    s.position.set(3.93 + (i % 2) * 0.07, 0.2, 0.42 + i * 0.09);
    scene.add(s);
    flames.push(s);
  }
  const fireLight = new THREE.PointLight(0xff8a3c, 6, 9, 1.8);
  fireLight.position.set(3.35, 0.65, 0.65);
  scene.add(fireLight);
  const shadeMaterial = new THREE.MeshStandardMaterial({ map: weave.map, bumpMap: weave.bump, color: 0xf2dcb0, emissive: 0xffb866, emissiveIntensity: 0.1, side: THREE.DoubleSide, roughness: 0.9 });
  const lampShade = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.27, 0.3, 28, 1, true), shadeMaterial);
  lampShade.position.set(-4.05, 1.68, 1.75);
  scene.add(lampShade);
  const lamp = new THREE.PointLight(0xffc27a, 0, 8, 1.7);
  lamp.position.set(-3.8, 1.62, 1.8);
  const lantern = new THREE.PointLight(0xffc98a, 0, 7, 1.6);
  lantern.position.set(0.5, 2.45, -0.9);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), new THREE.MeshStandardMaterial({ map: glaze.map, color: 0xfff0d0, emissive: 0xffbe70, emissiveIntensity: 0.2, roughness: 0.4 }));
  bulb.position.copy(lantern.position);
  const cap = new Batch().add(iron, new THREE.ConeGeometry(0.17, 0.12, 24, 1, true).translate(0, 0.08, 0), 0.5, 2.47, -0.9).add(iron, new THREE.CylinderGeometry(0.006, 0.006, 1.5, 6), 0.5, 3.33, -0.9);
  iron.side = THREE.DoubleSide;
  cap.into(scene, false);
  scene.add(lamp, lantern, bulb);
  const bulbMaterial = bulb.material;
  const embers = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow(kit, 1.6), color: 0xff7a2a, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.6 }));
  embers.position.set(3.9, 0.35, 0.65);
  embers.scale.set(1.5, 1.1, 1);
  scene.add(embers);

  // Candles on the mantel, lit as the light goes.
  const candles = [[-0.12, 0.2], [0.02, 0.13], [1.44, 0.17]].map(([z, h]) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameMap, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
    s.center.set(0.5, 0.05);
    s.position.set(3.62, 1.485 + h, z);
    scene.add(s);
    return s;
  });

  // Daylight that has bounced about the room.
  const bounce = new THREE.PointLight(0xffe6c4, 5, 14, 1.2);
  bounce.position.set(-0.6, 1.55, 0.2);
  scene.add(bounce);

  let burning = 1;
  const mixture = new THREE.Color(0xd8cdb6);
  const water = new THREE.Color(0x9ec6d2);
  return {
    walls: [
      { x0: -9, x1: -4.42, z0: -4, z1: 4 }, { x0: 4.42, x1: 9, z0: -3.4, z1: 4 }, { x0: -9, x1: 9, z0: 3.42, z1: 6 },
      { x0: -9, x1: 2.8, z0: -9, z1: -3.38 }, { x0: 3.8, x1: 9, z0: -3.86, z1: -3.38 },
      { x0: 2, x1: 9, z0: -9, z1: -6.55 }, { x0: 6.65, x1: 9, z0: -7, z1: -3 }, { x0: 1, x1: 2.45, z0: -7, z1: -3.38 }, { x0: 3.9, x1: 4.06, z0: -4.9, z1: -3.8 },
      { x0: 4.9, x1: 6.3, z0: -4.56, z1: -4.14 },
      { x0: 3.2, x1: 5, z0: -0.42, z1: 2.55 },
      { x0: table.x - 0.68, x1: table.x + 0.68, z0: table.z - 0.36, z1: table.z + 0.36 },
      { x0: 0.95, x1: 2.0, z0: -1.95, z1: -1.05 },
      { x0: 0.8, x1: 3, z0: 3.02, z1: 4 },
      { x0: -4.6, x1: -2.55, z0: 1.55, z1: 4 },
      { x0: -4.5, x1: -2.5, z0: -4, z1: -1.6 },
    ],
    picture, canvas, easelPose, hookPose, pigments, jar, brushes, stood, mixture, water, bobCanvas, frame,
    wells: welled.map((w) => w.at),
    fillWell(index, color) {
      const w = welled[index];
      w.mesh.visible = color !== null;
      if (color) { w.mesh.material.color.copy(color); w.age = 0; }
    },
    hangEarlier(slot, texture) {
      const group = new THREE.Group();
      const face = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 0.64), canvasMaterial(texture));
      face.position.z = 0.03;
      const edge = new THREE.Mesh(block(1.08, 0.76, 0.05, 'x', 1.4), trim);
      edge.castShadow = true;
      group.add(face, edge);
      group.position.set(0.1 - slot * 1.25, 1.9, 3.41);
      group.rotation.y = Math.PI;
      scene.add(group);
    },
    update(dt, clock, fire, evening) {
      burning = ease(burning, fire, 2, dt);
      flames.forEach((s, i) => {
        const lick = 0.75 + Math.sin(clock * (7 + i) + i * 2) * 0.16 + Math.sin(clock * 15.3 + i * 5) * 0.1;
        s.scale.set((0.17 + burning * 0.1) * (0.9 + lick * 0.2), (0.16 + burning * 0.42) * lick, 1);
        s.material.color.setScalar(0.5 + burning * 0.75);
      });
      candles.forEach((s, i) => {
        s.material.opacity = Math.min(1, evening * 1.6);
        s.visible = evening > 0.02;
        s.material.color.setScalar(1.5);
        s.scale.set(0.035 + Math.sin(clock * 11 + i * 3) * 0.002, 0.085 + Math.sin(clock * 8.3 + i * 2) * 0.008, 1);
      });
      const flicker = 0.9 + Math.sin(clock * 9.1) * 0.05 + Math.sin(clock * 23) * 0.05;
      fireLight.intensity = (1.6 + burning * 6) * flicker * lerp(0.75, 1.15, evening);
      embers.material.opacity = 0.3 + burning * 0.4;
      bounce.intensity = lerp(5, 1.6, evening);
      lamp.intensity = evening * 8;
      lantern.intensity = 2.6 + evening * 6;
      shadeMaterial.emissiveIntensity = 0.08 + evening * 1.1;
      bulbMaterial.emissiveIntensity = 0.5 + evening * 3;
      for (const w of welled) { w.age += dt; w.mesh.scale.setScalar(Math.max(0.01, backOut((w.age - 0.5) / 0.6))); }
      mixed.color.lerp(mixture, 1 - Math.exp(-dt * 9));
      waterMaterial.color.lerp(water, 1 - Math.exp(-dt * 3));
    },
  };
}

const glazes = new Map<string, THREE.MeshStandardMaterial>();
function matteOf(s: { map: THREE.CanvasTexture; bump: THREE.CanvasTexture }, color: number, roughness: number): THREE.MeshStandardMaterial {
  const key = `${s.map.uuid}${color}`;
  const known = glazes.get(key);
  if (known) return known;
  const made = matte(s, color, roughness, 0.8);
  glazes.set(key, made);
  return made;
}

let brushWood: THREE.MeshStandardMaterial | null = null;
let brushMetal: THREE.MeshStandardMaterial | null = null;
let hairs: ReturnType<typeof speckle> | null = null;

/** One of the four brushes, standing on its handle with its hairs up. Its middle is the origin. */
export function buildBrush(kit: Kit, kind: number): { group: THREE.Group; tip: THREE.MeshStandardMaterial } {
  brushWood ??= matte(wood(kit, 52, 0, 1.1), 0xc4793c, 0.35, 0.6);
  hairs ??= speckle(kit, 53, 48, 128, [0.62, 0.6, 0.56], [1, 1, 1], 1.4);
  if (!brushMetal) { brushMetal = matte(hairs, 0xc9ccd0, 0.3, 0.4); brushMetal.metalness = 0.85; }
  const group = new THREE.Group();
  const add = (g: THREE.BufferGeometry, m: THREE.Material, y: number) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.position.y = y;
    mesh.castShadow = true;
    group.add(mesh);
  };
  const tip = matte(hairs, 0xd8cdb6, 0.55, 2);
  add(new THREE.CylinderGeometry(0.008, 0.0125, 0.3, 10), brushWood, -0.05);
  if (kind === 2) {
    add(new THREE.CylinderGeometry(0.004, 0.006, 0.06, 8), brushMetal, 0.125);
    const blade = new THREE.CylinderGeometry(0.004, 0.032, 0.13, 3, 1).scale(1, 1, 0.12);
    add(blade, tip, 0.2);
  } else {
    add(new THREE.CylinderGeometry(0.012, 0.0095, 0.045, 12).scale(kind === 0 ? 1.5 : 1, 1, 1), brushMetal, 0.115);
    if (kind === 0) add(new THREE.CylinderGeometry(0.058, 0.015, 0.075, 18).scale(1, 1, 0.2), tip, 0.172);
    else if (kind === 1) add(new THREE.SphereGeometry(0.03, 16, 12).scale(1, 1.35, 1), tip, 0.17);
    else add(new THREE.CylinderGeometry(0.013, 0.013, 0.062, 12).scale(1, 1, 0.45), tip, 0.165);
  }
  return { group, tip };
}

/** Where acorns can lie: on the deck, the floor, the hearth and the bench. */
export const ACORN_SPOTS: readonly THREE.Vector3[] = [
  new THREE.Vector3(3.2, 0, -5.6), new THREE.Vector3(5.2, 0, -5.9), new THREE.Vector3(6.2, 0, -5.1), new THREE.Vector3(4.5, 0, -4.6),
  new THREE.Vector3(-1.7, 0, 2.3), new THREE.Vector3(3.2, 0, 2.9), new THREE.Vector3(-3.9, 0, -0.6), new THREE.Vector3(2.7, 0, -2.5),
  new THREE.Vector3(2.95, 0, -4.75), new THREE.Vector3(5.7, 0, -5.45),
];
/** How many trees must be painted before each spot has an acorn. The more trees, the more come down. */
export const ACORN_TREES: readonly number[] = [0, 3, 6, 9, 0, 0, 0, 0, 5, 12];
