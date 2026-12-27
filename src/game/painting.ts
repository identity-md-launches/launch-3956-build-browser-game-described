// The painting itself: strokes on canvas, in layers, so that a mountain painted
// last still stands behind the trees painted first.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { groundAt, horizonAt, lakeEdge, onCanvas } from './land';
import { isLeafy } from './pigments';
import { drawVisitor, type VisitorId } from './sketches';
import { context, finish } from './textures';
import { clamp, clamp01, lerp, makeRng } from './util';

export type Kind = 'tree' | 'cloud' | 'mountain' | 'cabin';

/** One thing painted: where it is on the canvas and in the valley. */
export interface Placed {
  kind: Kind;
  /** Where its foot (its middle, for a cloud) falls on the canvas. */
  u: number; v: number;
  /** Its height in canvas heights. */
  tall: number;
  x: number; y: number; z: number;
  /** Its height in metres. */
  size: number;
  color: THREE.Color;
  seed: number;
}

/** A visitor put into the picture: who, where on the canvas, and how tall in canvas heights. */
export interface Guest { id: VisitorId; u: number; v: number; tall: number }
export function guestOn(ctx: CanvasRenderingContext2D, g: Guest, width: number, height: number): void {
  drawVisitor(ctx, g.id, g.u * width, (1 - g.v) * height, Math.max(height * 0.034, g.tall * height), 'paint');
}

export const PAINT_W = 960;
export const PAINT_H = 640;

const css = (c: THREE.Color, light: number, alpha: number, warm = 0): string => {
  // Light above 1 goes toward white, below 1 toward black, in the eye's own steps.
  const f = (v: number) => {
    const s = Math.pow(clamp01(v), 1 / 2.2);
    return Math.round(255 * clamp01(light > 1 ? lerp(s, 1, light - 1) : s * light));
  };
  return `rgba(${Math.min(255, f(c.r) + warm)},${f(c.g)},${Math.max(0, f(c.b) - warm)},${alpha})`;
};

type Ctx = CanvasRenderingContext2D;

function stroke(ctx: Ctx, x: number, y: number, dx: number, dy: number, width: number, style: string): void {
  ctx.strokeStyle = style;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + dx * 0.5, y + dy * 0.2, x + dx, y + dy);
  ctx.stroke();
}

function evergreen(ctx: Ctx, x: number, y: number, h: number, c: THREE.Color, seed: number): void {
  const rand = makeRng(seed);
  const w = h * 0.24;
  stroke(ctx, x, y, rand() * 2 - 1, -h * 0.9, Math.max(1, h * 0.022), 'rgba(52,36,26,.9)');
  const rows = Math.round(clamp(h / 7, 7, 26));
  for (let pass = 0; pass < 2; pass += 1) {
    for (let r = 0; r < rows; r += 1) {
      const t = r / (rows - 1);
      const half = w * (0.06 + Math.pow(t, 0.9) * 0.94) * (0.8 + rand() * 0.35);
      const yy = y - h * (1 - t * 0.9);
      const n = pass ? 5 : 9;
      for (let k = 0; k < n; k += 1) {
        const side = pass ? -rand() * 0.9 + 0.15 : rand() * 2 - 1;
        const light = pass ? 1.05 + rand() * 0.45 : 0.42 + rand() * 0.4;
        stroke(ctx, x + side * half * 0.35, yy + rand() * 2, side * half * 0.75, h * 0.035 + Math.abs(side) * h * 0.035, Math.max(0.8, h * 0.014), css(c, light, pass ? 0.6 : 0.85));
      }
    }
  }
}

