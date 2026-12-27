"use client";

import { useEffect, useRef } from "react";

/**
 * Renders the final value on the server (crawlers and no-JS users see "200+"),
 * then counts up from 0 the first time it scrolls into view.
 * Screen readers always get the static value.
 */
export function CountUp({ value, duration = 1600, replay = 0 }: { value: string; duration?: number; replay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const m = value.match(/^(\D*)(\d+)(.*)$/);
    if (!el || !m || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, pre, num, post] = m;
    const target = Number(num);
    let raf = 0;
    if (replay > 0) el.textContent = `${pre}0${post}`;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        el.textContent = `${pre}${Math.round(target * (1 - Math.pow(1 - p, 4)))}${post}`;
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      el.textContent = `${pre}0${post}`;
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration, replay]);

  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums">{value}</span>
      <span className="sr-only">{value}</span>
    </>
  );
}
