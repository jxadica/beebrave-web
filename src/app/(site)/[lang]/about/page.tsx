import Link from "next/link";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { about, home } from "@/content/pages";
import { getFaqs, getSettings, getTeam } from "@/lib/content";
import { FaqList, CtaBand, JsonLd, faqJsonLd } from "@/components/sections";
import { Spotlight } from "@/components/home/Spotlight";
import { StatTile } from "@/components/about/StatTile";
import { Kicker, Arrow, Bee, IconUsers, IconRocket, IconCompass } from "@/components/ui-bits";
import { BraveValues } from "@/components/about/BraveValues";
import { Img } from "@/components/Img";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/about", lang, title: about.meta.title, description: about.meta.description, image: about.hero.image });
}

const U = "/wp-content/uploads/2026/05";
const STAT_ICONS = [<IconUsers key="u" />, <IconRocket key="r" />, <IconCompass key="c" />];

export default async function AboutPage() {
  const lang = await getLang();
  const [settings, team, faqs] = await Promise.all([getSettings(), getTeam(), getFaqs("about")]);
  const stats = settings.stats["about"] ?? [];
  const words = t(about.hero.title, lang).split(" ");
  const accent = words.splice(-2).join(" ");
  return (
    <>
      {/* ============================================================ HERO */}
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <Spotlight className="relative overflow-hidden rounded-[28px] bg-ink text-white bg-grain">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="anim-drift absolute left-1/2 top-[-30%] h-[90%] w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.38),transparent)]" />
            <div className="anim-drift-slow absolute -bottom-[40%] -right-[10%] h-[80%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgb(234_88_12/.28),transparent)]" />
            <div className="absolute inset-0 bg-grid opacity-60 mask-radial" />
            <div className="absolute inset-0 bg-hive opacity-30 mask-radial" />
            <div className="spotlight absolute inset-0" />
          </div>
          <div className="container-bb relative pt-14 text-center md:pt-20 lg:pt-24">
            <div className="anim-rise"><Kicker dark>{t(about.hero.eyebrow, lang)}</Kicker></div>
            <h1 className="anim-rise mx-auto mt-6 max-w-4xl text-[2.15rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-6xl" style={{ ["--d" as string]: ".08s" }}>
              {words.join(" ")}{" "}
              <span className="bg-gradient-to-r from-brand via-amber-300 to-brand bg-clip-text text-transparent">{accent}</span>
            </h1>
            <p className="anim-rise mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-slate-300 md:text-base" style={{ ["--d" as string]: ".16s" }}>
              {t(about.hero.text, lang)}
            </p>
            <div className="anim-rise mt-8 flex flex-wrap justify-center gap-3" style={{ ["--d" as string]: ".24s" }}>
              <Link href={href("/join-us", lang)} className="btn-glow px-5 py-3">{t(ui.common.joinUs, lang)} <Arrow /></Link>
              <Link href="#story" className="btn-ghost px-5 py-3">{t(about.explore, lang)}</Link>
            </div>

            {/* photo trio that "rises" out of the bottom edge */}
            <div className="anim-rise relative mx-auto mt-12 grid max-w-5xl grid-cols-[1fr_1.7fr_1fr] items-end gap-2.5 sm:gap-5 md:mt-16" style={{ ["--d" as string]: ".34s" }}>
              <div className="parallax-2 relative mb-0 aspect-[3/4] overflow-hidden bg-ink-2 petal-tr sm:mb-0">
                <Img src={`${U}/image-3.webp`} alt="" fill sizes="(min-width:1024px) 260px, 28vw" className="object-cover" />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-[999px] bg-ink-2 ring-1 ring-white/10 sm:rounded-t-[200px]">
                <Img src={about.hero.image} alt="" fill priority sizes="(min-width:1024px) 560px, 56vw" className="object-cover" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
              </div>
              <div className="parallax-1 relative mb-0 aspect-[3/4] overflow-hidden bg-ink-2 petal-tl sm:mb-0">
                <Img src={`${U}/image-9.webp`} alt="" fill sizes="(min-width:1024px) 260px, 28vw" className="object-cover" />
              </div>
              <span aria-hidden="true" className="anim-float absolute -left-3 top-1/3 hidden h-10 w-10 bg-brand petal-br sm:block" />
              <span aria-hidden="true" className="anim-float absolute -right-2 top-10 hidden h-14 w-14 border-[3px] border-brand/60 petal-tl sm:block" />
            </div>
          </div>
        </Spotlight>
      </section>

      {/* ============================================================ STATS */}
      {stats.length > 0 && (
        <section className="relative overflow-hidden bg-brand-soft py-14 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-hive-ink mask-radial" />
          <div aria-hidden="true" className="anim-float absolute -left-10 top-10 h-40 w-40 bg-brand/15 petal-br" />
          <div aria-hidden="true" className="anim-float absolute -right-8 bottom-4 h-44 w-44 border-[3px] border-brand/30 petal-tl" />
          <div className="container-bb relative">
            <div className="reveal mb-8 flex items-center justify-center gap-3 md:mb-10">
              <Bee className="h-10 w-10" />
              <h2 className="text-center text-[1.5rem] font-extrabold md:text-4xl"><span className="mark-brand">{t(home.impact.title, lang)}</span></h2>
            </div>
            <div className={`grid gap-4 sm:gap-6 ${stats.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
              {stats.map((s, i) => (
                <div key={s.key} className="reveal">
                  <StatTile value={s.value} label={t(s.label, lang)} index={i} icon={STAT_ICONS[i % STAT_ICONS.length]} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ STORY */}
      <section id="story" className="section relative scroll-mt-24 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-hive-ink mask-radial opacity-70" />
        <div aria-hidden="true" className="absolute -right-24 top-10 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.16),transparent)]" />
        <div className="container-bb relative grid items-center gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div className="reveal relative mx-auto w-full max-w-[560px] pb-10 pr-6 sm:pr-10">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] rounded-tl-none shadow-2xl shadow-ink/20">
              <Img src={about.story.image} alt="" fill sizes="(min-width:1024px) 520px, 90vw" className="object-cover transition-transform duration-700 hover:scale-105" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-0 -right-0 aspect-square w-[46%] max-w-[230px] overflow-hidden border-[6px] border-white bg-cream shadow-2xl petal-tl">
              <Img src={`${U}/image-3.webp`} alt="" fill sizes="230px" className="object-cover" />
            </div>
            <div aria-hidden="true" className="absolute -left-5 -top-5 h-20 w-20 bg-brand petal-br" />
            <div aria-hidden="true" className="anim-float absolute -left-4 bottom-24 hidden h-16 w-16 place-items-center rounded-full bg-white shadow-xl sm:grid">
              <Bee className="h-10 w-10" />
            </div>
          </div>
          <div className="reveal">
            <Kicker>{t(about.storyEyebrow, lang)}</Kicker>
            <h2 className="mt-5 text-[1.75rem] font-extrabold leading-tight md:text-4xl"><span className="mark-brand">{t(about.story.title, lang)}</span></h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
              {about.story.paragraphs.slice(0, 2).map((p, i) => <p key={i}>{t(p, lang)}</p>)}
            </div>
            <blockquote className="relative my-8 overflow-hidden rounded-3xl bg-ink p-6 text-white bg-grain md:p-8">
              <div aria-hidden="true" className="absolute inset-0 bg-hive opacity-30 mask-radial" />
              <span aria-hidden="true" className="absolute -right-3 -top-8 select-none text-[9rem] font-extrabold leading-none text-brand/30">“</span>
              <p className="relative text-xl font-extrabold leading-snug md:text-2xl">{t(about.quote, lang)}</p>
            </blockquote>
            <div className="space-y-4 text-base leading-relaxed text-slate-600">
              {about.story.paragraphs.slice(3).map((p, i) => <p key={i}>{t(p, lang)}</p>)}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ WHAT WE DO */}
      <section className="px-3 sm:px-4">
        <div className="relative overflow-hidden rounded-[28px] bg-ink py-16 text-white bg-grain md:py-24">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-50 mask-radial" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-hive opacity-25 mask-radial" />
          <div aria-hidden="true" className="anim-drift absolute -left-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.22),transparent)]" />
          <div aria-hidden="true" className="anim-drift-slow absolute -right-32 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgb(234_88_12/.2),transparent)]" />
          <div className="container-bb">
            <div className="reveal mx-auto max-w-3xl text-center">
              <Kicker dark>{t(about.what.eyebrow, lang)}</Kicker>
              <h2 className="mt-5 text-3xl font-extrabold text-white md:text-5xl">{t(about.what.title, lang)}</h2>
            </div>
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {about.services.map((sv, i) => (
                <li key={sv.title.az} className="reveal">
                  <article className="group relative h-full overflow-hidden rounded-[28px] bg-white/[0.06] p-7 ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-2 hover:bg-white/[0.1] hover:ring-brand/60 md:p-8">
                    <div aria-hidden="true" className="absolute -right-8 -top-8 h-32 w-32 bg-brand/0 transition-all duration-500 petal-bl group-hover:scale-125 group-hover:bg-brand/90" />
                    <span className="relative grid h-14 w-14 place-items-center bg-brand text-xl font-extrabold text-ink petal-bl">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="relative mt-6 text-xl text-white md:text-2xl">{t(sv.title, lang)}</h3>
                    <p className="relative mt-3 text-[15px] leading-relaxed text-slate-300">{t(sv.text, lang)}</p>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============================================================ BRAVE */}
      <section className="section relative overflow-hidden bg-slate-200/70">
        <div aria-hidden="true" className="absolute inset-0 bg-hive-ink mask-radial" />
        <div aria-hidden="true" className="absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.18),transparent)]" />
        <div aria-hidden="true" className="anim-float absolute -right-10 top-16 h-40 w-40 border-[3px] border-brand/40 petal-tl" />
        <div className="container-bb relative">
          <div className="reveal mx-auto mb-10 max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold md:text-5xl"><span className="mark-brand">{t(about.values.title, lang)}</span></h2>
            <p className="mt-5 text-base text-slate-600 md:text-[17px]">{t(about.values.lead, lang)}</p>
          </div>
          <BraveValues
            hint={t(about.values.hint, lang)}
            items={about.values.items.map((v) => ({ title: t(v.title, lang), text: t(v.text, lang) }))}
          />
        </div>
      </section>

      {/* ============================================================ TEAM */}
      {team.length > 0 && (
        <section className="section relative overflow-hidden bg-brand-soft">
          <div aria-hidden="true" className="absolute inset-0 bg-grid-ink mask-radial" />
          <div aria-hidden="true" className="absolute inset-0 bg-hive-ink opacity-80" />
          <div aria-hidden="true" className="anim-float absolute -left-16 top-24 h-56 w-56 bg-brand/25 petal-br" />
          <div className="container-bb relative">
            <div className="reveal text-center">
              <Kicker>{t(about.team.eyebrow, lang)}</Kicker>
              <h2 className="mt-5 text-3xl font-extrabold md:text-5xl">{t(about.team.title, lang)}</h2>
            </div>
            <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
              {team.map((m, i) => (
                <li key={m.id} className="reveal">
                  <article className="group relative aspect-[4/5] overflow-hidden rounded-[24px] bg-ink">
                    <Img src={m.photo} alt={m.name} fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-110" fallbackLabel={m.name} />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-90" />
                    <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-white transition-transform duration-500 group-hover:translate-y-0 sm:p-5">
                      <p className="font-bold leading-tight">{m.name}</p>
                      {m.role && <p className="mt-1 text-sm text-brand">{t(m.role, lang)}</p>}
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ============================================================ CTA */}
      <CtaBand
        title={t(about.cta.title, lang)}
        text={t(about.cta.text, lang)}
        actions={<>
          <Link href={href("/join-us", lang)} className="btn-dark">{t(ui.common.joinUs, lang)}</Link>
          <Link href={href("/for-youth", lang)} className="btn-light">{t(about.cta.secondary, lang)}</Link>
        </>}
      />

      <FaqList faqs={faqs} lang={lang} />
      <JsonLd data={faqJsonLd(faqs, lang)} />
    </>
  );
}
