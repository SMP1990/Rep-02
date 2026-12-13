// The verdict box, then your public IP, then the DNS servers by network.
import { CircleAlert, ShieldAlert, ShieldCheck } from 'lucide-react';
import { fill, type Strings } from '../i18n/en';
import type { LeakResult } from '../lib/api';
import { useCountryName } from '../lib/countryName';
import { abroadCountries, homeOf, ispName, otherNetworks, verdictOf } from '../lib/verdict';
import DnsGroups from './DnsGroups';
import LeakTable from './LeakTable';

const CARD = 'mt-5 rounded-3xl bg-white/90 p-4 sm:p-6 shadow-xl shadow-[#6d46b8]/10 dark:bg-[#17112a]';
const GREEN = 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
const AMBER = 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200';
const RED = 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200';

export default function Results({ t, lang, result }: { t: Strings; lang: string; result: LeakResult }) {
  const country = useCountryName(lang);
  const verdict = verdictOf(result);
  // "Tzulo Inc." + the sentence's own "." would read "Inc.." (owner, 2026-12-14);
  // only a doubled dot is cut, so "(Tzulo Inc.)" keeps its dot.
  const tidy = (text: string) => text.replace(/(?<!\.)\.\.(?!\.)/g, '.');
  const ownNames = [...new Set(result.ips.map(ispName))].join(', ');
  const homeCountries = [...homeOf(result).countries].map((cc) => country(cc)).join(', ');

  const box = {
    same: { cls: GREEN, Icon: ShieldCheck, title: t.verdictSame, desc: tidy(fill(t.verdictSameDesc, { list: ownNames })) },
    country: { cls: GREEN, Icon: ShieldCheck, title: t.verdictSame, desc: tidy(fill(t.verdictCountryDesc, { list: otherNetworks(result).join(', '), country: homeCountries })) },
    other: { cls: AMBER, Icon: ShieldAlert, title: t.verdictOther, desc: fill(t.verdictOtherDesc, { list: abroadCountries(result).map((cc) => country(cc)).join(', '), country: homeCountries }) },
    none: { cls: RED, Icon: CircleAlert, title: t.verdictNone, desc: t.verdictNoneDesc },
  }[verdict];

  return (
    <div aria-live="polite">
      <div className={`mt-5 flex gap-3 rounded-3xl border-2 p-4 sm:p-5 ${box.cls}`}>
        <box.Icon className="mt-0.5 h-7 w-7 shrink-0" aria-hidden="true" />
        <div>
          <h2 className="font-heading text-lg sm:text-xl font-extrabold">{box.title}</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{box.desc}</p>
        </div>
      </div>

      {result.ips.length > 0 && (
        <div className={CARD}>
          <h2 className="font-heading text-lg font-extrabold text-slate-900 dark:text-white">{t.ipTitle}</h2>
          <LeakTable t={t} lang={lang} rows={result.ips} />
        </div>
      )}

      {result.dns.length > 0 && (
        <div className={CARD}>
          <h2 className="flex flex-wrap items-center gap-2 font-heading text-lg font-extrabold text-slate-900 dark:text-white">
            {t.dnsTitle}
            <span className="rounded-full bg-[#f1e9fb] px-2.5 py-0.5 text-xs font-bold text-[#6d46b8] dark:bg-[#261b3b] dark:text-[#d1b9f7]">
              {fill(t.dnsCount, { n: result.dns.length })}
            </span>
          </h2>
          <DnsGroups t={t} lang={lang} result={result} />
        </div>
      )}
    </div>
  );
}
