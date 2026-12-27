"use client";

import { useRef, useState, type ReactNode } from "react";
import { CountUp } from "@/components/home/CountUp";

/**
 * Soft impact tile: white card, petal icon badge, big number. Lifts on hover /
 * tap and replays the count-up.
 */
export function StatTile({ value, label, index, icon }: { value: string; label: string; index: number; icon: ReactNode }) {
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
      className="group relative h-full cursor-pointer overflow-hidden rounded-[28px] bg-white p-6 shadow-[0_10px_40px_-18px_rgb(15_23_42/.2)] ring-1 ring-ink/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-20px_rgb(249_160_27/.45)] sm:p-8"
    >
      <div aria-hidden="true" className="absolute -right-10 -top-10 h-32 w-32 bg-brand/10 transition-all duration-500 petal-bl group-hover:scale-150 group-hover:bg-brand/20" />
      <div className="relative flex items-center gap-4">
        <span aria-hidden="true" className={`grid h-14 w-14 shrink-0 place-items-center bg-brand text-ink transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110 ${index % 2 ? "petal-tr" : "petal-bl"}`}>{icon}</span>
        <dl>
          <dd className="text-5xl font-extrabold leading-none tracking-tight text-ink md:text-6xl"><CountUp value={value} replay={replay} /></dd>
        </dl>
      </div>
      <p className="relative mt-5 text-sm font-bold uppercase tracking-widest text-slate-600 transition-colors group-hover:text-ink">{label}</p>
      <span aria-hidden="true" className="absolute inset-x-8 bottom-0 h-1 origin-left scale-x-0 rounded-t-full bg-brand transition-transform duration-500 group-hover:scale-x-100" />
    </div>
  );
}