function leafy(ctx: Ctx, x: number, y: number, h: number, c: THREE.Color, seed: number): void {
  const rand = makeRng(seed);
  for (let i = 0; i < 4; i += 1) stroke(ctx, x, y - h * 0.12 * i, (rand() - 0.5) * h * 0.34, -h * 0.42, Math.max(1, h * 0.022), i ? 'rgba(120,104,88,.9)' : 'rgba(205,196,180,.95)');
  stroke(ctx, x, y, (rand() - 0.5) * h * 0.08, -h * 0.75, Math.max(1.2, h * 0.034), 'rgba(196,186,168,.95)');
  const n = Math.round(clamp(h * 1.6, 50, 230));
  for (let i = 0; i < n; i += 1) {
    const late = i / n;
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand());
    const px = x + Math.cos(a) * r * h * 0.27 - late * h * 0.03;
    const py = y - h * 0.64 + Math.sin(a) * r * h * 0.34 - late * h * 0.03;
    ctx.fillStyle = css(c, 0.5 + late * 0.75 + rand() * 0.25, 0.8);
    ctx.beginPath();
    ctx.ellipse(px, py, h * 0.03 + 0.8, h * 0.02 + 0.6, rand() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function ground(ctx: Ctx, x: number, y: number, w: number): void {
  for (let i = 0; i < 6; i += 1) stroke(ctx, x - w * 0.5 + i * w * 0.16, y + (i % 3), w * 0.3, 0, Math.max(1, w * 0.05), 'rgba(38,52,30,.28)');
}

function cloud(ctx: Ctx, x: number, y: number, h: number, c: THREE.Color, seed: number, mist: boolean): void {
  const rand = makeRng(seed);
  const w = h * (mist ? 3.4 : 1.9);
  for (let i = 0; i < 34; i += 1) {
    const t = rand() * 2 - 1;
    const lift = mist ? rand() * 0.4 : rand() * (1 - t * t);
    const r = h * (0.2 + rand() * 0.22) * (mist ? 0.7 : 1);
    const px = x + t * w * 0.5;
    const py = y + h * 0.22 - lift * h * 0.62;
    const light = lerp(0.82, 1.55, clamp01(lift * 1.1 + rand() * 0.2));
    const g = ctx.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, css(c, light, mist ? 0.34 : 0.5));
    g.addColorStop(0.55, css(c, light, mist ? 0.2 : 0.32));
    g.addColorStop(1, css(c, light, 0));
    ctx.fillStyle = g;
    ctx.fillRect(px - r, py - r, r * 2, r * 2);
  }
}

/** The jagged edge of a mountain from foot to foot, -1 to 1 across and 0 to 1 up. The valley's mountains use it too. */
export function ridge(t: number, seed: number): number {
  const a = Math.abs(t);
  const body = Math.pow(1 - a, 1.15);
  const jag = Math.sin(t * 11 + seed) * 0.05 + Math.sin(t * 23 + seed * 1.7) * 0.03 + Math.sin(t * 47 + seed * 0.6) * 0.014;
  const shoulder = Math.exp(-Math.pow((t - Math.sin(seed) * 0.5) / 0.16, 2)) * 0.13;
  return Math.max(0, body + (jag + shoulder) * Math.min(1, (1 - a) * 3) * Math.min(1, a * 5));
}

/** Half the width of a mountain for a height of one. */
export const MOUNTAIN_SPREAD = 1.25;

function mountain(ctx: Ctx, x: number, foot: number, h: number, c: THREE.Color, seed: number): void {
  const rand = makeRng(seed * 1000 + 3);
  const w = h * MOUNTAIN_SPREAD;
  const outline = () => {
    ctx.beginPath();
    ctx.moveTo(x - w, foot);
    for (let i = 0; i <= 60; i += 1) ctx.lineTo(x - w + (i / 60) * w * 2, foot - ridge(i / 30 - 1, seed) * h);
    ctx.closePath();
  };
  ctx.save();
  outline();
  ctx.clip();
  ctx.fillStyle = css(c, 0.95, 1);
  ctx.fillRect(x - w, foot - h * 1.2, w * 2, h * 1.2);
  // Knife strokes: snow on the light side, cool shadow on the other, breaking over the rock.
  for (let i = 0; i < 170; i += 1) {
    const t = rand() * 1.8 - 0.9;
    const top = ridge(t, seed) * h;
    const down = rand() * rand();
    const y = foot - top + down * h * 0.72;
    const lit = t + Math.sin(down * 9 + seed) * 0.12 < 0.02;
    const len = h * (0.05 + rand() * 0.11);
    const dir = lit ? -0.55 : 0.75;
    const snow = rand() > down * 1.5;
    const style = snow ? (lit ? css(c, 1.86, 0.88) : css(c, 1.42, 0.7)) : css(c, lit ? 1.12 : 0.72, 0.6);
    stroke(ctx, x + t * w, y, dir * len, len, Math.max(1, h * 0.022 * (0.5 + rand())), style);
  }
  ctx.restore();
  // The foot melts into mist.
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  const g = ctx.createLinearGradient(0, foot - h * 0.34, 0, foot);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,.72)');
  outline();
  ctx.clip();
  ctx.fillStyle = g;
  ctx.fillRect(x - w, foot - h * 0.34, w * 2, h * 0.36);
  ctx.restore();
}

