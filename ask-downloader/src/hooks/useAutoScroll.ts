import { RefObject, useEffect } from 'react';

/**
 * Moves a horizontal swipe row on by one item every few seconds and goes back to
 * the start after the last one. It does nothing when the row has nothing to
 * scroll (e.g. the desktop grid) or when the visitor asked for reduced motion.
 * Touch, mouse wheel, hover or keyboard focus pause it for a while, so the
 * visitor can still swipe by hand. Works in right-to-left languages too.
 */
export function useAutoScroll(ref: RefObject<HTMLElement | null>, count: number, everyMs = 3000, pauseMs = 6000) {
  useEffect(() => {
    const el = ref.current;
    if (!el || count < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let pausedUntil = 0;
    const pause = () => { pausedUntil = Date.now() + pauseMs; };
    const events = ['pointerdown', 'touchstart', 'wheel', 'mouseenter', 'focusin'] as const;
    events.forEach((e) => el.addEventListener(e, pause, { passive: true }));

    const timer = window.setInterval(() => {
      if (document.hidden || Date.now() < pausedUntil) return;
      const max = el.scrollWidth - el.clientWidth;
      if (max < 2) return;
      const [a, b] = el.children as unknown as HTMLElement[];
      if (!a || !b) return;
      const step = Math.abs(b.offsetLeft - a.offsetLeft);
      const sign = getComputedStyle(el).direction === 'rtl' ? -1 : 1;
      if (Math.abs(el.scrollLeft) >= max - 2) el.scrollTo({ left: 0, behavior: 'smooth' });
      else el.scrollBy({ left: sign * step, behavior: 'smooth' });
    }, everyMs);

    return () => {
      window.clearInterval(timer);
      events.forEach((e) => el.removeEventListener(e, pause));
    };
  }, [ref, count, everyMs, pauseMs]);
}
