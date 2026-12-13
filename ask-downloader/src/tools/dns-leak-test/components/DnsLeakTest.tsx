// The DNS Leak Test: one button; the browser makes 50 test lookups
// (lib/runTest.ts), the server reads which DNS servers asked (server/dns/leak.ts).
import { useEffect, useRef, useState } from 'react';
import { Loader2, ShieldQuestion } from 'lucide-react';
import { fill, type Strings } from '../i18n/en';
import type { ErrorCode, LeakResult } from '../lib/api';
import { runLeakTest } from '../lib/runTest';
import Results from './Results';

const ERRORS: Record<ErrorCode, keyof Strings> = {
  'rate-limit': 'errRateLimit', busy: 'errBusy', failed: 'errFailed', network: 'errNetwork',
};
const LOOKUPS = 52; // 50 probes + the two "my IP" links

export default function DnsLeakTest({ t, lang }: { t: Strings; lang: string }) {
  const [busy, setBusy] = useState(false);
  const [part, setPart] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LeakResult | null>(null);
  const running = useRef<AbortController | null>(null);

  useEffect(() => () => running.current?.abort(), []);

  const run = async () => {
    running.current?.abort();
    const ctrl = new AbortController();
    running.current = ctrl;
    setBusy(true);
    setPart(0);
    setError(null);
    setResult(null);
    try {
      setResult(await runLeakTest(setPart, ctrl.signal));
    } catch (err: any) {
      if (err?.name === 'AbortError') return;
      setError(t[ERRORS[err?.message as ErrorCode] ?? 'errFailed']);
    } finally {
      if (running.current === ctrl) setBusy(false);
    }
  };

  const sent = Math.round(part * LOOKUPS);
  const status = !busy ? '' : part >= 1 ? t.reading : fill(t.progress, { n: Math.min(sent, 50), total: 50 });

  return (
    <section className="mx-auto w-full max-w-5xl px-4" aria-label={t.title}>
      <div className="rounded-3xl bg-white/90 p-5 sm:p-7 text-center shadow-xl shadow-[#6d46b8]/10 dark:bg-[#17112a]">
        <p className="mx-auto max-w-xl text-sm text-slate-600 dark:text-slate-300">{t.intro}</p>
        <button
          type="button"
          onClick={run}
          disabled={busy}
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#341d5b] dark:bg-gradient-to-r dark:from-[#4b2e83] dark:to-[#6d46b8] px-7 py-3 font-bold text-white shadow-lg shadow-[#6d46b8]/30 transition hover:brightness-110 active:scale-[0.98] disabled:opacity-70"
        >
          {busy ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <ShieldQuestion className="h-5 w-5" aria-hidden="true" />}
          {busy ? t.running : result || error ? t.again : t.start}
        </button>

        {busy && (
          <div className="mx-auto mt-5 max-w-md">
            <div className="h-2.5 overflow-hidden rounded-full bg-[#f1e9fb] dark:bg-[#261b3b]">
              <div className="h-full rounded-full bg-gradient-to-r from-[#6d46b8] to-[#a78bda] transition-[width] duration-200" style={{ width: `${Math.max(4, part * 100)}%` }} />
            </div>
          </div>
        )}
        <div role="status" aria-live="polite">
          {status && <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{status}</p>}
          {error && <p className="mx-auto mt-4 max-w-md rounded-xl bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">{error}</p>}
        </div>
      </div>

      {result && <Results t={t} lang={lang} result={result} />}
      <p className="mt-4 text-center text-xs text-slate-400 dark:text-slate-500" dir="ltr">{t.poweredBy}</p>
    </section>
  );
}
