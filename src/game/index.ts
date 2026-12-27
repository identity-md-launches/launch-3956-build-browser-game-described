// Happy Little Trees: one day of painting in a log cabin above a bare valley.
//
// Dip a brush, dab at the canvas, and what you paint grows outside the window.
// Bob paints at his own easel in the corner and says a kind word now and then.
// The day runs from morning to sunset and cannot go wrong. At the end of it the
// painting is hung over the hearth.
//
// This file is the day itself. land.ts ties the canvas to the valley, valley.ts
// is the ground and the sky, scenery.ts what has been painted into it,
// painting.ts the strokes, studio.ts the cabin, characters.ts Bob and the
// squirrel, painter.ts the player, ideas.ts what Bob says.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { createSound } from './audio';
import { matte, roughen } from './build';
import { buildBob, buildSquirrel } from './characters';
import { DRY, EARLY, FREE_TIME, GOLDEN, HANGING, IDEAS, LAST_LIGHT, Voice, WANTS_ACORN, WELCOME, emptyTally } from './ideas';
import { horizonAt } from './land';
import { Gallery, loadDabs, saveDabs, type Dab } from './memory';
import { clearOverlay, drawOverlay } from './overlay';
import { Painter, WALK, type Target } from './painter';
import { PAINT_H, PAINT_W, Painting, strokeOn, underpaint, type Kind } from './painting';
import { Particles } from './particles';
import { BrushPaint, PIGMENTS, isLeafy } from './pigments';
import { Scenery } from './scenery';
import { ACORN_SPOTS, CANVAS_H, CANVAS_W, HEARTH, HOOK, buildStudio } from './studio';
import { context, finish, glow, speckle } from './textures';
import { clamp, clamp01, lerp, makeRng, smooth } from './util';
import { buildValley } from './valley';

/** Seconds from morning to sunset, and then to hang the picture. */
const DAY = 300;
const HANG = 7.5;
const DABS_A_DIP = 14;
const KINDS: readonly Kind[] = ['tree', 'cloud', 'mountain', 'cabin'];
const BRUSH_NAMES: Record<Kind, string> = { tree: 'Tree brush', cloud: 'Cloud brush', mountain: 'Mountain knife', cabin: 'Cabin brush' };
const POINTS: Record<Kind, number> = { tree: 10, cloud: 10, mountain: 30, cabin: 40 };
/** Seconds between dabs while the button is held. 0: one dab a press. */
const AGAIN: Record<Kind, number> = { tree: 0.3, cloud: 0.26, mountain: 0, cabin: 0 };
const GOLD = new THREE.Color(1, 0.82, 0.5);
const EMBER = new THREE.Color(1, 0.45, 0.1);
const DUST = new THREE.Color(1, 0.86, 0.62);
const CLEAR_WATER = 0x9ec6d2;

const hex = (value: number): THREE.Color => new THREE.Color(value);

