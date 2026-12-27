// The day's weather, which keeps its own time whatever the painter does: mist
// in the early morning, a passing shower after noon, a rainbow behind it, and
// fireflies as the light goes. Nothing in it is ever a danger.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { landHeight } from './land';
import { puff } from './textures';
import { makeRng, smooth } from './util';

/** How much there is of each just now, 0 to 1. */
export interface Weather { mist: number; gloom: number; rain: number; bow: number; dusk: number }

/** The weather at a moment of the day, 0 at breakfast and 1 at sunset. */
export function weatherAt(day: number, out: Weather): Weather {
  out.mist = Math.max(1 - smooth(0.03, 0.15, day), 0.4 * smooth(0.58, 0.62, day) * (1 - smooth(0.64, 0.72, day)));
  out.gloom = smooth(0.41, 0.475, day) * (1 - smooth(0.575, 0.64, day));
  out.rain = smooth(0.455, 0.49, day) * (1 - smooth(0.57, 0.605, day));
  out.bow = smooth(0.59, 0.635, day) * (1 - smooth(0.71, 0.78, day));
  out.dusk = smooth(0.83, 0.95, day);
  return out;
}
export const stillAir = (): Weather => ({ mist: 0, gloom: 0, rain: 0, bow: 0, dusk: 0 });

/** The time by the clock on the wall: eight in the morning to half past seven, in steps of ten minutes. */
export function clockAt(day: number): string {
  const minutes = Math.floor((8 * 60 + Math.min(1, Math.max(0, day)) * 690) / 10) * 10;
  const left = minutes % 60;
  return `${Math.floor(minutes / 60)}:${left < 10 ? '0' : ''}${left}`;
}

