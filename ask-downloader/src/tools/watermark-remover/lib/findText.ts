// Photo "Find watermark automatically", browser side: sends a small JPEG of
// the whole photo (long side 736 px, sides multiples of 32, as the model
// needs) and gets back boxes where text is (server/wmTextDetect.ts).
export type Rect = { x: number; y: number; w: number; h: number };

const LONG = 736;

export async function findWatermarkText(photo: HTMLCanvasElement): Promise<Rect[]> {
  const k = LONG / Math.max(photo.width, photo.height);
  const w = Math.max(32, Math.round((photo.width * k) / 32) * 32);
  const h = Math.max(32, Math.round((photo.height * k) / 32) * 32);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  c.getContext('2d')!.drawImage(photo, 0, 0, w, h);
  const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, 'image/jpeg', 0.9));
  if (!blob) throw new Error('failed');

  let res: Response;
  try {
    res = await fetch('/api/tools/watermark/detect', { method: 'POST', headers: { 'content-type': 'application/octet-stream' }, body: blob });
  } catch {
    throw new Error('network');
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !Array.isArray(body.boxes)) throw new Error(body?.error || 'failed');
  const sx = photo.width / w, sy = photo.height / h;
  return (body.boxes as number[][]).map(([x, y, bw, bh]) => ({ x: x * sx, y: y * sy, w: bw * sx, h: bh * sy }));
}
