import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { t } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { joinUs } from "@/content/pages";
import { getReviews } from "@/lib/content";
import { MentorPlans } from "@/components/MentorPlans";
import { ReviewSlider } from "@/components/ReviewSlider";
import { ApplicationForm } from "@/components/forms";
import { applicationFormProps } from "@/lib/application-form";
import { Spotlight } from "@/components/home/Spotlight";
import { Kicker, Bee } from "@/components/ui-bits";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/join-us", lang, title: joinUs.meta.title, description: joinUs.meta.description });
}

export default async function JoinUsPage() {
  const lang = await getLang();
  const reviews = await getReviews("join-us");
  return (
    <>
      {/* ============================================================ HERO + FORM (dark) */}
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <Spotlight className="relative overflow-hidden rounded-[28px] bg-ink text-white bg-grain">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="anim-drift absolute -left-[10%] -top-[30%] h-[80%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.34),transparent)]" />
            <div className="anim-drift-slow absolute -bottom-[35%] right-[5%] h-[80%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgb(234_88_12/.26),transparent)]" />
            <div className="absolute inset-0 bg-grid opacity-60 mask-radial" />
            <div className="absolute inset-0 bg-hive opacity-40 mask-radial" />
            <div className="spotlight absolute inset-0" />
          </div>
          <div className="container-bb relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:py-24">
            <div>
              <div className="anim-rise"><Kicker dark>{t(joinUs.hero.eyebrow, lang)}</Kicker></div>
              <h1 className="anim-rise mt-6 text-[2.15rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-[3.4rem]" style={{ ["--d" as string]: ".08s" }}>
                {t(joinUs.hero.title, lang)}
              </h1>
              <p className="anim-rise mt-6 max-w-xl text-[15px] leading-relaxed text-slate-300 md:text-base" style={{ ["--d" as string]: ".16s" }}>
                {t(joinUs.hero.text, lang)}
              </p>
            </div>
            <div className="anim-rise relative" style={{ ["--d" as string]: ".24s" }} id="apply">
              <div aria-hidden="true" className="absolute -inset-3 -z-10 rounded-[36px] bg-[radial-gradient(closest-side,rgb(249_160_27/.35),transparent)] blur-2xl" />
              <div className="relative rounded-[28px] bg-white p-6 text-ink shadow-[0_30px_70px_-30px_rgb(0_0_0/.7)] md:p-8">
                <div aria-hidden="true" className="absolute -right-3 -top-4 grid h-14 w-14 place-items-center bg-brand petal-bl shadow-lg"><Bee className="h-8 w-8" /></div>
                <h2 className="mb-6 pr-12 text-2xl">{t(joinUs.form.title, lang)}</h2>
                <ApplicationForm {...applicationFormProps(lang)} />
              </div>
            </div>
          </div>
        </Spotlight>
      </section>

      {/* ============================================================ AUDIENCE (white + dots) */}
      <section className="section relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-dots mask-radial opacity-70" />
        <div className="container-bb relative">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Kicker>{t(joinUs.audience.eyebrow, lang)}</Kicker>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">{t(joinUs.audience.title, lang)}</h2>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {joinUs.audience.items.map((a, i) => (
              <li key={a.title.az} className="reveal">
                <article className="group relative h-full overflow-hidden rounded-[28px] bg-cream p-7 ring-1 ring-ink/5 transition-all duration-500 hover:-translate-y-2 hover:bg-white hover:shadow-[0_28px_60px_-26px_rgb(249_160_27/.5)]">
                  <div aria-hidden="true" className={`absolute -right-8 -top-8 h-28 w-28 bg-brand/20 transition-all duration-500 group-hover:scale-125 group-hover:bg-brand/90 ${i % 2 ? "petal-tl" : "petal-bl"}`} />
                  <span className={`relative grid h-14 w-14 place-items-center bg-brand text-xl font-extrabold text-ink ${i % 2 ? "petal-tr" : "petal-bl"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="relative mt-5 text-lg">{t(a.title, lang)}</h3>
                  <p className="relative mt-2 text-[15px] leading-relaxed text-slate-600">{t(a.text, lang)}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================================================ WHY (peach band) */}
      <section className="section relative overflow-hidden bg-brand-soft">
        <div aria-hidden="true" className="absolute inset-0 bg-hive-ink" />
        <div aria-hidden="true" className="anim-float absolute -left-14 top-16 h-52 w-52 bg-brand/25 petal-br" />
        <div aria-hidden="true" className="anim-float absolute -right-10 bottom-10 h-44 w-44 border-[3px] border-brand/40 petal-tl" />
        <div className="container-bb relative">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Kicker>{t(joinUs.why.eyebrow, lang)}</Kicker>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">{t(joinUs.why.title, lang)}</h2>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {joinUs.why.items.map((w, i) => {
              const dark = i === 0 || i === 3;
              return (
                <li key={w.title.az} className="reveal">
                  <article className={`group relative h-full overflow-hidden rounded-[28px] p-7 shadow-[0_16px_44px_-24px_rgb(15_23_42/.35)] transition-all duration-500 hover:-translate-y-1.5 md:p-9 ${dark ? "bg-ink text-white" : "bg-white text-ink ring-1 ring-ink/5"}`}>
                    <div aria-hidden="true" className={`absolute -right-10 -top-10 h-36 w-36 transition-transform duration-500 group-hover:scale-125 ${dark ? "bg-brand/30" : "bg-brand/25"} ${i % 2 ? "petal-tl" : "petal-bl"}`} />
                    {w.tag && <span className="relative mb-4 inline-block rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">{t(w.tag, lang)}</span>}
                    <h3 className={`relative text-xl md:text-2xl ${dark ? "text-white" : ""}`}>{t(w.title, lang)}</h3>
                    <p className={`relative mt-3 text-[15px] leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>{t(w.text, lang)}</p>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ============================================================ MENTOR PLANS (white + dots) */}
      <MentorPlans lang={lang} />

      {/* ============================================================ REVIEWS (cool band) */}
      {reviews.length > 0 && (
        <section className="section relative overflow-hidden bg-slate-200/70">
          <div className="container-bb relative">
            <div className="reveal mx-auto mb-10 max-w-3xl text-center">
              <Kicker>{t(joinUs.reviews.eyebrow, lang)}</Kicker>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">{t(joinUs.reviews.title, lang)}</h2>
            </div>
            <ReviewSlider reviews={reviews} lang={lang} label={t(joinUs.reviews.title, lang)} />
          </div>
        </section>
      )}
    </>
  );
}
