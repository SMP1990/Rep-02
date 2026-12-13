/**
 * Runs inside the watermark worker (wmWorker.ts): finds text boxes on a
 * small photo with the PP-OCRv3 detector (see wmTextModel.ts).
 *
 * In: RGBA pixels, width and height multiples of 32 (the browser sends the
 * photo already shrunk, long side <= 960). Out: boxes [x, y, w, h] in the
 * same pixels, a little bigger than the text so its edges go too.
 */
export type TextBox = [number, number, number, number];

const MEAN = [123.675, 116.28, 103.53];
const STD = [58.395, 57.12, 57.375];
const ON = 0.3;    // probability that a pixel is text
const BOX = 0.5;   // average probability a box needs
const GROW = 2.0;  // how much a box grows around its text (as in the model's own demo)

export async function findText(ort: any, session: any, rgba: Uint8Array, w: number, h: number): Promise<TextBox[]> {
  const plane = w * h;
  const x = new Float32Array(3 * plane);
  for (let p = 0; p < plane; p++) {
    for (let c = 0; c < 3; c++) x[c * plane + p] = (rgba[p * 4 + c] - MEAN[c]) / STD[c];
  }
  const out = await session.run({ [session.inputNames[0]]: new ort.Tensor('float32', x, [1, 3, h, w]) });
  const prob = out[session.outputNames[0]].data as Float32Array; // [1, 1, h, w]

  const seen = new Uint8Array(plane);
  const boxes: TextBox[] = [];
  const stack: number[] = [];
  for (let s = 0; s < plane; s++) {
    if (prob[s] <= ON || seen[s]) continue;
    let x0 = w, y0 = h, x1 = 0, y1 = 0, sum = 0, n = 0;
    seen[s] = 1;
    stack.push(s);
    while (stack.length) {
      const p = stack.pop()!;
      const px = p % w, py = (p - px) / w;
      if (px < x0) x0 = px; if (px > x1) x1 = px;
      if (py < y0) y0 = py; if (py > y1) y1 = py;
      sum += prob[p];
      n++;
      const next = [px > 0 ? p - 1 : -1, px < w - 1 ? p + 1 : -1, py > 0 ? p - w : -1, py < h - 1 ? p + w : -1];
      for (const q of next) if (q >= 0 && !seen[q] && prob[q] > ON) { seen[q] = 1; stack.push(q); }
    }
    if (n < 12 || sum / n < BOX) continue;
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
    const d = (bw * bh * GROW) / (2 * (bw + bh));
    const nx = Math.max(0, x0 - d), ny = Math.max(0, y0 - d);
    boxes.push([Math.round(nx), Math.round(ny), Math.round(Math.min(w, x1 + 1 + d) - nx), Math.round(Math.min(h, y1 + 1 + d) - ny)]);
    if (boxes.length >= 30) break;
  }
  return boxes;
}
