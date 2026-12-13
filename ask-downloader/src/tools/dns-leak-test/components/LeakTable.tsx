// A list of IP rows (your public IP, or the DNS servers): IP, network, location.
// On phones each row is a small card; from sm up, a 3-column grid.
import { useMemo } from 'react';
import type { Strings } from '../i18n/en';
import type { LeakRow } from '../lib/api';
import { ispName, networkOf } from '../lib/verdict';

export default function LeakTable({ t, lang, rows, own }: { t: Strings; lang: string; rows: LeakRow[]; own?: Set<string> }) {
  const country = useMemo(() => {
    try {
      const names = new Intl.DisplayNames([lang, 'en'], { type: 'region' });
      return (r: LeakRow) => (r.cc ? names.of(r.cc.toUpperCase()) ?? r.country : r.country);
    } catch {
      return (r: LeakRow) => r.country;
    }
  }, [lang]);

  return (
    <div className="mt-3">
      <div className="hidden sm:grid grid-cols-[13rem_1fr_1fr] gap-3 border-b border-[#efe6f8] pb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:border-[#2c2142] dark:text-slate-400">
        <span>{t.colIp}</span><span>{t.colIsp}</span><span>{t.colLocation}</span>
      </div>
      <ul className="divide-y divide-[#efe6f8] dark:divide-[#2c2142]">
        {rows.map((r, i) => {
          const mine = own?.has(networkOf(r));
          const place = [r.city, country(r)].filter(Boolean).join(', ');
          return (
            <li key={`${r.ip}-${i}`} className="grid gap-x-3 gap-y-0.5 py-3 sm:grid-cols-[13rem_1fr_1fr] sm:items-center">
              <span className="break-all font-mono text-sm font-bold text-slate-900 dark:text-white"><bdi dir="ltr">{r.ip}</bdi></span>
              <span className="min-w-0 text-sm text-slate-700 dark:text-slate-200">
                <span dir="ltr">{ispName(r) || '-'}</span>
                {own && (
                  <span className={`ms-2 inline-block rounded-full px-2 py-0.5 text-[11px] font-bold align-middle ${
                    mine
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                      : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
                  }`}>
                    {mine ? t.yourNetwork : t.otherNetwork}
                  </span>
                )}
              </span>
              <span className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">{place || '-'}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
