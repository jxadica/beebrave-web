"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { href, t, type Locale } from "@/lib/i18n";
import { dashboard as D } from "@/content/dashboard";
import { Kicker, Arrow } from "./ui-bits";

const SIDES = ["mentee", "mentor"] as const;
type Side = (typeof SIDES)[number];

/** Introduces the Dashboard: both screens stacked like cards, the chosen side in front.
 *  Shared by Home, With Youth and Join Us. */
export function DashboardIntro({ lang, url, className = "" }: { lang: Locale; url: string; className?: string }) {
  const [side, setSide] = useState<Side>("mentee");
  const current = D[side];
  return (
    <section id="dashboard" className={`scroll-mt-24 px-3 py-6 sm:px-4 md:py-8 ${className}`}>
      <div className="relative isolate overflow-hidden rounded-[28px] bg-brand py-10 text-ink md:py-12">
        <div aria-hidden="true" className="absolute -left-24 -top-24 -z-10 h-96 w-96 bg-white/20 petal-br" />
        <div aria-hidden="true" className="absolute -bottom-32 -right-20 -z-10 h-[420px] w-[420px] bg-ink/10 petal-tl" />

        <div className="container-bb grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Kicker>{t(D.eyebrow, lang)}</Kicker>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.05] tracking-tight md:text-[2.6rem]">{t(D.title, lang)}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/80">{t(D.lead, lang)}</p>

            <div role="group" aria-label={t(D.switchLabel, lang)} className="relative mt-6 inline-grid grid-cols-2 rounded-full bg-ink p-1.5">
              <span aria-hidden="true" className={`absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full bg-white motion-safe:transition-transform motion-safe:duration-500 ${side === "mentor" ? "translate-x-full" : ""}`} />
              {SIDES.map((s) => (
                <button key={s} type="button" onClick={() => setSide(s)} aria-pressed={side === s}
                  className={`relative min-h-11 rounded-full px-5 text-sm font-bold transition-colors ${side === s ? "text-ink" : "text-white/80 hover:text-white"}`}>
                  {t(D[s].tab, lang)}
                </button>
              ))}
            </div>

            <p className="mt-6 text-sm font-bold leading-snug">{t(current.text, lang)}</p>
            <ul key={side} className="mt-3 grid gap-2 sm:grid-cols-2">
              {current.items.map((item, n) => (
                <li key={item.az} className="anim-rise flex items-center gap-3 rounded-2xl bg-white px-3 py-2.5 text-[13px] font-semibold leading-snug" style={{ ["--d" as string]: `${n * 0.07}s` }}>
                  <span aria-hidden="true" className={`grid h-8 w-8 shrink-0 place-items-center bg-ink text-xs font-extrabold text-brand ${n % 2 ? "petal-tr" : "petal-bl"}`}>{n + 1}</span>
                  {t(item, lang)}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={url} className="btn-dark">{t(D.open, lang)} <Arrow /></a>
              {side === "mentor" && <Link href={`${href("/with-youth", lang)}#plans`} className="btn-light">{t(D.mentor.plans, lang)} <Arrow /></Link>}
            </div>
          </div>

            {/* card stack: the back card is also clickable; keyboard users have the switch above */}
            <div className="reveal relative aspect-[5/3] w-full">
              {SIDES.map((s) => {
                const front = side === s;
                return (
                  <div key={s} onClick={() => setSide(s)} aria-hidden={!front}
                    className={`absolute w-[89%] overflow-hidden rounded-xl bg-ink p-1 shadow-[0_30px_60px_-24px_rgb(15_23_42/.65)] motion-safe:transition-all motion-safe:duration-700 motion-safe:ease-[cubic-bezier(.2,.8,.2,1)] sm:rounded-3xl sm:p-2 ${
                      front ? "left-0 top-[11%] z-20 -rotate-1" : "left-[11%] top-0 z-10 rotate-2 cursor-pointer hover:-translate-y-2"}`}>
                    <div aria-hidden="true" className="flex gap-1 px-2 pb-1 pt-0.5 sm:gap-1.5 sm:pb-2 sm:pt-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand sm:h-2.5 sm:w-2.5" />
                      <span className="h-1.5 w-1.5 rounded-full bg-white/40 sm:h-2.5 sm:w-2.5" />
                      <span className="h-1.5 w-1.5 rounded-full bg-white/40 sm:h-2.5 sm:w-2.5" />
                    </div>
                    <div className="relative aspect-[1554/816] overflow-hidden rounded-lg bg-[#fdf6ec] sm:rounded-2xl">
                      <Image src={`/images/dashboard-${s}.webp`} alt={t(D[s].shotAlt, lang)} fill quality={88}
                        sizes="(min-width:1024px) 640px, 88vw" className="object-contain object-top" />
                      <div aria-hidden="true" className={`absolute inset-0 bg-ink transition-opacity duration-700 ${front ? "opacity-0" : "opacity-30"}`} />
                    </div>
                  </div>
                );
              })}
              {side === "mentor" && (
              <p className="anim-float absolute -bottom-3 right-0 z-30 max-w-[11rem] bg-white px-4 py-3 text-xs font-extrabold leading-snug shadow-xl sm:max-w-[15rem] sm:px-7 sm:py-5 sm:text-base md:bottom-4" style={{ borderRadius: "999px 999px 999px 8px" }}>
                {t(D.mentor.badge, lang)}
              </p>
            )}
            </div>
        </div>
      </div>
    </section>
  );
}