const RAIN_VERTEX = `
attribute float aEnd;
attribute float aSpeed;
uniform float uTime;
varying float vEnd;
void main() {
  vec3 p = position;
  p.y = mod(position.y - uTime * aSpeed, 17.0) - 9.0 + aEnd * 0.55;
  p.x += aEnd * 0.05;
  vEnd = aEnd;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;
const RAIN_FRAGMENT = `
uniform float uAmount;
varying float vEnd;
void main() {
  gl_FragColor = vec4(0.82, 0.89, 0.95, uAmount * mix(0.5, 0.06, vEnd));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const BOW_VERTEX = `
varying vec2 vAt;
void main() { vAt = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const BOW_FRAGMENT = `
uniform float uAmount;
varying vec2 vAt;
vec3 band(float t) {
  vec3 c = vec3(smoothstep(0.42, 0.95, t) + 0.55 * (1.0 - smoothstep(0.0, 0.18, t)), smoothstep(0.16, 0.5, t) * (1.0 - smoothstep(0.62, 0.95, t)), 1.0 - smoothstep(0.18, 0.5, t));
  return c;
}
void main() {
  float r = length(vAt);
  float t = clamp((r - 116.0) / 13.0, 0.0, 1.0);
  float edge = smoothstep(0.0, 0.25, t) * (1.0 - smoothstep(0.75, 1.0, t));
  float foot = smoothstep(26.0, 74.0, vAt.y);
  gl_FragColor = vec4(band(t) * edge * foot * uAmount * 0.34, 1.0);
}`;
const FLY_VERTEX = `
attribute float aPhase;
uniform float uTime;
uniform float uAmount;
uniform float uScale;
varying float vLight;
void main() {
  vec3 p = position;
  p.x += sin(uTime * 0.35 + aPhase * 7.0) * 0.9;
  p.y += sin(uTime * 0.5 + aPhase * 11.0) * 0.35;
  p.z += cos(uTime * 0.3 + aPhase * 5.0) * 0.7;
  vLight = uAmount * pow(0.5 + 0.5 * sin(uTime * 1.1 + aPhase * 40.0), 3.0);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(uScale * 0.13 / max(0.2, -mv.z), 1.5, uScale * 0.03);
  gl_Position = projectionMatrix * mv;
}`;
const FLY_FRAGMENT = `
varying float vLight;
void main() {
  float a = smoothstep(1.0, 0.0, length(gl_PointCoord - 0.5) * 2.0);
  gl_FragColor = vec4(vec3(1.0, 0.86, 0.32) * a * a * vLight * 2.2, 1.0);
}`;

export interface Skies {
  /** light is the colour of the low sky, which mist takes; scale is the view's height in pixels. */
  update(dt: number, now: Weather, light: THREE.Color, scale: number): void;
}

export function buildWeather(kit: Kit, scene: THREE.Scene): Skies {
  const rand = makeRng(404);
  const time = { value: 0 };

  const streaks = kit.quality === 'low' ? 420 : 1500;
  const at = new Float32Array(streaks * 6);
  const end = new Float32Array(streaks * 2);
  const speed = new Float32Array(streaks * 2);
  for (let i = 0; i < streaks; i += 1) {
    const z = -4.65 - Math.pow(rand(), 1.6) * 30;
    const x = (rand() * 2 - 1) * (10 - z * 0.5);
    const y = rand() * 17;
    at.set([x, y, z, x, y, z], i * 6);
    end[i * 2 + 1] = 1;
    speed.fill(9 + rand() * 4, i * 2, i * 2 + 2);
  }
  const rainShape = new THREE.BufferGeometry();
  rainShape.setAttribute('position', new THREE.BufferAttribute(at, 3));
  rainShape.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
  rainShape.setAttribute('aSpeed', new THREE.BufferAttribute(speed, 1));
  const rainAmount = { value: 0 };
  const rain = new THREE.LineSegments(rainShape, new THREE.ShaderMaterial({ uniforms: { uTime: time, uAmount: rainAmount }, vertexShader: RAIN_VERTEX, fragmentShader: RAIN_FRAGMENT, transparent: true, depthWrite: false }));
  rain.frustumCulled = false;
  rain.renderOrder = 5;
  scene.add(rain);

  // Long low veils over the lake and the hollows.
  const VEILS = 14;
  const veilMaterial = new THREE.MeshBasicMaterial({ map: puff(kit), transparent: true, opacity: 0, depthWrite: false, fog: false });
  const veils = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), veilMaterial, VEILS);
  const spots = Array.from({ length: VEILS }, (_, i) => ({ x: (rand() - 0.5) * 120 - 8, z: -34 - (i / VEILS) * 120, w: 46 + rand() * 40, h: 6 + rand() * 6, phase: rand() * 6 }));
  const matrix = new THREE.Matrix4();
  veils.frustumCulled = false;
  veils.renderOrder = 2;
  scene.add(veils);

  const bowAmount = { value: 0 };
  const bow = new THREE.Mesh(new THREE.RingGeometry(115, 130, 120, 1, 0, Math.PI), new THREE.ShaderMaterial({ uniforms: { uAmount: bowAmount }, vertexShader: BOW_VERTEX, fragmentShader: BOW_FRAGMENT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  bow.position.set(-14, -26, -318);
  bow.renderOrder = 1;
  scene.add(bow);

  const flies = kit.quality === 'low' ? 40 : 110;
  const flyAt = new Float32Array(flies * 3);
  const phase = new Float32Array(flies);
  for (let i = 0; i < flies; i += 1) {
    const deck = i % 9 === 0;
    const z = deck ? -4.8 - rand() * 2 : -6.5 - Math.pow(rand(), 1.4) * 26;
    const x = deck ? 2.6 + rand() * 4 : (rand() * 2 - 1) * (5 - z * 0.5);
    flyAt.set([x, deck ? 0.7 + rand() * 1.2 : landHeight(x, z) + 0.5 + rand() * 1.8, z], i * 3);
    phase[i] = rand();
  }
  const flyShape = new THREE.BufferGeometry();
  flyShape.setAttribute('position', new THREE.BufferAttribute(flyAt, 3));
  flyShape.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
  const flyAmount = { value: 0 };
  const flyScale = { value: 720 };
  const fireflies = new THREE.Points(flyShape, new THREE.ShaderMaterial({ uniforms: { uTime: time, uAmount: flyAmount, uScale: flyScale }, vertexShader: FLY_VERTEX, fragmentShader: FLY_FRAGMENT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  fireflies.frustumCulled = false;
  fireflies.renderOrder = 6;
  scene.add(fireflies);

  return {
    update(dt, now, light, scale) {
      time.value += dt;
      rainAmount.value = now.rain;
      rain.visible = now.rain > 0.01;
      veilMaterial.opacity = Math.max(now.mist, now.rain * 0.45) * 0.62;
      veilMaterial.color.copy(light).multiplyScalar(0.96);
      veils.visible = veilMaterial.opacity > 0.01;
      if (veils.visible) {
        spots.forEach((s, i) => {
          matrix.makeScale(s.w, s.h, 1);
          matrix.setPosition(s.x + Math.sin(time.value * 0.05 + s.phase) * 7, landHeight(s.x, s.z) + s.h * 0.3 + (1 - now.mist) * 3, s.z);
          veils.setMatrixAt(i, matrix);
        });
        veils.instanceMatrix.needsUpdate = true;
      }
      bowAmount.value = now.bow;
      bow.visible = now.bow > 0.01;
      flyAmount.value = now.dusk;
      flyScale.value = scale;
      fireflies.visible = now.dusk > 0.01;
    },
  };
}
