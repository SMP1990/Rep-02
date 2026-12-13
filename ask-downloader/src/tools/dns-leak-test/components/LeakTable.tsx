// A list of IP rows: IP, network, location. On phones each row is a small
// card; from sm up, a 3-column grid. `header` off inside a DNS group.
import type { Strings } from '../i18n/en';
import type { LeakRow } from '../lib/api';
import { useCountryName } from '../lib/countryName';
import { ispName } from '../lib/verdict';

export default function LeakTable({ t, lang, rows, header = true }: { t: Strings; lang: string; rows: LeakRow[]; header?: boolean }) {
  const country = useCountryName(lang);

  return (
    <div className="mt-3">
      {header && (
        <div className="hidden sm:grid grid-cols-[13rem_1fr_1fr] gap-3 border-b border-[#efe6f8] pb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:border-[#2c2142] dark:text-slate-400">
          <span>{t.colIp}</span><span>{t.colIsp}</span><span>{t.colLocation}</span>
        </div>
      )}
      <ul className="divide-y divide-[#efe6f8] dark:divide-[#2c2142]">
        {rows.map((r, i) => {
          const place = [r.city, country(r.cc, r.country)].filter(Boolean).join(', ');
          return (
            <li key={`${r.ip}-${i}`} className="grid gap-x-3 gap-y-0.5 py-2.5 sm:grid-cols-[13rem_1fr_1fr] sm:items-center">
              <span className="break-all font-mono text-sm font-bold text-slate-900 dark:text-white"><bdi dir="ltr">{r.ip}</bdi></span>
              <span className="min-w-0 text-sm text-slate-700 dark:text-slate-200"><bdi dir="ltr">{ispName(r) || '-'}</bdi></span>
              <span className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">{place || '-'}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
