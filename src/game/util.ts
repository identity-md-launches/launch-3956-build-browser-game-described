// Small sums used everywhere: easing, repeatable randomness and noise.

export const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));
export const clamp01 = (v: number): number => clamp(v, 0, 1);
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const smooth = (lo: number, hi: number, v: number): number => {
  const t = clamp01((v - lo) / (hi - lo));
  return t * t * (3 - 2 * t);
};
/** Frame-rate independent easing toward a target. */
export const ease = (from: number, to: number, rate: number, dt: number): number => from + (to - from) * (1 - Math.exp(-rate * dt));
/** Grows past full size a little and settles, for things that spring up. */
export const backOut = (t: number): number => {
  const p = clamp01(t) - 1;
  return 1 + 2.4 * p * p * p + 1.4 * p * p;
};

/** Repeatable random numbers, so the cabin is the same every visit. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tiling fractal noise: size x size values from 0 to 1. The two periods may differ, for grain that runs one way. */
export function noiseField(size: number, periodX: number, periodY: number, octaves: number, seed: number): Float32Array {
  const out = new Float32Array(size * size);
  const rand = makeRng(seed);
  let amp = 0.5;
  let total = 0;
  let px = periodX;
  let py = periodY;
  for (let o = 0; o < octaves && px <= size && py <= size; o += 1) {
    const lattice = new Float32Array(px * py);
    for (let i = 0; i < lattice.length; i += 1) lattice[i] = rand();
    for (let y = 0; y < size; y += 1) {
      const fy = (y / size) * py;
      const y0 = Math.floor(fy);
      const y1 = (y0 + 1) % py;
      const ty = smooth(0, 1, fy - y0);
      for (let x = 0; x < size; x += 1) {
        const fx = (x / size) * px;
        const x0 = Math.floor(fx);
        const x1 = (x0 + 1) % px;
        const tx = smooth(0, 1, fx - x0);
        const top = lerp(lattice[y0 * px + x0], lattice[y0 * px + x1], tx);
        const low = lerp(lattice[y1 * px + x0], lattice[y1 * px + x1], tx);
        out[y * size + x] += amp * lerp(top, low, ty);
      }
    }
    total += amp;
    amp *= 0.5;
    px *= 2;
    py *= 2;
  }
  for (let i = 0; i < out.length; i += 1) out[i] /= total;
  return out;
}

export const pick = <T>(list: readonly T[], roll: number): T => list[Math.min(list.length - 1, Math.floor(roll * list.length))];
