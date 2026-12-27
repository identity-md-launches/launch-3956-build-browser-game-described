// Every surface in the game is painted here, in code, when the game starts.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp01, lerp, makeRng, noiseField, smooth } from './util';

/** A colour map with the relief that belongs to it. */
export interface Surface { map: THREE.CanvasTexture; bump: THREE.CanvasTexture }

export const context = (canvas: HTMLCanvasElement): CanvasRenderingContext2D => canvas.getContext('2d') as CanvasRenderingContext2D;

export function finish(canvas: HTMLCanvasElement, colour: boolean, repeat = true): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (repeat) { texture.wrapS = THREE.RepeatWrapping; texture.wrapT = THREE.RepeatWrapping; }
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Fill a colour and a height canvas a pixel at a time. paint writes r, g, b, height (0 to 1) into its last argument. */
function surface(kit: Kit, size: number, paint: (i: number, x: number, y: number, out: Float32Array) => void): Surface {
  const colour = kit.canvas2d(size, size);
  const height = kit.canvas2d(size, size);
  const a = context(colour).createImageData(size, size);
  const b = context(height).createImageData(size, size);
  const out = new Float32Array(4);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = y * size + x;
      paint(i, x, y, out);
      for (let c = 0; c < 3; c += 1) {
        a.data[i * 4 + c] = clamp01(out[c]) * 255;
        b.data[i * 4 + c] = clamp01(out[3]) * 255;
      }
      a.data[i * 4 + 3] = 255;
      b.data[i * 4 + 3] = 255;
    }
  }
  context(colour).putImageData(a, 0, 0);
  context(height).putImageData(b, 0, 0);
  return { map: finish(colour, true), bump: finish(height, false) };
}

/** Wood with its grain running up the texture, in as many boards as asked (0: one round log). */
export function wood(kit: Kit, seed: number, boards: number, dark: number, knotted = 3): Surface {
  const size = 512;
  const grain = noiseField(size, 48, 3, 4, seed);
  const broad = noiseField(size, 6, 2, 3, seed + 3);
  const rand = makeRng(seed + 9);
  const tone = Array.from({ length: Math.max(1, boards) }, () => 0.82 + rand() * 0.36);
  const knots = Array.from({ length: knotted }, () => ({ x: rand() * size, y: rand() * size, r: 4 + rand() * 9 }));
  return surface(kit, size, (i, x, y, out) => {
    const across = (x / size) * Math.max(1, boards);
    const board = Math.floor(across);
    const seam = boards ? smooth(0, 0.035, Math.min(across - board, 1 - across + board)) : 1;
    let ring = 0;
    for (const k of knots) {
      const d = Math.hypot(x - k.x, (y - k.y) * 0.6) / k.r;
      if (d < 2.4) ring = Math.max(ring, (1 - smooth(0.5, 2.4, d)) * (0.75 + 0.25 * Math.sin(d * 9)));
    }
    const line = Math.pow(grain[i], 1.4);
    const shade = (0.6 + line * 0.46 + (broad[i] - 0.5) * 0.36) * tone[board] * (1 - ring * 0.4) * lerp(0.25, 1, seam) * dark;
    out[0] = 0.94 * shade;
    out[1] = 0.77 * shade;
    out[2] = 0.55 * shade;
    out[3] = (0.35 + line * 0.5 - ring * 0.2) * lerp(0.62, 1, seam);
  });
}

export function stone(kit: Kit): Surface {
  const size = 512;
  const rand = makeRng(77);
  const cells = 6;
  const points = Array.from({ length: cells * cells }, (_, i) => ({ x: ((i % cells) + 0.15 + rand() * 0.7) / cells, y: (Math.floor(i / cells) + 0.15 + rand() * 0.7) / cells, t: 0.7 + rand() * 0.5, w: rand() }));
  const rough = noiseField(size, 12, 12, 5, 78);
  return surface(kit, size, (i, x, y, out) => {
    const px = x / size + (rough[i] - 0.5) * 0.05;
    const py = y / size + (rough[i] - 0.5) * 0.05;
    let d1 = 9;
    let d2 = 9;
    let near = points[0];
    for (const p of points) {
      let dx = Math.abs(px - p.x);
      let dy = Math.abs(py - p.y);
      dx = Math.min(dx, 1 - dx);
      dy = Math.min(dy, 1 - dy) * 1.35;
      const d = dx * dx + dy * dy;
      if (d < d1) { d2 = d1; d1 = d; near = p; } else if (d < d2) d2 = d;
    }
    const gap = smooth(0.006, 0.04, Math.sqrt(d2) - Math.sqrt(d1));
    const shade = near.t * (0.55 + rough[i] * 0.6) * lerp(0.32, 1, gap);
    out[0] = lerp(0.52, 0.62, near.w) * shade;
    out[1] = lerp(0.5, 0.53, near.w) * shade;
    out[2] = lerp(0.5, 0.44, near.w) * shade;
    out[3] = gap * (0.6 + rough[i] * 0.4);
  });
}

/** Plain speckled ground: one tint, two scales of noise. Grass, bark, rock, skin and leaves all start here. */
export function speckle(kit: Kit, seed: number, period: number, size: number, low: readonly [number, number, number], high: readonly [number, number, number], contrast = 1): Surface {
  const fine = noiseField(size, period, period, 4, seed);
  const broad = noiseField(size, 4, 4, 3, seed + 1);
  return surface(kit, size, (i, _x, _y, out) => {
    const t = clamp01(0.5 + (fine[i] - 0.5) * 1.8 * contrast + (broad[i] - 0.5) * 0.7);
    out[0] = lerp(low[0], high[0], t);
    out[1] = lerp(low[1], high[1], t);
    out[2] = lerp(low[2], high[2], t);
    out[3] = fine[i];
  });
}

