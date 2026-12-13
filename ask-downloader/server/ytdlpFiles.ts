/**
 * yt-dlp downloads the whole file onto the server first, then it is sent
 * with its real size (Content-Length).
 *
 * Why (TikTok, 2026-12-13): streaming yt-dlp's output straight to the user
 * had no size (progress stuck at 0%, "Contacting CDN node..."), held one of
 * 3 slots for as long as the user's connection was slow, and a 4th click
 * failed at once. Now:
 * - the finished file is kept 10 minutes: repeat clicks, the preview and
 *   other users get it at once, and two clicks share one download;
 * - when 3 downloads are running, a new one waits up to 45 s for its turn;
 * - a download that takes over 90 s is stopped (no endless spinner);
 * - old files are deleted.
 */
import { spawn } from 'child_process';
import { promises as fs, createReadStream } from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';
import { Readable } from 'stream';
import { runtimeDir } from './binaries.ts';

const KEEP_MS = 10 * 60_000;
const WAIT_MS = 45_000;
const RUN_MS = 90_000;
const MAX_RUNNING = 3;
const BUSY = -1;

type Job = { file: string; type: string; created: number; settled: boolean; size: Promise<number> };
const jobs = new Map<string, Job>();

// ---------- slots: at most 3 yt-dlp downloads, the rest wait in line ----------
let running = 0;
const waiting: Array<() => void> = [];

function takeSlot(): Promise<boolean> {
  if (running < MAX_RUNNING) { running++; return Promise.resolve(true); }
  return new Promise((resolve) => {
    const go = () => { clearTimeout(timer); running++; resolve(true); };
    const timer = setTimeout(() => {
      const i = waiting.indexOf(go);
      if (i >= 0) waiting.splice(i, 1);
      resolve(false);
    }, WAIT_MS);
    waiting.push(go);
  });
}
function freeSlot(): void {
  running--;
  waiting.shift()?.();
}

// ---------- clean-up ----------
async function sweep(): Promise<void> {
  const now = Date.now();
  for (const [key, job] of jobs) {
    if (job.settled && now - job.created > KEEP_MS) {
      jobs.delete(key);
      fs.unlink(job.file).catch(() => {});
    }
  }
  // Files left from before a restart.
  try {
    const dir = await runtimeDir('yt-files');
    const known = new Set([...jobs.values()].map((j) => path.basename(j.file)));
    for (const name of await fs.readdir(dir)) {
      if (known.has(name)) continue;
      const file = path.join(dir, name);
      const st = await fs.stat(file).catch(() => null);
      if (st && now - st.mtimeMs > KEEP_MS) fs.unlink(file).catch(() => {});
    }
  } catch {}
}

/** Runs yt-dlp into `file`; resolves with the file size, or 0 on failure. */
function runToFile(bin: string, args: string[], env: NodeJS.ProcessEnv, file: string): Promise<number> {
  return new Promise((resolve) => {
    let err = '';
    const p = spawn(bin, [...args, '-o', file], { env, stdio: ['ignore', 'ignore', 'pipe'] });
    const timer = setTimeout(() => { err += ' [stopped after 90 s]'; p.kill('SIGKILL'); }, RUN_MS);
    p.stderr.on('data', (d) => { if (err.length < 4000) err += d; });
    p.on('error', (e) => { err += String(e); });
    p.on('close', async (code) => {
      clearTimeout(timer);
      const st = code === 0 ? await fs.stat(file).catch(() => null) : null;
      if (st && st.size > 0) return resolve(st.size);
      console.warn(`[yt-dlp] file download failed (exit ${code}): ${err.trim().split('\n').pop()?.slice(0, 300)}`);
      fs.unlink(file).catch(() => {});
      resolve(0);
    });
  });
}

function respond(job: Job, size: number): globalThis.Response {
  // @ts-ignore — node stream to web stream
  const body = Readable.toWeb(createReadStream(job.file)) as ReadableStream;
  return new globalThis.Response(body, { headers: { 'Content-Type': job.type, 'Content-Length': String(size) } });
}

export const fileKey = (...parts: Array<string | number>): string =>
  crypto.createHash('sha1').update(parts.join('|')).digest('hex').slice(0, 24);

/** A finished (or still running) download for this key, or null. */
export async function keptFile(key: string): Promise<globalThis.Response | null> {
  const job = jobs.get(key);
  if (!job || Date.now() - job.created > KEEP_MS) return null;
  const size = await job.size;
  return size > 0 ? respond(job, size) : null;
}

/**
 * The file from yt-dlp (`args` without -o), or 'busy' when no slot came
 * free within 45 s, or null when yt-dlp could not get it.
 */
export async function ytdlpToFile(
  key: string, bin: string, args: string[], env: NodeJS.ProcessEnv, type: string
): Promise<globalThis.Response | 'busy' | null> {
  void sweep();
  const kept = await keptFile(key);
  if (kept) return kept;
  jobs.delete(key); // an old or failed one

  const dir = await runtimeDir('yt-files');
  if (jobs.has(key)) return keptFile(key); // another click got here first
  const file = path.join(dir, `${key}-${Date.now()}.media`);
  const job: Job = { file, type, created: Date.now(), settled: false, size: Promise.resolve(0) };
  // Registered before waiting for a slot, so a second click joins this job.
  job.size = (async () => {
    if (!(await takeSlot())) return BUSY;
    try { return await runToFile(bin, args, env, file); } finally { freeSlot(); }
  })().finally(() => { job.settled = true; });
  jobs.set(key, job);
  const size = await job.size;
  if (size <= 0) { jobs.delete(key); return size === BUSY ? 'busy' : null; }
  return respond(job, size);
}
