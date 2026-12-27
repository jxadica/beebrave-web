"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

/** Swaps between /path/ (AZ) and /en/path/ (EN) for the current page. */
export function LangSwitch({ lang }: { lang: Locale }) {
  const pathname = usePathname() || "/";
  const base = pathname.replace(/^\/(en|az)(?=\/|$)/, "") || "/";
  const target = lang === "az" ? (base === "/" ? "/en/" : "/en" + base) : base;
  return (
    <Link
      href={target}
      hrefLang={lang === "az" ? "en" : "az"}
      className="grid h-11 min-w-11 place-items-center rounded-full bg-slate-100 px-3 text-[13px] font-bold transition-colors hover:bg-slate-200"
      aria-label={lang === "az" ? "English" : "Azərbaycan dili"}
    >
      {lang === "az" ? "EN" : "AZ"}
    </Link>
  );
}
