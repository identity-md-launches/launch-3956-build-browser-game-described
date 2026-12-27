// Happy Little Trees: one day of painting in a log cabin above a bare valley.
//
// Dip a brush, dab at the canvas, and what you paint grows outside the window.
// Bob paints at his own easel in the corner and says a kind word now and then.
// The day runs from morning to sunset and cannot go wrong. At the end of it the
// painting is hung over the hearth.
//
// Everything feeds the painting. Trees bring acorns down on the deck; the
// squirrel trades acorns for seeds; seeds grow in the window box, in the colour
// of the water the brush was rinsed in; their petals are a new paint. And what
// is painted brings visitors, who go into the picture once they have been met.
//
// This file is the day itself. weather.ts, valley.ts and daylight.ts are its hours, garden.ts
// the window box, visitors.ts who comes, aims.ts the day's small aims. land.ts ties the canvas to the valley, valley.ts
// is the ground and the sky, scenery.ts what has been painted into it,
// painting.ts the strokes, studio.ts the cabin, characters.ts Bob and the
// squirrel, painter.ts the player, ideas.ts what Bob says.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { AIMS } from './aims';
import { createSound } from './audio';
import { matte, roughen } from './build';
import { buildBob, buildSquirrel } from './characters';
import { buildDaylight } from './daylight';
import { buildGarden } from './garden';
import { DRY, EARLY, FIRST_BLOOM, FREE_TIME, HANGING, HOURS_SAY, Muse, Voice, WANTS_ACORN, WELCOME, emptyTally, type Tally } from './ideas';
import { horizonAt, onCanvas } from './land';
import { Gallery, loadDabs, loadGuests, saveDabs, saveGuests, type Dab } from './memory';
import { clearOverlay, drawOverlay } from './overlay';
import { Painter, WALK, type Target } from './painter';
import { PAINT_H, PAINT_W, Painting, strokeOn, underpaint, type Guest, type Kind } from './painting';
import { Particles } from './particles';
import { BrushPaint, PIGMENTS, isLeafy, type Pigment } from './pigments';
import { Scenery } from './scenery';
import { ACORN_SPOTS, ACORN_TREES, BOB_AT, CANVAS_H, CANVAS_W, HEARTH, HOOK, SILL, WELLS, buildStudio } from './studio';
import { context, finish, glow, speckle } from './textures';
import { clamp, clamp01, ease, lerp, makeRng, smooth } from './util';
import { buildValley } from './valley';
import { Visitors, type Visitor } from './visitors';
import { buildWeather, clockAt, stillAir, weatherAt } from './weather';

/** Seconds from morning to sunset, and then to hang the picture. */
const DAY = 384;
const HANG = 7.5;
/** From here the picture may be hung early. By then the day has already run past five minutes. */
const REST_FROM = 0.8;
/** How much faster the last light goes once the day has been called. */
const REST_PACE = 5;
/** The title screen waits in the good light late in the afternoon. */
const TITLE_HOUR = 0.8;
const DABS_A_DIP = 14;
const KINDS: readonly Kind[] = ['tree', 'cloud', 'mountain', 'cabin'];
const BRUSH_NAMES: Record<Kind, string> = { tree: 'Tree brush', cloud: 'Cloud brush', mountain: 'Mountain knife', cabin: 'Cabin brush' };
const POINTS: Record<Kind, number> = { tree: 10, cloud: 10, mountain: 30, cabin: 40 };
/** Seconds between dabs while the button is held. 0: one dab a press. */
const AGAIN: Record<Kind, number> = { tree: 0.3, cloud: 0.26, mountain: 0, cabin: 0 };
const GOLD = new THREE.Color(1, 0.82, 0.5);
const EMBER = new THREE.Color(1, 0.45, 0.1);
const DUST = new THREE.Color(1, 0.86, 0.62);
const RAINDROP = new THREE.Color(0.62, 0.74, 0.84);
const CLEAR_WATER = 0x9ec6d2;
/** What a flower looks like when the brush has not been rinsed yet. */
const PLAIN: Pigment = { name: 'White', color: new THREE.Color(0xf4efe2) };
/** How far below its middle each visitor's foot is, in metres. */
const FOOT: Record<Visitor['id'], number> = { deer: 1.6, swans: 0.8, boat: 1.2, birds: 0, eagle: 0, butterflies: 0 };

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

