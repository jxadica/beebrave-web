"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Native scroll-snap carousel: swipe on touch, shift+wheel / arrow keys on the
 * focused track, prev/next buttons and dots. Auto-slides (and loops) until the
 * visitor hovers, focuses, touches or the tab is hidden; respects reduced motion.
 */
export function Carousel({ label, prev, next, children, interval = 5000 }: { label: string; prev: string; next: string; children: ReactNode; interval?: number }) {
  const track = useRef<HTMLUListElement>(null);
  const paused = useRef(false);
  const resume = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [tick, setTick] = useState(0); // restarts the progress bar

  const smooth = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth") as ScrollBehavior;
  const stepOf = (el: HTMLElement) => {
    const card = el.firstElementChild as HTMLElement | null;
    return card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
  };

  const go = useCallback((dir: 1 | -1, wrap = false) => {
    const el = track.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    if (wrap && dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: smooth() });
    else if (wrap && dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: smooth() });
    else el.scrollBy({ left: dir * stepOf(el), behavior: smooth() });
    setTick((t) => t + 1);
  }, []);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: i * stepOf(el), behavior: smooth() });
    pause(8000);
  };

  const pause = (resumeAfter = 0) => {
    paused.current = true;
    clearTimeout(resume.current);
    if (resumeAfter) resume.current = setTimeout(() => { paused.current = false; setTick((t) => t + 1); }, resumeAfter);
  };

  // dots follow the scroll position
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const sync = () => {
      const step = stepOf(el);
      const max = Math.max(0, el.scrollWidth - el.clientWidth);
      setPages(Math.max(1, Math.round(max / step) + 1));
      setPage(Math.min(Math.round(el.scrollLeft / step), Math.round(max / step)));
    };
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => { el.removeEventListener("scroll", sync); window.removeEventListener("resize", sync); };
  }, []);

  // auto-slide
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (paused.current || document.hidden) return;
      go(1, true);
    }, interval);
    return () => clearInterval(id);
  }, [go, interval]);

  useEffect(() => () => clearTimeout(resume.current), []);

  const btn = "grid h-12 w-12 place-items-center rounded-full border-2 border-ink text-ink transition-all hover:-translate-y-0.5 hover:bg-ink hover:text-brand active:scale-95";
  const manual = (dir: 1 | -1) => { pause(8000); go(dir, true); };

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => pause()}
      onMouseLeave={() => { paused.current = false; }}
      onFocus={() => pause()}
      onBlur={() => { paused.current = false; }}
      onTouchStart={() => pause(8000)}
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="-ml-1 flex items-center" role="group" aria-label={label}>
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`${i + 1} / ${pages}`}
              aria-current={i === page}
              className="group grid h-11 place-items-center px-1"
            >
              <span className={`block h-2.5 rounded-full transition-all duration-500 ${i === page ? "w-8 bg-brand" : "w-2.5 bg-ink/20 group-hover:bg-ink/40"}`} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => manual(-1)} className={btn} aria-label={prev}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
          </button>
          <button type="button" onClick={() => manual(1)} className={btn} aria-label={next}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
        </div>
      </div>
      <ul
        ref={track}
        tabIndex={0}
        aria-label={label}
        aria-live="off"
        data-tick={tick}
        className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 -mt-3 px-4 pb-8 pt-3 outline-offset-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0"
      >
        {children}
      </ul>
    </section>
  );
}