/** Bob's own picture, planned once: a mountain, some cloud, then trees nearer and nearer. */
function bobPlan(): Dab[] {
  const rand = makeRng(300);
  const list: Dab[] = [
    { kind: 'mountain', u: 0.36, v: 0.86, color: hex(0x5d6f8c), seed: 1 },
    { kind: 'cloud', u: 0.75, v: 0.82, color: hex(0xf6f2e8), seed: 5 },
    { kind: 'mountain', u: 0.66, v: 0.76, color: hex(0x6d7a92), seed: 2 },
    { kind: 'cloud', u: 0.16, v: 0.74, color: hex(0xf0e0d8), seed: 9 },
  ];
  const greens = [0x35502c, 0x4a6a34, 0x2c4438, 0xc9802f];
  for (let i = 0; i < 34; i += 1) {
    list.push({ kind: 'tree', u: rand() < 0.5 ? rand() * 0.34 : 0.68 + rand() * 0.32, v: lerp(0.5, 0.1, (i / 34) * 0.8 + rand() * 0.2), color: hex(greens[Math.floor(rand() * 4)]), seed: 20 + i });
  }
  list.splice(22, 0, { kind: 'cabin', u: 0.62, v: 0.3, color: hex(0x8a5a38), seed: 77 });
  return list;
}

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.05, 900);
  scene.add(camera);
  kit.renderer.toneMappingExposure = 1.05;

  const scenery = new Scenery(kit);
  scene.add(scenery.group);
  const valley = buildValley(kit, scene, scenery.wind);
  const painting = new Painting(kit);
  const bobCanvas = kit.canvas2d(PAINT_W / 2, PAINT_H / 2);
  const bobTexture = finish(bobCanvas, true, false);
  const studio = buildStudio(kit, scene, painting.texture, bobTexture);
  const bob = buildBob(kit, scene);
  const squirrel = buildSquirrel(kit, scene);
  const painter = new Painter(kit, camera, studio.walls);
  const particles = new Particles(kit.quality === 'low' ? 250 : 700);
  scene.add(particles.points);
  const sound = createSound(kit);
  const gallery = new Gallery(kit, studio);
  gallery.repaint(loadDabs(kit), scenery);

  // Acorns: a nut and its cap.
  const nutSkin = speckle(kit, 201, 12, 64, [0.7, 0.66, 0.6], [1, 1, 1]);
  const nutMaterial = matte(nutSkin, 0xa86c30, 0.45);
  const capMaterial = matte(nutSkin, 0x5d4028, 0.95, 4);
  const acorns = ACORN_SPOTS.map((spot, i) => {
    const group = new THREE.Group();
    const nut = new THREE.Mesh(new THREE.SphereGeometry(0.034, 14, 10).scale(1, 1.25, 1), nutMaterial);
    const cap = new THREE.Mesh(roughen(new THREE.SphereGeometry(0.038, 14, 8, 0, Math.PI * 2, 0, 1.5), 0.02, i), capMaterial);
    cap.position.y = 0.008;
    for (const mesh of [nut, cap]) { mesh.castShadow = true; group.add(mesh); }
    group.position.copy(spot).setY(spot.y + 0.04);
    group.rotation.set(1.1, i * 1.9, 0.3);
    scene.add(group);
    return { group, away: 0 };
  });

  // Where the brush will touch, on the canvas and out in the valley.
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.84, 1, 40), new THREE.MeshBasicMaterial({ color: 0x2a190c, transparent: true, opacity: 0.85, depthWrite: false }));
  studio.picture.add(ring);
  const hint = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow(kit, 1.3), color: 0xffe2a0, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  scene.add(hint);

  const targets: Target[] = [
    ...studio.pigments.map((at, index): Target => ({ id: 'pigment', index, at, radius: 0.075, reach: 2.5 })),
    { id: 'jar', index: 0, at: studio.jar, radius: 0.11, reach: 2.5 },
    ...studio.brushes.map((at, index): Target => ({ id: 'brush', index, at, radius: 0.1, reach: 2.6 })),
    { id: 'squirrel', index: 0, at: squirrel.at, radius: 0.24, reach: 2.4 },
    { id: 'bob', index: 0, at: bob.head.clone().setY(1.4), radius: 0.4, reach: 3.2 },
    { id: 'fire', index: 0, at: HEARTH, radius: 0.42, reach: 2.7 },
    { id: 'hook', index: 0, at: HOOK, radius: 0.42, reach: 3 },
    ...ACORN_SPOTS.map((spot, index): Target => ({ id: 'acorn', index, at: spot.clone().setY(spot.y + 0.05), radius: 0.16, reach: 2.6 })),
  ];

  // ---- the day -------------------------------------------------------------
  const paint = new BrushPaint();
  let tally = emptyTally();
  let dabs: Dab[] = [];
  const colours = new Set<string>();
  let started = false;
  let over = false;
  let day = 0;
  let progress = 0;
  let clock = 0;
  let score = 0;
  let kind = 0;
  let idea = 0;
  let ideaRest = 0;
  let again = 0;
  let lastDab = { u: -1, v: -1 };
  let fire = 1;
  let hold = 0;
  let resting = false;
  let hanging = 0;
  let saidGolden = false;
  let saidLast = false;
  let bobStroke = 0;
  let overlayShow = 1;
  /** How often each brush has been told what it does. After a few dabs the canvas is left clear. */
  let told: Record<Kind, number> = { tree: 0, cloud: 0, mountain: 0, cabin: 0 };
  const from = { position: new THREE.Vector3(), quaternion: new THREE.Quaternion() };
  const viewSize = new THREE.Vector2();

  const voice = new Voice((text, seconds) => {
    kit.hud.say(`Bob: ${text}`, seconds);
    bob.attend(Math.min(5, seconds));
  });

  const takeBrush = (index: number) => {
    kind = index;
    painter.hold(index);
    studio.stood.forEach((b, i) => { b.visible = i !== index; });
  };

  const plan = bobPlan();
  const bobStart = () => {
    bobStroke = 0;
    underpaint(context(bobCanvas), bobCanvas.width, bobCanvas.height);
    bobTexture.needsUpdate = true;
  };
  /** Bring Bob's picture along to where it should be by now, one stroke at a time. */
  const bobPaints = (amount: number) => {
    if (bobStroke >= Math.min(plan.length, Math.floor(amount * (plan.length + 1)))) return;
    const d = plan[bobStroke];
    bobStroke += 1;
    strokeOn(context(bobCanvas), scenery.locate(d.kind, d.u, d.v, d.color, d.seed), bobCanvas.width, bobCanvas.height);
    bob.tint(d.color);
    bobTexture.needsUpdate = true;
  };

  /** Paint one thing: on the canvas, and in the valley. */
  const dabAt = (d: Dab) => {
    const placed = scenery.locate(d.kind, d.u, d.v, d.color, d.seed);
    painting.add(placed);
    scenery.add(placed);
    return placed;
  };

  const count = (d: Dab) => {
    if (d.kind === 'tree') {
      if (dabs.some((o) => o !== d && o.kind === 'tree' && Math.hypot(o.u - d.u, (o.v - d.v) * 0.7) < 0.16)) tally.friends += 1;
      tally.trees += 1;
      if (isLeafy(d.color)) tally.leafy += 1;
    } else if (d.kind === 'cloud') {
      tally.clouds += 1;
      if (d.v < horizonAt(d.u) - 0.01) tally.mist += 1;
    } else if (d.kind === 'mountain') tally.mountains += 1;
    else tally.cabins += 1;
  };

  const paintAt = (u: number, v: number) => {
    painter.dab();
    if (paint.load <= 0) {
      sound.play('dry');
      voice.now(DRY, 10);
      return;
    }
    const what = KINDS[kind];
    const d: Dab = { kind: what, u, v, color: paint.color.clone(), seed: 1 + dabs.length * 13 + Math.floor(u * 97) };
    const placed = dabAt(d);
    dabs.push(d);
    count(d);
    lastDab = { u, v };
    told[what] += 1;
    paint.load -= (what === 'tree' || what === 'cloud' ? 1 : 2) / DABS_A_DIP;
    if (paint.load < 0.03) paint.load = 0;
    score += POINTS[what];
    sound.play(what === 'cloud' ? 'cloud' : what === 'mountain' ? 'knife' : 'dab');
    sound.bloom(u, what === 'mountain' || what === 'cabin');
    if (what !== 'mountain') particles.burst(placed.x, placed.y + placed.size * 0.3, placed.z, 22, placed.size * 0.7, clamp(-placed.z * 0.006, 0.12, 1.6), 1.6, GOLD, 1.4);
    if (ideaRest <= 0) voice.painted(what);
  };

  const buttonName = (input: InputState, use: boolean): string => {
    if (input.device === 'touch') return use ? 'Use' : 'Paint';
    if (input.device === 'gamepad') return use ? 'X' : 'RT';
    return use ? 'E' : 'Click';
  };
  const swapName = (input: InputState): string => (input.device === 'touch' ? '' : input.device === 'gamepad' ? 'LT' : 'G');
  /** What a thing offers, and whether there is anything to press for it just now. */
  const describe = (t: Target): { text: string; act: boolean } => {
    if (t.id === 'pigment') return { text: `${paint.dirty ? 'Mix in' : 'Dip in'} ${PIGMENTS[t.index].name.toLowerCase()}`, act: true };
    if (t.id === 'jar') return paint.dirty ? { text: 'Wash the brush', act: true } : { text: 'The brush is clean', act: false };
    if (t.id === 'brush') return { text: `Take the ${BRUSH_NAMES[KINDS[t.index]].toLowerCase()}`, act: true };
    if (t.id === 'squirrel') return tally.carried > 0 ? { text: 'Give an acorn', act: true } : { text: 'She would like an acorn', act: false };
    if (t.id === 'bob') return { text: 'Say hello', act: true };
    if (t.id === 'fire') return fire > 0.85 ? { text: 'The fire is burning well', act: false } : { text: 'Add a log', act: true };
    if (t.id === 'acorn') return { text: 'Pick up the acorn', act: true };
    return resting ? { text: 'The day is winding down', act: false } : { text: 'Hold to call it a day', act: true };
  };

  const gather = (index: number) => {
    const a = acorns[index];
    if (a.away > 0) return;
    a.away = 45;
    a.group.visible = false;
    tally.found += 1;
    tally.carried += 1;
    score += 5;
    sound.play('gather');
  };

  const dip = (index: number) => {
    paint.dip(index);
    tally.dips += 1;
    painter.dab();
    painter.paint(paint.color);
    sound.play('dip');
    if (new Set(paint.parts).size > 1 && !colours.has(paint.name)) {
      colours.add(paint.name);
      tally.mixed = colours.size;
      score += 15;
    }
  };

  const useTarget = (t: Target) => {
    if (t.id === 'pigment') dip(t.index);
    else if (t.id === 'jar') {
      if (!paint.dirty) return;
      studio.water.setHex(CLEAR_WATER).lerp(paint.color, 0.45);
      paint.wash();
      painter.paint(paint.color);
      painter.dab();
      tally.washes += 1;
      sound.play('wash');
    } else if (t.id === 'brush') {
      takeBrush(t.index);
      sound.play('take');
    } else if (t.id === 'squirrel') {
      if (tally.carried <= 0) { voice.now(WANTS_ACORN, 8); return; }
      tally.carried -= 1;
      tally.fed += 1;
      score += 25;
      squirrel.feed();
      sound.play('nibble');
    } else if (t.id === 'bob') {
      sound.play('hello');
      voice.hello();
    } else if (t.id === 'fire') {
      if (fire > 0.85) return;
      fire = 1;
      tally.logs += 1;
      score += 10;
      sound.play('log');
      particles.burst(3.9, 0.3, 0.65, 40, 0.5, 0.03, 1.4, EMBER, 3);
    } else if (t.id === 'acorn') gather(t.index);
  };

  // ---- aiming at the canvas ------------------------------------------------
  const ray = new THREE.Raycaster();
  ray.far = 3.6;
  const centre = new THREE.Vector2(0, 0);
  const canvasUnderEye = (): { u: number; v: number; distance: number } | null => {
    camera.updateMatrixWorld();
    ray.setFromCamera(centre, camera);
    const hit = ray.intersectObject(studio.canvas, false)[0];
    return hit && hit.uv ? { u: hit.uv.x, v: hit.uv.y, distance: hit.distance } : null;
  };

  /** Carry the picture from the easel, at 0, to its hook over the hearth, at 1. */
  const carryPicture = (k: number) => {
    const { easelPose, hookPose, picture } = studio;
    const t = smooth(0, 1, k);
    picture.position.lerpVectors(easelPose.position, hookPose.position, t);
    picture.position.y += Math.sin(t * Math.PI) * 0.25;
    picture.position.x -= Math.sin(t * Math.PI) * 0.35;
    picture.quaternion.slerpQuaternions(easelPose.quaternion, hookPose.quaternion, t);
    studio.frame.visible = k > 0.02;
  };

  /** Everything that lives whether or not a run is being played. */
  const live = (dt: number, atDay: number) => {
    clock += dt;
    valley.update(dt, atDay);
    scenery.update(dt, { evening: valley.evening, cloud: valley.cloud });
    fire = Math.max(0.3, fire - dt / 170);
    studio.update(dt, clock, fire, valley.evening);
    bob.update(dt, clock, camera.position);
    squirrel.update(dt, clock, camera.position);
    if (Math.random() < dt * 14) particles.emit(3.9 + Math.random() * 0.15, 0.3, 0.45 + Math.random() * 0.4, 0, 0.5 + Math.random() * 0.5, 0, 0.9, 0.014, EMBER, 3 * fire);
    if (Math.random() < dt * 9) particles.emit(-2.6 + Math.random() * 4.6, 0.6 + Math.random() * 1.9, -3 + Math.random() * 3, 0.02, -0.012, 0.03, 7, 0.011, DUST, 0.5 * (1 - valley.evening * 0.6));
    kit.renderer.getDrawingBufferSize(viewSize);
    particles.update(dt, viewSize.y, camera.fov);
    const near = clamp01(1 - camera.position.distanceTo(HEARTH) / 6.5);
    sound.update(dt, { evening: valley.evening, fire: near * fire, outside: camera.position.z < -3.6 ? 1 : 0, life: clamp01(painting.count / 40) });
  };

  const fitView = () => {
    // A narrow view looks wider up and down, so the canvas still fits across it.
    camera.fov = camera.aspect < 1 ? lerp(78, 60, clamp01((camera.aspect - 0.45) / 0.55)) : 60;
    camera.updateProjectionMatrix();
  };

  const end = new THREE.Object3D();
  end.rotation.order = 'YXZ';
  /** Stand back from the hearth, with the picture to the right of the end screen's words. */
  const hearthView = (k: number) => {
    const narrow = camera.aspect < 1;
    end.position.set(narrow ? 1.2 : 0.75, 1.68, narrow ? 0.65 : 0.1);
    const dx = 3.7 - end.position.x;
    const dy = (narrow ? 1.5 : 1.85) - end.position.y;
    const dz = (narrow ? 0.65 : -0.45) - end.position.z;
    end.rotation.set(Math.atan2(dy, Math.hypot(dx, dz)), Math.atan2(-dx, -dz), 0);
    camera.position.lerpVectors(from.position, end.position, k);
    camera.quaternion.slerpQuaternions(from.quaternion, end.quaternion, k);
  };

  const endDay = () => {
    over = true;
    progress = 1;
    if (dabs.length) saveDabs(kit, dabs);
    const parts: string[] = [];
    if (tally.trees) parts.push(tally.trees === 1 ? 'your tree' : 'your trees');
    if (tally.mountains) parts.push(tally.mountains === 1 ? 'your mountain' : 'your mountains');
    if (tally.cabins) parts.push(tally.cabins === 1 ? 'your cabin' : 'your cabins');
    if (tally.clouds) parts.push('your sky');
    kit.end({
      won: true,
      title: dabs.length ? 'The painting is hung' : 'A quiet day',
      reason: dabs.length
        ? `The sun is down. The valley keeps ${parts.slice(0, 2).join(' and ')}, and the picture hangs over the hearth.`
        : 'You watched the light cross the valley, and the bare canvas hangs over the hearth. That counts too.',
      results: [
        { label: 'Trees grown', value: String(tally.trees) },
        { label: 'Clouds and mist', value: String(tally.clouds) },
        { label: 'Mountains raised', value: String(tally.mountains) },
        { label: 'Cabins built', value: String(tally.cabins) },
        { label: 'Colours mixed', value: String(tally.mixed) },
        { label: 'Acorns shared', value: String(tally.fed) },
      ],
    });
  };

  // ---- drawing, with a soft glow on everything bright ----------------------
  let composer: EffectComposer | null = null;
  let composedAt = '';
  const render = (renderer: THREE.WebGLRenderer) => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(viewSize);
    if (!composer) {
      composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(viewSize.x, viewSize.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 }));
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(viewSize.x / 2, viewSize.y / 2), 0.28, 0.6, 1.0));
      composer.addPass(new OutputPass());
    }
    const key = `${viewSize.x}x${viewSize.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(viewSize.x, viewSize.y); }
    composer.render();
  };

  const titleView = () => {
    const t = kit.reducedMotion ? 0 : clock;
    const narrow = camera.aspect < 1;
    camera.position.set((narrow ? 0.35 : 2.3) + Math.sin(t * 0.11) * 0.16, 1.66 + Math.sin(t * 0.17) * 0.03, narrow ? 2.25 : 2.55);
    camera.rotation.set(narrow ? -0.2 : -0.045, (narrow ? 0.12 : 1.02) + Math.sin(t * 0.09) * 0.03, 0);
  };

  // Before the first run the valley shows a finished picture. Play clears it.
  const showpiece = () => {
    const rand = makeRng(9);
    dabAt({ kind: 'mountain', u: 0.32, v: 0.84, color: hex(0x56688a), seed: 1 });
    dabAt({ kind: 'mountain', u: 0.7, v: 0.75, color: hex(0x66728f), seed: 2 });
    for (const [u, v] of [[0.14, 0.86], [0.55, 0.88], [0.86, 0.82], [0.42, 0.47]]) dabAt({ kind: 'cloud', u, v, color: hex(0xf6f0e6), seed: Math.floor(u * 100) });
    const leaves = [0x3c5a2c, 0x4f7434, 0x2f4a3a, 0xd08a30, 0xb8562a];
    for (let i = 0; i < 46; i += 1) dabAt({ kind: 'tree', u: rand() < 0.5 ? rand() * 0.4 : 0.62 + rand() * 0.38, v: lerp(0.52, 0.2, rand()), color: hex(leaves[Math.floor(rand() * 5)]), seed: i * 7 + 3 });
    dabAt({ kind: 'cabin', u: 0.56, v: 0.36, color: hex(0x9a6238), seed: 4 });
    for (let i = 0; i < plan.length; i += 1) bobPaints(0.62);
    scenery.update(5, { evening: 0, cloud: valley.cloud });
  };

  const atRest = () => {
    painter.show(false);
    ring.visible = false;
    hint.visible = false;
  };

  /** Sunset: the picture goes up on the wall, and then the day is over. */
  const hangPicture = (dt: number) => {
    if (hanging === 0) {
      from.position.copy(camera.position);
      from.quaternion.copy(camera.quaternion);
      voice.now(HANGING, 20);
      sound.play('hang');
      atRest();
      kit.hud.objective('');
      kit.hud.crosshair(false);
      kit.hud.meter('paint', '', null);
    }
    hanging = Math.min(HANG, hanging + dt);
    carryPicture((hanging - 0.5) / 2.3);
    hearthView(kit.reducedMotion ? 1 : smooth(0, 2.8, hanging));
    if (hanging >= HANG) endDay();
  };

  /** Bob's ideas, one at a time, and the two things he always says as the light goes. */
  const listen = (dt: number) => {
    voice.tick(dt);
    ideaRest = Math.max(0, ideaRest - dt);
    if (idea < IDEAS.length && IDEAS[idea].done(tally)) {
      sound.play('idea');
      voice.now(IDEAS[idea].say, 12);
      ideaRest = 5;
      // Anything further along that is already done counts too, without a word.
      while (idea < IDEAS.length && IDEAS[idea].done(tally)) { idea += 1; score += 50; }
    }
    if (!saidGolden && day > 0.78) { saidGolden = true; voice.now(GOLDEN, 18); }
    if (!saidLast && day > 0.945) { saidLast = true; voice.now(LAST_LIGHT, 20); }
    voice.idle();
  };

  const card = () => ({ brush: BRUSH_NAMES[KINDS[kind]], colour: paint.dirty ? paint.name : 'Clean', swatch: `#${paint.color.getHexString()}` });

  carryPicture(0);
  takeBrush(0);
  bobStart();
  showpiece();
  atRest();
  fitView();
  titleView();

  return {
    scene,
    camera,
    render,
    resize() { fitView(); if (over) hearthView(1); },
    start() {
      // The last picture moves to the back wall to make room for the next.
      if (started && dabs.length) gallery.keep(painting);
      started = true;
      over = false;
      painting.clear();
      scenery.clear();
      bobStart();
      paint.wash();
      painter.paint(paint.color);
      studio.water.setHex(CLEAR_WATER);
      tally = emptyTally();
      dabs = [];
      colours.clear();
      day = 0; progress = 0; score = 0; idea = 0; ideaRest = 6; again = 0; fire = 1; hold = 0; hanging = 0; overlayShow = 1;
      lastDab = { u: -1, v: -1 };
      told = { tree: 0, cloud: 0, mountain: 0, cabin: 0 };
      resting = false; saidGolden = false; saidLast = false;
      for (const a of acorns) { a.away = 0; a.group.visible = true; }
      takeBrush(0);
      carryPicture(0);
      painter.place(-0.1, 1.55, -0.12, -0.08);
      painter.show(true);
      painter.see();
      voice.now(WELCOME, 12);
    },
    update(dt: number, input: InputState) {
      const hud = kit.hud;
      day = Math.min(1, day + (dt / DAY) * (resting ? 16 : 1));
      live(dt, day);
      bobPaints(day * 1.06);

      if (day >= 1) {
        overlayShow = Math.max(0, overlayShow - dt * 2);
        hud.meter('day', 'Day', 1);
        drawOverlay(hud.canvas, hud.layout(), { ...card(), swap: '', prompt: null, hold: 0, show: overlayShow });
        hangPicture(dt);
        progress = Math.max(progress, 0.98 + (hanging / HANG) * 0.02);
        return;
      }
      progress = Math.max(progress, day * 0.98);

      painter.walk(dt, input, ring.visible);
      painter.see();
      painter.animate(dt, clock);
      if (painter.stepped) sound.play(painter.position.z < -3.6 ? 'deck' : 'step');
      acorns.forEach((a, i) => {
        if (a.away > 0) {
          a.away -= dt;
          a.group.visible = a.away <= 0;
        } else if (Math.hypot(ACORN_SPOTS[i].x - painter.position.x, ACORN_SPOTS[i].z - painter.position.z) < 0.55) gather(i);
      });

      // What the eye rests on: a thing to use, or a place on the canvas.
      const canvas = canvasUnderEye();
      const here = targets.filter((t) => !(t.id === 'acorn' && acorns[t.index].away > 0) && !(t.id === 'brush' && t.index === kind));
      const target = painter.find(here, canvas ? canvas.distance : 9);
      const aimed = target ? null : canvas;
      const pressed = input.pressed('primary') || input.pressed('use');
      const held = input.held('primary') || input.held('use');
      again = Math.max(0, again - dt);
      if (input.pressed('secondary')) { takeBrush((kind + 1) % KINDS.length); sound.play('take'); }
      const what = KINDS[kind];
      let prompt: { key: string; text: string } | null = null;
      if (target && target.id === 'hook') {
        hold = held && !resting ? hold + dt / 1.3 : 0;
        if (hold >= 1) { resting = true; hold = 0; voice.now(EARLY, 16); }
      } else hold = 0;
      if (target) {
        if (pressed) useTarget(target);
        const offer = describe(target);
        prompt = { key: offer.act ? buttonName(input, target.id !== 'pigment' && target.id !== 'jar') : '', text: offer.text };
      } else if (aimed) {
        const moved = Math.hypot(aimed.u - lastDab.u, aimed.v - lastDab.v) > 0.035;
        if (pressed || (held && AGAIN[what] > 0 && again <= 0 && moved && paint.load > 0)) { paintAt(aimed.u, aimed.v); again = AGAIN[what]; }
        prompt = paint.load > 0 ? (told[what] < 3 ? { key: buttonName(input, false), text: `Paint a ${what}` } : null) : { key: '', text: 'Dip the brush in a colour first' };
      }

      ring.visible = aimed !== null;
      hint.visible = aimed !== null && paint.load > 0;
      if (aimed) {
        const placed = scenery.locate(what, aimed.u, aimed.v, paint.color, 3);
        ring.position.set((aimed.u - 0.5) * CANVAS_W, (aimed.v - 0.5) * CANVAS_H, 0.03);
        ring.scale.setScalar(clamp(placed.tall * CANVAS_H * 0.2, 0.012, 0.05));
        hint.position.set(placed.x, placed.y + placed.size * 0.3, placed.z);
        hint.scale.setScalar(placed.size * (1 + (kit.reducedMotion ? 0 : Math.sin(clock * 4) * 0.12)));
      }

      listen(dt);
      studio.mixture.copy(paint.color);
      hud.crosshair(!aimed);
      hud.objective(idea < IDEAS.length ? IDEAS[idea].text(tally) : FREE_TIME);
      hud.meter('day', 'Day', day);
      hud.meter('paint', 'Paint on the brush', paint.load);
      hud.counter('acorns', 'Acorns', String(tally.carried));
      hud.counter('painted', 'Painted', String(dabs.length));
      hud.counter('score', 'Score', String(score));
      drawOverlay(hud.canvas, hud.layout(), { ...card(), swap: swapName(input), prompt, hold, show: overlayShow });
    },
    idle(dt: number) {
      atRest();
      if (over) {
        live(dt, 1);
        hearthView(1);
      } else {
        live(dt, started ? clamp(day, 0.1, 0.7) : 0.66);
        titleView();
      }
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score,
        progress,
        health: 1,
        stats: {
          trees: tally.trees, clouds: tally.clouds, mountains: tally.mountains, cabins: tally.cabins,
          colours: tally.mixed, washes: tally.washes, carried: tally.carried, found: tally.found, fed: tally.fed,
          ideas: idea, brush: kind, paint: Math.round(paint.load * 100), moveSpeed: WALK,
        },
      };
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Happy Little Trees',
  tagline: 'Paint a valley into being',
  briefing: 'Spend a day at the easel beside Bob Ross, in a cabin above an empty valley. Whatever you paint grows outside the window. There are no mistakes, and at sunset your painting goes up on the wall.',
  theme: { accent: '#f4b860', ink: '#fbf3e2', surface: '#26190f' },
  actions: { primary: 'Paint', secondary: 'Brush', use: 'Use' },
  setup,
};
