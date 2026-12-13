// Talks to the server's DNS leak routes (server/dns/leak.ts). Types mirror its reply.
export type LeakRow = { ip: string; isp: string; city: string; region: string; country: string; cc: string };
export type LeakResult = { ips: LeakRow[]; dns: LeakRow[]; conclusion: string; waiting: boolean };
export type LeakStart = { id: string; probes: string[]; ipv4: string; ipv6: string };
export type ErrorCode = 'rate-limit' | 'busy' | 'failed' | 'network';

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, { signal, cache: 'no-store' });
  } catch (e: any) {
    if (e?.name === 'AbortError') throw e;
    throw new Error('network');
  }
  if (res.ok) return res.json();
  const body = await res.json().catch(() => ({}));
  const known: ErrorCode[] = ['rate-limit', 'busy'];
  throw new Error(known.includes(body?.error) ? body.error : 'failed');
}

export const startTest = (signal?: AbortSignal) => getJson<LeakStart>('/api/tools/dns-leak/start', signal);

export const readResult = (id: string, signal?: AbortSignal) =>
  getJson<LeakResult>(`/api/tools/dns-leak/result/${encodeURIComponent(id)}`, signal);
