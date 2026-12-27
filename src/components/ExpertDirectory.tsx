"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { media } from "@/lib/media";

type Row = { slug: string; name: string; type: "junior" | "senior" | "facilitator"; title: string | null; photo: string | null; code: string | null };

/** Filterable list. All cards are in the server HTML; filtering only hides them. */
export function ExpertDirectory({
  experts, lang, typeLabels, allLabel, searchLabel, emptyLabel,
}: { experts: Row[]; lang: Locale; typeLabels: Record<Row["type"], string>; allLabel: string; searchLabel: string; emptyLabel: string }) {
  const [type, setType] = useState<"all" | Row["type"]>("all");
  const [q, setQ] = useState("");
  const types = useMemo(() => [...new Set(experts.map((e) => e.type))], [experts]);
  const norm = (s: string) => s.toLocaleLowerCase("az").normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/ə/g, "e");
  const visible = experts.filter((e) => (type === "all" || e.type === type) && (!q || norm(e.name).includes(norm(q))));
  const base = lang === "az" ? "" : "/en";

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {types.length > 1 ? (
          <div role="group" aria-label="Filter" className="flex flex-wrap gap-2">
            {(["all", ...types] as const).map((k) => (
              <button key={k} type="button" aria-pressed={type === k} onClick={() => setType(k)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${type === k ? "bg-ink text-white" : "bg-white text-ink ring-1 ring-ink/10 hover:bg-brand-soft"}`}>
                {k === "all" ? allLabel : typeLabels[k]}
              </button>
            ))}
          </div>
        ) : <span />}
        <label className="relative block sm:w-72">
          <span className="sr-only">{searchLabel}</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={searchLabel}
            className="w-full rounded-full border border-slate-300 px-5 py-3 text-base focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30" />
        </label>
      </div>

      {visible.length === 0 && <p className="mt-10 text-slate-600">{emptyLabel}</p>}

      <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {experts.map((e) => {
          const src = media(e.photo);
          const show = visible.includes(e);
          return (
            <li key={e.slug} hidden={!show}>
              <Link href={`${base}/experts/${e.slug}/`} className="group block h-full overflow-hidden rounded-[24px] bg-white p-2.5 shadow-[0_14px_38px_-24px_rgb(15_23_42/.4)] ring-1 ring-ink/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_-26px_rgb(249_160_27/.55)]">
                <div className="relative aspect-square overflow-hidden rounded-[18px] rounded-br-none bg-gradient-to-br from-brand-soft to-slate-100">
                  {src ? (
                    <Image src={src} alt={e.name} fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                  ) : (
                    <span className="absolute inset-0 grid place-items-center text-5xl font-extrabold text-brand/60" aria-hidden="true">{e.name.charAt(0)}</span>
                  )}
                  {e.code && <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-ink shadow">{e.code}</span>}
                </div>
                <div className="px-2 pb-2 pt-4">
                  <p className="font-bold leading-snug group-hover:text-brand-dark">{e.name}</p>
                  <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-brand-dark">{typeLabels[e.type]}</p>
                  {e.title && <p className="mt-1 line-clamp-2 text-sm text-slate-600">{e.title}</p>}
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
