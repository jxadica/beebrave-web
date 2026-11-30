"use client";

import { useRef, type ReactNode } from "react";

/**
 * Native scroll-snap carousel: swipe on touch, shift+wheel / arrow keys on the
 * focused track, plus prev/next buttons. No library, ~1 KB.
 */
export function Carousel({ label, prev, next, children }: { label: string; prev: string; next: string; children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: smooth ? "smooth" : "auto" });
  };
  const btn = "grid h-12 w-12 place-items-center rounded-full border-2 border-ink text-ink transition-colors hover:bg-ink hover:text-brand";

  return (
    <section aria-roledescription="carousel" aria-label={label}>
      <div className="mb-6 flex justify-end gap-2">
        <button type="button" onClick={() => go(-1)} className={btn} aria-label={prev}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
        </button>
        <button type="button" onClick={() => go(1)} className={btn} aria-label={next}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </button>
      </div>
      <ul
        ref={track}
        tabIndex={0}
        aria-label={label}
        className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pb-4 outline-offset-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0"
      >
        {children}
      </ul>
    </section>
  );
}
