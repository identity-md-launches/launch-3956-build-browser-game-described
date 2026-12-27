// Who comes to the valley. Every kind of thing painted brings somebody: trees
// bring deer and then birds, clouds bring swans, a mountain an eagle, a cabin a
// neighbour in a boat, and an open flower butterflies. Look at one for a moment
// and it goes on the board by the door, and into the picture.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { Batch, block, matte, tinted } from './build';
import { LAKE, landHeight } from './land';
import { VISITOR_IDS, drawVisitor, type VisitorId } from './sketches';
import { DOOR, PANE } from './studio';
import { context, finish, glow, speckle, wood } from './textures';
import { clamp01, ease, lerp, makeRng, smooth } from './util';

export interface Visitor {
  readonly id: VisitorId;
  /** In the middle of a sentence: "the deer". */
  readonly name: string;
  /** What brings it, in a few words. */
  readonly brings: string;
  /** What Bob says when it comes, and when it has been met. */
  readonly comes: string;
  readonly met: string;
  /** Where it is, and how wide, in metres. */
  readonly at: THREE.Vector3;
  readonly radius: number;
  /** How tall it is drawn on the canvas, in metres. */
  readonly tall: number;
  here: boolean;
  seen: boolean;
  age: number;
}

/** What has been painted so far, as far as visitors care. */
export interface Invitation { trees: number; clouds: number; mountains: number; cabins: number; blooms: number }
const COMES: Record<VisitorId, (i: Invitation) => boolean> = {
  deer: (i) => i.trees >= 3, birds: (i) => i.trees >= 6, swans: (i) => i.clouds >= 3,
  eagle: (i) => i.mountains >= 1, boat: (i) => i.cabins >= 1, butterflies: (i) => i.blooms >= 1,
};

const GAZE = 1.05;

function deerParts(antlers: boolean): { body: THREE.BufferGeometry; neck: THREE.BufferGeometry } {
  const coat = 0xa06a3e;
  const dark = 0x5e3d28;
  const pale = 0xe6d4b8;
  const body: THREE.BufferGeometry[] = [
    tinted(new THREE.CapsuleGeometry(0.17, 0.5, 6, 14).rotateX(Math.PI / 2).scale(0.9, 1.1, 1), coat, 0, 0.84, 0),
    tinted(new THREE.SphereGeometry(0.16, 12, 10).scale(0.9, 1.15, 1), coat, 0, 0.88, -0.26),
    tinted(new THREE.SphereGeometry(0.07, 10, 8).scale(1, 1.4, 0.6), pale, 0, 0.92, -0.42),
    tinted(new THREE.CapsuleGeometry(0.12, 0.4, 4, 10).rotateX(Math.PI / 2), pale, 0, 0.74, 0.02),
  ];
  for (const x of [-0.09, 0.09]) for (const z of [-0.29, 0.27]) body.push(tinted(new THREE.CylinderGeometry(0.045, 0.022, 0.78, 8), x < 0 ? coat : 0x8e5c36, x, 0.4, z), tinted(new THREE.CylinderGeometry(0.026, 0.03, 0.06, 8), dark, x, 0.03, z));
  // The neck's origin is where it joins the shoulders.
  const neck: THREE.BufferGeometry[] = [
    tinted(new THREE.CapsuleGeometry(0.075, 0.4, 5, 12).rotateX(0.6), coat, 0, 0.18, 0.13),
    tinted(new THREE.CapsuleGeometry(0.058, 0.13, 5, 12).rotateX(1.35), coat, 0, 0.42, 0.34),
    tinted(new THREE.SphereGeometry(0.036, 8, 6), dark, 0, 0.4, 0.46),
  ];
  for (const s of [-1, 1]) {
    neck.push(tinted(new THREE.SphereGeometry(0.05, 8, 6).scale(0.4, 1.5, 0.7).rotateZ(-s * 1), coat, s * 0.095, 0.5, 0.24));
    if (antlers) {
      neck.push(tinted(new THREE.CylinderGeometry(0.008, 0.016, 0.34, 6).rotateZ(-s * 0.45).rotateX(-0.25), 0xcdb893, s * 0.11, 0.64, 0.2));
      neck.push(tinted(new THREE.CylinderGeometry(0.006, 0.011, 0.2, 6).rotateZ(-s * 0.2).rotateX(0.6), 0xcdb893, s * 0.13, 0.72, 0.26));
      neck.push(tinted(new THREE.CylinderGeometry(0.005, 0.01, 0.2, 6).rotateZ(s * 0.35), 0xcdb893, s * 0.15, 0.86, 0.16));
    }
  }
  return { body: mergeGeometries(body), neck: mergeGeometries(neck).scale(1.16, 0.8, 1.02) };
}

