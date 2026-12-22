'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Counts up to a value like "8.93", "300+" or "3" when it scrolls into view.
 * The server render (and reduced-motion users) get the final value directly.
 */
export function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const match = value.match(/^([\d.]+)(.*)$/);
  const target = match ? parseFloat(match[1]!) : NaN;
  const decimals = match?.[1]!.split('.')[1]?.length ?? 0;
  const suffix = match?.[2] ?? '';

  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || Number.isNaN(target) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 4);
          setDisplay(`${(target * eased).toFixed(decimals)}${t === 1 ? suffix : ''}`);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );

    // Only animate if the number starts off-screen; otherwise just show it.
    const r = el.getBoundingClientRect();
    if (r.top > window.innerHeight) {
      setDisplay(`${(0).toFixed(decimals)}`);
      io.observe(el);
    }
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, decimals, suffix, duration]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {display}
      </span>
    </>
  );
}
