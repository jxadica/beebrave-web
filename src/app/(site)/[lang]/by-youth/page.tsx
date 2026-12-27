import Link from "next/link";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { byYouth } from "@/content/pages";
import { getFaqs, getGallery, getReviews, getSettings, getStories } from "@/lib/content";
import { Gallery, FaqList, CtaBand, JsonLd, faqJsonLd } from "@/components/sections";
import { ReviewSlider } from "@/components/ReviewSlider";
import { CountUp } from "@/components/home/CountUp";
import { Img } from "@/components/Img";
import { Spotlight } from "@/components/home/Spotlight";
import { Kicker, Arrow, Bee } from "@/components/ui-bits";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/by-youth", lang, title: byYouth.meta.title, description: byYouth.meta.description, image: byYouth.hero.image });
}

/** stat petals, laid out like the logo: equal 3% gaps, sharp corners toward the centre */
const PETALS = [
  { box: "right-[51.5%] bottom-[51.5%] h-[48.5%] w-[48.5%]", corner: "petal-br", tone: "bg-brand text-ink", label: "text-ink/80" },
  { box: "left-[51.5%] bottom-[51.5%] h-[42%] w-[38%]", corner: "petal-bl", tone: "bg-white text-ink", label: "text-slate-600" },
  { box: "right-[51.5%] top-[51.5%] h-[48.5%] w-[48.5%]", corner: "petal-tr", tone: "bg-ink-2 text-white ring-1 ring-white/15", label: "text-slate-300" },
];