function cabin(ctx: Ctx, x: number, y: number, h: number, c: THREE.Color, seed: number): void {
  const rand = makeRng(seed);
  const quad = (points: number[], style: string) => {
    ctx.fillStyle = style;
    ctx.beginPath();
    for (let i = 0; i < points.length; i += 2) ctx.lineTo(x + points[i] * h, y - points[i + 1] * h);
    ctx.closePath();
    ctx.fill();
  };
  ground(ctx, x, y + h * 0.04, h * 1.9);
  quad([-0.15, 0, 0.8, 0.03, 0.8, 0.55, -0.15, 0.52], css(c, 0.62, 1));
  quad([-0.7, 0.02, -0.15, 0, -0.15, 0.52, -0.42, 0.95, -0.7, 0.52], css(c, 1.08, 1));
  for (let i = 0; i < 9; i += 1) {
    const yy = y - h * (0.05 + i * 0.055);
    stroke(ctx, x - h * 0.69, yy, h * 0.53, 1, Math.max(0.7, h * 0.012), css(c, 0.5 + rand() * 0.3, 0.6));
    stroke(ctx, x - h * 0.13, yy, h * 0.92, 0, Math.max(0.7, h * 0.012), css(c, 0.32 + rand() * 0.2, 0.6));
  }
  quad([-0.42, 1.02, 0.6, 0.98, 0.88, 0.5, -0.1, 0.46], 'rgb(74,58,52)');
  quad([-0.42, 1.02, -0.36, 0.97, -0.74, 0.46, -0.8, 0.5], 'rgb(92,72,62)');
  for (let i = 0; i < 12; i += 1) stroke(ctx, x + h * (-0.36 + i * 0.08), y - h * 0.98, h * 0.26, h * 0.42, Math.max(0.8, h * 0.02), `rgba(${150 + rand() * 60},${140 + rand() * 50},${135 + rand() * 50},.35)`);
  quad([0.34, 0.9, 0.5, 0.9, 0.5, 1.2, 0.34, 1.2], 'rgb(120,108,102)');
  quad([-0.54, 0.02, -0.34, 0.01, -0.34, 0.36, -0.54, 0.36], 'rgb(52,36,28)');
  quad([0.12, 0.2, 0.34, 0.2, 0.34, 0.4, 0.12, 0.4], 'rgb(252,206,112)');
  quad([0.5, 0.21, 0.68, 0.21, 0.68, 0.4, 0.5, 0.4], 'rgb(244,188,96)');
}

/** Draw one thing on any canvas of the painting's shape. */
export function strokeOn(ctx: Ctx, p: Placed, width: number, height: number): void {
  ctx.lineCap = 'round';
  const x = p.u * width;
  const y = (1 - p.v) * height;
  const h = Math.max(6, p.tall * height);
  if (p.kind === 'tree') {
    ground(ctx, x, y, h * 0.5);
    if (isLeafy(p.color)) leafy(ctx, x, y, h, p.color, p.seed); else evergreen(ctx, x, y, h, p.color, p.seed);
  } else if (p.kind === 'cloud') cloud(ctx, x, y, h, p.color, p.seed, p.v < horizonAt(p.u) + 0.02);
  else if (p.kind === 'mountain') mountain(ctx, x, y, h, p.color, p.seed);
  else cabin(ctx, x, y, h, p.color, p.seed);
}

