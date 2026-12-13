// The DNS servers grouped by network: one line per network (name, badge,
// count, countries/cities); a click opens its IP addresses. A VPN can give
// 50+ servers of one company, so the plain list was too long (owner, 2026-12-14).
import { ChevronDown } from 'lucide-react';
import { fill, type Strings } from '../i18n/en';
import type { LeakResult } from '../lib/api';
import { useCountryName } from '../lib/countryName';
import { groupDns, type Tag } from '../lib/verdict';
import LeakTable from './LeakTable';

const MAX_PLACES = 4;

export default function DnsGroups({ t, lang, result }: { t: Strings; lang: string; result: LeakResult }) {
  const country = useCountryName(lang);
  const badge: Record<Tag, { label: string; cls: string }> = {
    mine: { label: t.yourNetwork, cls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300' },
    country: { label: t.sameCountry, cls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300' },
    abroad: { label: t.otherCountry, cls: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300' },
  };

  return (
    <ul className="mt-3 space-y-2">
      {groupDns(result).map((g) => {
        const countries = [...new Set(g.rows.map((r) => country(r.cc, r.country)).filter(Boolean))];
        // A city with the country's own name (Hong Kong, Singapore) is not repeated.
        const cities = [...new Set(g.rows.filter((r) => r.city && r.city !== r.country && r.city !== country(r.cc, r.country)).map((r) => r.city))];
        const places = countries.length > 1 ? countries : cities.length ? cities : countries;
        const shown = places.slice(0, MAX_PLACES).join(', ') + (places.length > MAX_PLACES ? ` +${places.length - MAX_PLACES}` : '');
        const where = countries.length === 1 && places !== countries ? `${shown} (${countries[0]})` : shown;
        return (
          <li key={g.key}>
            <details className="group rounded-2xl border border-[#efe6f8] dark:border-[#2c2142]">
              <summary className="flex cursor-pointer list-none items-start gap-3 p-3 sm:p-4 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <bdi dir="ltr" className="font-bold text-slate-900 dark:text-white">{g.name}</bdi>
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${badge[g.tag].cls}`}>{badge[g.tag].label}</span>
                    <span className="rounded-full bg-[#f1e9fb] px-2 py-0.5 text-[11px] font-bold text-[#6d46b8] dark:bg-[#261b3b] dark:text-[#d1b9f7]">
                      {g.rows.length === 1 ? t.groupCountOne : fill(t.groupCount, { n: g.rows.length })}
                    </span>
                  </span>
                  <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">{where || '-'}</span>
                </span>
                <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-[#6d46b8] transition-transform group-open:rotate-180 dark:text-[#d1b9f7]" aria-hidden="true" />
              </summary>
              <div className="border-t border-[#efe6f8] px-3 pb-1 sm:px-4 dark:border-[#2c2142]">
                <LeakTable t={t} lang={lang} rows={g.rows} header={false} />
              </div>
            </details>
          </li>
        );
      })}
    </ul>
  );
}
