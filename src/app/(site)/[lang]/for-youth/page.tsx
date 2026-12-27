import Link from "next/link";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { forYouth } from "@/content/pages";
import { getFaqs, getGallery, getPrograms, getSettings } from "@/lib/content";
import { ActiveProgramCard, Gallery, FaqList, CtaBand, JsonLd, faqJsonLd } from "@/components/sections";
import { Img } from "@/components/Img";
import { Spotlight } from "@/components/home/Spotlight";
import { RoadmapSteps } from "@/components/home/RoadmapSteps";
import { Kicker, Arrow, Bee } from "@/components/ui-bits";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/for-youth", lang, title: forYouth.meta.title, description: forYouth.meta.description, image: forYouth.hero.image });
}

const U = "/wp-content/uploads/2026/05";

/** bento tile looks, by position */
const TILE = [
  { wrap: "bg-ink text-white lg:col-span-3", num: "bg-brand text-ink", text: "text-slate-300", title: "text-white", blob: "bg-brand/90" },
  { wrap: "bg-brand text-ink lg:col-span-3", num: "bg-ink text-brand", text: "text-ink/80", title: "text-ink", blob: "bg-ink/15" },
  { wrap: "bg-white text-ink lg:col-span-2", num: "bg-brand text-ink", text: "text-slate-600", title: "text-ink", blob: "bg-brand/25" },
  { wrap: "bg-white text-ink lg:col-span-2", num: "bg-ink text-brand", text: "text-slate-600", title: "text-ink", blob: "bg-brand/25" },
  { wrap: "bg-white text-ink md:col-span-2 lg:col-span-2", num: "bg-brand text-ink", text: "text-slate-600", title: "text-ink", blob: "bg-brand/25" },
];

