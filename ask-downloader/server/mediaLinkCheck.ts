/**
 * Quick check that a media link really serves a video file to this server.
 *
 * Why: TikTok's page gives a "playAddr" link that only works with the
 * cookies TikTok set on that page visit. Our download proxy does not send
 * them, so TikTok answers 403 with a ~500-byte error page. Without this
 * check the site showed "504 Bytes" and the download failed, while
 * yt-dlp (which handles the cookies) was never tried.
 */
import { DESKTOP_USER_AGENT } from './extractorCommon.ts';

/** A real video is never this small; TikTok's 403 page is ~500 bytes. */
const MIN_VIDEO_BYTES = 10_000;

/** Asks for the first 1 KB with the same headers the download proxy uses
 * (User-Agent only). True only if the answer is a real, big-enough file. */
export async function isDownloadableMedia(url: string, timeoutMs = 6000): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': DESKTOP_USER_AGENT, Range: 'bytes=0-1023' },
      signal: controller.signal,
    });
    // Only the first bytes are needed; stop the rest of the body.
    res.body?.cancel().catch(() => {});
    if (!res.ok) return false;
    const type = (res.headers.get('content-type') || '').toLowerCase();
    if (type.startsWith('text/') || type.includes('json')) return false;
    // "bytes 0-1023/1234567" -> 1234567; without a range, use content-length.
    const total = Number(res.headers.get('content-range')?.split('/')[1] || res.headers.get('content-length') || 0);
    return total === 0 || total >= MIN_VIDEO_BYTES;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
