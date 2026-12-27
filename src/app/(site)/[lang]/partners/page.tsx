import Link from "next/link";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { partnersPage } from "@/content/pages";
import { getFaqs, getPartners, getSettings } from "@/lib/content";
import { FaqList, CtaBand, JsonLd, faqJsonLd } from "@/components/sections";
import { Img } from "@/components/Img";
import { CountUp } from "@/components/home/CountUp";
import { Spotlight } from "@/components/home/Spotlight";
import { Kicker, Arrow, Bee } from "@/components/ui-bits";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/partners", lang, title: partnersPage.meta.title, description: partnersPage.meta.description });
}

export default async function PartnersPage() {
  const lang = await getLang();
  const [partners, faqs, settings] = await Promise.all([getPartners(), getFaqs("partners"), getSettings()]);
  return (
    <>
      {/* ============================================================ HERO (partner orbit, no photo) */}
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <Spotlight className="relative overflow-hidden rounded-[28px] bg-ink text-white bg-grain">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="anim-drift absolute -left-[10%] -top-[30%] h-[80%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.34),transparent)]" />
            <div className="anim-drift-slow absolute -bottom-[35%] right-[5%] h-[80%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgb(234_88_12/.26),transparent)]" />
            <div className="absolute inset-0 bg-grid opacity-60 mask-radial" />
            <div className="absolute inset-0 bg-hive opacity-40 mask-radial" />
            <div className="spotlight absolute inset-0" />
          </div>
          <div className="container-bb relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
            <div>
              <div className="anim-rise"><Kicker dark>{t(partnersPage.hero.eyebrow, lang)}</Kicker></div>
              <h1 className="anim-rise mt-6 text-[2.15rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-[3.4rem]" style={{ ["--d" as string]: ".08s" }}>
                {t(partnersPage.hero.title, lang)}
              </h1>
              <p className="anim-rise mt-6 max-w-xl text-[15px] leading-relaxed text-slate-300 md:text-base" style={{ ["--d" as string]: ".16s" }}>
                {t(partnersPage.hero.text, lang)}
              </p>
              <div className="anim-rise mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: ".24s" }}>
                <a href={`mailto:${settings.email}`} className="btn-glow px-5 py-3">{t(partnersPage.cta.button, lang)} <Arrow /></a>
                <Link href="#list" className="btn-ghost px-5 py-3">{t(partnersPage.list.title, lang)}</Link>
              </div>
            </div>

            {/* real photo with a live partner counter */}
            <div className="relative mx-auto w-full max-w-[520px]">
              <div aria-hidden="true" className="absolute -inset-3 rounded-[34px] border-2 border-dashed border-brand/40" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] rounded-tr-[96px] bg-ink-2">
                <Img src={partnersPage.hero.image} alt="" fill priority sizes="(min-width:1024px) 520px, 90vw" className="object-cover" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white px-5 py-3 text-ink shadow-[0_18px_40px_-16px_rgb(0_0_0/.6)] sm:left-8">
                <span aria-hidden="true" className="grid h-11 w-11 place-items-center bg-brand petal-bl"><Bee className="h-7 w-7" /></span>
                <div>
                  <p className="text-2xl font-extrabold leading-none"><CountUp value={`${partners.length}+`} /></p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-600">{t(partnersPage.hero.count, lang)}</p>
                </div>
              </div>
            </div>
          </div>
        </Spotlight>
      </section>

      {/* ============================================================ PARTNERS (white + dots) */}
      <section className="section relative overflow-hidden" id="list">
        <div aria-hidden="true" className="absolute inset-0 bg-dots mask-radial opacity-70" />
        <div className="container-bb relative">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Kicker>{t(partnersPage.list.eyebrow, lang)}</Kicker>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">{t(partnersPage.list.title, lang)}</h2>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {partners.map((p, i) => (
              <li key={p.id} className="reveal">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[28px] bg-cream p-7 ring-1 ring-ink/5 transition-all duration-500 hover:-translate-y-2 hover:bg-white hover:shadow-[0_28px_60px_-26px_rgb(249_160_27/.5)]">
                  <div aria-hidden="true" className={`absolute -right-8 -top-8 h-28 w-28 bg-brand/20 transition-all duration-500 group-hover:scale-125 group-hover:bg-brand/90 ${i % 2 ? "petal-tl" : "petal-bl"}`} />
                  <div className="relative grid h-24 w-full place-items-center rounded-2xl bg-ink-2 p-4 shadow-sm">
                    <div className="relative h-full w-full">
                      <Img src={p.logo} alt={p.name} fill sizes="300px" className="object-contain" fallbackLabel={p.name} />
                    </div>
                  </div>
                  <h3 className="relative mt-6 text-xl">
                    {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 hover:text-brand-dark">{p.name}</a> : p.name}
                  </h3>
                  {p.description && <p className="relative mt-2 text-[15px] leading-relaxed text-slate-600">{t(p.description, lang)}</p>}
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================================================ BENEFITS (peach band) */}
      <section className="section relative overflow-hidden bg-brand-soft">
        <div aria-hidden="true" className="absolute inset-0 bg-hive-ink" />
        <div aria-hidden="true" className="anim-float absolute -left-14 top-16 h-52 w-52 bg-brand/25 petal-br" />
        <div aria-hidden="true" className="anim-float absolute -right-10 bottom-10 h-44 w-44 border-[3px] border-brand/40 petal-tl" />
        <div className="container-bb relative">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Kicker>{t(partnersPage.benefits.eyebrow, lang)}</Kicker>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">{t(partnersPage.benefits.title, lang)}</h2>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {partnersPage.benefits.items.map((b, i) => (
              <li key={b.title.az} className="reveal">
                <article className="group h-full rounded-[28px] bg-white p-7 shadow-[0_16px_44px_-24px_rgb(15_23_42/.35)] ring-1 ring-ink/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_-26px_rgb(249_160_27/.55)]">
                  <span className={`grid h-14 w-14 place-items-center bg-brand text-xl font-extrabold text-ink transition-transform duration-500 group-hover:rotate-6 ${i % 2 ? "petal-tr" : "petal-bl"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-5 text-lg">{t(b.title, lang)}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{t(b.text, lang)}</p>
                </article>
              </li>
            ))}
          </ul>
          <p className="reveal mt-10 text-center">
            <Link href={href("/for-youth", lang)} className="btn-dark">{t(partnersPage.benefits.all, lang)} <Arrow /></Link>
          </p>
        </div>
      </section>

      {/* ============================================================ CTA */}
      <CtaBand
        title={t(partnersPage.cta.title, lang)}
        text={t(partnersPage.cta.text, lang)}
        actions={<>
          <a href={`mailto:${settings.email}`} className="btn-dark">{t(partnersPage.cta.button, lang)}</a>
          <a href={`tel:${settings.phoneHref}`} className="btn-light">{t(ui.common.contactUs, lang)}</a>
        </>}
      />

      <FaqList faqs={faqs} lang={lang} />
      <JsonLd data={faqJsonLd(faqs, lang)} />
    </>
  );
}
