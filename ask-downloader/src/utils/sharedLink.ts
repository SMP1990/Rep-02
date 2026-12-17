import { detectPlatform, validateUniversalUrl, validateDailymotionUrl } from './validation.ts';

/**
 * The video link inside a shared address (`/?url=<video link>`), or null.
 * Anyone can write such an address, so only real links of the supported
 * platforms count; everything else opens the normal home page.
 */
export function readSharedVideoUrl(search: string): string | null {
  const raw = (new URLSearchParams(search).get('url') || '').trim();
  if (!/^https?:\/\//i.test(raw) || raw.length > 2000) return null;
  const platform = detectPlatform(raw);
  if (platform === 'unknown') return null;
  const check = platform === 'dailymotion' ? validateDailymotionUrl(raw) : validateUniversalUrl(raw);
  return check.isValid ? raw : null;
}
