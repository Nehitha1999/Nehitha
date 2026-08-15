import { useEffect, useRef } from 'react';

/**
 * Mouse-follow glow that lives behind content. Pointer position is tracked via
 * a CSS variable on a ref so React doesn't re-render on every mouse move.
 */
export default function MouseGlow() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(pointer: coarse)').matches) return; // skip on touch

    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--mx', `${e.clientX}px`);
        el.style.setProperty('--my', `${e.clientY}px`);
      });
    };
    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] hidden md:block"
      style={{
        background:
          'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(43,188,242,0.08), transparent 60%)',
      }}
    />
  );
}