/** Woven cloth: canvas, shirt, curtain. threads across the texture. */
export function cloth(kit: Kit, threads: number, depth: number): Surface {
  const size = 256;
  const noise = noiseField(size, 32, 32, 3, 401);
  return surface(kit, size, (i, x, y, out) => {
    const u = (x / size) * threads;
    const v = (y / size) * threads;
    const over = (Math.floor(u) + Math.floor(v)) % 2 === 0;
    const h = (over ? Math.sin((u % 1) * Math.PI) : Math.sin((v % 1) * Math.PI)) * 0.8 + noise[i] * 0.2;
    const shade = 1 - depth + depth * h + (noise[i] - 0.5) * 0.12;
    out[0] = shade;
    out[1] = shade;
    out[2] = shade;
    out[3] = h;
  });
}

/** Brushed flannel in a wide check. */
export function flannel(kit: Kit): Surface {
  const size = 256;
  const noise = noiseField(size, 48, 48, 3, 431);
  const band = (t: number): number => smooth(0.08, 0.12, t) * (1 - smooth(0.46, 0.5, t));
  const line = (t: number): number => 1 - smooth(0.012, 0.022, Math.abs(t - 0.75));
  return surface(kit, size, (i, x, y, out) => {
    const u = (x / size) * 2 % 1;
    const v = (y / size) * 2 % 1;
    const dark = (band(u) + band(v)) * 0.5;
    const pale = Math.min(1, line(u) + line(v)) * 0.55;
    const twill = Math.sin((x + y) * 0.78) * 0.5 + 0.5;
    const shade = 0.82 + (noise[i] - 0.5) * 0.4 + twill * 0.08;
    out[0] = lerp(lerp(0.7, 0.16, dark), 0.9, pale) * shade;
    out[1] = lerp(lerp(0.17, 0.09, dark), 0.8, pale) * shade;
    out[2] = lerp(lerp(0.12, 0.1, dark), 0.6, pale) * shade;
    out[3] = twill * 0.5 + noise[i] * 0.5;
  });
}

/** A round braided rug. */
export function rug(kit: Kit): Surface {
  const size = 512;
  const bands: ReadonlyArray<readonly [number, number, number]> = [[0.62, 0.24, 0.18], [0.86, 0.72, 0.5], [0.24, 0.36, 0.42], [0.8, 0.62, 0.4], [0.5, 0.2, 0.16], [0.36, 0.42, 0.3], [0.88, 0.76, 0.56]];
  const noise = noiseField(size, 40, 40, 3, 211);
  return surface(kit, size, (i, x, y, out) => {
    const dx = x / size - 0.5;
    const dy = y / size - 0.5;
    const r = Math.hypot(dx, dy) * 2 * 14;
    const ring = Math.floor(r);
    const braid = Math.sin(Math.atan2(dy, dx) * (ring + 1) * 7 + ring) * 0.5 + 0.5;
    const edge = Math.sin((r % 1) * Math.PI);
    const c = bands[ring % bands.length];
    const shade = (0.55 + braid * 0.25 + noise[i] * 0.3) * (0.55 + edge * 0.45);
    out[0] = c[0] * shade;
    out[1] = c[1] * shade;
    out[2] = c[2] * shade;
    out[3] = edge * (0.5 + braid * 0.5);
  });
}

/** A soft round puff with painterly edges, white on clear: clouds, smoke and mist. */
export function puff(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const image = ctx.createImageData(size, size);
  const noise = noiseField(size, 5, 5, 4, 55);
  for (let i = 0; i < size * size; i += 1) {
    const dx = (i % size) / size - 0.5;
    const dy = Math.floor(i / size) / size - 0.5;
    const d = Math.hypot(dx, dy) * 2 + (noise[i] - 0.5) * 0.7;
    image.data[i * 4] = 255;
    image.data[i * 4 + 1] = 255;
    image.data[i * 4 + 2] = 255;
    image.data[i * 4 + 3] = 255 * (1 - smooth(0.3, 0.86, d)) * (1 - smooth(0.85, 1, Math.hypot(dx, dy) * 2));
  }
  ctx.putImageData(image, 0, 0);
  return finish(canvas, true, false);
}

export function glow(kit: Kit, power: number): THREE.CanvasTexture {
  const canvas = kit.canvas2d(64, 64);
  const ctx = context(canvas);
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (let i = 0; i <= 8; i += 1) g.addColorStop(i / 8, `rgba(255,255,255,${Math.pow(1 - i / 8, power).toFixed(3)})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return finish(canvas, true, false);
}

/** A tongue of fire, standing on its base. */
export function flame(kit: Kit): THREE.CanvasTexture {
  const w = 64;
  const h = 128;
  const canvas = kit.canvas2d(w, h);
  const ctx = context(canvas);
  const image = ctx.createImageData(w, h);
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const up = 1 - y / h;
      const width = 0.42 * Math.pow(1 - up, 0.65) * smooth(-0.02, 0.16, up) + 0.01;
      const d = Math.abs(x / w - 0.5 + Math.sin(up * 7) * 0.05 * up) / width;
      const a = 1 - smooth(0.2, 1, d);
      const hot = a * (1 - up * 0.75);
      const i = (y * w + x) * 4;
      image.data[i] = 255;
      image.data[i + 1] = 110 + 140 * hot;
      image.data[i + 2] = 20 + 150 * hot * hot;
      image.data[i + 3] = 255 * a * (1 - up * 0.4);
    }
  }
  ctx.putImageData(image, 0, 0);
  return finish(canvas, true, false);
}