function swanShape(): THREE.BufferGeometry {
  const white = 0xf8f6f0;
  const neck = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.2, 0.42), new THREE.Vector3(0, 0.42, 0.62), new THREE.Vector3(0, 0.72, 0.5), new THREE.Vector3(0, 0.92, 0.56), new THREE.Vector3(0, 0.92, 0.72)]);
  const parts = [
    tinted(new THREE.SphereGeometry(0.3, 18, 12).scale(0.85, 0.72, 1.75), white, 0, 0.16, 0),
    tinted(new THREE.TubeGeometry(neck, 18, 0.055, 9), white),
    tinted(new THREE.SphereGeometry(0.075, 10, 8).scale(0.85, 0.9, 1.2), white, 0, 0.93, 0.73),
    tinted(new THREE.ConeGeometry(0.035, 0.15, 8).rotateX(Math.PI / 2 + 0.25), 0xe0782a, 0, 0.9, 0.86),
    tinted(new THREE.ConeGeometry(0.15, 0.4, 10).rotateX(-2), white, 0, 0.3, -0.52),
  ];
  for (const s of [-1, 1]) parts.push(tinted(new THREE.SphereGeometry(0.2, 12, 8).scale(0.4, 0.8, 2.1).rotateX(-0.16), 0xe9ebee, s * 0.2, 0.3, -0.08));
  return mergeGeometries(parts);
}

/** The flat eagle's wing, pointing along x. */
function wingShape(side: number): THREE.BufferGeometry {
  const edge = [[0, 0.34], [0.7, 0.44], [1.5, 0.3], [2.1, 0.22], [2.25, 0.02], [2.05, -0.02], [2.12, -0.16], [1.85, -0.14], [1.85, -0.3], [1.5, -0.26], [0.8, -0.42], [0, -0.34]];
  const shape = new THREE.Shape(edge.map(([x, z]) => new THREE.Vector2(x * side, z)));
  return new THREE.ExtrudeGeometry(shape, { depth: 0.03, bevelEnabled: false }).rotateX(Math.PI / 2);
}

/** Whether something standing here shows above the ground and the grass between it and the window. */
function inOpen(x: number, z: number): boolean {
  const y = landHeight(x, z) + 1.3;
  for (let i = 1; i < 24; i += 1) {
    const k = i / 24;
    const z1 = lerp(-2.6, z, k);
    if (z1 < -5 && z - z1 < -2 && lerp(1.62, y, k) < landHeight(x * k, z1) + 0.6) return false;
  }
  return true;
}

export class Visitors {
  readonly all: Visitor[];
  private readonly group = new THREE.Group();
  private readonly deer: Array<{ group: THREE.Group; neck: THREE.Mesh; phase: number; dx: number; dz: number }> = [];
  private readonly swans: THREE.Group[] = [];
  private readonly boat = new THREE.Group();
  private readonly oars: THREE.Mesh[] = [];
  private readonly eagle = new THREE.Group();
  private readonly wings: THREE.Mesh[] = [];
  private readonly flutter: Array<{ group: THREE.Group; wings: THREE.Mesh[] }> = [];
  private readonly glint: THREE.Sprite;
  private readonly page: HTMLCanvasElement;
  private readonly pageTexture: THREE.CanvasTexture;
  private readonly home = new THREE.Vector3(5, 0, -40);
  private readonly came = new THREE.Vector3();
  private readonly toward = new THREE.Vector3();
  private readonly flower = new THREE.Vector3(-0.35, 0.95, -3.98);
  private gaze = 0;
  private clock = 0;
  private pinned: Array<{ id: VisitorId; age: number }> = [];

