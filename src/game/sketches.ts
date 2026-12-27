// The valley's visitors drawn by hand: in pencil for the board by the door, and
// in paint for the canvas. One set of drawings serves both.
export type VisitorId = 'birds' | 'deer' | 'swans' | 'eagle' | 'boat' | 'butterflies';
export const VISITOR_IDS: readonly VisitorId[] = ['birds', 'deer', 'swans', 'eagle', 'boat', 'butterflies'];

type Ctx = CanvasRenderingContext2D;
type Point = readonly [number, number];

/** Paint: real colours. Pencil: soft grey on paper. */
export type Hand = 'paint' | 'pencil';

/** Draw one visitor about s tall, its foot (or its middle, if it flies) at x, y. */
export function drawVisitor(ctx: Ctx, id: VisitorId, x: number, y: number, s: number, hand: Hand): void {
  const pencil = hand === 'pencil';
  const tone = (paint: string, wash: string): string => (pencil ? wash : paint);
  const line = (points: readonly Point[], width: number, style: string) => {
    ctx.strokeStyle = style;
    ctx.lineWidth = Math.max(0.8, width * s);
    ctx.beginPath();
    points.forEach(([px, py], i) => { if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); });
    ctx.stroke();
  };
  const at = (px: number, py: number, k = 1, dx = 0, dy = 0): Point => [x + (px * k + dx) * s, y - (py * k + dy) * s];
  const oval = (px: number, py: number, rx: number, ry: number, turn: number, style: string, k = 1, dx = 0, dy = 0) => {
    const [cx, cy] = at(px, py, k, dx, dy);
    ctx.fillStyle = style;
    ctx.beginPath();
    ctx.ellipse(cx, cy, Math.max(0.6, rx * k * s), Math.max(0.6, ry * k * s), turn, 0, Math.PI * 2);
    ctx.fill();
  };
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (id === 'deer') {
    const one = (k: number, dx: number, antlers: boolean, face: number) => {
      const coat = tone('rgb(150,98,56)', 'rgba(92,80,72,.75)');
      const dark = tone('rgb(92,58,36)', 'rgba(60,52,48,.9)');
      for (const lx of [-0.24, -0.16, 0.17, 0.25]) line([at(lx * face, 0.45, k, dx), at(lx * face + 0.01, 0, k, dx)], 0.045 * k, dark);
      oval(0, 0.54, 0.33, 0.15, 0, coat, k, dx);
      line([at(0.24 * face, 0.58, k, dx), at(0.4 * face, 0.86, k, dx)], 0.11 * k, coat);
      oval(0.48 * face, 0.88, 0.12, 0.058, face * 0.25, coat, k, dx);
      line([at(0.4 * face, 0.92, k, dx), at(0.33 * face, 1, k, dx)], 0.035 * k, dark);
      oval(-0.33 * face, 0.6, 0.05, 0.07, 0, tone('rgb(240,226,204)', 'rgba(250,246,238,.9)'), k, dx);
      if (antlers) for (const lean of [-0.08, 0.06]) { line([at(0.41 * face, 0.93, k, dx), at((0.36 + lean) * face, 1.12, k, dx), at((0.44 + lean) * face, 1.28, k, dx)], 0.022, dark); line([at((0.36 + lean) * face, 1.12, k, dx), at((0.27 + lean) * face, 1.22, k, dx)], 0.02, dark); }
    };
    one(1, 0, true, 1);
    one(0.72, -0.85, false, -1);
  } else if (id === 'swans') {
    const one = (k: number, dx: number) => {
      const white = tone('rgb(250,248,242)', 'rgba(255,255,255,.95)');
      const edge = tone('rgba(150,170,186,.9)', 'rgba(80,72,68,.85)');
      if (pencil) oval(0, 0.24, 0.45, 0.22, -0.08, edge, k, dx);
      oval(0, 0.24, 0.42, 0.19, -0.08, white, k, dx);
      line([at(0.3, 0.3, k, dx), at(0.47, 0.5, k, dx), at(0.4, 0.72, k, dx), at(0.48, 0.86, k, dx), at(0.57, 0.82, k, dx)], pencil ? 0.05 : 0.09 * k, pencil ? edge : white);
      line([at(0.58, 0.82, k, dx), at(0.67, 0.77, k, dx)], 0.05 * k, tone('rgb(222,120,40)', 'rgba(60,52,48,.9)'));
      line([at(-0.4, 0.04, k, dx), at(0.42, 0.04, k, dx)], 0.03, edge);
    };
    one(1, 0.2);
    one(0.7, -0.75);
  } else if (id === 'birds') {
    const ink = tone('rgba(48,46,56,.92)', 'rgba(60,52,48,.9)');
    for (const [bx, by, k] of [[0, 0.2, 1], [0.55, 0.42, 0.8], [-0.6, 0.38, 0.8], [0.95, 0.02, 0.65], [-0.2, 0.72, 0.6], [-1, 0.05, 0.6]] as const) {
      line([at(-0.24, 0.1, k, bx, by), at(-0.1, 0.13, k, bx, by), at(0, 0, k, bx, by), at(0.1, 0.13, k, bx, by), at(0.24, 0.1, k, bx, by)], 0.045 * k, ink);
    }
  } else if (id === 'eagle') {
    const ink = tone('rgb(70,48,36)', 'rgba(70,60,56,.9)');
    line([at(-0.95, 0.22), at(-0.5, 0.2), at(0, 0), at(0.5, 0.2), at(0.95, 0.22)], 0.15, ink);
    for (const side of [-1, 1]) for (let i = 0; i < 4; i += 1) line([at(side * 0.88, 0.22), at(side * (1.02 + i * 0.015), 0.32 - i * 0.07)], 0.035, ink);
    oval(0, -0.02, 0.1, 0.24, 0, ink);
    oval(0, 0.2, 0.06, 0.07, 0, tone('rgb(244,238,226)', 'rgba(255,255,255,.95)'));
  } else if (id === 'boat') {
    const hull = tone('rgb(132,66,42)', 'rgba(110,92,80,.85)');
    ctx.fillStyle = hull;
    ctx.beginPath();
    ctx.moveTo(...at(-0.85, 0.3));
    ctx.quadraticCurveTo(...at(-0.55, -0.02), ...at(0, 0));
    ctx.quadraticCurveTo(...at(0.6, -0.02), ...at(0.9, 0.36));
    ctx.quadraticCurveTo(...at(0, 0.18), ...at(-0.85, 0.3));
    ctx.fill();
    line([at(0, 0.24), at(0.02, 0.52)], 0.2, tone('rgb(196,72,52)', 'rgba(86,76,70,.85)'));
    oval(0.03, 0.76, 0.1, 0.11, 0, tone('rgb(226,172,136)', 'rgba(250,240,228,.95)'));
    line([at(-0.09, 0.84), at(0.17, 0.84)], 0.06, tone('rgb(226,196,120)', 'rgba(70,60,56,.9)'));
    line([at(-0.06, 0.5), at(0.5, -0.04)], 0.035, tone('rgb(232,214,178)', 'rgba(60,52,48,.9)'));
    line([at(-0.75, -0.08), at(0.75, -0.08)], 0.03, tone('rgba(236,240,240,.8)', 'rgba(60,52,48,.5)'));
  } else {
    const wings = [tone('rgb(236,142,44)', 'rgba(150,120,90,.8)'), tone('rgb(246,226,120)', 'rgba(190,170,140,.8)'), tone('rgb(120,150,220)', 'rgba(130,120,120,.8)')];
    ([[0, 0.25, 1], [0.75, 0.7, 0.75], [-0.7, 0.8, 0.65]] as const).forEach(([bx, by, k], i) => {
      for (const side of [-1, 1]) {
        oval(side * 0.17, 0.12, 0.18, 0.13, side * -0.6, wings[i], k, bx, by);
        oval(side * 0.12, -0.08, 0.12, 0.1, side * 0.5, wings[i], k, bx, by);
      }
      line([at(0, 0.16, k, bx, by), at(0, -0.12, k, bx, by)], 0.045 * k, tone('rgb(50,38,32)', 'rgba(60,52,48,.9)'));
    });
  }
  ctx.restore();
}
