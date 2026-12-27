// The colours on the palette, how they mix, and what a mixture is called.
import * as THREE from 'three';

export interface Pigment { name: string; color: THREE.Color }

const pigment = (name: string, hex: number): Pigment => ({ name, color: new THREE.Color(hex) });
export const PIGMENTS: readonly Pigment[] = [
  pigment('White', 0xf6f2e8),
  pigment('Yellow', 0xf2b91d),
  pigment('Crimson', 0xb3213c),
  pigment('Blue', 0x2458b0),
  pigment('Green', 0x4a7a2c),
  pigment('Brown', 0x5a3520),
];

const MOST_PARTS = 5;

/** What is on the brush: up to five dips, the newest pushing out the oldest, and how much paint is left. */
export class BrushPaint {
  parts: number[] = [];
  load = 0;
  readonly color = new THREE.Color(0xd8cdb6);
  name = 'Clean';

  dip(index: number): void {
    this.parts.push(index);
    if (this.parts.length > MOST_PARTS) this.parts.shift();
    this.load = 1;
    mix(this.parts, this.color);
    this.name = nameOf(this.color);
  }

  wash(): void {
    this.parts = [];
    this.load = 0;
    this.color.set(0xd8cdb6);
    this.name = 'Clean';
  }

  get dirty(): boolean { return this.parts.length > 0; }
}

/** Paint mixes by what it soaks up, not by adding light: blue and yellow make green. */
export function mix(parts: readonly number[], out: THREE.Color): THREE.Color {
  let r = 0;
  let g = 0;
  let b = 0;
  for (const p of parts) {
    const c = PIGMENTS[p].color;
    r += Math.log(c.r + 0.012);
    g += Math.log(c.g + 0.012);
    b += Math.log(c.b + 0.012);
  }
  const n = Math.max(1, parts.length);
  return out.setRGB(Math.exp(r / n) - 0.012, Math.exp(g / n) - 0.012, Math.exp(b / n) - 0.012);
}

const NAMES: ReadonlyArray<readonly [string, number]> = [
  ['White', 0xf6f2e8], ['Cream', 0xf3dfa8], ['Yellow', 0xf2b91d], ['Marigold', 0xe08a22], ['Butter', 0xf4d67a],
  ['Rust', 0xb0501f], ['Autumn orange', 0xc9631f], ['Crimson', 0xb3213c], ['Rose', 0xd06f80], ['Blush', 0xe6adb0],
  ['Plum', 0x5f2a55], ['Lavender', 0x9a8cc0], ['Blue', 0x2458b0], ['Sky blue', 0x79a0d2], ['Pale blue', 0xb4cbe6],
  ['Slate', 0x4a5468], ['Storm grey', 0x7d8590], ['Teal', 0x2f6d68], ['Sea green', 0x5b9a80], ['Green', 0x4a7a2c],
  ['Spring green', 0x8fae3c], ['Moss', 0x63692a], ['Pine', 0x2c4d33], ['Sage', 0x9db08a], ['Brown', 0x5a3520],
  ['Umber', 0x3d2a24], ['Tan', 0xb08d68], ['Olive', 0x8a7a2a], ['Clay', 0x8f4a34],
];
const NAMED = NAMES.map(([name, hex]) => ({ name, color: new THREE.Color(hex) }));

export function nameOf(color: THREE.Color): string {
  let best = NAMED[0].name;
  let least = Infinity;
  for (const n of NAMED) {
    const dr = Math.sqrt(color.r) - Math.sqrt(n.color.r);
    const dg = Math.sqrt(color.g) - Math.sqrt(n.color.g);
    const db = Math.sqrt(color.b) - Math.sqrt(n.color.b);
    const d = dr * dr * 1.1 + dg * dg * 1.6 + db * db;
    if (d < least) { least = d; best = n.name; }
  }
  return best;
}

export const lightness = (c: THREE.Color): number => Math.sqrt(c.r * 0.3 + c.g * 0.59 + c.b * 0.11);

/** Warm, bright leaves belong to a round tree; everything else is an evergreen. */
export function isLeafy(c: THREE.Color): boolean {
  return c.r > c.g * 1.12 && c.r > c.b * 1.5 && lightness(c) > 0.3;
}