/** What Bob writes on the back of the canvas. */
function pictureName(t: Tally): string {
  if (t.cabins && t.trees >= 4) return 'Little Cabin in the Wood';
  if (t.mountains && t.trees) return t.leafy * 2 > t.trees ? 'Autumn Below the Mountain' : 'Trees Below the Mountain';
  if (t.trees >= 12) return t.leafy * 2 > t.trees ? 'The Autumn Wood' : 'The Happy Little Wood';
  if (t.mountains) return 'The Quiet Mountain';
  if (t.clouds > t.trees) return 'A Great Deal of Sky';
  if (t.cabins) return 'Somebody Is Home';
  return t.trees > 1 ? 'A Few Good Friends' : 'The First Tree';
}

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.05, 900);
  scene.add(camera);
  kit.renderer.toneMappingExposure = 1.05;

  const scenery = new Scenery(kit);
  scene.add(scenery.group);
  const valley = buildValley(kit, scene, scenery.wind);
  const skies = buildWeather(kit, scene);
  const weather = stillAir();
  const garden = buildGarden(kit, scene);
  const painting = new Painting(kit);
  const bobCanvas = kit.canvas2d(PAINT_W / 2, PAINT_H / 2);
  const bobTexture = finish(bobCanvas, true, false);
  const studio = buildStudio(kit, scene, painting.texture, bobTexture);
  const daylight = buildDaylight(kit, scene);
  const bob = buildBob(kit, scene);
  const squirrel = buildSquirrel(kit, scene);
  const painter = new Painter(kit, camera, studio.walls);
  const visitors = new Visitors(kit, scene);
  const particles = new Particles(kit.quality === 'low' ? 320 : 900);
  scene.add(particles.points);
  const sound = createSound(kit);
  const gallery = new Gallery(kit, studio);
  gallery.repaint(loadDabs(kit), loadGuests(kit), scenery);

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
    // away: seconds until the next one. drop: how far through its fall it is, 0 to 1.
    return { group, away: 0, drop: 1, onDeck: spot.z < -4 };
  });
  /** The seed the squirrel hands over, hopping from the sill to the painter's pocket. */
  const seed = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 8).scale(0.8, 1.3, 0.5), matte(nutSkin, 0xe8cf98, 0.6));
  seed.visible = false;
  scene.add(seed);

  // Where the brush will touch, on the canvas and out in the valley.
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.84, 1, 40), new THREE.MeshBasicMaterial({ color: 0x2a190c, transparent: true, opacity: 0.85, depthWrite: false }));
  studio.picture.add(ring);
  const hint = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow(kit, 1.3), color: 0xffe2a0, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  scene.add(hint);

  const targets: Target[] = [
    ...studio.pigments.map((at, index): Target => ({ id: 'pigment', index, at, radius: 0.075, reach: 2.5 })),
    { id: 'jar', index: 0, at: studio.jar, radius: 0.11, reach: 2.5 },
    ...studio.wells.map((at, index): Target => ({ id: 'well', index, at, radius: 0.07, reach: 2.5 })),
    ...studio.brushes.map((at, index): Target => ({ id: 'brush', index, at, radius: 0.1, reach: 2.6 })),
    ...garden.beds.map((bed, index): Target => ({ id: 'bed', index, at: bed.at, radius: 0.2, reach: 1.95 })),
    { id: 'board', index: 0, at: new THREE.Vector3(2.34, 1.62, -3.39), radius: 0.34, reach: 2.6 },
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
  const muse = new Muse();
  /** Ideas taken up, and seconds of quiet after Bob has answered one. */
  let met = 0;
  let ideaRest = 0;
  /** The water in the can: whatever was last rinsed off the brush. */
  let rinse: Pigment = PLAIN;
  let wells: Array<Pigment | null> = [];
  let nextWell = 0;
  let guests: Guest[] = [];
  /** Seconds since each acorn was handed over, until its seed arrives. */
  let gifts: number[] = [];
  const aimHad = AIMS.map(() => 0);
  const aimGlow = AIMS.map(() => 0);
  let flash = 0;
  let zoom = 0;
  let openView = 60;
  let hour = 0;
  let again = 0;
  let lastDab = { u: -1, v: -1 };
  let fire = 1;
  let hold = 0;
  let resting = false;
  let hanging = 0;
  /** The knock the easel takes from a dab, falling to 0. */
  let knock = 0;
  let bobStroke = 0;
  let overlayShow = 1;
  /** How often each brush has been told what it does. After a few dabs the canvas is left clear. */
  let told: Record<Kind, number> = { tree: 0, cloud: 0, mountain: 0, cabin: 0 };
  const gazeAt = new THREE.Vector3();
  const from = { position: new THREE.Vector3(), quaternion: new THREE.Quaternion() };
  const viewSize = new THREE.Vector2();

  /** Which side of the painter something is on, 0 left to 1 right. */
  const side = (at: { x: number; z: number }): number => {
    const dx = at.x - painter.position.x;
    const dz = at.z - painter.position.z;
    return 0.5 + (0.5 * (dx * Math.cos(painter.yaw) - dz * Math.sin(painter.yaw))) / Math.max(0.6, Math.hypot(dx, dz));
  };

  const voice = new Voice((text, seconds) => {
    sound.play('speak', side(BOB_AT));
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
    sound.bloom(clamp01(side(placed)), what === 'mountain' || what === 'cabin');
    // Flecks of wet paint off the canvas.
    knock = kit.reducedMotion ? 0 : 1;
    const wet = studio.canvas.localToWorld(gazeAt.set((u - 0.5) * CANVAS_W, (v - 0.5) * CANVAS_H, 0.015));
    particles.burst(wet.x, wet.y - 0.02, wet.z, 9, 0.07, 0.008, 0.45, bright(paint.color), 0.9);
    if (what !== 'mountain') particles.burst(placed.x, placed.y + placed.size * 0.3, placed.z, 22, placed.size * 0.7, clamp(-placed.z * 0.006, 0.12, 1.6), 1.6, GOLD, 1.4);
    else particles.burst(placed.x, placed.y + placed.size * 0.6, placed.z + 30, 26, placed.size * 0.6, 2.4, 2.2, GOLD, 1.1);
    if (ideaRest <= 0) voice.painted(what);
  };

  const buttonName = (input: InputState, use: boolean): string => {
    if (input.device === 'touch') return use ? 'Use' : 'Paint';
    if (input.device === 'gamepad') return use ? 'X' : 'RT';
    return use ? 'E' : 'Click';
  };
  const lookName = (input: InputState): string => (input.device === 'touch' ? 'Closer' : input.device === 'gamepad' ? 'A' : 'Space');
  const swapName = (input: InputState): string => (input.device === 'touch' ? '' : input.device === 'gamepad' ? 'LT' : 'G');
  /** What a thing offers, and whether there is anything to press for it just now. */
  const describe = (t: Target): { text: string; act: boolean } => {
    if (t.id === 'pigment') return { text: `${paint.dirty ? 'Mix in' : 'Dip in'} ${PIGMENTS[t.index].name.toLowerCase()}`, act: true };
    if (t.id === 'well') { const p = wells[t.index]; return { text: p ? `${paint.dirty ? 'Mix in' : 'Dip in'} petal ${p.name.toLowerCase()}` : '', act: true }; }
    if (t.id === 'bed') {
      const bed = garden.beds[t.index];
      if (bed.stage === 'bare') return tally.seeds > 0 ? { text: 'Plant a seed', act: true } : { text: 'The squirrel has seeds to trade', act: false };
      if (bed.stage === 'sown') return { text: rinse === PLAIN ? 'Water the seed' : `Water it with ${rinse.name.toLowerCase()} rinse`, act: true };
      return bed.stage === 'growing' ? { text: 'It will open in a little while', act: false } : { text: 'Pick the petals for paint', act: true };
    }
    if (t.id === 'board') {
      const next = visitors.waiting ?? visitors.all.find((v) => !v.seen);
      return { text: !next ? 'Everybody came today' : next.here ? `Look out for ${next.name}` : next.brings, act: false };
    }
    if (t.id === 'jar') return paint.dirty ? { text: 'Wash the brush', act: true } : { text: 'The brush is clean', act: false };
    if (t.id === 'brush') return { text: `Take the ${BRUSH_NAMES[KINDS[t.index]].toLowerCase()}`, act: true };
    if (t.id === 'squirrel') return tally.carried > 0 ? { text: 'Give an acorn', act: true } : { text: 'She would like an acorn', act: false };
    if (t.id === 'bob') return { text: 'Say hello', act: true };
    if (t.id === 'fire') return fire > 0.85 ? { text: 'The fire is burning well', act: false } : { text: 'Add a log', act: true };
    if (t.id === 'acorn') return { text: 'Pick up the acorn', act: true };
    if (day < REST_FROM) return { text: 'Your picture hangs here at sunset', act: false };
    return resting ? { text: 'The day is winding down', act: false } : { text: 'Hold to hang it now', act: true };
  };

  /** A paint as a spark of light, so that a dark one can still be seen. */
  const bright = (c: THREE.Color): THREE.Color => c.clone().lerp(new THREE.Color(1, 1, 1), 0.18).multiplyScalar(1.3);

  const gather = (index: number) => {
    const a = acorns[index];
    if (a.away > 0 || a.drop < 1) return;
    // More trees, more acorns. The ones indoors were only ever left over from yesterday.
    a.away = a.onDeck ? Math.max(28, 62 - tally.trees * 2) : 9999;
    a.group.visible = false;
    particles.burst(a.group.position.x, 0.12, a.group.position.z, 14, 0.22, 0.02, 0.7, GOLD, 1.2);
    tally.found += 1;
    tally.carried += 1;
    score += 5;
    sound.play('gather', side(a.group.position));
  };

  const dip = (from: Pigment, at: THREE.Vector3) => {
    paint.dip(from);
    tally.dips += 1;
    painter.dab();
    painter.paint(paint.color);
    sound.play('dip');
    particles.burst(at.x, at.y + 0.02, at.z, 12, 0.09, 0.014, 0.5, bright(from.color), 1);
    if (new Set(paint.parts).size > 1 && !colours.has(paint.name)) {
      colours.add(paint.name);
      flash = 1;
      tally.mixed = colours.size;
      score += 15;
    }
  };

  const water = (index: number) => {
    if (!garden.water(index, rinse.color, rinse.name)) return;
    tally.watered += 1;
    score += 10;
    sound.play('pour');
  };

  /** Petals off a flower, and over to an empty place on the palette. */
  const pickPetals = (index: number) => {
    const picked = garden.pick(index);
    const at = garden.beds[index].at;
    const well = nextWell % WELLS;
    nextWell += 1;
    wells[well] = picked;
    studio.fillWell(well, picked.color);
    const to = studio.wells[well];
    const petal = bright(picked.color);
    for (let i = 0; i < 26; i += 1) {
      const life = 0.6 + Math.random() * 0.35;
      const x = at.x + (Math.random() - 0.5) * 0.3;
      const y = at.y + Math.random() * 0.2;
      const z = at.z + (Math.random() - 0.5) * 0.15;
      particles.emit(x, y, z, (to.x - x) / life, (to.y - y) / life + 1.2 * life, (to.z - z) / life, life, 0.03, petal, 1.1, -2.4);
    }
    tally.petals += 1;
    score += 40;
    sound.play('pick');
    painter.dab();
  };

  const useTarget = (t: Target) => {
    if (t.id === 'pigment') dip(PIGMENTS[t.index], t.at);
    else if (t.id === 'well') { const p = wells[t.index]; if (p) dip(p, t.at); }
    else if (t.id === 'bed') {
      const { stage } = garden.beds[t.index];
      if (stage === 'bare' && tally.seeds > 0) {
        garden.sow(t.index);
        tally.seeds -= 1;
        tally.sown += 1;
        score += 10;
        sound.play('sow');
        particles.burst(t.at.x, t.at.y - 0.06, t.at.z, 18, 0.2, 0.02, 0.7, DUST, 0.9);
      } else if (stage === 'sown') water(t.index);
      else if (stage === 'bloom') pickPetals(t.index);
    }
    else if (t.id === 'jar') {
      if (!paint.dirty) return;
      studio.water.setHex(CLEAR_WATER).lerp(paint.color, 0.45);
      rinse = { name: paint.name, color: paint.color.clone() };
      garden.fill(rinse.color);
      particles.burst(t.at.x, t.at.y + 0.1, t.at.z, 20, 0.13, 0.016, 0.7, bright(paint.color), 1);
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
      gifts.push(0);
      sound.play('nibble', side(SILL));
      particles.burst(SILL.x, SILL.y + 0.2, SILL.z, 16, 0.18, 0.02, 0.8, GOLD, 1.2);
    } else if (t.id === 'bob') {
      sound.play('hello', side(BOB_AT));
      bob.wave();
      voice.hello();
    } else if (t.id === 'fire') {
      if (fire > 0.85) return;
      fire = 1;
      tally.logs += 1;
      score += 10;
      sound.play('log', side(HEARTH));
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

  /** Somebody has been looked at long enough to know them again: onto the board, and into the picture. */
  const meet = (who: Visitor) => {
    visitors.pin(who);
    const spot = onCanvas(who.at.x, who.at.y - FOOT[who.id], who.at.z);
    const guest: Guest = who.id === 'butterflies'
      ? { id: who.id, u: 0.62, v: 0.07, tall: 0.075 }
      : { id: who.id, u: clamp(spot.u, 0.08, 0.92), v: clamp(spot.v, 0.05, 0.9), tall: who.tall * spot.scale };
    guests.push(guest);
    painting.addGuest(guest);
    tally.seen = visitors.met;
    score += 50;
    sound.play('meet', side(who.at));
    const far = who.at.distanceTo(camera.position);
    particles.burst(who.at.x, who.at.y, who.at.z, 26, who.radius * 1.3, clamp(far * 0.0055, 0.03, 0.7), 1.6, GOLD, 1.4);
    if (tally.seen > 1) voice.soon(who.met);
  };

  /** The acorns, the seeds on their way, the window box, and anyone who comes. */
  const tend = (dt: number) => {
    acorns.forEach((a, i) => {
      const spot = ACORN_SPOTS[i];
      if (a.away > 0) {
        if (tally.trees >= ACORN_TREES[i]) a.away -= dt;
        if (a.away <= 0) { a.group.visible = true; a.drop = 0; }
        return;
      }
      if (a.drop < 1) {
        const was = a.drop;
        a.drop = Math.min(1, a.drop + dt / 0.95);
        // Down from the branches, one bounce, and still.
        const k = a.drop / 0.55;
        const second = (a.drop - 0.55) / 0.45;
        a.group.position.y = spot.y + 0.04 + (k < 1 ? (1 - k * k) * 3.2 : Math.sin(clamp01(second) * Math.PI) * 0.2);
        a.group.rotation.x = 1.1 + (1 - a.drop) * 9;
        if (was < 0.55 && a.drop >= 0.55 && painter.position.distanceTo(spot) < 8) sound.play('fall', side(spot));
      } else if (Math.hypot(spot.x - painter.position.x, spot.z - painter.position.z) < 0.55) gather(i);
    });

    gifts = gifts.map((age) => age + dt);
    seed.visible = false;
    for (const age of gifts) {
      const k = (age - 1.5) / 0.75;
      if (age - dt < 1.4 && age >= 1.4) squirrel.hop();
      if (k <= 0 || k >= 1) continue;
      seed.visible = true;
      seed.position.set(SILL.x, SILL.y + 0.16, SILL.z).lerp(gazeAt.copy(camera.position).setY(1.15), k);
      seed.position.y += Math.sin(k * Math.PI) * 0.45;
      seed.rotation.set(k * 9, k * 7, 0);
    }
    const arrived = gifts.filter((age) => age >= 2.25).length;
    if (arrived) {
      gifts = gifts.filter((age) => age < 2.25);
      tally.seeds += arrived;
      sound.play('seed');
    }

    const grew = garden.update(dt, clock, weather.rain > 0.5);
    if (grew.pouring && Math.random() < dt * 60) {
      const p = grew.pouring;
      for (let i = 0; i < 2; i += 1) particles.emit(p.x + (Math.random() - 0.5) * 0.04, p.y, p.z + (Math.random() - 0.5) * 0.05, -0.12, -0.5, 0, 0.42, 0.017, bright(rinse.color), 1, -5);
    }
    for (const index of grew.opened) {
      const at = garden.beds[index].at;
      tally.bloomed += 1;
      score += 30;
      sound.play('open', side(at));
      particles.burst(at.x, at.y + 0.15, at.z, 34, 0.35, 0.026, 1.5, GOLD, 1.4);
      if (tally.bloomed === 1) voice.soon(FIRST_BLOOM);
    }
    tally.dryBeds = garden.beds.filter((b) => b.stage === 'sown').length;
    tally.growing = garden.beds.filter((b) => b.stage === 'growing').length;
    tally.open = garden.beds.filter((b) => b.stage === 'bloom').length;

    const blooming = garden.beds.find((b) => b.stage === 'bloom');
    const came = visitors.invite({ trees: tally.trees, clouds: tally.clouds, mountains: tally.mountains, cabins: tally.cabins, blooms: tally.bloomed }, scenery.trees, blooming ? blooming.at : null);
    if (came) { voice.soon(came.comes); sound.play(came.id, side(came.at)); }
    tally.guest = visitors.waiting?.name ?? '';
  };

  /** Rain where it can be seen up close: off the eaves, and on the boards of the deck. */
  const drip = (dt: number) => {
    if (weather.rain < 0.05) return;
    const amount = weather.rain * (kit.quality === 'low' ? 0.4 : 1);
    if (Math.random() < dt * 34 * amount) particles.emit(-2.8 + Math.random() * 7, 2.72, -4.42, 0, -0.4, 0, 0.62, 0.016, RAINDROP, 0.9, -9);
    for (let i = 0; i < 2; i += 1) if (Math.random() < dt * 45 * amount) particles.emit(2.6 + Math.random() * 4, 0.01, -6.4 + Math.random() * 1.8, 0, 0.55, 0, 0.2, 0.016, RAINDROP, 0.8, -4);
  };

  /** Everything that lives whether or not a run is being played. */
  const live = (dt: number, atDay: number) => {
    clock += dt;
    weatherAt(atDay, weather);
    valley.update(dt, atDay, weather);
    kit.renderer.getDrawingBufferSize(viewSize);
    skies.update(dt, weather, valley.low, viewSize.y);
    daylight.update(dt, atDay, weather, camera.position, valley.sunDirection, valley.sunlight, valley.low);
    scenery.shadows(valley.sunDirection);
    drip(dt);
    scenery.update(dt, { evening: valley.lamps, cloud: valley.cloud, wind: 1 + weather.gloom * 0.9 });
    visitors.update(dt, camera.position, scenery.flock);
    fire = Math.max(0.3, fire - dt / 170);
    studio.update(dt, clock, fire, valley.lamps);
    bob.update(dt, clock, camera.position);
    squirrel.update(dt, clock, camera.position);
    if (Math.random() < dt * 14) particles.emit(3.9 + Math.random() * 0.15, 0.3, 0.45 + Math.random() * 0.4, 0, 0.5 + Math.random() * 0.5, 0, 0.9, 0.014, EMBER, 3 * fire);
    if (Math.random() < dt * 9) particles.emit(-2.6 + Math.random() * 4.6, 0.6 + Math.random() * 1.9, -3 + Math.random() * 3, 0.02, -0.012, 0.03, 7, 0.011, DUST, 0.5 * (1 - valley.lamps * 0.6));
    particles.update(dt, viewSize.y, camera.fov);
    const near = clamp01(1 - camera.position.distanceTo(HEARTH) / 6.5);
    sound.update(dt, { evening: valley.evening, fire: near * fire, outside: camera.position.z < -3.6 ? 1 : 0, life: clamp01(painting.count / 40), rain: weather.rain });
  };

  const fitView = () => {
    // A narrow view looks wider up and down, so the canvas still fits across it.
    openView = camera.aspect < 1 ? lerp(78, 60, clamp01((camera.aspect - 0.45) / 0.55)) : 60;
    // Leaning in to look closes the view to less than half as wide.
    camera.fov = openView * lerp(1, 0.4, zoom);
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

  const aimsMet = (): number => AIMS.filter((a) => a.have(tally) >= a.need).length;
  const endDay = () => {
    over = true;
    progress = 1;
    if (dabs.length) { saveDabs(kit, dabs); saveGuests(kit, guests); }
    const parts: string[] = [];
    if (tally.trees) parts.push(tally.trees === 1 ? 'your tree' : 'your trees');
    if (tally.mountains) parts.push(tally.mountains === 1 ? 'your mountain' : 'your mountains');
    if (tally.cabins) parts.push(tally.cabins === 1 ? 'your cabin' : 'your cabins');
    if (tally.clouds) parts.push('your sky');
    kit.end({
      won: true,
      title: dabs.length ? 'The painting is hung' : 'A quiet day',
      reason: dabs.length
        ? `Bob calls it "${pictureName(tally)}". The valley keeps ${parts.slice(0, 2).join(' and ')}, and the picture is over the hearth.`
        : 'You watched the light cross the valley, and the bare canvas hangs over the hearth. That counts too.',
      results: [
        { label: 'Aims met', value: `${aimsMet()} of ${AIMS.length}` },
        { label: 'Trees, cabins', value: `${tally.trees}, ${tally.cabins}` },
        { label: 'Peaks, clouds', value: `${tally.mountains}, ${tally.clouds}` },
        { label: 'Colours mixed', value: String(tally.mixed + tally.petals) },
        { label: 'Flowers grown', value: String(tally.bloomed) },
        { label: 'Visitors met', value: `${tally.seen} of ${visitors.all.length}` },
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
    scenery.update(5, { evening: 0, cloud: valley.cloud, wind: 1 });
    garden.dress([0xe06a7a, 0xf4c84a, 0xf0ead8, 0x8a7fd0].map(hex));
    garden.update(0, 0, false);
    visitors.everyone(scenery.trees);
  };

  const atRest = () => {
    painter.show(false);
    ring.visible = false;
    hint.visible = false;
  };

  /** Sunset: the picture goes up on the wall, and then the day is over. */
  const hangPicture = (dt: number) => {
    zoom = ease(zoom, 0, 6, dt);
    fitView();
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
    const before = hanging;
    hanging = Math.min(HANG, hanging + dt);
    if (before < 2.8 && hanging >= 2.8) {
      sound.play('hung', side(HOOK));
      particles.burst(HOOK.x - 0.12, HOOK.y - 0.3, HOOK.z, 46, 1.1, 0.02, 2.2, GOLD, 1.3);
    }
    carryPicture((hanging - 0.5) / 2.3);
    hearthView(kit.reducedMotion ? 1 : smooth(0, 2.8, hanging));
    if (hanging >= HANG) endDay();
  };

  /** Bob's ideas, one at a time, what he says as the hours turn, and the day's aims. */
  const listen = (dt: number) => {
    voice.tick(dt);
    ideaRest = Math.max(0, ideaRest - dt);
    const answer = muse.update(dt, tally);
    met += answer.met;
    score += answer.met * 50;
    if (answer.say) {
      sound.play('idea');
      voice.now(answer.say, 12);
      ideaRest = 5;
    }
    AIMS.forEach((aim, i) => {
      const have = aim.have(tally);
      aimGlow[i] = Math.max(0, aimGlow[i] - dt * (kit.reducedMotion ? 4 : 0.7));
      if (have <= aimHad[i]) return;
      if (aimHad[i] < aim.need) aimGlow[i] = 1;
      if (aimHad[i] < aim.need && have >= aim.need) { aimGlow[i] = 1.6;
        score += 150;
        sound.play('aim');
        voice.soon(aim.say);
        camera.getWorldDirection(gazeAt).multiplyScalar(1.3).add(camera.position);
        particles.burst(gazeAt.x, gazeAt.y - 0.25, gazeAt.z, 30, 0.7, 0.012, 1.6, GOLD, 1.3);
      }
      aimHad[i] = have;
    });
    if (hour < HOURS_SAY.length && day >= HOURS_SAY[hour].at) {
      if (!resting) voice.soon(HOURS_SAY[hour].say);
      hour += 1;
    }
    voice.idle();
  };

  /** The line at the top left: an idea while there is one, then whichever aim is nearest, then nothing in particular. */
  const objective = (): string => {
    const idea = muse.text(tally);
    if (idea) return idea;
    const left = AIMS.filter((a) => a.have(tally) < a.need).sort((a, b) => b.have(tally) / b.need - a.have(tally) / a.need);
    return left.length ? left[0].next(tally) : FREE_TIME;
  };
  const aimRows = () => AIMS.map((a, i) => ({ text: a.text, short: a.short, have: a.have(tally), need: a.need, glow: Math.min(1, aimGlow[i]) }));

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
      guests = [];
      gifts = [];
      garden.clear();
      visitors.clear();
      wells = Array.from({ length: WELLS }, () => null);
      wells.forEach((_, i) => studio.fillWell(i, null));
      nextWell = 0;
      rinse = PLAIN;
      garden.fill(hex(CLEAR_WATER));
      muse.reset();
      voice.reset();
      aimHad.fill(0);
      aimGlow.fill(0);
      met = 0; flash = 0; zoom = 0; hour = 0;
      fitView();
      paint.wash();
      painter.paint(paint.color);
      studio.water.setHex(CLEAR_WATER);
      tally = emptyTally();
      dabs = [];
      colours.clear();
      day = 0; progress = 0; score = 0; ideaRest = 6; again = 0; fire = 1; hold = 0; hanging = 0; overlayShow = 1;
      lastDab = { u: -1, v: -1 };
      told = { tree: 0, cloud: 0, mountain: 0, cabin: 0 };
      resting = false;
      acorns.forEach((a, i) => {
        const here = ACORN_TREES[i] === 0;
        a.away = here ? 0 : 1 + i * 0.3;
        a.drop = 1;
        a.group.visible = here;
        a.group.position.y = ACORN_SPOTS[i].y + 0.04;
      });
      takeBrush(0);
      carryPicture(0);
      painter.place(-0.1, 1.55, -0.12, -0.08);
      painter.show(true);
      painter.see();
      voice.now(WELCOME, 12);
      bob.wave();
    },
    update(dt: number, input: InputState) {
      const hud = kit.hud;
      day = Math.min(1, day + (dt / DAY) * (resting ? REST_PACE : 1));
      live(dt, day);
      bobPaints(day * 1.06);
      flash = Math.max(0, flash - dt * (kit.reducedMotion ? 3 : 0.9));
      hud.counter('time', 'Time', clockAt(day));
      hud.counter('aims', 'Aims', `${aimsMet()}/${AIMS.length}`);

      if (day >= 1) {
        overlayShow = Math.max(0, overlayShow - dt * 2);
        hud.meter('day', 'Day', 1);
        drawOverlay(hud.canvas, hud.layout(), { ...card(), swap: '', prompt: null, aims: aimRows(), flash: 0, gaze: 0, hold: 0, show: overlayShow });
        hangPicture(dt);
        progress = Math.max(progress, 0.98 + (hanging / HANG) * 0.02);
        return;
      }
      progress = Math.max(progress, day * 0.98);

      zoom = ease(zoom, input.held('jump') ? 1 : 0, 7, dt);
      if (zoom < 0.002) zoom = 0;
      fitView();
      painter.walk(dt, input, ring.visible, zoom);
      painter.see();
      painter.animate(dt, clock, zoom);
      knock = Math.max(0, knock - dt * 3.2);
      studio.picture.position.copy(gazeAt.set(0, 0, 1).applyQuaternion(studio.easelPose.quaternion)).multiplyScalar(-0.012 * Math.sin(knock * Math.PI * 3) * knock).add(studio.easelPose.position);
      if (painter.stepped) sound.play(painter.position.z < -3.6 ? 'deck' : 'step');
      tend(dt);

      // What the eye rests on: a thing to use, or a place on the canvas.
      const canvas = canvasUnderEye();
      const here = targets.filter((t) => !(t.id === 'acorn' && !acorns[t.index].group.visible) && !(t.id === 'brush' && t.index === kind) && !(t.id === 'well' && !wells[t.index]));
      const target = painter.find(here, canvas ? canvas.distance : 9);
      const aimed = target ? null : canvas;
      const pressed = input.pressed('primary') || input.pressed('use');
      const held = input.held('primary') || input.held('use');
      again = Math.max(0, again - dt);
      if (input.pressed('secondary')) { takeBrush((kind + 1) % KINDS.length); sound.play('take'); }
      const what = KINDS[kind];
      let prompt: { key: string; text: string } | null = null;
      let gaze = 0;
      const seen = visitors.look(dt, camera.position, camera.getWorldDirection(gazeAt), zoom, !aimed && (!target || target.id === 'bed'));
      if (target && target.id === 'hook' && day >= REST_FROM) {
        hold = held && !resting ? hold + dt / 1.3 : 0;
        if (hold >= 1) { resting = true; hold = 0; voice.now(EARLY, 16); }
      } else hold = 0;
      if (target) {
        if (pressed) useTarget(target);
        const offer = describe(target);
        prompt = { key: offer.act ? buttonName(input, target.id !== 'pigment' && target.id !== 'jar' && target.id !== 'well') : '', text: offer.text };
      } else if (aimed) {
        const moved = Math.hypot(aimed.u - lastDab.u, aimed.v - lastDab.v) > 0.035;
        if (pressed || (held && AGAIN[what] > 0 && again <= 0 && moved && paint.load > 0)) { paintAt(aimed.u, aimed.v); again = AGAIN[what]; }
        prompt = paint.load > 0 ? (told[what] < 3 ? { key: buttonName(input, false), text: `Paint a ${what}` } : null) : { key: '', text: 'Dip the brush in a colour first' };
      }
      if (seen) {
        gaze = seen.k;
        if (seen.k >= 1) { gaze = 0; meet(seen.who); }
        const name = `${seen.who.name.charAt(0).toUpperCase()}${seen.who.name.slice(1)}`;
        prompt ??= seen.who.id === 'butterflies' || zoom > 0.5 ? { key: '', text: name } : { key: lookName(input), text: `Look closer at ${seen.who.name}` };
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
      hud.objective(objective());
      hud.meter('day', 'Day', day);
      hud.meter('paint', 'Paint on the brush', paint.load);
      hud.counter('acorns', 'Acorns', String(tally.carried));
      hud.counter('seeds', 'Seeds', String(tally.seeds));
      drawOverlay(hud.canvas, hud.layout(), { ...card(), swap: swapName(input), prompt, aims: aimRows(), flash, gaze, hold, show: overlayShow });
    },
    idle(dt: number) {
      atRest();
      if (zoom > 0) { zoom = 0; fitView(); }
      garden.update(dt, clock, false);
      if (over) {
        live(dt, 1);
        hearthView(1);
      } else {
        live(dt, started ? clamp(day, 0.1, TITLE_HOUR) : TITLE_HOUR);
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
          seeds: tally.seeds, sown: tally.sown, watered: tally.watered, flowers: tally.bloomed, petals: tally.petals, visitors: tally.seen, aims: aimsMet(),
          rain: Math.round(weather.rain * 100), evening: Math.round(valley.evening * 100), hour: Math.round(day * 1000) / 1000,
          ideas: met, brush: kind, paint: Math.round(paint.load * 100), moveSpeed: WALK,
        },
      };
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Happy Little Trees',
  tagline: 'Paint a valley into being',
  briefing: 'Spend a day at the easel beside Bob Ross, in a cabin above an empty valley. Whatever you paint grows outside the window, and brings company. There are no mistakes, and at sunset your painting goes up on the wall.',
  theme: { accent: '#f4b860', ink: '#fbf3e2', surface: '#26190f' },
  actions: { primary: 'Paint', secondary: 'Brush', use: 'Use', jump: 'Closer' },
  setup,
};
