// The lie of the land outside the window, and the painter's eye: the fixed
// view that ties a point on the canvas to a place in the valley.
//
// The canvas is a window on the valley seen from EYE. A dab at (u, v) goes down
// a ray from the eye; where the ray meets the ground is where the thing grows.
import { clamp, smooth } from './util';

/** Where the painter's eye is, just behind the big window. The valley lies toward -z. */
export const EYE = { x: -0.35, y: 1.85, z: -3.2 };
export const CANVAS_ASPECT = 1.5;
const TAN = Math.tan((34 * Math.PI) / 360);
const PITCH = (-2.2 * Math.PI) / 180;
const COS = Math.cos(PITCH);
const SIN = Math.sin(PITCH);

export const LAKE = { x: -13, z: -92, rx: 36, rz: 21, y: -14.2 };

/** 0 at the middle of the lake, 1 at its shore. */
export function lakeEdge(x: number, z: number): number {
  const a = Math.atan2(z - LAKE.z, x - LAKE.x);
  const wobble = 1 + Math.sin(a * 3 + 0.7) * 0.1 + Math.sin(a * 5 - 1.1) * 0.06;
  return Math.hypot((x - LAKE.x) / LAKE.rx, (z - LAKE.z) / LAKE.rz) / wobble;
}

/** Height of the ground. The cabin floor is 0. */
export function landHeight(x: number, z: number): number {
  const far = -z;
  let h = -0.55 - 13 * smooth(5, 66, far);
  const roll = Math.sin(x * 0.045 + 1.2) * Math.cos(z * 0.038) * 1.3 + Math.sin(x * 0.11 + z * 0.07) * 0.45;
  h += roll * smooth(7, 40, far);
  const middle = Math.sin(z * 0.012) * 18;
  h += smooth(46, 190, Math.abs(x - middle)) * (24 + Math.sin(z * 0.021 + x * 0.013) * 7) * smooth(10, 90, far);
  h += smooth(130, 330, far) * (14 + Math.sin(x * 0.024 + 0.8) * 4.2 + Math.sin(x * 0.061) * 1.8);
  const e = lakeEdge(x, z);
  if (e < 1.5) {
    const basin = 1 - smooth(0.8, 1.45, e);
    h = h * (1 - basin) + (LAKE.y - 1.8 + e * 1.5) * basin;
  }
  return h;
}

export interface Ray { x: number; y: number; z: number }

/** The direction the eye looks in for a point on the canvas. u runs left to right, v bottom to top, both 0 to 1. */
export function canvasRay(u: number, v: number): Ray {
  const sx = (u * 2 - 1) * TAN * CANVAS_ASPECT;
  const sy = (v * 2 - 1) * TAN;
  const y = sy * COS + SIN;
  const z = -COS + sy * SIN;
  const l = Math.hypot(sx, y, z);
  return { x: sx / l, y: y / l, z: z / l };
}

/** Where a place in the valley falls on the canvas. scale is canvas heights per metre there. */
export function onCanvas(x: number, y: number, z: number): { u: number; v: number; scale: number } {
  const dx = x - EYE.x;
  const dy = y - EYE.y;
  const dz = z - EYE.z;
  const depth = Math.max(0.1, -dz * COS + dy * SIN);
  const up = dy * COS + dz * SIN;
  return { u: (dx / (depth * TAN * CANVAS_ASPECT) + 1) / 2, v: (up / (depth * TAN) + 1) / 2, scale: 1 / (2 * depth * TAN) };
}

export interface Spot { x: number; y: number; z: number; distance: number }

const REACH = 335;

/** Where the ray through (u, v) meets the ground, or null where it runs into the sky. */
export function groundAt(u: number, v: number): Spot | null {
  const ray = canvasRay(u, v);
  let before = 4;
  for (let t = 5; t < REACH; t += 1.2 + t * 0.045) {
    if (EYE.y + ray.y * t < landHeight(EYE.x + ray.x * t, EYE.z + ray.z * t)) {
      let lo = before;
      let hi = t;
      for (let i = 0; i < 9; i += 1) {
        const mid = (lo + hi) / 2;
        if (EYE.y + ray.y * mid < landHeight(EYE.x + ray.x * mid, EYE.z + ray.z * mid)) hi = mid; else lo = mid;
      }
      const x = EYE.x + ray.x * hi;
      const z = EYE.z + ray.z * hi;
      return { x, y: landHeight(x, z), z, distance: hi };
    }
    before = t;
  }
  return null;
}

const horizons = new Map<number, number>();
/** How high on the canvas the land reaches at u. */
export function horizonAt(u: number): number {
  const key = Math.round(clamp(u, 0, 1) * 200);
  const known = horizons.get(key);
  if (known !== undefined) return known;
  let lo = 0.2;
  let hi = 0.95;
  for (let i = 0; i < 12; i += 1) {
    const mid = (lo + hi) / 2;
    if (groundAt(key / 200, mid)) lo = mid; else hi = mid;
  }
  horizons.set(key, lo);
  return lo;
}

/** The nearest dry ground to stand something on for a point on the canvas. Any point has one: there are no mistakes. */
export function standAt(u: number, v: number, nearest: number): Spot {
  const spot = groundAt(u, Math.min(v, horizonAt(u) - 0.004)) ?? { x: EYE.x, y: 0, z: -200, distance: 200 };
  let { x, z } = spot;
  if (spot.distance < nearest) {
    const k = nearest / Math.max(1, spot.distance);
    x = EYE.x + (x - EYE.x) * k;
    z = EYE.z + (z - EYE.z) * k;
  }
  // Out of the water, by the shortest way.
  for (let i = 0; i < 40 && lakeEdge(x, z) < 1.12; i += 1) {
    const dx = (x - LAKE.x) / LAKE.rx;
    const dz = (z - LAKE.z) / LAKE.rz;
    const l = Math.hypot(dx, dz) || 1;
    x += (dx / l) * 1.6;
    z += ((dz || -0.2) / l) * 1.1;
  }
  return { x, y: landHeight(x, z), z, distance: Math.hypot(x - EYE.x, z - EYE.z) };
}
