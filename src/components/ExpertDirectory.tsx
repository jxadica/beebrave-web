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
                className={`rounded-full px-4 py-2 text-sm font-bold ${type === k ? "bg-ink text-white" : "bg-slate-100 text-ink"}`}>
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

      <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {experts.map((e) => {
          const src = media(e.photo);
          const show = visible.includes(e);
          return (
            <li key={e.slug} hidden={!show}>
              <Link href={`${base}/experts/${e.slug}/`} className="group block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 hover:shadow-md">
                <div className="relative aspect-square bg-gradient-to-br from-brand-soft to-slate-100">
                  {src ? (
                    <Image src={src} alt={e.name} fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover object-top" />
                  ) : (
                    <span className="absolute inset-0 grid place-items-center text-5xl font-extrabold text-brand/60" aria-hidden="true">{e.name.charAt(0)}</span>
                  )}
                </div>
                <div className="p-4">
                  <p className="font-bold group-hover:text-brand-dark">{e.name}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">{typeLabels[e.type]}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
