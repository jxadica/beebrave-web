"use client";

import { useRef, useState } from "react";
import { CountUp } from "./CountUp";

/**
 * Impact figure card: lifts and glows on hover / tap, and replays the count-up
 * (at most once per animation, so it never flickers).
 */
export function StatCard({ value, label }: { value: string; label: string }) {
  const [replay, setReplay] = useState(0);
  const busy = useRef(false);

  const play = () => {
    if (busy.current) return;
    busy.current = true;
    setReplay((r) => r + 1);
    setTimeout(() => { busy.current = false; }, 1700);
  };

  return (
    <div
      onMouseEnter={play}
      onClick={play}
      className="group relative flex cursor-pointer flex-col-reverse rounded-3xl px-6 py-8 transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.07] hover:shadow-[0_20px_50px_-20px_rgb(249_160_27/.45)] active:scale-[0.98]"
    >
      <dt className="mx-auto mt-4 max-w-[16rem] text-sm font-semibold uppercase tracking-widest text-slate-300 transition-colors group-hover:text-white">{label}</dt>
      <dd className="text-6xl font-extrabold tracking-tight text-brand transition-transform duration-500 group-hover:scale-110 md:text-7xl">
        <CountUp value={value} replay={replay} />
      </dd>
      <span aria-hidden="true" className="absolute inset-x-10 bottom-3 h-1 origin-center scale-x-0 rounded-full bg-brand transition-transform duration-500 group-hover:scale-x-100" />
    </div>
  );
}
