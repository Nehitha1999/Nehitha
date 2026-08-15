import { useEffect, useRef, useState } from 'react';

/**
 * Reveals children with a fade/slide when scrolled into view.
 * Uses IntersectionObserver; respects prefers-reduced-motion via CSS.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options?: { once?: boolean; threshold?: number; rootMargin?: string }
) {
  const ref = useRef<T | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          if (options?.once ?? true) obs.disconnect();
        }
      },
      {
        threshold: options?.threshold ?? 0.15,
        rootMargin: options?.rootMargin ?? '0px 0px -8% 0px',
      }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [options?.once, options?.threshold, options?.rootMargin]);

  return { ref, shown };
}
