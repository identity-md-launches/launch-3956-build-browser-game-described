// What the game draws over the view: the prompt under the crosshair, the brush
// card, and the day's small aims. All are placed from the kit's own report of where its pieces are.
import type { HudLayout } from '../platform/kit/types';
import { context } from './textures';

export interface AimRow { text: string; short: string; have: number; need: number; /** 1 as it moves on, falling to 0. */ glow: number }
export interface OverlayState {
  /** The button to press and what it does. key is empty when there is nothing to press. */
  prompt: { key: string; text: string } | null;
  brush: string;
  colour: string;
  swatch: string;
  /** The key that swaps brushes, or empty on touch, where the kit's own button does it. */
  swap: string;
  aims: readonly AimRow[];
  /** 1 when a new colour has just been mixed, falling to 0. */
  flash: number;
  /** 0 to 1: how long the eye has rested on a visitor. */
  gaze: number;
  /** 0 to 1: a hold in progress. */
  hold: number;
  /** 0 to 1: how much of the overlay shows (it steps aside at the end of the day). */
  show: number;
}

const FONT = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
const INK = '#fbf3e2';
const PANEL = 'rgba(38, 25, 15, 0.86)';
const EDGE = 'rgba(251, 243, 226, 0.22)';
const ACCENT = '#f4b860';
const ON_ACCENT = '#26190f';

function pill(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string, line?: string): void {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (line) { ctx.strokeStyle = line; ctx.lineWidth = 1; ctx.stroke(); }
}

/** A round mark: open while there is some way to go, ticked when an aim is met. */
function mark(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, met: boolean): void {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (!met) { ctx.strokeStyle = 'rgba(251, 243, 226, 0.7)'; ctx.lineWidth = 1.5; ctx.stroke(); return; }
  ctx.fillStyle = ACCENT;
  ctx.fill();
  ctx.strokeStyle = ON_ACCENT;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - r * 0.45, y + r * 0.02);
  ctx.lineTo(x - r * 0.1, y + r * 0.38);
  ctx.lineTo(x + r * 0.5, y - r * 0.36);
  ctx.stroke();
}

/** The aims: a short list in a wide view, and a run of small tags on a phone, where a list would cover the valley. */
function drawAims(ctx: CanvasRenderingContext2D, layout: HudLayout, aims: readonly AimRow[], margin: number, size: number): void {
  const free = layout.free;
  const count = (a: AimRow): string => `${Math.min(a.have, a.need)}/${a.need}`;
  const x0 = free.left + margin;
  const y0 = free.top + 12;
  if (layout.shape === 'wide') {
    const row = 25;
    ctx.font = `500 ${size}px ${FONT}`;
    const heading = 'Today, if you like';
    const textW = Math.max(ctx.measureText(heading).width, ...aims.map((a) => ctx.measureText(a.text).width));
    const w = textW + 98;
    const h = row * (aims.length + 1) + 14;
    if (h > (free.bottom - free.top) * 0.62) return;
    pill(ctx, x0, y0, w, h, 12, PANEL, EDGE);
    ctx.fillStyle = 'rgba(251, 243, 226, 0.82)';
    ctx.fillText(heading, x0 + 14, y0 + 8 + row / 2);
    aims.forEach((a, i) => {
      const y = y0 + 8 + row * (i + 1);
      if (a.glow > 0.01) pill(ctx, x0 + 5, y + 1, w - 10, row - 2, 8, `rgba(244, 184, 96, ${(a.glow * 0.3).toFixed(3)})`);
      mark(ctx, x0 + 22, y + row / 2, 7, a.have >= a.need);
      ctx.fillStyle = INK;
      ctx.font = `500 ${size}px ${FONT}`;
      ctx.fillText(a.text, x0 + 38, y + row / 2 + 1);
      ctx.font = `700 ${size}px ${FONT}`;
      ctx.textAlign = 'right';
      ctx.fillText(count(a), x0 + w - 14, y + row / 2 + 1);
      ctx.textAlign = 'left';
    });
    return;
  }
  const h = 26;
  let x = x0;
  let y = y0 - 4;
  ctx.font = `700 ${size}px ${FONT}`;
  for (const a of aims) {
    const text = `${a.short} ${count(a)}`;
    const w = ctx.measureText(text).width + 36;
    if (x + w > free.right - 8 && x > x0) { x = x0; y += h + 6; }
    if (y + h > free.top + (free.bottom - free.top) * 0.42) return;
    pill(ctx, x, y, w, h, h / 2, PANEL, a.have >= a.need ? ACCENT : EDGE);
    if (a.glow > 0.01) pill(ctx, x, y, w, h, h / 2, `rgba(244, 184, 96, ${(a.glow * 0.3).toFixed(3)})`);
    mark(ctx, x + 14, y + h / 2, 6, a.have >= a.need);
    ctx.fillStyle = INK;
    ctx.fillText(text, x + 25, y + h / 2 + 1);
    x += w + 6;
  }
}

/** Whether anything of ours is on the canvas, so that menus do not clear an empty one every frame. */
let drawn = false;

