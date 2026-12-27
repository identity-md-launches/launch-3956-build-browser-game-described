// What the game draws over the view: the prompt under the crosshair and the
// brush card. Both are placed from the kit's own report of where its pieces are.
import type { HudLayout } from '../platform/kit/types';
import { context } from './textures';

export interface OverlayState {
  /** The button to press and what it does. key is empty when there is nothing to press. */
  prompt: { key: string; text: string } | null;
  brush: string;
  colour: string;
  swatch: string;
  /** The key that swaps brushes, or empty on touch, where the kit's own button does it. */
  swap: string;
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

export function clearOverlay(canvas: HTMLCanvasElement): void {
  context(canvas).clearRect(0, 0, canvas.width, canvas.height);
}

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, s: OverlayState): void {
  const ctx = context(canvas);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (s.show <= 0.01) return;
  const free = layout.free;
  const wide = layout.shape === 'wide';
  const margin = layout.shape === 'upright' ? 12 : wide ? 20 : 14;
  const size = wide ? 15 : 13;
  ctx.save();
  ctx.globalAlpha = s.show;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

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
    ctx.beginPath();
    ctx.arc(cx + cardH / 2, cy + cardH / 2, cardH * 0.3, 0, Math.PI * 2);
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
