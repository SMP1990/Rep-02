// Finds a fixed logo/watermark in a video from a few small grey frames.
// Pure logic (no browser), so it can be tested on its own.
//
// Idea: average all frames. Whatever moves gets blurred away in the average,
// but a watermark stays in the same place, so its edges stay sharp. A pixel
// whose edge is as strong in the average as in the frames themselves belongs
// to something fixed on top of the video.

export type Rect = { x: number; y: number; w: number; h: number };
export type FindResult = { boxes: Rect[]; still: boolean };

const EDGE = 35;          // edge strength in the average picture (0..510)
const KEEP = 0.8;         // average edge / frame edge: 1 = perfectly still
const MOVING_STD = 6;     // below this (median) the whole video hardly moves
const MAX_BOXES = 4;

/** frames: grey images (one byte per pixel), all w*h. */
export function findStaticLogo(frames: Uint8Array[], w: number, h: number): FindResult {
  const n = frames.length;
  const plane = w * h;
  if (n < 4 || plane === 0) return { boxes: [], still: false };

  const mean = new Float32Array(plane);
  const sumSq = new Float32Array(plane);
  const frameEdge = new Float32Array(plane);
  const grad = (img: ArrayLike<number>, p: number) => Math.abs(img[p + 1] - img[p - 1]) + Math.abs(img[p + w] - img[p - w]);
  for (const f of frames) {
    for (let p = 0; p < plane; p++) { mean[p] += f[p] / n; sumSq[p] += (f[p] * f[p]) / n; }
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) frameEdge[y * w + x] += grad(f, y * w + x) / n;
  }

  // A video that hardly moves: everything looks "fixed", we cannot tell.
  const std = new Float32Array(plane);
  for (let p = 0; p < plane; p++) std[p] = Math.sqrt(Math.max(0, sumSq[p] - mean[p] * mean[p]));
  const sorted = Float32Array.from(std).sort();
  if (sorted[sorted.length >> 1] < MOVING_STD) return { boxes: [], still: true };

  const fixed = new Uint8Array(plane);
  let fixedCount = 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      const g = grad(mean, p);
      if (g > EDGE && g > KEEP * frameEdge[p]) { fixed[p] = 1; fixedCount++; }
    }
  }
  if (fixedCount > plane * 0.25) return { boxes: [], still: true };

  // Join letters of one logo: grow each fixed pixel by 2.
  const grown = new Uint8Array(plane);
  const R = 2;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!fixed[y * w + x]) continue;
      for (let dy = -R; dy <= R; dy++) {
        const yy = y + dy;
        if (yy < 0 || yy >= h) continue;
        for (let dx = -R; dx <= R; dx++) {
          const xx = x + dx;
          if (xx >= 0 && xx < w) grown[yy * w + xx] = 1;
        }
      }
    }
  }

  // Connected groups -> boxes.
  const seen = new Uint8Array(plane);
  const found: (Rect & { score: number })[] = [];
  const stack: number[] = [];
  for (let s = 0; s < plane; s++) {
    if (!grown[s] || seen[s]) continue;
    let x0 = w, y0 = h, x1 = 0, y1 = 0, score = 0;
    seen[s] = 1;
    stack.push(s);
    while (stack.length) {
      const p = stack.pop()!;
      const x = p % w, y = (p - x) / w;
      if (x < x0) x0 = x; if (x > x1) x1 = x;
      if (y < y0) y0 = y; if (y > y1) y1 = y;
      if (fixed[p]) score++;
      const next = [x > 0 ? p - 1 : -1, x < w - 1 ? p + 1 : -1, y > 0 ? p - w : -1, y < h - 1 ? p + w : -1];
      for (const q of next) if (q >= 0 && grown[q] && !seen[q]) { seen[q] = 1; stack.push(q); }
    }
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
    if (score < 12) continue;                          // a few stray dots
    // Loose dots spread out are not a logo; a big group (long text) may be thinner.
    if (score < bw * bh * (score >= 60 ? 0.05 : 0.08)) continue;
    if (bw * bh > plane * 0.2) continue;               // too big to be a watermark
    if (bw > w * 0.9 || bh > h * 0.9) continue;        // a border or black bar line
    if (bw / bh > 15 || bh / bw > 15) continue;        // a thin line, not a logo
    found.push({ x: x0, y: y0, w: bw, h: bh, score });
  }

  found.sort((a, b) => b.score - a.score);
  const boxes = found.slice(0, MAX_BOXES).map(({ x, y, w: bw, h: bh }) => {
    // A little room around the logo so its edges are removed too.
    const px = Math.max(1, Math.round(bw * 0.08)), py = Math.max(1, Math.round(bh * 0.15));
    const nx = Math.max(0, x - px), ny = Math.max(0, y - py);
    return { x: nx, y: ny, w: Math.min(w, x + bw + px) - nx, h: Math.min(h, y + bh + py) - ny };
  });
  return { boxes, still: false };
}