export default async function ByYouthPage() {
  const lang = await getLang();
  const [settings, reviews, gallery, faqs, stories] = await Promise.all([
    getSettings(), getReviews("by-youth"), getGallery("by-youth"), getFaqs("by-youth"), getStories(),
  ]);
  const stats = (settings.stats["by-youth"] ?? []).slice(0, 3);
  const galleryTone = stories.length > 0 ? "" : "bg-slate-200/70";
  return (
    <>
      {/* ============================================================ HERO */}
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <Spotlight className="relative overflow-hidden rounded-[28px] bg-ink text-white bg-grain">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="anim-drift absolute -right-[10%] -top-[30%] h-[80%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.38),transparent)]" />
            <div className="anim-drift-slow absolute -bottom-[35%] -left-[10%] h-[80%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgb(234_88_12/.28),transparent)]" />
            <div className="absolute inset-0 bg-grid opacity-60 mask-radial" />
            <div className="absolute inset-0 bg-hive opacity-40 mask-radial" />
            <div className="spotlight absolute inset-0" />
          </div>
          <div className="container-bb relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
            <div>
              <div className="anim-rise"><Kicker dark>{t(byYouth.hero.eyebrow, lang)}</Kicker></div>
              <h1 className="anim-rise mt-6 text-[2.15rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-[3.4rem]" style={{ ["--d" as string]: ".08s" }}>
                {t(byYouth.hero.title, lang)}
              </h1>
              <p className="anim-rise mt-6 max-w-xl text-[15px] leading-relaxed text-slate-300 md:text-base" style={{ ["--d" as string]: ".16s" }}>
                {t(byYouth.hero.text, lang)}
              </p>
              <div className="anim-rise mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: ".24s" }}>
                <Link href={href("/join-us", lang)} className="btn-glow px-5 py-3">{t(ui.common.joinUs, lang)} <Arrow /></Link>
                <a href={`tel:${settings.phoneHref}`} className="btn-ghost px-5 py-3">{t(ui.common.contactUs, lang)}</a>
              </div>
            </div>

            {/* image-free visual: stats as logo-style petals around the bee */}
            <div className="relative mx-auto aspect-square w-full max-w-[460px] lg:max-w-none">
              <div aria-hidden="true" className="absolute inset-6 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.32),transparent)] blur-2xl" />
              {stats.map((st, i) => {
                const k = PETALS[i];
                return (
                  <div key={st.key} className={`group absolute flex flex-col items-center justify-center p-[6%] text-center transition-transform duration-500 hover:-translate-y-1 hover:scale-[1.03] ${k.box} ${k.corner} ${k.tone}`}>
                    <p className="text-[clamp(1.9rem,7vw,3.4rem)] font-extrabold leading-none tracking-tight"><CountUp value={st.value} /></p>
                    <p className={`mt-2 max-w-[9rem] text-[clamp(.6rem,1.9vw,.8rem)] font-bold uppercase leading-tight tracking-wider ${k.label}`}>{t(st.label, lang)}</p>
                  </div>
                );
              })}
              <div className="absolute left-[51.5%] top-[51.5%] grid h-[48.5%] w-[48.5%] place-items-center petal-tl bg-brand-soft">
                <Bee className="anim-float h-[52%] w-[52%]" />
              </div>
            </div>
          </div>
        </Spotlight>
      </section>

      {/* ============================================================ REVIEWS (peach band) */}
      {reviews.length > 0 && (
        <section className="section relative overflow-hidden bg-brand-soft">
          <div aria-hidden="true" className="absolute inset-0 bg-hive-ink" />
          <div aria-hidden="true" className="anim-float absolute -left-14 top-16 h-52 w-52 bg-brand/25 petal-br" />
          <div aria-hidden="true" className="anim-float absolute -right-10 bottom-10 h-44 w-44 border-[3px] border-brand/40 petal-tl" />
          <div className="container-bb relative">
            <div className="reveal mx-auto mb-10 max-w-3xl text-center">
              <Kicker>{t(byYouth.reviews.eyebrow, lang)}</Kicker>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">{t(byYouth.reviews.title, lang)}</h2>
            </div>
            <ReviewSlider reviews={reviews} lang={lang} label={t(byYouth.reviews.title, lang)} />
          </div>
        </section>
      )}

      {/* ============================================================ STORIES (white + dots) */}
      {stories.length > 0 && (
        <section className="section relative overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 bg-dots mask-radial opacity-70" />
          <div className="container-bb relative">
            <div className="reveal text-center">
              <Kicker>{t(byYouth.storiesEyebrow, lang)}</Kicker>
              <h2 className="mt-5 text-3xl font-extrabold md:text-5xl">{t(ui.common.stories, lang)}</h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {stories.slice(0, 6).map((s) => (
                <article key={s.slug} className="reveal group relative overflow-hidden rounded-[28px] bg-white shadow-[0_16px_44px_-24px_rgb(15_23_42/.35)] ring-1 ring-ink/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-26px_rgb(249_160_27/.55)]">
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-100"><Img src={s.image} alt="" fill sizes="400px" className="object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                  <div className="p-6">
                    <h3 className="text-lg"><Link href={href(`/stories/${s.slug}`, lang)} className="after:absolute after:inset-0">{t(s.title, lang)}</Link></h3>
                    {s.author && <p className="mt-1 text-sm text-slate-600">{s.author}</p>}
                    {s.excerpt && <p className="mt-3 text-sm leading-relaxed text-slate-600">{t(s.excerpt, lang)}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ IMPACT (dark card) */}
      <section className="px-3 sm:px-4">
        <div className="relative overflow-hidden rounded-[28px] bg-ink py-16 text-white bg-grain md:py-24">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-50 mask-radial" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-hive opacity-25 mask-radial" />
          <div aria-hidden="true" className="anim-drift absolute -left-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.22),transparent)]" />
          <div className="container-bb">
            <div className="reveal mx-auto max-w-3xl text-center">
              <Kicker dark>{t(byYouth.impact.eyebrow, lang)}</Kicker>
              <h2 className="mt-5 text-3xl font-extrabold text-white md:text-5xl">{t(byYouth.impact.title, lang)}</h2>
              <p className="mt-4 text-base text-slate-300 md:text-[17px]">{t(byYouth.impact.lead, lang)}</p>
            </div>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {byYouth.impact.items.map((it, i) => (
                <li key={it.title.az} className="reveal">
                  <article className="group relative h-full overflow-hidden rounded-[28px] bg-white/[0.06] p-7 ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-2 hover:bg-white/[0.1] hover:ring-brand/60">
                    <div aria-hidden="true" className="absolute -right-8 -top-8 h-28 w-28 bg-brand/0 transition-all duration-500 petal-bl group-hover:scale-125 group-hover:bg-brand/90" />
                    <span className={`relative grid h-14 w-14 place-items-center bg-brand text-xl font-extrabold text-ink ${i % 2 ? "petal-tr" : "petal-bl"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="relative mt-6 text-lg text-white">{t(it.title, lang)}</h3>
                    <p className="relative mt-3 text-[15px] leading-relaxed text-slate-300">{t(it.text, lang)}</p>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============================================================ GALLERY */}
      {gallery.length > 0 && (
        <section className={`section relative overflow-hidden ${galleryTone}`}>
          {galleryTone && <div aria-hidden="true" className="absolute inset-0 bg-hive-ink opacity-70" />}
          <div className="container-bb relative">
            <div className="reveal text-center">
              <Kicker>{t(byYouth.gallery.eyebrow, lang)}</Kicker>
              <h2 className="mt-5 text-3xl font-extrabold md:text-5xl">{t(byYouth.gallery.title, lang)}</h2>
            </div>
          </div>
          <div className="container-bb relative mt-10">
            <div className="reveal">
              <Gallery images={gallery} lang={lang} label={t(byYouth.gallery.title, lang)} />
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ CTA */}
      <CtaBand
        title={t(byYouth.cta.title, lang)}
        text={t(byYouth.cta.text, lang)}
        actions={<>
          <Link href={href("/join-us", lang)} className="btn-dark">{t(byYouth.cta.button, lang)}</Link>
          <a href={`tel:${settings.phoneHref}`} className="btn-light">{t(ui.common.contactUs, lang)}</a>
        </>}
      />

      <FaqList faqs={faqs} lang={lang} />
      <JsonLd data={faqJsonLd(faqs, lang)} />
    </>
  );
}