export default async function ForYouthPage() {
  const lang = await getLang();
  const [programs, gallery, faqs, settings] = await Promise.all([getPrograms(), getGallery("for-youth"), getFaqs("for-youth"), getSettings()]);
  const active = programs.filter((p) => p.showAsActive);
  return (
    <>
      {/* ============================================================ HERO */}
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <Spotlight className="relative overflow-hidden rounded-[28px] bg-ink text-white bg-grain">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="anim-drift absolute -left-[10%] -top-[30%] h-[80%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.36),transparent)]" />
            <div className="anim-drift-slow absolute -bottom-[35%] right-[-10%] h-[80%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgb(234_88_12/.3),transparent)]" />
            <div className="absolute inset-0 bg-grid opacity-60 mask-radial" />
            <div className="absolute inset-0 bg-hive opacity-40 mask-radial" />
            <div className="spotlight absolute inset-0" />
          </div>
          <div className="container-bb relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
            <div>
              <div className="anim-rise"><Kicker dark>{t(forYouth.hero.eyebrow, lang)}</Kicker></div>
              <h1 className="anim-rise mt-6 text-[2.15rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-[3.4rem]" style={{ ["--d" as string]: ".08s" }}>
                {t(forYouth.hero.title, lang)}
              </h1>
              <p className="anim-rise mt-6 max-w-xl text-[15px] leading-relaxed text-slate-300 md:text-base" style={{ ["--d" as string]: ".16s" }}>
                {t(forYouth.hero.text, lang)}
              </p>
              <div className="anim-rise mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: ".24s" }}>
                <Link href={href("/join-us", lang)} className="btn-glow px-5 py-3">{t(ui.common.joinUs, lang)} <Arrow /></Link>
                <a href={`tel:${settings.phoneHref}`} className="btn-ghost px-5 py-3">{t(ui.common.contactUs, lang)}</a>
              </div>
            </div>

            {/* photo mosaic that mirrors the logo: four petals of different sizes, equal 3% gaps, sharp corners pointing at the centre bee */}
            <div className="relative mx-auto aspect-square w-full max-w-[500px] lg:max-w-none">
              <div aria-hidden="true" className="absolute inset-6 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.35),transparent)] blur-2xl" />
              {[
                { src: forYouth.hero.image, box: "right-[51.5%] bottom-[51.5%] h-[48.5%] w-[48.5%]", corner: "petal-br", pos: "object-center" },
                { src: `${U}/image-98.webp`, box: "left-[51.5%] bottom-[51.5%] h-[42%] w-[38%]", corner: "petal-bl", pos: "object-center" },
                { src: `${U}/image-1.webp`, box: "right-[51.5%] top-[51.5%] h-[48.5%] w-[48.5%]", corner: "petal-tr", pos: "object-top" },
                { src: `${U}/image-2.webp`, box: "left-[51.5%] top-[51.5%] h-[48.5%] w-[48.5%]", corner: "petal-tl", pos: "object-center" },
              ].map((im, i) => (
                <div key={im.src} className={`group absolute overflow-hidden bg-ink-2 transition-transform duration-500 hover:-translate-y-1 hover:scale-[1.03] ${im.box} ${im.corner}`}>
                  <Img src={im.src} alt="" fill priority={i === 0} sizes="(min-width:1024px) 250px, 45vw" className={`object-cover transition-transform duration-700 group-hover:scale-110 ${im.pos}`} />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
                </div>
              ))}
              <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-10 grid aspect-square w-[19%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand shadow-[0_0_0_6px_rgb(15_23_42),0_16px_36px_-10px_rgb(249_160_27/.6)]">
                <span className="anim-float grid h-[68%] w-[68%] place-items-center rounded-full bg-white"><Bee className="h-[72%] w-[72%]" /></span>
              </div>
            </div>
          </div>
        </Spotlight>
      </section>

      {/* ============================================================ OFFERS (white + dots) */}
      <section className="section relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-dots mask-radial opacity-70" />
        <div aria-hidden="true" className="absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.14),transparent)]" />
        <div className="container-bb relative">
          <div className="reveal mx-auto max-w-3xl text-center">
            <Kicker>{t(forYouth.offers.eyebrow, lang)}</Kicker>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">{t(forYouth.offers.title, lang)}</h2>
            <p className="mt-5 text-base text-slate-600 md:text-[17px]">{t(forYouth.offers.lead, lang)}</p>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
            {forYouth.offers.items.map((it, i) => {
              const k = TILE[i % TILE.length];
              return (
                <li key={it.title.az} className={`reveal ${k.wrap.includes("md:col-span-2") ? "md:col-span-2" : ""} ${k.wrap.split(" ").filter((c) => c.startsWith("lg:")).join(" ")}`}>
                  <article className={`group relative h-full overflow-hidden rounded-[28px] p-7 shadow-[0_16px_44px_-24px_rgb(15_23_42/.35)] ring-1 ring-ink/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-26px_rgb(249_160_27/.55)] md:p-8 ${k.wrap.split(" ").filter((c) => !c.startsWith("lg:") && !c.startsWith("md:")).join(" ")}`}>
                    <div aria-hidden="true" className={`absolute -right-10 -top-10 h-40 w-40 transition-transform duration-500 petal-bl group-hover:scale-125 ${k.blob}`} />
                    <span className={`relative grid h-14 w-14 place-items-center text-xl font-extrabold petal-bl ${k.num}`}>{String(i + 1).padStart(2, "0")}</span>
                    <h3 className={`relative mt-6 text-xl md:text-2xl ${k.title}`}>{t(it.title, lang)}</h3>
                    <p className={`relative mt-3 text-[15px] leading-relaxed ${k.text}`}>{t(it.text, lang)}</p>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ============================================================ ROADMAP (dark card, same as home) */}
      <section className="px-3 sm:px-4">
        <div className="relative overflow-hidden rounded-[28px] bg-ink py-16 text-white bg-grain md:py-24">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-50 mask-radial" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-hive opacity-30 mask-radial" />
          <div aria-hidden="true" className="anim-drift absolute -right-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.25),transparent)]" />
          <div className="container-bb">
            <div className="reveal mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-extrabold text-white md:text-5xl">{t(forYouth.roadmap.title, lang)}</h2>
              <p className="mt-4 text-base text-slate-300 md:text-[17px]">{t(forYouth.roadmap.lead, lang)}</p>
            </div>
            <RoadmapSteps steps={forYouth.roadmap.steps.map((s) => ({ title: t(s.title, lang), text: t(s.text, lang) }))} />
          </div>
        </div>
      </section>

      {/* ============================================================ ACTIVE PROGRAMS (peach band) */}
      {active.length > 0 && (
        <section id="programs" className="section relative scroll-mt-24 overflow-hidden bg-brand-soft">
          <div aria-hidden="true" className="absolute inset-0 bg-hive-ink" />
          <div aria-hidden="true" className="anim-float absolute -left-16 top-20 h-56 w-56 bg-brand/25 petal-br" />
          <div aria-hidden="true" className="anim-float absolute -right-10 bottom-10 h-48 w-48 border-[3px] border-brand/40 petal-tl" />
          <div className="container-bb relative">
            <div className="reveal text-center">
              <Kicker>{t(forYouth.active.eyebrow, lang)}</Kicker>
              <h2 className="mt-5 text-3xl font-extrabold md:text-5xl">{t(forYouth.active.title, lang)}</h2>
            </div>
            <div className="mt-12 space-y-6 lg:space-y-8">
              {active.map((p, i) => <div key={p.slug} className="reveal"><ActiveProgramCard p={p} lang={lang} flip={i % 2 === 1} /></div>)}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ COMMUNITY (plain white) */}
      <section className="section">
        <div className="container-bb">
          <div className="reveal grid items-end gap-6 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <Kicker>{t(forYouth.community.eyebrow, lang)}</Kicker>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl"><span className="mark-brand">{t(forYouth.community.title, lang)}</span></h2>
            </div>
            <p className="text-base leading-relaxed text-slate-700 md:text-[17px]">{t(forYouth.community.text, lang)}</p>
          </div>
          <div className="reveal mt-10"><Gallery images={gallery} lang={lang} /></div>
        </div>
      </section>

      {/* ============================================================ CTA (white) */}
      <CtaBand
        title={t(forYouth.cta.title, lang)}
        text={t(forYouth.cta.text, lang)}
        actions={<>
          <Link href={href("/join-us", lang)} className="btn-dark">{t(forYouth.cta.button, lang)}</Link>
          <a href={`tel:${settings.phoneHref}`} className="btn-light">{t(ui.common.contactUs, lang)}</a>
        </>}
      />

      <FaqList faqs={faqs} lang={lang} />
      <JsonLd data={faqJsonLd(faqs, lang)} />
    </>
  );
}
