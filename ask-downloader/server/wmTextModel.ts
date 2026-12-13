/**
 * Text-detection model for the photo tab's "Find watermark automatically":
 * PP-OCRv3 English text detector (PaddlePaddle authors, Apache-2.0), ONNX
 * file from OpenCV Zoo, 2.4 MB. Most watermarks are words (a site name, an
 * @handle, "SAMPLE"), so finding text finds most watermarks.
 *
 * The file ships with the site in models/ (see models/README.md). If it is
 * missing, it is downloaded once (pinned revision, SHA-256 checked) into the
 * data folder.
 */
import * as fs from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';
import { dataFolder } from './store.ts';

const FILE = 'text-detect-ppocrv3-en.onnx';
const BYTES = 2423490;
const SHA256 = '03f550c6b406fda8bf54bd8327815f6c7e2edd98cea02348c93d879254366587';
const URL =
  'https://huggingface.co/opencv/text_detection_ppocr/resolve/c299e81aedeaf5d4f741fccccea491fb32db005f/text_detection_en_ppocrv3_2023may.onnx';

const here = typeof __dirname !== 'undefined' ? __dirname : process.cwd();
// dist/server.cjs -> ../models ; tsx server.ts (project root) -> ./models
const SHIPPED = [path.join(here, '..', 'models', FILE), path.join(here, 'models', FILE)];

const okSize = (f: string) => fs.existsSync(f) && fs.statSync(f).size === BYTES;

let job: Promise<string> | null = null;
export function textModelFile(): Promise<string> {
  if (job) return job;
  job = (async () => {
    for (const f of SHIPPED) if (okSize(f)) return f;
    const out = path.join(dataFolder(), 'wm-models', FILE);
    if (okSize(out)) return out;
    const res = await fetch(URL, { signal: AbortSignal.timeout(120_000) });
    const b = res.ok ? Buffer.from(await res.arrayBuffer()) : null;
    if (!b || b.length !== BYTES || crypto.createHash('sha256').update(b).digest('hex') !== SHA256) {
      throw new Error('text model could not be downloaded');
    }
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out + '.tmp', b);
    fs.renameSync(out + '.tmp', out);
    return out;
  })();
  job.catch(() => { job = null; });
  return job;
}
