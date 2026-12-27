import Link from "next/link";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { withYouth } from "@/content/pages";
import { getFaqs, getFeaturedExperts, getGallery, getSettings } from "@/lib/content";
import { ExpertCard, Gallery, FaqList, CtaBand, JsonLd, faqJsonLd } from "@/components/sections";
import { Img } from "@/components/Img";
import { MentorPlans } from "@/components/MentorPlans";
import { Spotlight } from "@/components/home/Spotlight";
import { RoadmapSteps } from "@/components/home/RoadmapSteps";
import { Kicker, Arrow, Bee } from "@/components/ui-bits";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/with-youth", lang, title: withYouth.meta.title, description: withYouth.meta.description, image: withYouth.hero.image });
}

export default async function WithYouthPage() {
  const lang = await getLang();
  const [experts, gallery, faqs, settings] = await Promise.all([getFeaturedExperts(), getGallery("with-youth"), getFaqs("with-youth"), getSettings()]);
  return (
    <>
      {/* ============================================================ HERO (round photo + orbit rings) */}
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <Spotlight className="relative overflow-hidden rounded-[28px] bg-ink text-white bg-grain">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="anim-drift absolute -left-[10%] -top-[30%] h-[80%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.34),transparent)]" />
            <div className="anim-drift-slow absolute -bottom-[35%] right-[5%] h-[80%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgb(234_88_12/.26),transparent)]" />
            <div className="absolute inset-0 bg-grid opacity-60 mask-radial" />
            <div className="absolute inset-0 bg-hive opacity-40 mask-radial" />
            <div className="spotlight absolute inset-0" />
          </div>
          <div className="container-bb relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
            <div className="lg:order-2">
              <div className="anim-rise"><Kicker dark>{t(withYouth.hero.eyebrow, lang)}</Kicker></div>
              <h1 className="anim-rise mt-6 text-[2.15rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-[3.4rem]" style={{ ["--d" as string]: ".08s" }}>
                {t(withYouth.hero.title, lang)}
              </h1>
              <p className="anim-rise mt-6 max-w-xl text-[15px] leading-relaxed text-slate-300 md:text-base" style={{ ["--d" as string]: ".16s" }}>
                {t(withYouth.hero.text, lang)}
              </p>
              <div className="anim-rise mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: ".24s" }}>
                <Link href={href("/join-us", lang)} className="btn-glow px-5 py-3">{t(withYouth.hero.primary, lang)} <Arrow /></Link>
                <Link href="#pool" className="btn-ghost px-5 py-3">{t(withYouth.hero.secondary, lang)}</Link>
              </div>
            </div>

            <div className="relative mx-auto aspect-square w-full max-w-[420px] lg:order-1 lg:max-w-[460px]">
              <div aria-hidden="true" className="absolute inset-0 rounded-full border-2 border-dashed border-brand/50" />
              <div aria-hidden="true" className="absolute inset-[7%] rounded-full border border-white/15" />
              <div className="absolute inset-[12%] overflow-hidden rounded-full bg-ink-2 ring-4 ring-brand/80">
                <Img src={withYouth.hero.image} alt="" fill priority sizes="(min-width:1024px) 400px, 80vw" className="object-cover" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
              </div>
              <div aria-hidden="true" className="anim-float absolute right-[4%] top-[10%] grid h-[18%] w-[18%] place-items-center bg-brand petal-bl shadow-xl">
                <Bee className="h-[60%] w-[60%]" />
              </div>
              <div aria-hidden="true" className="anim-drift absolute bottom-[8%] left-[2%] grid h-[15%] w-[15%] place-items-center bg-white petal-tr shadow-xl">
                <svg viewBox="0 0 24 24" className="h-[55%] w-[55%] text-brand-dark" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              </div>
              <div aria-hidden="true" className="absolute bottom-[14%] right-[2%] h-[9%] w-[9%] bg-white/90 petal-tl" />
            </div>
          </div>
        </Spotlight>
      </section>

      {/* ============================================================ POOL (white + dots) */}
      <section className="section relative overflow-hidden" id="pool">
        <div aria-hidden="true" className="absolute inset-0 bg-dots mask-radial opacity-70" />
        <div className="container-bb relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="reveal">
            <Kicker>{t(withYouth.pool.eyebrow, lang)}</Kicker>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">{t(withYouth.pool.title, lang)}</h2>
            <p className="lead mt-4">{t(withYouth.pool.lead, lang)}</p>
            <ul className="mt-8 space-y-3">
              {withYouth.pool.items.map((i, n) => (
                <li key={i.title.az} className="group flex gap-4 rounded-3xl bg-cream p-5 ring-1 ring-ink/5 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-soft hover:shadow-[var(--shadow-card)]">
                  <span className={`grid h-12 w-12 shrink-0 place-items-center bg-brand text-base font-extrabold text-ink ${n % 2 ? "petal-tr" : "petal-bl"}`}>{String(n + 1).padStart(2, "0")}</span>
                  <div><h3 className="text-base">{t(i.title, lang)}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{t(i.text, lang)}</p></div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-slate-600">
              {t(withYouth.pool.note, lang)} <Link href={href("/for-youth", lang)} className="font-bold text-brand-dark hover:underline">→<span className="sr-only"> {t(ui.common.learnMore, lang)}</span></Link>
            </p>
          </div>
          <div className="reveal relative mx-auto w-full max-w-[560px]">
            <div aria-hidden="true" className="absolute -bottom-4 -left-4 h-2/3 w-2/3 rounded-[28px] bg-brand-soft" />
            <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] bg-slate-100 shadow-[0_24px_60px_-28px_rgb(15_23_42/.5)]">
              <Img src={withYouth.pool.image} alt="" fill sizes="(min-width:1024px) 560px, 90vw" className="object-cover" />
            </div>
            <div aria-hidden="true" className="absolute -right-3 -top-3 grid h-16 w-16 place-items-center bg-brand petal-bl shadow-lg sm:h-20 sm:w-20">
              <Bee className="h-9 w-9 sm:h-11 sm:w-11" />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ JOURNEY (dark card) */}
      <section className="px-3 sm:px-4">
        <div className="relative overflow-hidden rounded-[28px] bg-ink py-16 text-white bg-grain md:py-24">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-50 mask-radial" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-hive opacity-30 mask-radial" />
          <div aria-hidden="true" className="anim-drift absolute -right-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.25),transparent)]" />
          <div className="container-bb">
            <div className="reveal mx-auto max-w-3xl text-center">
              <Kicker dark>{t(withYouth.journey.eyebrow, lang)}</Kicker>
              <h2 className="mt-5 text-3xl font-extrabold text-white md:text-5xl">{t(withYouth.journey.title, lang)}</h2>
            </div>
            <RoadmapSteps steps={withYouth.journey.steps.map((s) => ({ title: t(s.title, lang), text: t(s.text, lang) }))} />
          </div>
        </div>
      </section>

      {/* ============================================================ EXPERTS (peach band) */}
      {experts.length > 0 && (
        <section className="section relative overflow-hidden bg-brand-soft">
          <div aria-hidden="true" className="absolute inset-0 bg-hive-ink" />
          <div aria-hidden="true" className="anim-float absolute -right-14 top-12 h-48 w-48 bg-brand/25 petal-bl" />
          <div className="container-bb relative">
            <div className="reveal flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <Kicker>{t(withYouth.experts.eyebrow, lang)}</Kicker>
                <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">{t(withYouth.experts.title, lang)}</h2>
                <p className="lead mt-4">{t(withYouth.experts.lead, lang)}</p>
              </div>
              <Link href={href("/experts", lang)} className="btn-dark">{t(ui.common.allExperts, lang)} <Arrow /></Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {experts.slice(0, 3).map((e) => <div key={e.slug} className="reveal"><ExpertCard e={e} lang={lang} /></div>)}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ MENTOR PLANS (white + dots) */}
      <MentorPlans lang={lang} />

      {/* ============================================================ JOIN CTA */}
      <CtaBand
        title={t(withYouth.join.title, lang)}
        actions={<>
          <Link href={href("/join-us", lang)} className="btn-dark">{t(withYouth.join.button, lang)}</Link>
          <a href={`tel:${settings.phoneHref}`} className="btn-light">{t(ui.common.contactUs, lang)}</a>
        </>}
      />

      {/* ============================================================ WORKING GROUPS (cool band) */}
      <section className="section relative overflow-hidden bg-slate-200/70">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-ink mask-radial" />
        <div aria-hidden="true" className="absolute inset-0 bg-hive-ink opacity-70" />
        <div className="container-bb relative">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Kicker>{t(withYouth.groups.eyebrow, lang)}</Kicker>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">{t(withYouth.groups.title, lang)}</h2>
            <p className="lead mt-4">{t(withYouth.groups.lead, lang)}</p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {withYouth.groups.items.map((g, i) => (
              <li key={g.title.az} className={`reveal ${i >= 3 ? "lg:col-span-3" : "lg:col-span-2"}`}>
                <article className="group relative h-full overflow-hidden rounded-[28px] bg-white p-7 shadow-[0_16px_44px_-24px_rgb(15_23_42/.35)] ring-1 ring-ink/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_-26px_rgb(249_160_27/.55)]">
                  <div aria-hidden="true" className="absolute -right-8 -top-8 h-28 w-28 bg-brand/0 transition-all duration-500 petal-bl group-hover:scale-125 group-hover:bg-brand/90" />
                  {g.tag && <span className="relative inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">{t(g.tag, lang)}</span>}
                  <h3 className="relative mt-4 text-xl">{t(g.title, lang)}</h3>
                  <p className="relative mt-3 text-[15px] leading-relaxed text-slate-600">{t(g.text, lang)}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================================================ GALLERY (white) */}
      {gallery.length > 0 && (
        <section className="section">
          <div className="container-bb">
            <div className="reveal mx-auto max-w-3xl text-center">
              <Kicker>{t(withYouth.gallery.eyebrow, lang)}</Kicker>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">{t(withYouth.gallery.title, lang)}</h2>
              <p className="lead mt-4">{t(withYouth.gallery.lead, lang)}</p>
            </div>
            <div className="reveal mt-10"><Gallery images={gallery} lang={lang} /></div>
          </div>
        </section>
      )}

      <FaqList faqs={faqs} lang={lang} />
      <JsonLd data={faqJsonLd(faqs, lang)} />
    </>
  );
}
