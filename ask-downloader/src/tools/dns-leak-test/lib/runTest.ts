// One DNS leak test in the browser:
// 1. the server gets a test id; 2. the browser loads the two "my IP" links
// and the probe names (<n>.<id>.bash.ws) as images: they fail on purpose,
// only the DNS lookup made by the visitor's resolver matters; 3. the server
// reads which resolvers asked. If none arrived yet, ask again a few times.
import { readResult, startTest, type LeakResult } from './api';

const PARALLEL = 10;
const PROBE_TIMEOUT_MS = 5000;
const READ_TRIES = 3;
const READ_GAP_MS = 1500;

const wait = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => { clearTimeout(timer); reject(new DOMException('aborted', 'AbortError')); }, { once: true });
  });

/** Loads one URL as an image; done on load, error or timeout. Never rejects. */
function probe(url: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    const done = () => { clearTimeout(timer); img.onload = img.onerror = null; img.src = ''; resolve(); };
    const timer = setTimeout(done, PROBE_TIMEOUT_MS);
    img.onload = img.onerror = done;
    img.referrerPolicy = 'no-referrer';
    img.src = url;
  });
}

/** Runs the whole test; onProgress gets 0..1 while the probes run. */
export async function runLeakTest(onProgress: (part: number) => void, signal?: AbortSignal): Promise<LeakResult> {
  const test = await startTest(signal);
  // Each probe URL is new, so a cache cannot answer it; a query adds nothing.
  const urls = [test.ipv4, test.ipv6, ...test.probes];
  let done = 0;
  let next = 0;
  const worker = async () => {
    while (next < urls.length) {
      if (signal?.aborted) throw new DOMException('aborted', 'AbortError');
      await probe(urls[next++]);
      onProgress(++done / urls.length);
    }
  };
  await Promise.all(Array.from({ length: PARALLEL }, worker));

  // bash.ws is sometimes slow (our server gives up after 10 s): one more try
  // after a 'failed'; 'waiting' (no lookup arrived yet) gets a few more.
  const read = async (retry: boolean): Promise<LeakResult> => {
    try {
      return await readResult(test.id, signal);
    } catch (err: any) {
      if (!retry || err?.message !== 'failed') throw err;
      await wait(READ_GAP_MS, signal);
      return readResult(test.id, signal);
    }
  };
  let result = await read(true);
  for (let i = 1; i < READ_TRIES && result.waiting; i++) {
    await wait(READ_GAP_MS, signal);
    result = await read(false);
  }
  return result;
}
