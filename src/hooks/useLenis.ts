import { useCallback } from 'react';

/**
 * Native scroll helper that respects CSS `scroll-margin-top`, browser trackpad physics,
 * drawer scroll locking, and `prefers-reduced-motion` without hijacking wheel events.
 */
export function useSmoothScroll() {
  const scrollToSection = useCallback((target: string) => {
    const el = document.querySelector<HTMLElement>(target);
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  return { scrollToSection };
}
