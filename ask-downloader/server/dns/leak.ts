/**
 * DNS Leak Test - server side.
 *
 *   GET /api/tools/dns-leak/start       -> { id, probes[], ipv4, ipv6 }
 *   GET /api/tools/dns-leak/result/:id  -> { ips[], dns[], conclusion }
 *
 * A real leak test needs an authoritative DNS server (port 53) that logs which
 * resolver looked up random names. Hostinger cannot run one, so for now the
 * free bash.ws service does that part. The browser loads the probe names
 * itself (so ITS resolver does the lookups); the server only asks bash.ws for
 * a test id and for the result, so the browser never needs a cross-site fetch.
 * Visitor IPs are passed through, never stored.
 *
 * Moving to our own DNS server later (e.g. a VPS with mpdroog/dnsleak on
 * dns.toolytip.com) should only need a change in PROVIDER.
 */
import type { Express, Request, Response } from 'express';

// ---- Change only this block when switching to our own DNS server ----------
const PROVIDER = {
  idUrl: 'https://bash.ws/id',
  resultUrl: (id: string) => `https://bash.ws/dnsleak/test/${id}?json=2`,
  probeUrl: (id: string, n: number) => `https://${n}.${id}.bash.ws/`,
  ipv4Url: (id: string) => `https://ipv4.bash.ws/myip/test/${id}`,
  ipv6Url: (id: string) => `https://ipv6.bash.ws/myip/test/${id}`,
  probes: 50,
};
// ---------------------------------------------------------------------------

const TIMEOUT_MS = 10_000;
const ID_PATTERN = /^[a-zA-Z0-9]{4,64}$/;
/** Per visitor a minute: a test is one start + a few result reads. */
const STARTS_PER_MINUTE = 5;
const RESULTS_PER_MINUTE = 20;
/** Calls to bash.ws running at once, for the whole site. */
const MAX_RUNNING = 6;
const MAX_ROWS = 100;

let running = 0;
const visits = new Map<string, number[]>();

/** Behind Hostinger's proxy every req.ip can be the proxy, so read the forwarded client first. */
function visitor(req: Request): string {
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return fwd || req.ip || 'unknown';
}

function allowed(key: string, perMinute: number): boolean {
  const now = Date.now();
  const list = (visits.get(key) || []).filter((t) => now - t < 60_000);
  if (list.length >= perMinute) { visits.set(key, list); return false; }
  list.push(now);
  visits.set(key, list);
  if (visits.size > 5000) for (const [k, v] of visits) if (!v.some((t) => now - t < 60_000)) visits.delete(k);
  return true;
}

async function fetchText(url: string): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'ToolyTip-DNS-Leak-Test/1.0' },
    });
    if (!res.ok) throw new Error(`provider replied ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

/** Runs one provider call inside the site-wide limit; null = too busy. */
async function limited<T>(job: () => Promise<T>): Promise<T | null> {
  if (running >= MAX_RUNNING) return null;
  running++;
  try { return await job(); } finally { running--; }
}

export type LeakRow = { ip: string; isp: string; city: string; region: string; country: string; cc: string };
/** `waiting`: bash.ws saw no DNS lookup yet ("No DNS servers found"); the page may ask again. */
export type LeakResult = { ips: LeakRow[]; dns: LeakRow[]; conclusion: string; waiting: boolean };

const text = (v: unknown, max = 120) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function cleanRow(e: any): LeakRow {
  return {
    ip: text(e.ip, 64),
    isp: text(e.asn),
    city: text(e.city_name),
    region: text(e.region_name),
    country: text(e.country_name),
    cc: /^[a-z]{2}$/i.test(String(e.country || '')) ? String(e.country).toLowerCase() : '',
  };
}

/**
 * Turns bash.ws's json=2 list into our reply. Its "error" entry (text in
 * `text`, older clients read `ip`) means no lookup reached it yet: that is
 * `waiting`, not a failure. Anything that is not a list throws.
 */
export function parseLeakResult(raw: unknown): LeakResult {
  if (!Array.isArray(raw)) throw new Error('provider reply is not a list');
  const list: any[] = raw.filter((e) => e && typeof e === 'object').slice(0, MAX_ROWS);
  const dns = list.filter((e) => e.type === 'dns').map(cleanRow);
  return {
    ips: list.filter((e) => e.type === 'ip').map(cleanRow),
    dns,
    conclusion: text(list.find((e) => e.type === 'conclusion')?.ip),
    waiting: dns.length === 0,
  };
}

export function registerDnsLeakRoutes(app: Express) {
  app.get('/api/tools/dns-leak/start', async (req: Request, res: Response): Promise<any> => {
    res.set('Cache-Control', 'no-store');
    if (!allowed(`s|${visitor(req)}`, STARTS_PER_MINUTE)) return res.status(429).json({ error: 'rate-limit' });
    try {
      const id = await limited(async () => (await fetchText(PROVIDER.idUrl)).trim());
      if (id === null) return res.status(503).json({ error: 'busy' });
      if (!ID_PATTERN.test(id)) throw new Error('bad test id from provider');
      res.json({
        id,
        probes: Array.from({ length: PROVIDER.probes }, (_, i) => PROVIDER.probeUrl(id, i + 1)),
        ipv4: PROVIDER.ipv4Url(id),
        ipv6: PROVIDER.ipv6Url(id),
      });
    } catch (err: any) {
      console.error('[dns-leak] start failed:', err?.message);
      res.status(502).json({ error: 'failed' });
    }
  });

  app.get('/api/tools/dns-leak/result/:id', async (req: Request, res: Response): Promise<any> => {
    res.set('Cache-Control', 'no-store');
    const id = String(req.params.id || '');
    if (!ID_PATTERN.test(id)) return res.status(400).json({ error: 'bad-id' });
    if (!allowed(`r|${visitor(req)}`, RESULTS_PER_MINUTE)) return res.status(429).json({ error: 'rate-limit' });
    try {
      const body = await limited(() => fetchText(PROVIDER.resultUrl(id)));
      if (body === null) return res.status(503).json({ error: 'busy' });
      res.json(parseLeakResult(JSON.parse(body)));
    } catch (err: any) {
      console.error('[dns-leak] result failed:', err?.message);
      res.status(502).json({ error: 'failed' });
    }
  });
}
