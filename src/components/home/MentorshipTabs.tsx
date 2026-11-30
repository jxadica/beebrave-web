"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";

type Item = { title: string; text: string };

/**
 * WAI-ARIA tabs (arrow keys, Home/End). All panels are in the HTML, so the
 * content is still indexed; inactive ones use the `hidden` attribute.
 */
export function MentorshipTabs({ items, cta, label }: { items: Item[]; cta: { href: string; label: string }; label: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const onKey = (e: KeyboardEvent) => {
    const last = items.length - 1;
    const keys: Record<string, number> = { ArrowDown: active + 1, ArrowRight: active + 1, ArrowUp: active - 1, ArrowLeft: active - 1, Home: 0, End: last };
    const next = keys[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const i = next < 0 ? last : next > last ? 0 : next;
    setActive(i);
    tabs.current[i]?.focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
      <div role="tablist" aria-orientation="vertical" aria-label={label} className="flex flex-col gap-2" onKeyDown={onKey}>
        {items.map((it, i) => {
          const on = i === active;
          return (
            <button
              key={it.title}
              ref={(el) => { tabs.current[i] = el; }}
              role="tab"
              id={`${id}-t${i}`}
              aria-selected={on}
              aria-controls={`${id}-p${i}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`group flex items-center gap-4 rounded-2xl px-4 py-3 text-left transition-all duration-300 ${
                on ? "bg-ink text-white shadow-[var(--shadow-card)]" : "bg-white/60 text-ink hover:bg-white"
              }`}
            >
              <span className={`grid h-10 w-10 shrink-0 place-items-center text-sm font-extrabold transition-colors petal-br ${on ? "bg-brand text-ink" : "bg-brand-soft text-ink"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[15px] font-bold leading-snug">{it.title}</span>
              <svg className={`ml-auto shrink-0 transition-transform ${on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          );
        })}
      </div>

      {items.map((it, i) => (
        <div
          key={it.title}
          role="tabpanel"
          id={`${id}-p${i}`}
          aria-labelledby={`${id}-t${i}`}
          hidden={i !== active}
          tabIndex={0}
          className="relative overflow-hidden rounded-[28px] bg-ink p-8 text-white bg-grain md:p-12"
        >
          <div aria-hidden="true" className="absolute -right-16 -top-16 h-64 w-64 bg-brand/90 petal-bl anim-float" />
          <div aria-hidden="true" className="absolute -bottom-10 right-24 h-28 w-28 border-2 border-white/15 petal-tr" />
          <div aria-hidden="true" className="absolute inset-0 bg-hive opacity-40 mask-radial" />
          <div className="relative anim-rise">
            <p aria-hidden="true" className="text-outline text-6xl font-extrabold leading-none text-white/40 md:text-7xl">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-5 max-w-md text-xl text-white md:text-2xl">{it.title}</h3>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-slate-300 md:text-base">{it.text}</p>
            <Link href={cta.href} className="btn-glow mt-8">{cta.label} <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      ))}
    </div>
  );
}
