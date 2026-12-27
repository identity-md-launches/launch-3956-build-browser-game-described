// The bare valley outside the window, before anything is painted in it, and the
// sky over it through one day.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { matte } from './build';
import { LAKE, lakeEdge, landHeight } from './land';
import { buildMeadow } from './meadow';
import { glow, speckle } from './textures';
import { clamp01, lerp, makeRng, smooth } from './util';
import type { Weather } from './weather';

const SKY_VERTEX = `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;
const SKY_FRAGMENT = `
uniform vec3 uTop;
uniform vec3 uLow;
uniform vec3 uGlow;
uniform vec3 uSun;
uniform float uGloom;
uniform float uStars;
uniform float uTime;
varying vec3 vDir;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec3 d = normalize(vDir);
  float up = max(d.y, 0.0);
  vec3 c = mix(uLow, uTop, pow(smoothstep(0.0, 0.62, up), 0.75));
  float s = max(dot(d, uSun), 0.0);
  c += uGlow * (pow(s, 6.0) * 0.22 * (1.0 - smoothstep(0.0, 0.5, up)) + pow(s, 90.0) * 0.5);
  c += uGlow * smoothstep(0.99955, 0.9998, s) * 6.0 * (1.0 - uGloom);
  if (uGloom > 0.01) {
    // Rain cloud: a low ceiling that thins toward the far hills.
    vec2 q = d.xz / (up + 0.16) * 1.6 + vec2(uTime * 0.03, 0.0);
    float n = noise(q) * 0.55 + noise(q * 2.3 + 4.0) * 0.3 + noise(q * 5.1) * 0.15;
    float cover = smoothstep(0.62 - uGloom * 0.62, 0.85 - uGloom * 0.3, n) * uGloom;
    c = mix(c, mix(vec3(0.3, 0.35, 0.41), vec3(0.62, 0.66, 0.69), n) * mix(1.15, 0.8, up), cover * 0.9);
  }
  if (uStars > 0.01) {
    vec2 g = vec2(atan(d.x, -d.z) * 46.0, asin(clamp(d.y, -1.0, 1.0)) * 46.0);
    vec2 cell = floor(g);
    float pick = hash(cell);
    vec2 off = vec2(hash(cell + 3.1), hash(cell + 7.7)) * 0.7 + 0.15;
    float star = smoothstep(0.09, 0.0, length(fract(g) - off)) * step(0.86, pick);
    c += vec3(1.0, 0.95, 0.86) * star * uStars * smoothstep(0.1, 0.4, up) * (0.7 + 0.3 * sin(uTime * 2.0 + pick * 60.0));
  }
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

interface Hour { t: number; top: number; low: number; sun: number; power: number; fill: number }
/** The day in seven looks, from a cool morning to the last of the sunset. */
const HOURS: readonly Hour[] = [
  { t: 0, top: 0x5f8fc4, low: 0xf0d3b2, sun: 0xffd9a8, power: 2.5, fill: 0.95 },
  { t: 0.14, top: 0x3f7fc6, low: 0xd3e2ea, sun: 0xfff0d6, power: 3.1, fill: 1.15 },
  { t: 0.52, top: 0x3a78c0, low: 0xcfe0ea, sun: 0xfff3df, power: 3.3, fill: 1.2 },
  { t: 0.74, top: 0x4478b4, low: 0xf0d8b0, sun: 0xffd595, power: 3.1, fill: 1.05 },
  { t: 0.88, top: 0x4a62a0, low: 0xf7a868, sun: 0xffa656, power: 2.7, fill: 0.95 },
  { t: 0.97, top: 0x3c3f78, low: 0xf0764e, sun: 0xff7a3c, power: 1.9, fill: 0.9 },
  { t: 1, top: 0x2f3268, low: 0xd9605a, sun: 0xff6a3a, power: 1.1, fill: 0.78 },
];

export interface Valley {
  sunDirection: THREE.Vector3;
  /** 0 by day, 1 when the lamps should be lit. */
  evening: number;
  /** What a white cloud looks like in this light. */
  cloud: THREE.Color;
  /** How lit the lamps are: at dusk, and a little under a rain cloud. */
  lamps: number;
  /** The colour of the sky low down. */
  low: THREE.Color;
  /** The sun's colour times its strength just now. */
  sunlight: THREE.Color;
  update(dt: number, day: number, weather: Weather): void;
}

