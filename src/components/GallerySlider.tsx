"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Img } from "./Img";

export type Photo = { id: number; src: string; alt: string };
export type GalleryLabels = { prev: string; next: string; open: string; close: string; label: string };

// ---- mosaic layouts -------------------------------------------------------
// Phones (< sm): 2 columns, first photo wide, the rest square (an odd last one goes wide).
// sm and up: 12 columns x 2 rows with explicit cells, so nothing reflows.
const TALL_L = "sm:col-start-1 sm:col-span-4 sm:row-start-1 sm:row-span-2";
const TALL_R = "sm:col-start-9 sm:col-span-4 sm:row-start-1 sm:row-span-2";
const LAYOUTS: Record<number, string[]> = {
  1: ["sm:col-start-1 sm:col-span-12 sm:row-start-1 sm:row-span-2"],
  2: ["sm:col-start-1 sm:col-span-6 sm:row-start-1 sm:row-span-2", "sm:col-start-7 sm:col-span-6 sm:row-start-1 sm:row-span-2"],
  3: ["sm:col-start-1 sm:col-span-6 sm:row-start-1 sm:row-span-2", "sm:col-start-7 sm:col-span-6 sm:row-start-1", "sm:col-start-7 sm:col-span-6 sm:row-start-2"],
  4: [TALL_L, "sm:col-start-5 sm:col-span-4 sm:row-start-1", "sm:col-start-5 sm:col-span-4 sm:row-start-2", TALL_R],
  5: [TALL_L, "sm:col-start-5 sm:col-span-4 sm:row-start-1", "sm:col-start-5 sm:col-span-2 sm:row-start-2", "sm:col-start-7 sm:col-span-2 sm:row-start-2", TALL_R],
};

function split(photos: Photo[], per = 5): Photo[][] {
  const pages = Math.ceil(photos.length / per);
  const base = Math.floor(photos.length / pages);
  const extra = photos.length % pages;
  let at = 0;
  return Array.from({ length: pages }, (_, i) => {
    const size = base + (i < extra ? 1 : 0);
    const chunk = photos.slice(at, at + size);
    at += size;
    return chunk;
  });
}

