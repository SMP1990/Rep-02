// Our own leak verdict (bash.ws's English sentence is not shown, so the
// verdict works in all 11 languages). Rules, in order:
//   no DNS server seen                                  -> 'none'
//   every DNS server on the visitor's own network (ASN) -> 'same'
//   every DNS server in the country of the visitor's IP -> 'country'
//     (VPNs often use Cloudflare or other DNS networks at their own location:
//      that is not a leak; owner's VPN test 2026-12-14 showed this)
//   some DNS server in another country                  -> 'other'
//     (with a VPN on, a leak; without a VPN normal, e.g. a public DNS abroad)
// A row without a country code never counts as "another country".
import type { LeakResult, LeakRow } from './api';

export type Verdict = 'same' | 'country' | 'other' | 'none';
/** One DNS server: on your network, elsewhere in your IP's country, or abroad. */
export type Tag = 'mine' | 'country' | 'abroad';

/** "AS13335 Cloudflare, Inc." -> "13335"; no number -> the lower-cased name. */
export function networkOf(row: LeakRow): string {
  const m = /^AS(\d+)\b/i.exec(row.isp);
  return m ? m[1] : row.isp.toLowerCase();
}

/** "AS13335 Cloudflare, Inc." -> "Cloudflare, Inc." */
export function ispName(row: LeakRow): string {
  return row.isp.replace(/^AS\d+\s*/i, '') || row.isp;
}

/** What the DNS rows are compared with: the networks and countries of the public IPs. */
export function homeOf(result: LeakResult) {
  return {
    networks: new Set(result.ips.map(networkOf)),
    countries: new Set(result.ips.map((r) => r.cc).filter(Boolean)),
  };
}

export function tagOf(row: LeakRow, home: ReturnType<typeof homeOf>): Tag {
  if (home.networks.has(networkOf(row))) return 'mine';
  if (!row.cc || !home.countries.size || home.countries.has(row.cc)) return 'country';
  return 'abroad';
}

export function verdictOf(result: LeakResult): Verdict {
  if (!result.dns.length) return 'none';
  const home = homeOf(result);
  const tags = result.dns.map((d) => tagOf(d, home));
  if (tags.every((t) => t === 'mine')) return 'same';
  return tags.includes('abroad') ? 'other' : 'country';
}

/** Names once each, in first-seen order. */
const unique = (list: string[]) => [...new Set(list.filter(Boolean))];

/** The DNS networks that are not the visitor's own, by name. */
export function otherNetworks(result: LeakResult): string[] {
  const home = homeOf(result);
  return unique(result.dns.filter((d) => !home.networks.has(networkOf(d))).map(ispName));
}

/** Country codes of the DNS servers abroad. */
export function abroadCountries(result: LeakResult): string[] {
  const home = homeOf(result);
  return unique(result.dns.filter((d) => tagOf(d, home) === 'abroad').map((d) => d.cc));
}

export type DnsGroup = { key: string; name: string; tag: Tag; rows: LeakRow[] };

/** DNS servers grouped by network, biggest group first; a group is 'abroad' if any of its servers is. */
export function groupDns(result: LeakResult): DnsGroup[] {
  const home = homeOf(result);
  const rank: Record<Tag, number> = { mine: 0, country: 1, abroad: 2 };
  const groups = new Map<string, DnsGroup>();
  for (const row of result.dns) {
    const key = networkOf(row);
    const tag = tagOf(row, home);
    const g = groups.get(key) ?? { key, name: ispName(row) || '-', tag, rows: [] };
    if (rank[tag] > rank[g.tag]) g.tag = tag;
    g.rows.push(row);
    groups.set(key, g);
  }
  return [...groups.values()].sort((a, b) => b.rows.length - a.rows.length);
}
