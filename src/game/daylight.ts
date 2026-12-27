// What the big window does to the room: shafts of sun in the dusty air, rain
// running down the upper panes, and curtains that move with the weather. Also
// the clock by the easel, which is how the painter can see the day go.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Batch, block, matte } from './build';
import { DOOR, PANE } from './studio';
import { cloth, context, finish, speckle, wood } from './textures';
import { ease, smooth } from './util';
import type { Weather } from './weather';

const BEAM_VERTEX = `
varying vec3 vAt;
void main() {
  vAt = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vAt, 1.0);
}`;
// Walk from the eye to the far side of the room. A point is in the sun when the
// line from it toward the sun goes out through the glass and not through a bar.
const BEAM_FRAGMENT = `
uniform vec3 uSun;
uniform vec3 uLight;
uniform float uTime;
uniform vec4 uPane;
uniform vec4 uDoor;
varying vec3 vAt;
float gap(vec2 q, vec4 hole, float soft) {
  vec2 lo = smoothstep(hole.xz, hole.xz + soft, q);
  vec2 hi = 1.0 - smoothstep(hole.yw - soft, hole.yw, q);
  return lo.x * lo.y * hi.x * hi.y;
}
float bar(float at, float middle) { return smoothstep(0.03, 0.09, abs(at - middle)); }
void main() {
  vec3 way = vAt - cameraPosition;
  float far = length(way);
  way /= far;
  float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float third = (uPane.y - uPane.x) / 3.0;
  float lit = 0.0;
  for (int i = 0; i < 14; i += 1) {
    vec3 p = cameraPosition + way * far * (float(i) + grain) / 14.0;
    float t = (-3.62 - p.z) / uSun.z;
    vec2 q = p.xy + uSun.xy * t;
    float soft = 0.05 + t * 0.018;
    float open = gap(q, uPane, soft) * bar(q.x, uPane.x + third) * bar(q.x, uPane.x + third * 2.0) * bar(q.y, 2.42) + gap(q, uDoor, soft);
    float dust = 0.78 + 0.22 * sin(p.x * 3.1 + uTime * 0.21) * sin(p.y * 4.3 - uTime * 0.17 + p.z * 2.0);
    lit += open * dust * exp(-t * 0.11);
  }
  float toward = max(dot(way, uSun), 0.0);
  gl_FragColor = vec4(uLight * lit / 14.0 * far * (0.45 + 0.9 * pow(toward, 5.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const GLASS_VERTEX = `