export function buildValley(kit: Kit, scene: THREE.Scene, wind: { value: number }): Valley {
  const rand = makeRng(5);

  // ---- ground --------------------------------------------------------------
  const nx = 150;
  const nz = 170;
  const ground = new THREE.PlaneGeometry(1, 1, nx, nz);
  const p = ground.attributes.position;
  const uv = ground.attributes.uv;
  const tint = new Float32Array(p.count * 3);
  const meadow = new THREE.Color(0x8fa04e);
  const dry = new THREE.Color(0xb3a765);
  const deep = new THREE.Color(0x64803f);
  const sand = new THREE.Color(0xa8946c);
  const c = new THREE.Color();
  for (let j = 0; j <= nz; j += 1) {
    for (let i = 0; i <= nx; i += 1) {
      const k = j * (nx + 1) + i;
      const a = (i / nx) * 2 - 1;
      const x = (a * 0.35 + a * a * a * 0.65) * 330;
      const b = 1 - j / nz; // far to near, so the ground faces up
      const z = 40 - (b * 0.42 + b * b * 0.58) * 460;
      const y = landHeight(x, z);
      p.setXYZ(k, x, y, z);
      uv.setXY(k, x * 0.061 + Math.sin(z * 0.05) * 0.3, z * 0.061 + Math.sin(x * 0.043) * 0.3);
      const patch = Math.sin(x * 0.052 + Math.sin(z * 0.031) * 2) * Math.cos(z * 0.047 - x * 0.02) * 0.5 + 0.5;
      c.copy(meadow).lerp(dry, patch * 0.55).lerp(deep, smooth(0.45, 0.95, Math.sin(x * 0.021 - z * 0.017) * 0.5 + 0.5) * 0.75);
      c.lerp(sand, 1 - smooth(0.98, 1.16, lakeEdge(x, z)));
      tint.set([c.r, c.g, c.b], k * 3);
    }
  }
  ground.setAttribute('color', new THREE.BufferAttribute(tint, 3));
  ground.computeVertexNormals();
  const turf = speckle(kit, 17, 24, 512, [0.72, 0.76, 0.64], [1.0, 1.0, 0.9], 0.9);
  const turfMaterial = matte(turf, 0xffffff, 0.98, 0.25);
  turfMaterial.vertexColors = true;
  // The same turf again, thirty paces wide, so that far hills are not one flat green; and the shadows of clouds going over.
  const clouding = { value: 0 };
  turfMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.uWind = wind;
    shader.uniforms.uClouding = clouding;
    shader.vertexShader = `varying vec2 vLand;\n${shader.vertexShader}`.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vLand = position.xz;');
    shader.fragmentShader = `varying vec2 vLand;\nuniform float uWind;\nuniform float uClouding;\n${shader.fragmentShader}`.replace(
      '#include <map_fragment>',
      `#include <map_fragment>
  diffuseColor.rgb *= mix(0.78, 1.14, smoothstep(0.76, 0.98, texture2D(map, vLand * 0.0073).g));
  float over = texture2D(map, vLand * vec2(0.0011, 0.0017) + vec2(uWind * 0.0011, uWind * 0.0004)).g;
  diffuseColor.rgb *= 1.0 - uClouding * smoothstep(0.86, 0.94, over);`,
    );
  };
  const land = new THREE.Mesh(ground, turfMaterial);
  land.receiveShadow = true;
  scene.add(land);

  // Long grass and small flowers on the slope below the window.
  const blade = new THREE.BufferGeometry();
  const bladePoints: number[] = [];
  const bladeShade: number[] = [];
  const bladeUv: number[] = [];
  for (let i = 0; i < 6; i += 1) {
    const a = i * 1.05;
    const lean = 0.1 + (i % 3) * 0.07;
    const ox = Math.cos(a) * 0.09;
    const oz = Math.sin(a) * 0.09;
    const h = 0.34 + (i % 4) * 0.09;
    // Both faces of each blade, so that both can take the light the ground takes.
    const left = [ox - Math.sin(a) * 0.028, 0, oz + Math.cos(a) * 0.028];
    const right = [ox + Math.sin(a) * 0.028, 0, oz - Math.cos(a) * 0.028];
    const tip = [ox + Math.cos(a) * lean, h, oz + Math.sin(a) * lean];
    bladePoints.push(...left, ...right, ...tip, ...right, ...left, ...tip);
    for (let face = 0; face < 2; face += 1) { bladeShade.push(0.55, 0.55, 0.55, 0.55, 0.55, 0.55, 1.2, 1.2, 1.05); bladeUv.push(0, 0, 1, 0, 0.5, 1); }
  }
  blade.setAttribute('position', new THREE.Float32BufferAttribute(bladePoints, 3));
  blade.setAttribute('color', new THREE.Float32BufferAttribute(bladeShade, 3));
  blade.setAttribute('uv', new THREE.Float32BufferAttribute(bladeUv, 2));
  blade.setAttribute('normal', new THREE.Float32BufferAttribute(Array.from({ length: bladePoints.length }, (_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  const bladeMaterial = matte(turf, 0xffffff, 0.95);
  bladeMaterial.vertexColors = true;
  bladeMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.uWind = wind;
    shader.vertexShader = `uniform float uWind;\n${shader.vertexShader}`.replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\n  transformed.x += sin(uWind * 1.6 + instanceMatrix[3][0] * 0.4 + instanceMatrix[3][2] * 0.3) * 0.2 * position.y;',
    );
  };
  const tufts = 8500;
  const grass = new THREE.InstancedMesh(blade, bladeMaterial, tufts);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const at = new THREE.Vector3();
  const size = new THREE.Vector3();
  for (let i = 0; i < tufts; i += 1) {
    const z = -4.4 - Math.pow(rand(), 1.4) * 62;
    let x = (rand() * 2 - 1) * (8 - z * 0.62);
    if (z > -7.2 && x > 1.7 && x < 7.4) x -= 7; // none under the deck
    q.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, rand() * 6.3);
    const s = 0.34 + rand() * 0.5 + Math.min(0.7, -z * 0.012);
    m.compose(at.set(x, landHeight(x, z) - 0.03, z), q, size.set(s, s * (0.7 + rand() * 0.6), s));
    grass.setMatrixAt(i, m);
    const roll = rand();
    c.copy(meadow).lerp(roll > 0.5 ? dry : deep, rand()).multiplyScalar(1.05);
    if (roll < 0.05) c.setHex(roll < 0.025 ? 0xcfcd9a : 0xdcbc4c);
    grass.setColorAt(i, c);
  }
  grass.receiveShadow = true;
  scene.add(grass);

  // ---- the lake ------------------------------------------------------------
  const ripples = speckle(kit, 23, 10, 256, [0.8, 0.86, 0.9], [1, 1, 1], 0.8);
  const water = new THREE.MeshStandardMaterial({ color: 0x4f7c93, roughness: 0.2, metalness: 0.35, bumpMap: ripples.bump, bumpScale: 3.2, map: ripples.map, envMapIntensity: 2.6 });
  ripples.bump.repeat.set(9, 14);
  ripples.map.repeat.set(9, 14);
  const lake = new THREE.Mesh(new THREE.CircleGeometry(1, 72).rotateX(-Math.PI / 2), water);
  lake.scale.set(LAKE.rx * 1.35, 1, LAKE.rz * 1.35);
  lake.position.set(LAKE.x, LAKE.y, LAKE.z);
  lake.receiveShadow = true;
  scene.add(lake);

  // ---- sky and light -------------------------------------------------------
  const uniforms = { uTop: { value: new THREE.Color() }, uLow: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uGloom: { value: 0 }, uStars: { value: 0 }, uTime: { value: 0 } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(760, 40, 24), new THREE.ShaderMaterial({ uniforms, vertexShader: SKY_VERTEX, fragmentShader: SKY_FRAGMENT, side: THREE.BackSide, depthWrite: false }));
  dome.renderOrder = -2;
  scene.add(dome);
  const fog = new THREE.FogExp2(0xffffff, 0.0016);
  scene.fog = fog;

  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.castShadow = true;
  const detail = kit.quality === 'high' ? 2048 : 1024;
  sun.shadow.mapSize.set(detail, detail);
  sun.shadow.camera.left = -9;
  sun.shadow.camera.right = 9;
  sun.shadow.camera.top = 9;
  sun.shadow.camera.bottom = -9;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 60;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 3;
  sun.target.position.set(0, 1, -1);
  scene.add(sun, sun.target);
  const fill = new THREE.HemisphereLight(0xffffff, 0xa58f6c, 1);
  scene.add(fill);

  // The sun's own halo, over the mountains at the end of the day.
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow(kit, 2.4), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));
  halo.scale.setScalar(190);
  scene.add(halo);

  // What shiny things reflect: a small copy of the same sky, made again as the day moves on.
  const envScene = new THREE.Scene();
  const envDome = new THREE.SphereGeometry(20, 24, 12);
  const envColors = new THREE.BufferAttribute(new Float32Array(envDome.attributes.position.count * 3), 3);
  envDome.setAttribute('color', envColors);
  envScene.add(new THREE.Mesh(envDome, new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true })));
  const envSun = new THREE.Mesh(new THREE.SphereGeometry(2.2, 12, 8), new THREE.MeshBasicMaterial());
  envScene.add(envSun);
  const generator = new THREE.PMREMGenerator(kit.renderer);
  let made: THREE.WebGLRenderTarget | null = null;
  let madeAt = -1;
  const reflect = () => {
    const y = envDome.attributes.position;
    for (let i = 0; i < y.count; i += 1) {
      const up = y.getY(i) / 20;
      if (up < 0) c.setHex(0x54502f).lerp(uniforms.uLow.value, clamp01(1 + up * 3) * 0.5);
      else c.copy(uniforms.uLow.value).lerp(uniforms.uTop.value, smooth(0, 0.6, up));
      envColors.setXYZ(i, c.r, c.g, c.b);
    }
    envColors.needsUpdate = true;
    envSun.position.copy(uniforms.uSun.value).multiplyScalar(16);
    (envSun.material as THREE.MeshBasicMaterial).color.copy(uniforms.uGlow.value).multiplyScalar(6);
    const next = generator.fromScene(envScene, 0.03);
    scene.environment = next.texture;
    made?.dispose();
    made = next;
  };
  scene.environmentIntensity = 0.42;

  const a = new THREE.Color();
  const b = new THREE.Color();
  /** Counts frames: the sun is slow, so shadows are drawn again only on every second one. */
  sun.shadow.autoUpdate = false;
  sun.shadow.needsUpdate = true;
  let turnOf = 0;
  const valley: Valley = {
    sunDirection: uniforms.uSun.value,
    evening: 0,
    cloud: new THREE.Color(1, 1, 1),
    lamps: 0,
    low: uniforms.uLow.value,
    sunlight: new THREE.Color(),
    update(dt, day, weather) {
      let i = 0;
      while (i < HOURS.length - 2 && day > HOURS[i + 1].t) i += 1;
      const from = HOURS[i];
      const to = HOURS[i + 1];
      const k = clamp01((day - from.t) / (to.t - from.t));
      uniforms.uTop.value.copy(a.setHex(from.top)).lerp(b.setHex(to.top), k);
      uniforms.uLow.value.copy(a.setHex(from.low)).lerp(b.setHex(to.low), k);
      const { gloom } = weather;
      uniforms.uTop.value.lerp(a.setHex(0x6f7f8e), gloom * 0.75);
      uniforms.uLow.value.lerp(a.setHex(0xa7b3b8), gloom * 0.75);
      uniforms.uGloom.value = gloom;
      uniforms.uStars.value = smooth(0.9, 1, day);
      uniforms.uTime.value += dt;
      sun.color.copy(a.setHex(from.sun)).lerp(b.setHex(to.sun), k);
      uniforms.uGlow.value.copy(sun.color);
      sun.intensity = lerp(from.power, to.power, k) * (1 - gloom * 0.8);
      valley.sunlight.copy(sun.color).multiplyScalar(sun.intensity);
      clouding.value = 0.3 * (1 - gloom) * (1 - smooth(0.76, 0.96, day));
      // Quality can change between days, so what it decides is read as it goes.
      grass.count = kit.quality === 'low' ? 2400 : kit.quality === 'medium' ? 5600 : tufts;
      turnOf += 1;
      if (turnOf % 2 === 0) sun.shadow.needsUpdate = true;
      fill.intensity = lerp(from.fill, to.fill, k) * (1 - gloom * 0.12);
      fog.density = lerp(0.0016, 0.0034, Math.max(weather.mist * 0.85, gloom * 0.6));
      fill.color.copy(uniforms.uLow.value).lerp(uniforms.uTop.value, 0.35).lerp(a.setRGB(1, 1, 1), 0.35);
      fog.color.copy(uniforms.uLow.value).lerp(uniforms.uTop.value, 0.12);
      // From the left in the morning, over the shoulder at noon, down behind the far hills at the end.
      const height = day < 0.42 ? lerp(24, 50, smooth(0, 0.42, day)) : lerp(50, 2.6, smooth(0.42, 1.02, day));
      const turn = lerp(-88, -11, smooth(0.25, 1, day)) * (Math.PI / 180);
      const h = height * (Math.PI / 180);
      uniforms.uSun.value.set(Math.sin(turn) * Math.cos(h), Math.sin(h), -Math.cos(turn) * Math.cos(h));
      sun.position.copy(sun.target.position).addScaledVector(uniforms.uSun.value, 30);
      halo.position.copy(uniforms.uSun.value).multiplyScalar(700);
      halo.material.color.copy(sun.color).multiplyScalar(lerp(0.1, 0.5, smooth(0.7, 0.95, day)) * (1 - gloom));
      valley.evening = smooth(0.76, 0.96, day);
      valley.lamps = Math.max(valley.evening, gloom * 0.5);
      valley.cloud.copy(sun.color).lerp(a.setRGB(1, 1, 1), 0.45 * (1 - valley.evening)).multiplyScalar(lerp(1.02, 0.8, valley.evening) * (1 - gloom * 0.36));
      ripples.bump.offset.x += dt * (0.012 + weather.rain * 0.05);
      ripples.bump.offset.y += dt * 0.02;
      if (Math.abs(day - madeAt) > 0.03) { madeAt = day; reflect(); }
    },
  };
  buildMeadow(kit, scene, wind);
  valley.update(0, 0, { mist: 1, gloom: 0, rain: 0, bow: 0, dusk: 0 });
  return valley;
}
