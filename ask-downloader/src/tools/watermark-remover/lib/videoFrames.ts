// Takes a few small grey frames from a video, in the browser (nothing is
// uploaded), and asks logoFinder where a fixed watermark is.
import { findStaticLogo, type Rect } from './logoFinder';

const FRAMES = 12;
const SMALL_W = 320; // frames are shrunk to this width: fast, enough for a logo

export type AutoResult = { boxes: Rect[]; still: boolean };

function seek(v: HTMLVideoElement, t: number): Promise<void> {
  return new Promise((ok, fail) => {
    const done = () => { clearTimeout(timer); v.removeEventListener('seeked', done); ok(); };
    const timer = setTimeout(() => { v.removeEventListener('seeked', done); fail(new Error('seek timeout')); }, 8000);
    v.addEventListener('seeked', done);
    v.currentTime = t;
  });
}

/** Boxes in real video pixels. Throws if the video cannot be read. */
export async function autoFindLogo(src: string, signal?: { cancelled: boolean }): Promise<AutoResult> {
  const v = document.createElement('video');
  v.muted = true;
  v.playsInline = true;
  v.preload = 'auto';
  v.src = src;
  await new Promise<void>((ok, fail) => {
    v.onloadeddata = () => ok();
    v.onerror = () => fail(new Error('bad video'));
  });
  const vw = v.videoWidth, vh = v.videoHeight, dur = v.duration;
  if (!vw || !vh || !Number.isFinite(dur) || dur <= 0) throw new Error('bad video');

  const w = Math.min(SMALL_W, vw);
  const h = Math.max(8, Math.round((vh / vw) * w));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  const frames: Uint8Array[] = [];
  for (let i = 0; i < FRAMES; i++) {
    if (signal?.cancelled) break;
    await seek(v, dur * (0.04 + (0.92 * i) / (FRAMES - 1)));
    ctx.drawImage(v, 0, 0, w, h);
    const rgba = ctx.getImageData(0, 0, w, h).data;
    const grey = new Uint8Array(w * h);
    for (let p = 0, q = 0; p < grey.length; p++, q += 4) grey[p] = (rgba[q] * 77 + rgba[q + 1] * 150 + rgba[q + 2] * 29) >> 8;
    frames.push(grey);
  }
  v.removeAttribute('src');
  v.load();

  const found = findStaticLogo(frames, w, h);
  const sx = vw / w, sy = vh / h;
  return {
    still: found.still,
    boxes: found.boxes.map((b) => ({ x: b.x * sx, y: b.y * sy, w: b.w * sx, h: b.h * sy })),
  };
}
