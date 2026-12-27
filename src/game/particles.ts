// One pool of soft glowing points: sparks where something grows, embers in the
// hearth, and dust in the window light. One draw call.
import * as THREE from 'three';

const VERTEX = `
attribute float aSize;
attribute vec3 aColor;
uniform float uScale;
varying vec3 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor;
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.05);
  gl_Position = projectionMatrix * mv;
}`;
const FRAGMENT = `
varying vec3 vColor;
void main() {
  float a = smoothstep(1.0, 0.0, length(gl_PointCoord - 0.5) * 2.0);
  gl_FragColor = vec4(vColor * a * a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

interface Mote { x: number; y: number; z: number; vx: number; vy: number; vz: number; age: number; life: number; size: number; r: number; g: number; b: number; lift: number }

export class Particles {
  readonly points: THREE.Points;
  private motes: Mote[] = [];
  private position: THREE.BufferAttribute;
  private color: THREE.BufferAttribute;
  private size: THREE.BufferAttribute;
  private geometry = new THREE.BufferGeometry();
  private uniforms = { uScale: { value: 600 } };

  constructor(private capacity: number) {
    this.position = new THREE.BufferAttribute(new Float32Array(capacity * 3), 3);
    this.color = new THREE.BufferAttribute(new Float32Array(capacity * 3), 3);
    this.size = new THREE.BufferAttribute(new Float32Array(capacity), 1);
    this.geometry.setAttribute('position', this.position);
    this.geometry.setAttribute('aColor', this.color);
    this.geometry.setAttribute('aSize', this.size);
    this.points = new THREE.Points(this.geometry, new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    this.points.frustumCulled = false;
    this.points.renderOrder = 6;
  }

  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, color: THREE.Color, bright: number, lift = 0): void {
    if (this.motes.length >= this.capacity) return;
    this.motes.push({ x, y, z, vx, vy, vz, age: 0, life, size, r: color.r * bright, g: color.g * bright, b: color.b * bright, lift });
  }

  burst(x: number, y: number, z: number, amount: number, spread: number, size: number, life: number, color: THREE.Color, bright: number): void {
    for (let i = 0; i < amount; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * spread;
      this.emit(x + Math.cos(a) * r * 0.4, y + Math.random() * spread * 0.8, z + Math.sin(a) * r * 0.4, Math.cos(a) * r * 0.5, spread * (0.2 + Math.random() * 0.5), Math.sin(a) * r * 0.5, life * (0.5 + Math.random() * 0.5), size * (0.5 + Math.random()), color, bright);
    }
  }

  update(dt: number, viewHeight: number, fov: number): void {
    this.uniforms.uScale.value = viewHeight / (2 * Math.tan((fov * Math.PI) / 360));
    let n = 0;
    for (const m of this.motes) {
      m.age += dt;
      if (m.age >= m.life) continue;
      m.vy += m.lift * dt;
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.z += m.vz * dt;
      const t = m.age / m.life;
      const fade = Math.min(1, t * 6) * Math.min(1, (1 - t) * 2.5);
      this.position.setXYZ(n, m.x, m.y, m.z);
      this.color.setXYZ(n, m.r * fade, m.g * fade, m.b * fade);
      this.size.setX(n, m.size);
      this.motes[n] = m;
      n += 1;
    }
    this.motes.length = n;
    this.geometry.setDrawRange(0, n);
    this.position.needsUpdate = true;
    this.color.needsUpdate = true;
    this.size.needsUpdate = true;
  }
}
