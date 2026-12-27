"use client";

import { useRef, useState, type KeyboardEvent } from "react";

type Item = { title: string; text: string };

/**
 * "B-R-A-V-E" explorer: five big letters, click / tap / hover / arrow keys to
 * switch the value shown in the panel. Every panel is in the HTML (inactive
 * ones are `hidden`), so the copy stays indexable.
 */
export function BraveValues({ items, hint }: { items: Item[]; hint: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = items.length - 1;

  const onKey = (e: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: last };
    const n = keys[e.key];
    if (n === undefined) return;
    e.preventDefault();
    const i = n < 0 ? last : n > last ? 0 : n;
    setActive(i);
    tabs.current[i]?.focus();
  };

  return (
    <div>
      <p className="mb-5 text-center text-sm font-semibold text-slate-600">{hint}</p>
      <div role="tablist" aria-label="BRAVE" onKeyDown={onKey} className="mx-auto grid max-w-3xl grid-cols-5 gap-2 sm:gap-4">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <button
              key={it.title}
              ref={(el) => { tabs.current[i] = el; }}
              role="tab"
              id={`brave-t${i}`}
              aria-selected={on}
              aria-controls={`brave-p${i}`}
              aria-label={it.title}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onMouseEnter={() => matchMedia("(hover: hover)").matches && setActive(i)}
              className={`group relative grid aspect-square place-items-center overflow-hidden text-4xl font-extrabold transition-all duration-500 sm:text-6xl md:text-7xl ${
                i % 2 ? "petal-tr" : "petal-bl"
              } ${on ? "-translate-y-2 scale-105 bg-brand text-ink shadow-[0_18px_40px_-14px_rgb(249_160_27/.7)]" : "bg-ink text-white/90 hover:-translate-y-1 hover:bg-ink-2"}`}
            >
              <span aria-hidden="true">{it.title[0]}</span>
              <span aria-hidden="true" className={`absolute bottom-2 h-1 rounded-full bg-brand transition-all duration-500 ${on ? "w-0" : "w-4 opacity-60 group-hover:w-8"}`} />
            </button>
          );
        })}
      </div>

      <div className="relative mx-auto mt-8 max-w-3xl">
        {items.map((it, i) => (
          <div
            key={it.title}
            role="tabpanel"
            id={`brave-p${i}`}
            aria-labelledby={`brave-t${i}`}
            hidden={i !== active}
            tabIndex={0}
            className="anim-rise relative overflow-hidden rounded-[28px] bg-ink p-7 text-white bg-grain md:p-10"
          >
            <div aria-hidden="true" className="absolute -right-10 -top-14 h-52 w-52 bg-brand/90 petal-bl anim-float" />
            <p aria-hidden="true" className="text-outline pointer-events-none absolute bottom-[-1.5rem] right-6 text-[9rem] font-extrabold leading-none text-white/10 md:text-[12rem]">{it.title[0]}</p>
            <div className="relative max-w-xl">
              <p className="text-xs font-bold uppercase tracking-widest text-brand">{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</p>
              <h3 className="mt-3 text-2xl text-white md:text-3xl">{it.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-300 md:text-base">{it.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