const Arrow = ({ dir }: { dir: "l" | "r" }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {dir === "l" ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
  </svg>
);

/**
 * Mosaic gallery: slides of up to five photos (arrows, dashes, swipe) and a
 * full-size viewer when a photo is clicked (Esc closes, arrow keys browse).
 */
export function GallerySlider({ photos, labels }: { photos: Photo[]; labels: GalleryLabels }) {
  const pages = split(photos);
  const offsets = pages.reduce<number[]>((acc, c, i) => [...acc, (acc[i - 1] ?? 0) + (pages[i - 1]?.length ?? 0)], []);
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const touch = useRef<number | null>(null);
  const last = pages.length - 1;
  const go = (n: number) => setPage(Math.max(0, Math.min(last, n)));

  return (
    <div role="region" aria-roledescription="carousel" aria-label={labels.label}>
      {pages.length > 1 && (
        <div className="mb-5 flex justify-end gap-2 sm:mb-6">
          <button type="button" onClick={() => go(page - 1)} disabled={page === 0} aria-label={labels.prev}
            className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink ring-1 ring-ink/10 transition hover:bg-brand disabled:opacity-35 disabled:hover:bg-white">
            <Arrow dir="l" />
          </button>
          <button type="button" onClick={() => go(page + 1)} disabled={page === last} aria-label={labels.next}
            className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white transition hover:bg-brand hover:text-ink disabled:opacity-35 disabled:hover:bg-ink disabled:hover:text-white">
            <Arrow dir="r" />
          </button>
        </div>
      )}

      <div
        className="overflow-hidden"
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touch.current == null) return;
          const d = e.changedTouches[0].clientX - touch.current;
          touch.current = null;
          if (Math.abs(d) > 50) go(page + (d < 0 ? 1 : -1));
        }}
      >
        <div className="flex transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)]" style={{ transform: `translateX(-${page * 100}%)` }}>
          {pages.map((chunk, pi) => {
            const cls = LAYOUTS[chunk.length];
            const rest = chunk.length - 1;
            return (
              <ul key={pi} aria-hidden={pi !== page} aria-label={`${pi + 1} / ${pages.length}`}
                className="grid w-full shrink-0 grid-cols-2 gap-2.5 sm:aspect-[16/10] sm:grid-cols-12 sm:grid-rows-2 sm:gap-3 lg:aspect-[16/8.5] lg:gap-4">
                {chunk.map((p, i) => {
                  const wideOnPhone = (i === 0 && chunk.length > 1) || (i === chunk.length - 1 && rest % 2 === 1 && i > 0);
                  return (
                    <li key={p.id} className={`group relative overflow-hidden rounded-2xl bg-slate-100 sm:aspect-auto sm:rounded-3xl ${wideOnPhone ? "col-span-2 aspect-[16/10]" : "aspect-square"} ${chunk.length === 1 ? "col-span-2 aspect-[16/10]" : ""} ${cls[i]}`}>
                      <Img src={p.src} alt="" fill sizes="(min-width:1024px) 40vw, (min-width:640px) 45vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      <button type="button" tabIndex={pi === page ? 0 : -1} onClick={() => setOpen(offsets[pi] + i)} aria-label={`${labels.open}${p.alt ? `: ${p.alt}` : ""}`}
                        className="absolute inset-0 cursor-zoom-in outline-offset-[-4px] focus-visible:outline-2 focus-visible:outline-brand">
                        <span aria-hidden="true" className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink opacity-0 shadow transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:hidden">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            );
          })}
        </div>
      </div>

      {pages.length > 1 && (
        <div className="mt-5 flex justify-center gap-1.5 sm:mt-6">
          {pages.map((_, i) => (
            <button key={i} type="button" onClick={() => go(i)} aria-label={`${i + 1} / ${pages.length}`} aria-current={i === page}
              className="grid h-6 place-items-center px-0.5">
              <span className={`block h-1 rounded-full transition-all duration-300 ${i === page ? "w-8 bg-ink" : "w-5 bg-slate-300"}`} />
            </button>
          ))}
        </div>
      )}

      {open !== null && <Lightbox photos={photos} index={open} setIndex={setOpen} labels={labels} />}
    </div>
  );
}

function Lightbox({ photos, index, setIndex, labels }: { photos: Photo[]; index: number; setIndex: (n: number | null) => void; labels: GalleryLabels }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touch = useRef<number | null>(null);
  const n = photos.length;
  const step = useCallback((d: number) => setIndex((index + d + n) % n), [index, n, setIndex]);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.body.style.overflow = prevOverflow; prevFocus?.focus?.(); };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab") { e.preventDefault(); closeRef.current?.focus(); } // focus stays on the close button
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, setIndex]);

  const p = photos[index];
  const navBtn = "absolute top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-brand hover:text-ink";
  // portal: a transformed ancestor (scroll-reveal) would otherwise trap position:fixed
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={p.alt || labels.label}
      className="fixed inset-0 z-[100] flex flex-col bg-ink/95 backdrop-blur-sm"
      onClick={() => setIndex(null)}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const d = e.changedTouches[0].clientX - touch.current;
        touch.current = null;
        if (Math.abs(d) > 50) step(d < 0 ? 1 : -1);
      }}>
      <div className="flex items-center justify-between px-4 py-3 text-white sm:px-6 sm:py-4" onClick={(e) => e.stopPropagation()}>
        <p className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-bold ring-1 ring-white/15">{index + 1} <span className="font-medium text-white/60">/ {n}</span></p>
        <button ref={closeRef} type="button" onClick={() => setIndex(null)} aria-label={labels.close}
          className="grid h-11 w-11 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 transition hover:bg-brand hover:text-ink">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      <div className="relative min-h-0 flex-1 px-3 pb-4 sm:px-16 sm:pb-8">
        <div className="relative h-full w-full" onClick={(e) => e.stopPropagation()}>
          <Img key={p.id} src={p.src} alt={p.alt} fill sizes="100vw" priority className="object-contain" />
        </div>
        {n > 1 && (
          <>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label={labels.prev} className={`${navBtn} left-2 sm:left-5`}><Arrow dir="l" /></button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label={labels.next} className={`${navBtn} right-2 sm:right-5`}><Arrow dir="r" /></button>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