/** The thin first coat: the bare valley in pale washes, so the painter can see where things will go. */
export function underpaint(ctx: Ctx, width: number, height: number): void {
  const sky = ctx.createLinearGradient(0, 0, 0, height * 0.5);
  sky.addColorStop(0, '#86aed0');
  sky.addColorStop(0.55, '#bcd0da');
  sky.addColorStop(1, '#ecdcc2');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);
  const rand = makeRng(12);
  ctx.lineCap = 'round';
  for (let i = 0; i < 420; i += 1) stroke(ctx, rand() * width, rand() * height * 0.55, (rand() - 0.5) * 90, (rand() - 0.5) * 26, 5 + rand() * 9, `rgba(255,252,242,${0.03 + rand() * 0.07})`);
  const nx = 108;
  const ny = 76;
  const cw = width / nx;
  const ch = height / ny;
  for (let j = Math.floor(ny * 0.3); j < ny; j += 1) {
    for (let i = 0; i < nx; i += 1) {
      const u = (i + 0.5) / nx;
      const v = 1 - (j + 0.5) / ny;
      const spot = groundAt(u, v);
      if (!spot) continue;
      const wet = lakeEdge(spot.x, spot.z);
      const far = clamp01(spot.distance / 300);
      const n = rand();
      if (wet < 1) ctx.fillStyle = `rgba(${150 + n * 34},${182 + n * 26},${198 + n * 22},.9)`;
      else {
        const roll = Math.sin(spot.x * 0.09) * Math.cos(spot.z * 0.06) * 12;
        ctx.fillStyle = `rgba(${lerp(158, 176, far) + n * 24 + roll},${lerp(166, 190, far) + n * 18 + roll},${lerp(112, 182, far) + n * 18},.88)`;
      }
      const s = wet < 1 ? 2.6 : 1.7;
      ctx.beginPath();
      ctx.ellipse((i + rand()) * cw, (j + 0.4 + rand() * 0.3) * ch, cw * s * 0.75, ch * 0.95, (rand() - 0.5) * (wet < 1 ? 0.05 : 0.5), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export class Painting {
  readonly canvas: HTMLCanvasElement;
  readonly texture: THREE.CanvasTexture;
  count = 0;
  private base: HTMLCanvasElement;
  /** Back to front: mountains, clouds, far ground, near ground, and whoever has come to visit. */
  private layers: HTMLCanvasElement[];

  constructor(private kit: Kit) {
    this.canvas = kit.canvas2d(PAINT_W, PAINT_H);
    this.base = kit.canvas2d(PAINT_W, PAINT_H);
    underpaint(context(this.base), PAINT_W, PAINT_H);
    this.layers = [0, 1, 2, 3, 4].map(() => kit.canvas2d(PAINT_W, PAINT_H));
    this.texture = finish(this.canvas, true, false);
    this.compose();
  }

  clear(): void {
    for (const layer of this.layers) context(layer).clearRect(0, 0, PAINT_W, PAINT_H);
    this.count = 0;
    this.compose();
  }

  add(p: Placed): void {
    let layer = 0;
    if (p.kind === 'cloud') layer = p.v < horizonAt(p.u) + 0.02 ? 3 : 1;
    else if (p.kind !== 'mountain') layer = onCanvas(p.x, p.y, p.z).scale > 0.022 ? 3 : 2;
    strokeOn(context(this.layers[layer]), p, PAINT_W, PAINT_H);
    this.count += 1;
    this.compose();
  }

  addGuest(g: Guest): void {
    guestOn(context(this.layers[4]), g, PAINT_W, PAINT_H);
    this.compose();
  }

  /** A small copy that will not change, for a frame on the wall. */
  copyTo(target: HTMLCanvasElement): void {
    context(target).drawImage(this.canvas, 0, 0, target.width, target.height);
  }

  private compose(): void {
    const ctx = context(this.canvas);
    ctx.drawImage(this.base, 0, 0);
    for (const layer of this.layers) ctx.drawImage(layer, 0, 0);
    this.texture.needsUpdate = true;
  }
}
