"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Sets --mx/--my (pointer position in px) and --px/--py (-0.5…0.5) on its box,
 * used by the `spotlight` and `parallax-*` utilities. Only for fine pointers
 * and when the user hasn't asked for reduced motion; otherwise it's a plain div.
 */
export function Spotlight({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        el.style.setProperty("--mx", `${x}px`);
        el.style.setProperty("--my", `${y}px`);
        el.style.setProperty("--px", (x / r.width - 0.5).toFixed(3));
        el.style.setProperty("--py", (y / r.height - 0.5).toFixed(3));
      });
    };
    el.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
