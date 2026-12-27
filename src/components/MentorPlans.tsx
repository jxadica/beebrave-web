"use client";

import { useState } from "react";
import Link from "next/link";
import { href, t, type Locale } from "@/lib/i18n";
import { mentorPlans as P } from "@/content/mentor-plans";
import { Kicker, Arrow } from "./ui-bits";

const num = (n: number, lang: Locale) => (n % 1 ? n.toFixed(2) : String(n)).replace(".", lang === "az" ? "," : ".");

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-1 shrink-0 text-brand-dark"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

/** Mentor plans: yearly/monthly toggle, three plan cards, full comparison table. Shared by With Youth and Join Us. */
export function MentorPlans({ lang }: { lang: Locale }) {
  const [yearly, setYearly] = useState(true);
  return (
    <section id="plans" className="section relative scroll-mt-24 overflow-hidden">
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1/2 bg-dots mask-fade-b" />
      <div className="container-bb relative">
        <div className="reveal mx-auto max-w-3xl text-center">
          <Kicker>{t(P.eyebrow, lang)}</Kicker>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">{t(P.title, lang)}</h2>
          <p className="lead mx-auto mt-4">{t(P.lead, lang)}</p>

          <div role="group" aria-label={t(P.billing.label, lang)} className="mt-8 inline-flex rounded-full bg-slate-100 p-1.5 ring-1 ring-ink/10">
            {([[false, P.billing.monthly], [true, P.billing.yearly]] as const).map(([y, label]) => (
              <button key={String(y)} type="button" onClick={() => setYearly(y)} aria-pressed={yearly === y}
                className={`min-h-11 rounded-full px-5 text-sm font-bold transition ${yearly === y ? "bg-ink text-white shadow" : "text-ink/70 hover:text-ink"}`}>
                {t(label, lang)}
                {y && <span className={`ml-2 rounded-full px-2 py-0.5 text-[11px] ${yearly ? "bg-brand text-ink" : "bg-brand-soft text-brand-dark"}`}>{t(P.billing.save, lang)}</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {P.plans.map((p) => {
            const featured = "featured" in p && p.featured;
            const free = p.monthly === 0;
            const price = yearly ? p.yearly : p.monthly;
            return (
              <article key={p.id} className={`reveal relative flex flex-col rounded-[28px] p-7 md:p-8 ${featured ? "bg-ink text-white shadow-2xl lg:-mt-4 lg:mb-4" : "bg-white ring-1 ring-ink/10"}`}>
                {featured && <span className="absolute -top-3.5 left-7 rounded-full bg-brand px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-ink">{t(P.popular, lang)}</span>}
                <h3 className="text-2xl font-extrabold">{t(p.name, lang)}</h3>
                <p className={`mt-1 text-sm ${featured ? "text-white/70" : "text-muted"}`}>{t(p.who, lang)}</p>
                <p className="mt-6 flex items-end gap-1.5">
                  <span className="text-5xl font-extrabold leading-none">{num(price, lang)}</span>
                  <span className={`pb-1 text-sm font-bold ${featured ? "text-white/70" : "text-muted"}`}>AZN {t(yearly && !free ? P.perYear : P.perMonth, lang)}</span>
                </p>
                <p className={`mt-2 min-h-10 text-sm ${featured ? "text-white/70" : "text-muted"}`}>
                  {free ? "\u00A0" : yearly ? `${num(p.yearlyPerMonth!, lang)} AZN${t(P.perMonth, lang)} · ${t(P.billedYearly, lang)} · ${t(p.gift!, lang)}` : `${num(p.perMentee!, lang)} AZN: ${t(P.perMentee, lang).toLowerCase()} (${t(P.billing.yearly, lang).toLowerCase()})`}
                </p>
                <ul className="mt-6 flex-1 space-y-3 text-[15px]">
                  {p.highlights.map((h, i) => <li key={i} className="flex gap-2.5"><Check />{t(h, lang)}</li>)}
                </ul>
                <Link href={`${href("/join-us", lang)}#apply`} className={`mt-8 w-full justify-center ${featured ? "btn-brand" : free ? "btn-dark !bg-white !text-ink ring-2 ring-ink/80 hover:!bg-ink hover:!text-white" : "btn-dark"}`}>
                  {t(free ? P.startFree : P.trial, lang)} <Arrow />
                </Link>
              </article>
            );
          })}
        </div>
        <p className="reveal mx-auto mt-6 max-w-2xl text-center text-sm text-muted">{t(P.trialNote, lang)} {t(P.note, lang)}</p>
      </div>
    </section>
  );
}
