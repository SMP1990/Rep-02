// Our own leak verdict (bash.ws's English sentence is not shown, so the
// verdict works in all 11 languages). The rule: DNS servers on the same
// network (ASN) as the visitor's public IP = the lookups go through the same
// connection (the ISP, or the VPN when one is on) -> no leak. DNS servers on
// another network: with a VPN on, that is a leak; without a VPN it is normal
// (the ISP or a public DNS such as Google or Cloudflare).
import type { LeakResult, LeakRow } from './api';

export type Verdict = 'same' | 'other' | 'none';

/** "AS13335 Cloudflare, Inc." -> "13335"; no number -> the lower-cased name. */
export function networkOf(row: LeakRow): string {
  const m = /^AS(\d+)\b/i.exec(row.isp);
  return m ? m[1] : row.isp.toLowerCase();
}

/** "AS13335 Cloudflare, Inc." -> "Cloudflare, Inc." */
export function ispName(row: LeakRow): string {
  return row.isp.replace(/^AS\d+\s*/i, '') || row.isp;
}

export function verdictOf(result: LeakResult): Verdict {
  if (!result.dns.length) return 'none';
  const own = new Set(result.ips.map(networkOf));
  return result.dns.every((d) => own.has(networkOf(d))) ? 'same' : 'other';
}

/** The DNS networks that are not the visitor's own, by name, once each. */
export function otherNetworks(result: LeakResult): string[] {
  const own = new Set(result.ips.map(networkOf));
  const names = result.dns.filter((d) => !own.has(networkOf(d))).map(ispName);
  return [...new Set(names)];
}