export function clearOverlay(canvas: HTMLCanvasElement): void {
  if (!drawn) return;
  drawn = false;
  context(canvas).clearRect(0, 0, canvas.width, canvas.height);
}

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, s: OverlayState): void {
  if (s.show <= 0.01) { clearOverlay(canvas); return; }
  const ctx = context(canvas);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawn = true;
  const free = layout.free;
  const wide = layout.shape === 'wide';
  const margin = layout.shape === 'upright' ? 12 : wide ? 20 : 14;
  const size = wide ? 15 : 13;
  ctx.save();
  ctx.globalAlpha = s.show;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  drawAims(ctx, layout, s.aims, margin, size);

  // The brush card: what is in the hand and what is on it. Bottom left of the room that is free.
  const cardH = wide ? 48 : 42;
  ctx.font = `700 ${size}px ${FONT}`;
  const nameW = ctx.measureText(s.brush).width;
  ctx.font = `500 ${size}px ${FONT}`;
  const textW = Math.max(nameW, ctx.measureText(s.colour).width);
  ctx.font = `700 ${size}px ${FONT}`;
  const swapW = s.swap ? Math.max(24, ctx.measureText(s.swap).width + 14) : 0;
  const cardW = cardH + 14 + textW + (swapW ? swapW + 8 : 0);
  const cx = free.left + margin;
  const cy = free.bottom - cardH - 10;
  const cardFits = cy > free.top + 4 && cx + cardW < free.right - 8;
  if (cardFits) {
    pill(ctx, cx, cy, cardW, cardH, 12, PANEL, EDGE);
    if (s.flash > 0.01) {
      ctx.beginPath();
      ctx.roundRect(cx - 2, cy - 2, cardW + 4, cardH + 4, 14);
      ctx.strokeStyle = `rgba(244, 184, 96, ${s.flash.toFixed(3)})`;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(cx + cardH / 2, cy + cardH / 2, cardH * (0.3 + s.flash * 0.08), 0, Math.PI * 2);
    ctx.fillStyle = s.swatch;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = `700 ${size}px ${FONT}`;
    ctx.fillText(s.brush, cx + cardH, cy + cardH * 0.31);
    ctx.font = `500 ${size}px ${FONT}`;
    ctx.fillText(s.colour, cx + cardH, cy + cardH * 0.71);
    if (swapW) {
      pill(ctx, cx + cardW - swapW - 10, cy + cardH / 2 - 12, swapW, 24, 12, 'rgba(251, 243, 226, 0.14)', EDGE);
      ctx.fillStyle = INK;
      ctx.font = `700 ${size}px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.fillText(s.swap, cx + cardW - swapW / 2 - 10, cy + cardH / 2 + 1);
      ctx.textAlign = 'left';
    }
  }

  if (s.gaze > 0) {
    // A ring that closes round the crosshair while the eye rests on a visitor.
    ctx.beginPath();
    ctx.arc(layout.width / 2, layout.height / 2, wide ? 24 : 20, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(38, 25, 15, 0.5)';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(layout.width / 2, layout.height / 2, wide ? 24 : 20, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, s.gaze));
    ctx.strokeStyle = ACCENT;
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  if (s.prompt) {
    const h = wide ? 34 : 30;
    ctx.font = `700 ${size}px ${FONT}`;
    const keyW = s.prompt.key ? ctx.measureText(s.prompt.key).width + 14 : -5;
    ctx.font = `500 ${size}px ${FONT}`;
    const w = keyW + ctx.measureText(s.prompt.text).width + 26;
    // Under the crosshair, pulled inside the free room where that is narrower, and clear of the card.
    let x = Math.max(free.left + margin, Math.min(layout.width / 2 - w / 2, free.right - 8 - w));
    let y = Math.min(layout.height / 2 + (wide ? 44 : 30), free.bottom - h - 10);
    if (cardFits && y + h > cy - 6 && x < cx + cardW + 8) {
      if (cx + cardW + 12 + w < free.right - 8) x = cx + cardW + 12; else y = cy - h - 8;
    }
    if (y > free.top && x + w <= free.right) {
      pill(ctx, x, y, w, h, h / 2, PANEL, EDGE);
      if (s.hold > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, h / 2);
        ctx.clip();
        ctx.fillStyle = 'rgba(244, 184, 96, 0.4)';
        ctx.fillRect(x, y, w * Math.min(1, s.hold), h);
        ctx.restore();
      }
      if (s.prompt.key) {
        pill(ctx, x + 5, y + 5, keyW, h - 10, (h - 10) / 2, ACCENT);
        ctx.fillStyle = ON_ACCENT;
        ctx.font = `700 ${size}px ${FONT}`;
        ctx.fillText(s.prompt.key, x + 12, y + h / 2 + 1);
      }
      ctx.fillStyle = INK;
      ctx.font = `500 ${size}px ${FONT}`;
      ctx.fillText(s.prompt.text, x + keyW + 13, y + h / 2 + 1);
    }
  }
  ctx.restore();
}