  constructor(private kit: Kit, scene: THREE.Scene) {
    const make = (id: VisitorId, name: string, brings: string, comes: string, met: string, radius: number, tall: number): Visitor => ({ id, name, brings, comes, met, at: new THREE.Vector3(), radius, tall, here: false, seen: false, age: 0 });
    this.all = [
      make('deer', 'the deer', 'Deer come for three trees', 'There are deer by your trees. Come to the window and look a while.', 'They stood still for you. I have put them in the picture.', 2.4, 2.6),
      make('birds', 'the birds', 'Birds come for a wood of six trees', 'Hear that? The birds have found your trees.', 'A few little flicks of the brush, and there they fly.', 9, 5),
      make('swans', 'the swans', 'Swans come for three clouds', 'Swans, down on the lake. They followed your clouds in.', 'Now that lake has somebody to carry.', 4.5, 2.4),
      make('eagle', 'the eagle', 'An eagle comes for a mountain', 'Look up. That mountain of yours has an eagle already.', 'She has the best view of any of us.', 4, 4.6),
      make('boat', 'the neighbour in the boat', 'A neighbour comes for a cabin', 'Your cabin has a neighbour. They are out in the boat.', 'I gave them a wave from you.', 4, 3.4),
      make('butterflies', 'the butterflies', 'Butterflies come for an open flower', 'Butterflies on your flowers. Go gently.', 'Light as anything. They are in the picture now.', 0.3, 0),
    ];
    scene.add(this.group);
    const patch = new THREE.MeshBasicMaterial({ map: glow(kit, 1.1), color: 0x10180c, transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -40 });
    const under = (parent: THREE.Object3D, w: number, l: number, y: number) => {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, l).rotateX(-Math.PI / 2), patch);
      mesh.position.y = y;
      parent.add(mesh);
    };
    const coat = matte(speckle(kit, 150, 30, 128, [0.72, 0.7, 0.66], [1.0, 1.0, 1.0], 1.2), 0xffffff, 0.9, 1.5);
    coat.vertexColors = true;
    const solid = (g: THREE.BufferGeometry, parent: THREE.Object3D, x = 0, y = 0, z = 0): THREE.Mesh => {
      const mesh = new THREE.Mesh(g, coat);
      mesh.position.set(x, y, z);
      parent.add(mesh);
      return mesh;
    };

    [{ antlers: true, size: 1.85, dx: 0, dz: 0 }, { antlers: false, size: 1.55, dx: -3.1, dz: 1.2 }, { antlers: false, size: 1.05, dx: -1.6, dz: 2.6 }].forEach((d, i) => {
      const { body, neck } = deerParts(d.antlers);
      const g = new THREE.Group();
      solid(body, g);
      const n = solid(neck, g, 0, 0.96, 0.26);
      under(g, 1.1, 1.8, 0.05);
      g.scale.setScalar(d.size);
      this.group.add(g);
      this.deer.push({ group: g, neck: n, phase: i * 2.1, dx: d.dx, dz: d.dz });
    });

    const swan = swanShape();
    for (let i = 0; i < 3; i += 1) {
      const g = new THREE.Group();
      solid(swan, g);
      under(g, 1.3, 2.2, 0.04);
      g.scale.setScalar([2.3, 2, 1.7][i]);
      this.group.add(g);
      this.swans.push(g);
    }

    const hull = new THREE.SphereGeometry(1, 22, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2).scale(0.55, 0.42, 1.5);
    const timber = matte(wood(kit, 151, 5, 1.05), 0xffffff, 0.75, 1.5);
    timber.vertexColors = true;
    timber.side = THREE.DoubleSide;
    this.boat.add(new THREE.Mesh(mergeGeometries([
      tinted(hull, 0xa8503a, 0, 0.36, 0), tinted(new THREE.TorusGeometry(1, 0.045, 6, 40).rotateX(Math.PI / 2).scale(0.55, 1, 1.5), 0xe6d2a4, 0, 0.37, 0),
      tinted(new THREE.BoxGeometry(0.95, 0.05, 0.28), 0xd6b684, 0, 0.27, -0.1), tinted(new THREE.BoxGeometry(0.72, 0.05, 0.24), 0xd6b684, 0, 0.27, 0.85),
    ]), timber));
    solid(mergeGeometries([
      tinted(new THREE.CapsuleGeometry(0.17, 0.34, 6, 12), 0xc7442f, 0, 0.66, -0.12), tinted(new THREE.SphereGeometry(0.125, 14, 12), 0xe0aa84, 0, 1.08, -0.1),
      tinted(new THREE.CylinderGeometry(0.24, 0.24, 0.025, 18), 0xe0c070, 0, 1.17, -0.1), tinted(new THREE.CylinderGeometry(0.11, 0.13, 0.11, 14), 0xe0c070, 0, 1.23, -0.1),
      tinted(new THREE.CapsuleGeometry(0.07, 0.3, 4, 8).rotateX(Math.PI / 2), 0x3f5370, -0.1, 0.38, 0.12), tinted(new THREE.CapsuleGeometry(0.07, 0.3, 4, 8).rotateX(Math.PI / 2), 0x3f5370, 0.1, 0.38, 0.12),
    ]), this.boat);
    for (const s of [-1, 1]) {
      const oar = new THREE.Mesh(mergeGeometries([tinted(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 8).rotateZ(Math.PI / 2), 0xecd9ae, s * 0.75, 0, 0), tinted(new THREE.BoxGeometry(0.34, 0.02, 0.13), 0xecd9ae, s * 1.6, 0, 0)]), timber);
      oar.position.set(s * 0.18, 0.62, 0.12);
      this.boat.add(oar);
      this.oars.push(oar);
    }
    under(this.boat, 1.9, 3.8, 0.05);
    this.boat.scale.setScalar(1.75);
    this.group.add(this.boat);

    const plume = matte(speckle(kit, 152, 26, 128, [0.55, 0.5, 0.46], [1, 0.95, 0.9], 1.4), 0x7a5238, 0.85, 1.5);
    for (const s of [-1, 1]) { const w = new THREE.Mesh(wingShape(s), plume); this.eagle.add(w); this.wings.push(w); }
    solid(mergeGeometries([
      tinted(new THREE.CapsuleGeometry(0.17, 0.75, 6, 12).rotateX(Math.PI / 2), 0x5e3f2c), tinted(new THREE.SphereGeometry(0.15, 12, 10), 0xf4efe4, 0, 0.03, 0.58),
      tinted(new THREE.ConeGeometry(0.06, 0.18, 8).rotateX(Math.PI / 2 + 0.3), 0xe8b030, 0, 0.0, 0.76), tinted(new THREE.ConeGeometry(0.3, 0.55, 10).scale(1, 1, 0.18).rotateX(Math.PI / 2), 0xf4efe4, 0, 0, -0.68),
    ]), this.eagle);
    this.eagle.scale.setScalar(2.1);
    this.group.add(this.eagle);

    [0xf0912e, 0xf4e27a, 0x7c9de0].forEach((hex) => {
      const g = new THREE.Group();
      const skin = matte(speckle(kit, 153, 8, 64, [0.7, 0.7, 0.7], [1, 1, 1]), hex, 0.7, 0.5);
      skin.side = THREE.DoubleSide;
      const wings = [-1, 1].map((s) => {
        const shape = new THREE.Shape([[0, 0.02], [0.03, 0.045], [0.052, 0.036], [0.044, 0.004], [0.036, -0.026], [0.014, -0.034], [0, -0.012]].map(([x, y]) => new THREE.Vector2(x * s, y)));
        const wing = new THREE.Mesh(new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2), skin);
        g.add(wing);
        return wing;
      });
      g.scale.setScalar(0.85);
      this.group.add(g);
      this.flutter.push({ group: g, wings });
    });

    this.glint = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow(kit, 2.6), color: 0xffdf96, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    this.glint.renderOrder = 7;
    this.group.add(this.glint);

    // The board by the door: six places, one for everyone who might come.
    this.page = kit.canvas2d(384, 528);
    this.pageTexture = finish(this.page, true, false);
    const cork = speckle(kit, 154, 40, 128, [0.8, 0.8, 0.8], [1, 1, 1]);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.77), new THREE.MeshStandardMaterial({ map: this.pageTexture, bumpMap: cork.bump, bumpScale: 0.6, roughness: 0.92 }));
    face.position.set(2.34, 1.62, -3.395);
    face.receiveShadow = true;
    scene.add(face);
    const edge = matte(wood(kit, 155, 0, 1), 0xb98a5c, 0.6, 1.5);
    const bars = new Batch();
    for (const s of [-1, 1]) bars.add(edge, block(0.62, 0.035, 0.03, 'x', 1.5), 2.34, 1.62 + s * 0.39, -3.39).add(edge, block(0.035, 0.75, 0.03, 'y', 1.5), 2.34 + s * 0.29, 1.62, -3.39);
    bars.add(edge, block(0.6, 0.78, 0.02, 'y', 1), 2.34, 1.62, -3.42);
    bars.into(scene);
    this.clear();
  }

  clear(): void {
    for (const v of this.all) { v.here = false; v.seen = false; v.age = 0; }
    this.gaze = 0;
    this.pinned = [];
    this.drawBoard();
    this.show();
  }

  get met(): number { return this.all.filter((v) => v.seen).length; }
  /** Somebody who has come and has not been looked at yet. */
  get waiting(): Visitor | null { return this.all.find((v) => v.here && !v.seen && v.age > 3) ?? null; }

  /** Anyone new for what has been painted? At most one at a time, so that each is noticed. */
  invite(have: Invitation, trees: ReadonlyArray<{ x: number; z: number }>, flower: THREE.Vector3 | null): Visitor | null {
    if (flower) this.flower.copy(flower);
    if (this.all.some((v) => v.here && v.age < 6)) return null;
    const next = this.all.find((v) => !v.here && COMES[v.id](have));
    if (!next) return null;
    next.here = true;
    next.age = 0;
    if (next.id === 'deer') this.findHome(trees);
    return next;
  }

  /** In the near meadow, on the way to a painted tree. Past the brow the hill would hide them. */
  private findHome(trees: ReadonlyArray<{ x: number; z: number }>): void {
    let best = Infinity;
    this.home.set(4, 0, -23);
    for (const t of trees) {
      const far = Math.hypot(t.x, t.z + 3);
      for (let d = 18; d <= 25; d += 1) {
        const x = (t.x / far) * d + 2.2;
        const z = -3 + ((t.z + 3) / far) * d;
        if (!inOpen(x, z) || trees.some((o) => Math.hypot(o.x - x + 1.2, o.z - z - 1) < 3.4)) continue;
        const score = Math.abs(d - 21) + Math.min(20, Math.abs(far - d)) * 0.15 + Math.abs(x) * 0.6;
        if (score < best) { best = score; this.home.set(x, 0, z); }
      }
    }
    this.came.set(this.home.x + 8, 0, this.home.z - 7);
  }

  /** Everybody at once, long arrived: the valley behind the title. */
  everyone(trees: ReadonlyArray<{ x: number; z: number }>): void {
    this.findHome(trees);
    for (const v of this.all) { v.here = true; v.seen = true; v.age = 60; }
  }

  private show(): void {
    const here = (id: VisitorId): boolean => this.all.some((v) => v.id === id && v.here);
    for (const d of this.deer) d.group.visible = here('deer');
    for (const s of this.swans) s.visible = here('swans');
    this.boat.visible = here('boat');
    this.eagle.visible = here('eagle');
    for (const f of this.flutter) f.group.visible = here('butterflies');
  }

  /**
   * Is the eye resting on somebody? Returns who, and how much of the moment has passed; at 1 they are met.
   * free is false while the brush or a thing on the table has the eye.
   */
  look(dt: number, eye: THREE.Vector3, direction: THREE.Vector3, zoom: number, free: boolean): { who: Visitor; k: number } | null {
    let who: Visitor | null = null;
    let least = 1;
    if (free) {
      for (const v of this.all) {
        if (!v.here || v.age < 1) continue;
        this.toward.copy(v.at).sub(eye);
        const d = this.toward.length();
        if (!this.inSight(eye, v.at)) continue;
        const off = direction.angleTo(this.toward) / (Math.atan(v.radius / d) + lerp(0.045, 0.03, zoom));
        if (off < least) { least = off; who = v; }
      }
    }
    if (!who) { this.gaze = Math.max(0, this.gaze - dt * 1.5); return null; }
    if (who.seen) { this.gaze = 0; return { who, k: 0 }; }
    this.gaze = Math.min(1, this.gaze + dt / GAZE);
    const k = this.gaze;
    if (k >= 1) this.gaze = 0;
    return { who, k };
  }

  /** From inside, only what the window or the open door gives on to. */
  private inSight(eye: THREE.Vector3, at: THREE.Vector3): boolean {
    if (eye.z < -3.62) return true;
    const t = (-3.62 - eye.z) / Math.min(-0.01, at.z - eye.z);
    const x = eye.x + (at.x - eye.x) * t;
    const y = eye.y + (at.y - eye.y) * t;
    return [PANE, DOOR].some((h) => x > h.x0 && x < h.x1 && y > h.y0 && y < h.y1);
  }

  /** Pin a sketch of somebody to the board. */
  pin(who: Visitor): void {
    who.seen = true;
    this.pinned.push({ id: who.id, age: 0 });
    this.drawBoard();
  }

  private drawBoard(): void {
    const ctx = context(this.page);
    const rand = makeRng(31);
    ctx.fillStyle = '#b98d5e';
    ctx.fillRect(0, 0, this.page.width, this.page.height);
    for (let i = 0; i < 2600; i += 1) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(92,58,30,.28)' : 'rgba(236,200,148,.26)';
      ctx.fillRect(rand() * 384, rand() * 528, 1 + rand() * 3, 1 + rand() * 3);
    }
    VISITOR_IDS.forEach((id, i) => {
      const cx = 100 + (i % 2) * 184;
      const cy = 94 + Math.floor(i / 2) * 170;
      const pinned = this.pinned.some((p) => p.id === id);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((rand() - 0.5) * 0.14);
      if (pinned) {
        ctx.fillStyle = 'rgba(40,24,12,.35)';
        ctx.fillRect(-76, -66, 160, 142);
        ctx.fillStyle = '#f6eedb';
        ctx.fillRect(-80, -72, 160, 142);
        drawVisitor(ctx, id, id === 'deer' ? 12 : 0, id === 'deer' ? 50 : id === 'boat' || id === 'swans' ? 36 : 8, id === 'deer' ? 84 : id === 'swans' ? 76 : 66, 'pencil');
        ctx.fillStyle = '#b3213c';
        ctx.beginPath();
        ctx.arc(0, -62, 7, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = 'rgba(74,44,22,.55)';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([9, 8]);
        ctx.strokeRect(-78, -70, 156, 138);
      }
      ctx.restore();
    });
    this.pageTexture.needsUpdate = true;
  }

  update(dt: number, eye: THREE.Vector3, flock: THREE.Vector3): void {
    this.clock += dt;
    const t = this.clock;
    this.show();
    let glinting: Visitor | null = null;
    for (const v of this.all) {
      if (!v.here) continue;
      v.age += dt;
      if (!v.seen) glinting ??= v;
      const k = v.age;
      if (v.id === 'deer') {
        const walk = smooth(0, 9, k);
        for (const d of this.deer) {
          const own = smooth(d.phase * 0.5, 9 + d.phase * 0.5, k);
          const x = lerp(this.came.x, this.home.x, own) + d.dx;
          const z = lerp(this.came.z, this.home.z, own) + d.dz;
          const moving = own > 0.01 && own < 0.98;
          d.group.position.set(x, landHeight(x, z) + (moving && !this.kit.reducedMotion ? Math.abs(Math.sin(k * 5 + d.phase)) * 0.06 : 0), z);
          d.group.rotation.y = moving ? Math.atan2(this.home.x - this.came.x, this.home.z - this.came.z) : ease(d.group.rotation.y, 1 + Math.sin(d.phase * 2) * 0.9 + Math.sin(t * 0.06 + d.phase) * 0.4, 1, dt);
          // Head down to graze, then up to listen.
          const graze = moving ? 0 : smooth(-0.1, 0.5, Math.sin(t * 0.32 + d.phase));
          d.neck.rotation.x = ease(d.neck.rotation.x, graze * 1.75 + Math.sin(t * 5 + d.phase) * 0.03 * graze, 2.4, dt);
          d.neck.rotation.y = Math.sin(t * 0.5 + d.phase) * 0.5 * (1 - graze);
        }
        const x = lerp(this.came.x, this.home.x, walk) - 1.2;
        const z = lerp(this.came.z, this.home.z, walk) + 1;
        v.at.set(x, landHeight(x, z) + 1.6, z);
      } else if (v.id === 'swans') {
        const land = Math.pow(1 - clamp01(k / 7), 2);
        this.swans.forEach((s, i) => {
          const a = t * 0.028 - i * 0.42 + 1.4;
          s.position.set(LAKE.x + 6 + Math.cos(a) * 13 + i * 0.7, LAKE.y + 0.02 + land * 17, LAKE.z + 5 + Math.sin(a) * 8 - land * 30);
          s.rotation.set(-land * 0.3, Math.atan2(-Math.sin(a) * 13, Math.cos(a) * 8), 0);
        });
        v.at.copy(this.swans[1].position).setY(this.swans[1].position.y + 0.8);
      } else if (v.id === 'boat') {
        const a = 2.6 - t * 0.022;
        this.boat.position.set(LAKE.x + Math.cos(a) * 24, LAKE.y + 0.02 + Math.sin(t * 1.1) * 0.04, LAKE.z + Math.sin(a) * 12.5);
        this.boat.rotation.y = Math.atan2(Math.sin(a) * 24, -Math.cos(a) * 12.5);
        this.boat.scale.setScalar(1.75 * smooth(0, 1.6, k));
        this.oars.forEach((o, i) => { const s = i ? 1 : -1; const pull = t * 1.7; o.rotation.set(0, s * Math.cos(pull) * 0.45, s * (-0.36 + Math.sin(pull) * 0.13)); });
        v.at.copy(this.boat.position).setY(this.boat.position.y + 1.2);
      } else if (v.id === 'eagle') {
        const a = t * 0.13;
        const far = Math.pow(1 - clamp01(k / 6), 2) * 60;
        this.eagle.position.set(6 + Math.cos(a) * 30, 12 + Math.sin(t * 0.21) * 3 + far * 0.4, -112 + Math.sin(a) * 22 - far);
        this.eagle.rotation.set(0.3, Math.atan2(-Math.sin(a) * 30, Math.cos(a) * 22), 0.42, 'YXZ');
        const beat = Math.max(0, Math.sin(t * 0.45)) * Math.sin(t * 5.5) * 0.35 + 0.1;
        this.wings[0].rotation.z = -beat;
        this.wings[1].rotation.z = beat;
        v.at.copy(this.eagle.position);
      } else if (v.id === 'birds') v.at.copy(flock);
      else {
        this.flutter.forEach((f, i) => {
          const a = t * (0.7 + i * 0.13) + i * 2.1;
          f.group.position.set(this.flower.x + Math.cos(a) * (0.13 + i * 0.05) + Math.sin(a * 2.3) * 0.04, this.flower.y + 0.2 + Math.sin(a * 1.9 + i) * 0.09, this.flower.z + Math.sin(a) * 0.12);
          f.group.rotation.set(0.35, -a, 0);
          const flap = 0.35 + Math.sin(t * 17 + i * 2) * 0.75;
          f.wings[0].rotation.z = -flap;
          f.wings[1].rotation.z = flap;
        });
        v.at.copy(this.flower).setY(this.flower.y + 0.16);
      }
    }
    // A soft glint on somebody who has not been met, so the eye knows where to go.
    const wanted = glinting && glinting.age > 1.5 ? 0.5 + (this.kit.reducedMotion ? 0 : Math.sin(t * 2.4) * 0.22) : 0;
    this.glint.material.opacity = ease(this.glint.material.opacity, wanted, 3, dt);
    this.glint.visible = this.glint.material.opacity > 0.01;
    if (glinting) {
      const d = glinting.at.distanceTo(eye);
      this.glint.position.copy(glinting.at);
      this.glint.scale.setScalar(Math.max(0.2, d * 0.075));
    }
  }
}
