"use client";

import { useEffect, useRef, useState } from "react";

type Step = { title: string; text: string };

/**
 * Interactive roadmap: click / hover / focus a step to highlight it, the
 * progress line fills up to it, and it auto-plays until the visitor interacts.
 * All step text stays in the HTML (inactive steps are only dimmed).
 */
export function RoadmapSteps({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [scrollMode, setScrollMode] = useState(false);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const n = steps.length;

  // touch / narrow screens have no hover: follow the scroll instead
  useEffect(() => {
    const mq = window.matchMedia("(hover: none), (max-width: 1023px)");
    const sync = () => setScrollMode(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!scrollMode) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(items.current.indexOf(e.target as HTMLLIElement));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [scrollMode]);

  useEffect(() => {
    if (!auto || scrollMode) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % n), 3500);
    return () => clearInterval(t);
  }, [auto, scrollMode, n]);

  const pick = (i: number) => { setAuto(false); setActive(i); };
  const hoverPick = (i: number) => { if (!scrollMode) pick(i); };

  return (
    <div className="relative mt-16">
      {/* horizontal progress track (desktop) */}
      <div aria-hidden="true" className="absolute left-8 right-8 top-8 hidden h-0.5 bg-white/10 lg:block">
        <div className="h-full bg-brand transition-[width] duration-700 ease-out" style={{ width: `${(active / (n - 1)) * 100}%` }} />
      </div>
      <ol className="relative grid gap-10 pl-16 lg:grid-cols-4 lg:gap-6 lg:pl-0">
        {steps.map((s, i) => {
          const on = i === active;
          const done = i < active;
          return (
            <li key={s.title} ref={(el) => { items.current[i] = el; }} className="reveal relative">
              {/* vertical connector (mobile) */}
              {i < n - 1 && (
                <span aria-hidden="true" className="absolute -left-[41px] top-12 -bottom-10 w-0.5 bg-white/10 lg:hidden">
                  <span className={`block w-full bg-brand transition-[height] duration-700 ${done ? "h-full" : "h-0"}`} />
                </span>
              )}
              <button
                type="button"
                aria-current={on ? "step" : undefined}
                onClick={() => pick(i)}
                onMouseEnter={() => hoverPick(i)}
                onFocus={() => hoverPick(i)}
                className="group block w-full cursor-pointer text-left focus-visible:outline-none"
              >
                <span
                  className={`absolute -left-16 top-0 z-10 grid h-12 w-12 place-items-center text-lg font-extrabold transition-all duration-500 lg:static lg:h-16 lg:w-16 lg:text-2xl ${
                    i % 2 ? "petal-tr" : "petal-bl"
                  } ${on ? "scale-110 bg-brand text-ink shadow-[0_0_0_6px_rgb(249_160_27/.25)]" : done ? "bg-brand/80 text-ink" : "bg-white text-ink"}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={`block rounded-2xl transition-all duration-500 lg:mt-5 lg:p-4 lg:-mx-4 ${on ? "lg:bg-white/10" : "lg:bg-transparent"}`}>
                  <span className={`block text-lg font-bold transition-colors duration-300 ${on ? "text-brand" : "text-white"}`}>{s.title}</span>
                  <span className={`mt-2 block text-[15px] leading-relaxed transition-colors duration-300 ${on ? "text-slate-200" : "text-slate-400"}`}>{s.text}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