varying vec2 vAt;
void main() { vAt = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const GLASS_FRAGMENT = `
uniform float uRain;
uniform float uTime;
uniform vec3 uSky;
varying vec2 vAt;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
// One layer of drops: still beads, and a few that let go and run.
vec2 drops(vec2 p, float size, float speed) {
  vec2 g = vec2(p.x / size, p.y / size);
  float column = floor(g.x);
  g.y += uTime * speed * step(0.72, hash(vec2(column, 3.0))) * (0.6 + hash(vec2(column, 9.0)));
  vec2 cell = floor(g);
  vec2 f = fract(g) - 0.5 - (vec2(hash(cell), hash(cell + 7.0)) - 0.5) * 0.5;
  float r = 0.12 + 0.2 * hash(cell + 3.0);
  float here = step(hash(cell + 11.0), 0.62) * smoothstep(r, r * 0.55, length(f * vec2(1.0, 0.8)));
  return vec2(here, here * smoothstep(-r, r, f.y));
}
void main() {
  vec2 d = drops(vAt, 0.028, 5.0) + drops(vAt + 0.31, 0.017, 2.0) * 0.8;
  float shine = smoothstep(0.35, 0.5, fract(vAt.x * 0.4 + vAt.y * 0.55)) * (1.0 - smoothstep(0.5, 0.72, fract(vAt.x * 0.4 + vAt.y * 0.55)));
  float a = min(1.0, d.x) * uRain * 0.45 + shine * 0.07;
  gl_FragColor = vec4(mix(uSky * 0.5, uSky, d.x > 0.01 ? 1.0 - d.y / d.x : 1.0), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Daylight {
  /** sun points toward the sun; light is its colour times its strength; sky is the colour low down. */
  update(dt: number, day: number, now: Weather, eye: THREE.Vector3, sun: THREE.Vector3, light: THREE.Color, sky: THREE.Color): void;
}

export function buildDaylight(kit: Kit, scene: THREE.Scene): Daylight {
  const time = { value: 0 };

  // ---- shafts of sun ---------------------------------------------------------
  const sunAt = { value: new THREE.Vector3(0, 0.5, -1) };
  const lightNow = { value: new THREE.Color(0, 0, 0) };
  const room = new THREE.BoxGeometry(8.9, 4.3, 6.9).translate(0, 2.15, 0);
  const shafts = new THREE.Mesh(room, new THREE.ShaderMaterial({
    uniforms: { uSun: sunAt, uLight: lightNow, uTime: time, uPane: { value: new THREE.Vector4(PANE.x0 + 0.07, PANE.x1 - 0.07, PANE.y0 + 0.08, PANE.y1 - 0.07) }, uDoor: { value: new THREE.Vector4(DOOR.x0 + 0.06, DOOR.x1 - 0.06, DOOR.y0, DOOR.y1 - 0.06) } },
    vertexShader: BEAM_VERTEX, fragmentShader: BEAM_FRAGMENT, side: THREE.BackSide, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, depthTest: false,
  }));
  shafts.renderOrder = 4;
  shafts.frustumCulled = false;
  scene.add(shafts);

  // ---- the upper panes; the sashes under them are up, to let the valley in ----
  const wetness = { value: 0 };
  const skyNow = { value: new THREE.Color(1, 1, 1) };
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(PANE.x1 - PANE.x0 - 0.14, 0.54), new THREE.ShaderMaterial({ uniforms: { uRain: wetness, uTime: time, uSky: skyNow }, vertexShader: GLASS_VERTEX, fragmentShader: GLASS_FRAGMENT, transparent: true, depthWrite: false }));
  glass.position.set((PANE.x0 + PANE.x1) / 2, 2.69, -3.66);
  glass.renderOrder = 6;
  scene.add(glass);

  // ---- curtains --------------------------------------------------------------
  const linen = cloth(kit, 48, 0.2);
  for (const t of [linen.map, linen.bump]) t.repeat.set(1.5, 6);
  const fabric = matte(linen, 0xf0dcb4, 0.95, 1.5);
  fabric.side = THREE.DoubleSide;
  const gust = { value: 0.2 };
  fabric.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = time;
    shader.uniforms.uGust = gust;
    shader.vertexShader = `uniform float uTime;\nuniform float uGust;\n${shader.vertexShader}`.replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\n  float low = clamp((3.1 - position.y) / 2.2, 0.0, 1.0);\n  transformed.z += low * low * uGust * (0.5 + 0.35 * sin(uTime * 0.9 + position.x * 1.7) + 0.2 * sin(uTime * 2.3 + position.y * 2.0 + position.x * 5.0));',
    );
  };
  const hang = (x0: number, x1: number, bottom: number): void => {
    const g = new THREE.PlaneGeometry(1, 1, 40, 14);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i += 1) {
      const u = p.getX(i) + 0.5;
      const v = p.getY(i) + 0.5;
      const drawn = 1 - 0.18 * Math.sin(v * Math.PI) * (1 - v); // gathered a little at the waist
      p.setXYZ(i, x0 + (x1 - x0) * (0.5 + (u - 0.5) * drawn), bottom + (3.12 - bottom) * v, -3.32 + Math.sin(u * Math.PI * 10) * 0.028 + Math.sin(u * 23) * 0.008);
    }
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, fabric);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  };
  hang(-3.04, -2.56, 0.86);
  hang(1.6, 1.98, 0.9);
  const iron = matte(speckle(kit, 171, 32, 128, [0.55, 0.55, 0.57], [0.85, 0.85, 0.85]), 0x3a3836, 0.5, 1);
  iron.metalness = 0.6;
  const rail = new Batch().add(iron, new THREE.CylinderGeometry(0.014, 0.014, 5.4, 10).rotateZ(Math.PI / 2), -0.5, 3.14, -3.32);
  for (const x of [-3.2, 2.2]) rail.add(iron, new THREE.SphereGeometry(0.03, 12, 10), x, 3.14, -3.32);
  for (const x of [-3.1, -0.4, 2.08]) rail.add(iron, new THREE.BoxGeometry(0.02, 0.03, 0.2), x, 3.14, -3.4);
  rail.into(scene);

  // ---- the clock -------------------------------------------------------------
  const face = kit.canvas2d(256, 256);
  const pen = context(face);
  pen.fillStyle = '#f3e8cf';
  pen.fillRect(0, 0, 256, 256);
  pen.fillStyle = '#3a2413';
  pen.font = "700 30px Georgia, 'Times New Roman', serif";
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  for (let i = 1; i <= 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    pen.fillText(String(i), 128 + Math.sin(a) * 88, 130 - Math.cos(a) * 88);
  }
  for (let i = 0; i < 60; i += 1) {
    const a = (i / 60) * Math.PI * 2;
    pen.beginPath();
    pen.arc(128 + Math.sin(a) * 112, 128 - Math.cos(a) * 112, i % 5 ? 1.5 : 3, 0, Math.PI * 2);
    pen.fill();
  }
  const clock = new THREE.Group();
  clock.position.set(4.4, 2.02, -1.75);
  clock.rotation.y = -Math.PI / 2;
  const walnut = matte(wood(kit, 172, 0, 0.9), 0xb0703c, 0.45, 1.5);
  const brass = matte(speckle(kit, 173, 24, 64, [0.8, 0.8, 0.8], [1, 1, 1]), 0xe0b050, 0.28, 0.3);
  brass.metalness = 0.85;
  const paper = speckle(kit, 174, 24, 128, [0.9, 0.9, 0.9], [1, 1, 1]);
  const dial = new THREE.Mesh(new THREE.CircleGeometry(0.172, 48), new THREE.MeshStandardMaterial({ map: finish(face, true, false), bumpMap: paper.bump, bumpScale: 0.2, roughness: 0.6 }));
  dial.position.z = 0.04;
  const wooden = new Batch().add(walnut, new THREE.TorusGeometry(0.19, 0.032, 14, 48), 0, 0, 0.035).add(walnut, new THREE.CylinderGeometry(0.2, 0.2, 0.05, 40).rotateX(Math.PI / 2), 0, 0, 0.005)
    .add(walnut, block(0.2, 0.36, 0.05, 'y', 1.4), 0, -0.36, 0).add(walnut, block(0.24, 0.03, 0.08, 'x', 1.4), 0, -0.55, 0.01);
  wooden.into(clock);
  const hand = (length: number, width: number, z: number): THREE.Mesh => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, length, 0.004).translate(0, length * 0.42, 0), iron);
    mesh.position.z = z;
    clock.add(mesh);
    return mesh;
  };
  const hours = hand(0.095, 0.012, 0.047);
  const minutes = hand(0.145, 0.008, 0.053);
  const pendulum = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.008, 24).rotateX(Math.PI / 2).translate(0, -0.29, 0), brass);
  pendulum.position.set(0, -0.17, 0.034);
  pendulum.castShadow = true;
  const boss = new THREE.Mesh(new THREE.SphereGeometry(0.011, 12, 8), brass);
  boss.position.z = 0.055;
  clock.add(dial, pendulum, boss);
  scene.add(clock);

  return {
    update(dt, day, now, eye, sun, light, sky) {
      time.value += dt;
      const strength = smooth(0.12, 0.55, -sun.z) * (1 - now.gloom);
      sunAt.value.copy(sun);
      lightNow.value.copy(light).multiplyScalar(0.013 * strength);
      // The eye has to be in the room for the walk through it to mean anything.
      const indoors = Math.abs(eye.x) < 4.4 && Math.abs(eye.z) < 3.42;
      shafts.visible = kit.quality !== 'low' && indoors && strength > 0.01;
      wetness.value = ease(wetness.value, now.rain, now.rain > wetness.value ? 1.2 : 0.12, dt);
      skyNow.value.copy(sky);
      gust.value = ease(gust.value, (kit.reducedMotion ? 0.25 : 1) * (0.1 + now.gloom * 0.16), 0.8, dt);
      const minute = 8 * 60 + day * 690;
      minutes.rotation.z = -((minute % 60) / 60) * Math.PI * 2;
      hours.rotation.z = -((minute % 720) / 720) * Math.PI * 2;
      pendulum.rotation.z = Math.sin(time.value * Math.PI) * 0.16;
    },
  };
}
