// Country names in the reader's language ("us" -> "United States" / "امریکہ").
import { useMemo } from 'react';

export function useCountryName(lang: string): (cc: string, fallback?: string) => string {
  return useMemo(() => {
    try {
      const names = new Intl.DisplayNames([lang, 'en'], { type: 'region' });
      return (cc: string, fallback = '') => (cc ? names.of(cc.toUpperCase()) ?? fallback : fallback);
    } catch {
      return (cc: string, fallback = '') => fallback || cc.toUpperCase();
    }
  }, [lang]);
}
