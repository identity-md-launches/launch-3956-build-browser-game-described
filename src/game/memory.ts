// Earlier paintings, hung on the back wall. The last one is kept between
// visits as a few short strings, and painted again from them.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { PAINT_H, PAINT_W, guestOn, strokeOn, underpaint, type Guest, type Kind, type Painting, type Placed } from './painting';
import type { Scenery } from './scenery';
import { VISITOR_IDS } from './sketches';
import type { Studio } from './studio';
import { context, finish } from './textures';
import { clamp } from './util';

const LETTERS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-+';
const KINDS: readonly Kind[] = ['tree', 'cloud', 'mountain', 'cabin'];
/** Letters for one dab: what, two for its colour, across, up. */
const EACH = 5;
const PER_KEY = 24;
const KEYS: readonly string[] = ['last0', 'last1', 'last2', 'last3'];

export interface Dab { kind: Kind; u: number; v: number; color: THREE.Color; seed: number }

const digit = (v: number): string => LETTERS[clamp(Math.round(v * 63), 0, 63)];
const shadeIn = (v: number): number => clamp(Math.round(Math.sqrt(clamp(v, 0, 1)) * 15), 0, 15);
const shadeOut = (v: number): number => Math.pow((v % 16) / 15, 2);

export function saveDabs(kit: Kit, dabs: readonly Dab[]): void {
  const kept = dabs.slice(-PER_KEY * KEYS.length);
  KEYS.forEach((key, k) => {
    let text = '';
    for (const d of kept.slice(k * PER_KEY, (k + 1) * PER_KEY)) {
      const bits = shadeIn(d.color.r) * 256 + shadeIn(d.color.g) * 16 + shadeIn(d.color.b);
      text += LETTERS[KINDS.indexOf(d.kind)] + LETTERS[Math.floor(bits / 64)] + LETTERS[bits % 64] + digit(d.u) + digit(d.v);
    }
    kit.store.set(key, text);
  });
}

export function loadDabs(kit: Kit): Dab[] {
  const dabs: Dab[] = [];
  for (const key of KEYS) {
    const text = kit.store.get(key);
    if (typeof text !== 'string') continue;
    for (let i = 0; i + EACH <= text.length; i += EACH) {
      const n = [0, 1, 2, 3, 4].map((k) => LETTERS.indexOf(text.charAt(i + k)));
      if (n.some((v) => v < 0) || n[0] >= KINDS.length) continue;
      const bits = n[1] * 64 + n[2];
      const color = new THREE.Color(shadeOut(Math.floor(bits / 256)), shadeOut(Math.floor(bits / 16)), shadeOut(bits));
      dabs.push({ kind: KINDS[n[0]], u: n[3] / 63, v: n[4] / 63, color, seed: 1 + dabs.length * 13 });
    }
  }
  return dabs;
}

const GUEST_KEY = 'guests';
export function saveGuests(kit: Kit, guests: readonly Guest[]): void {
  kit.store.set(GUEST_KEY, guests.map((g) => LETTERS[VISITOR_IDS.indexOf(g.id)] + digit(g.u) + digit(g.v) + digit(g.tall * 4)).join(''));
}
export function loadGuests(kit: Kit): Guest[] {
  const text = kit.store.get(GUEST_KEY);
  const guests: Guest[] = [];
  if (typeof text !== 'string') return guests;
  for (let i = 0; i + 4 <= text.length; i += 4) {
    const n = [0, 1, 2, 3].map((k) => LETTERS.indexOf(text.charAt(i + k)));
    if (n.some((v) => v < 0) || n[0] >= VISITOR_IDS.length) continue;
    guests.push({ id: VISITOR_IDS[n[0]], u: n[1] / 63, v: n[2] / 63, tall: n[3] / 252 });
  }
  return guests;
}

export class Gallery {
  private slots: Array<{ canvas: HTMLCanvasElement; texture: THREE.CanvasTexture }> = [];
  private next = 0;
  constructor(private kit: Kit, private studio: Studio) {}

  /** Fill a canvas and hang it in the next of three places. */
  private hang(fill: (canvas: HTMLCanvasElement) => void): void {
    const at = this.next % 3;
    this.next += 1;
    if (this.slots.length <= at) {
      const canvas = this.kit.canvas2d(PAINT_W / 2, PAINT_H / 2);
      const texture = finish(canvas, true, false);
      this.slots.push({ canvas, texture });
      this.studio.hangEarlier(at, texture);
    }
    fill(this.slots[at].canvas);
    this.slots[at].texture.needsUpdate = true;
  }

  keep(painting: Painting): void { this.hang((canvas) => painting.copyTo(canvas)); }

  repaint(dabs: readonly Dab[], guests: readonly Guest[], scenery: Scenery): void {
    if (!dabs.length) return;
    this.hang((canvas) => {
      const ctx = context(canvas);
      underpaint(ctx, canvas.width, canvas.height);
      const placed: Placed[] = dabs.map((d) => scenery.locate(d.kind, d.u, d.v, d.color, d.seed));
      const depth = (p: Placed) => (p.kind === 'mountain' ? 1000 : p.kind === 'cloud' && p.z < -280 ? 900 : -p.z);
      for (const p of placed.sort((a, b) => depth(b) - depth(a))) strokeOn(ctx, p, canvas.width, canvas.height);
      for (const g of guests) guestOn(ctx, g, canvas.width, canvas.height);
    });
  }
}
