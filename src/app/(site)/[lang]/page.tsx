import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getLang } from "@/lib/lang";
import { href, t, ui, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { home, formCopy } from "@/content/pages";
import { getFaqs, getFeaturedExperts, getPrograms, getReviews, getSettings, getEventsSplit } from "@/lib/content";
import type { Expert, Program } from "@/lib/types";
import { JsonLd, faqJsonLd } from "@/components/sections";
import { Img } from "@/components/Img";
import { ContactForm } from "@/components/forms";
import { EventCard } from "@/components/EventCard";
import { Spotlight } from "@/components/home/Spotlight";
import { CountUp } from "@/components/home/CountUp";
import { MentorshipTabs } from "@/components/home/MentorshipTabs";
import { Carousel } from "@/components/home/Carousel";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/", lang, title: home.meta.title, description: home.meta.description, image: home.hero.image });
}

// ---------------------------------------------------------------- small building blocks
const pad = (n: number) => String(n).padStart(2, "0");

function Kicker({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest ${dark ? "bg-white/10 text-brand ring-1 ring-white/15" : "bg-ink text-brand"}`}>
      <span aria-hidden="true" className="h-2 w-2 bg-brand petal-br" />
      {children}
    </span>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>;
}

/** Decorative floating petals — the logo's building blocks. */
function Petals({ variant }: { variant: "hero" | "stats" }) {
  if (variant === "hero") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="parallax-2 absolute -left-10 top-1/3 h-24 w-24 border-2 border-brand/40 petal-tr" />
        <div className="parallax-1 absolute bottom-10 left-[44%] hidden h-10 w-10 bg-white/90 petal-bl lg:block" />
        <div className="parallax-2 absolute right-[8%] top-8 h-6 w-6 bg-brand petal-tl" />
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="anim-float absolute -left-12 -top-12 h-48 w-48 bg-brand/15 petal-br" style={{ ["--r" as string]: "8deg" }} />
      <div className="anim-float absolute -bottom-16 right-10 h-56 w-56 border-[3px] border-brand/25 petal-tl" />
    </div>
  );
}

// ---------------------------------------------------------------- page
export default async function HomePage() {
  const lang = await getLang();
  const [programs, reviews, experts, settings, faqs, events] = await Promise.all([
    getPrograms(), getReviews("home"), getFeaturedExperts(), getSettings(), getFaqs("home"), getEventsSplit(),
  ]);
  const stats = settings.stats["home"] ?? [];
  const homePrograms = programs.filter((p) => p.showOnHome);

  return (
    <>
      {/* ============================================================ HERO */}
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <Spotlight className="relative overflow-hidden rounded-[28px] bg-ink text-white bg-grain">
          {/* generated background: aurora glows + honeycomb + cursor spotlight */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="anim-drift absolute -right-[10%] -top-[30%] h-[80%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.45),transparent)]" />
            <div className="anim-drift-slow absolute -bottom-[35%] -left-[15%] h-[80%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgb(234_88_12/.30),transparent)]" />
            <div className="absolute inset-0 bg-hive opacity-50 mask-radial" />
            <div className="spotlight absolute inset-0" />
          </div>
          <Petals variant="hero" />

          <div className="container-bb relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
            <div>
              <div className="anim-rise"><Kicker dark>{t(home.hero.eyebrow, lang)}</Kicker></div>
              <h1 className="anim-rise mt-6 text-[2.5rem] font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl xl:text-7xl" style={{ ["--d" as string]: ".08s" }}>
                {t(home.hero.title, lang)}{" "}
                <span className="bg-gradient-to-r from-brand via-amber-300 to-brand bg-clip-text text-transparent">{t(home.hero.accent, lang)}</span>
              </h1>
              <p className="anim-rise mt-6 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg" style={{ ["--d" as string]: ".16s" }}>
                {t(home.hero.text, lang)}
              </p>
              <div className="anim-rise mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: ".24s" }}>
                <Link href={href("/join-us", lang)} className="btn-glow px-6 py-3.5 text-base">
                  {t(ui.common.joinUs, lang)} <Arrow />
                </Link>
                <Link href={href("/about", lang)} className="btn-ghost px-6 py-3.5 text-base">{t(ui.nav.about, lang)}</Link>
              </div>
              <ul className="anim-rise mt-10 flex flex-wrap gap-2" style={{ ["--d" as string]: ".32s" }}>
                {home.philosophy.map((p) => (
                  <li key={p.az} className="rounded-full border border-white/15 px-3.5 py-1.5 text-sm font-semibold text-slate-200">{t(p, lang)}</li>
                ))}
              </ul>
            </div>

            {/* visual: photo in a logo petal + spinning badge + live stats */}
            <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
              <div aria-hidden="true" className="parallax-1 absolute inset-0 translate-x-4 translate-y-4 bg-brand petal-bl sm:translate-x-6 sm:translate-y-6" />
              <div className="relative aspect-square overflow-hidden bg-ink-2 petal-bl">
                <Img src={home.hero.image} alt={lang === "az" ? "Be Brave gəncləri Azərbaycan bayrağı ilə" : "Be Brave youth with the flag of Azerbaijan"} fill priority sizes="(min-width:1024px) 460px, 90vw" className="object-cover" />
              </div>

              <div aria-hidden="true" className="absolute -right-3 -top-6 grid h-28 w-28 place-items-center rounded-full bg-white text-ink shadow-xl sm:-right-6 sm:h-32 sm:w-32">
                <svg viewBox="0 0 100 100" className="anim-spin absolute inset-0 h-full w-full">
                  <defs><path id="bb-circle" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" /></defs>
                  <text className="fill-ink text-[10px] font-extrabold uppercase">
                    {/* textLength = circumference (2π·38), so the phrase fits exactly once around */}
                    <textPath href="#bb-circle" textLength="236" lengthAdjust="spacing">{t(home.badge, lang)}</textPath>
                  </text>
                </svg>
                <span className="relative grid grid-cols-2 gap-0.5">
                  <span className="h-4 w-4 bg-brand petal-br" /><span className="h-4 w-4 bg-ink petal-bl" />
                  <span className="h-4 w-4 bg-ink petal-tr" /><span className="h-4 w-4 bg-brand petal-tl" />
                </span>
              </div>

              {stats[0] && (
                <div className="anim-float absolute -bottom-6 -left-3 max-w-[220px] rounded-2xl bg-white p-4 text-ink shadow-2xl sm:-left-8" style={{ ["--r" as string]: "-3deg" }}>
                  <p className="text-3xl font-extrabold"><CountUp value={stats[0].value} /></p>
                  <p className="mt-1 text-xs font-semibold leading-snug text-slate-600">{t(stats[0].label, lang)}</p>
                </div>
              )}
            </div>
          </div>
        </Spotlight>
      </section>

      {/* ============================================================ MARQUEE */}
      <div className="overflow-hidden py-8">
        <div className="marquee -mx-4 -rotate-2 bg-brand py-4 shadow-[0_20px_40px_-20px_rgb(249_160_27/.7)]">
          <div className="marquee-track flex w-max">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-center">
                {home.marquee.map((w) => (
                  <li key={w.az} className="flex items-center whitespace-nowrap text-xl font-extrabold uppercase tracking-tight text-ink md:text-3xl">
                    <span className="px-6">{t(w, lang)}</span>
                    <span aria-hidden="true" className="h-4 w-4 bg-ink petal-br md:h-5 md:w-5" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      {/* ============================================================ STORY */}
      <section className="section relative overflow-hidden pt-10 md:pt-14">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 w-1/2 bg-dots mask-fade-b" />
        <div className="container-bb relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="reveal relative order-2 mx-auto w-full max-w-[540px] lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] rounded-tl-none">
              <Img src={home.story.image} alt="" fill sizes="(min-width:1024px) 540px, 90vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-4 aspect-square w-[45%] overflow-hidden border-[6px] border-white bg-cream shadow-2xl petal-tl sm:-right-10">
              <Img src="/wp-content/uploads/2026/05/image-5.webp" alt="" fill sizes="240px" className="object-cover" />
            </div>
            <div aria-hidden="true" className="absolute -left-5 -top-5 h-20 w-20 bg-brand petal-br" />
          </div>
          <div className="reveal order-1 lg:order-2">
            <Kicker>{t(home.story.eyebrow, lang)}</Kicker>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-5xl">
              <span className="mark-brand">{t(home.story.title, lang)}</span>
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-600">
              {home.story.paragraphs.map((p, i) => <p key={i}>{t(p, lang)}</p>)}
            </div>
            <Link href={href("/about", lang)} className="group mt-8 inline-flex items-center gap-3 font-bold text-ink">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-brand transition-transform group-hover:rotate-45">
                <Arrow />
              </span>
              <span className="underline decoration-brand decoration-2 underline-offset-4">{t(home.story.link, lang)}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================ PROJECTS (bento) */}
      <section className="relative bg-cream py-16 md:py-24">
        <div aria-hidden="true" className="absolute inset-0 bg-hive-ink mask-fade-b" />
        <div className="container-bb relative">
          <div className="reveal grid items-end gap-6 lg:grid-cols-2">
            <h2 className="text-4xl font-extrabold leading-[1.05] md:text-6xl">
              {t(home.projects.title, lang)} <span className="mark-brand">{t(home.projects.accent, lang)}</span>
            </h2>
            <p className="lead">{t(home.projects.lead, lang)}</p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:auto-rows-[250px] lg:grid-cols-3">
            {homePrograms.map((p, i) => (
              <li key={p.slug} className={`reveal ${i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}`}>
                <ProjectTile p={p} lang={lang} big={i === 0} index={i} to={href("/for-youth", lang)} />
              </li>
            ))}
            <li className="reveal">
              <Link href={href("/for-youth", lang)} className="group relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-[28px] bg-brand p-7 text-ink">
                <div aria-hidden="true" className="absolute -bottom-10 -right-10 h-40 w-40 bg-ink/10 transition-transform duration-500 petal-tl group-hover:scale-125" />
                <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-brand transition-transform duration-300 group-hover:rotate-45"><Arrow /></span>
                <div className="relative">
                  <h3 className="text-2xl font-extrabold">{t(home.projects.allTitle, lang)}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-ink/80">{t(home.projects.allText, lang)}</p>
                </div>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* ============================================================ EVENTS (only when there are any) */}
      {events.upcoming.length > 0 && (
        <section className="section">
          <div className="container-bb">
            <div className="reveal flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-3xl font-extrabold md:text-5xl">{t(ui.common.upcoming, lang)}</h2>
              <Link href={href("/events", lang)} className="font-bold underline decoration-brand decoration-2 underline-offset-4">{t(ui.nav.events, lang)} →</Link>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {events.upcoming.slice(0, 3).map((e) => <div key={e.slug} className="reveal"><EventCard e={e} lang={lang} /></div>)}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ ROADMAP */}
      <section className="px-3 sm:px-4">
        <div className="relative overflow-hidden rounded-[28px] bg-ink py-16 text-white bg-grain md:py-24">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-hive opacity-30 mask-radial" />
          <div aria-hidden="true" className="anim-drift absolute -right-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.25),transparent)]" />
          <div className="container-bb">
            <div className="reveal mx-auto max-w-3xl text-center">
              <h2 className="text-4xl font-extrabold text-white md:text-6xl">{t(home.roadmap.title, lang)}</h2>
              <p className="mt-4 text-lg text-slate-300">{t(home.roadmap.lead, lang)}</p>
            </div>
            <div className="relative mt-16">
            {/* progress line: vertical on mobile, horizontal on desktop — drawn as you scroll */}
            <div aria-hidden="true" className="absolute bottom-2 left-6 top-2 w-0.5 bg-white/10 lg:hidden"><div className="grow-y h-full w-full bg-brand" /></div>
            <div aria-hidden="true" className="absolute left-8 right-8 top-8 hidden h-0.5 bg-white/10 lg:block"><div className="grow-x h-full w-full bg-brand" /></div>
            <ol className="relative grid gap-10 pl-16 lg:grid-cols-4 lg:gap-6 lg:pl-0">
              {home.roadmap.steps.map((s, i) => (
                <li key={s.title.az} className="reveal relative">
                  <span className={`absolute -left-16 top-0 grid h-12 w-12 place-items-center text-lg font-extrabold lg:static lg:h-16 lg:w-16 lg:text-2xl ${i % 2 ? "bg-white text-ink petal-tr" : "bg-brand text-ink petal-bl"}`}>
                    {pad(i + 1)}
                  </span>
                  <h3 className="text-xl text-white lg:mt-6">{t(s.title, lang)}</h3>
                  <p className="mt-2 leading-relaxed text-slate-400">{t(s.text, lang)}</p>
                </li>
              ))}
            </ol>
            </div>
            <div className="reveal mt-14 text-center">
              <Link href={href("/join-us", lang)} className="btn-glow px-6 py-3.5 text-base">{t(ui.nav.apply, lang)} <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ REVIEWS */}
      {reviews.length > 0 && (
        <section className="relative overflow-hidden py-16 md:py-24">
          <div aria-hidden="true" className="absolute -left-8 top-6 select-none text-[16rem] font-extrabold leading-none text-brand/20 md:text-[22rem]">“</div>
          <div className="container-bb relative">
            <h2 className="reveal max-w-2xl text-4xl font-extrabold leading-tight md:text-6xl">
              <span className="mark-brand">{t(home.reviews.title, lang)}</span>
            </h2>
            <div className="mt-8">
              <Carousel label={t(home.reviews.title, lang)} prev={t(home.carousel.prev, lang)} next={t(home.carousel.next, lang)}>
                {reviews.map((r, i) => (
                  <li key={r.id} className="w-[86%] shrink-0 snap-start sm:w-[60%] lg:w-[calc((100%-40px)/3)]">
                    <figure className={`flex h-full flex-col justify-between rounded-[28px] p-7 md:p-8 ${i % 3 === 1 ? "bg-ink text-white" : i % 3 === 2 ? "bg-brand text-ink" : "bg-cream text-ink"}`}>
                      <blockquote className={`text-lg font-medium leading-relaxed ${i % 3 === 1 ? "text-slate-200" : ""}`}>“{t(r.quote, lang)}”</blockquote>
                      <figcaption className="mt-8 flex items-center gap-3">
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden petal-br">
                          <Img src={r.photo} alt="" fill sizes="48px" className="object-cover" fallbackLabel={r.name} />
                        </div>
                        <div>
                          <p className="font-bold">{r.name}</p>
                          {r.role && <p className={`text-sm ${i % 3 === 1 ? "text-slate-400" : "text-ink/70"}`}>{t(r.role, lang)}</p>}
                        </div>
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </Carousel>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ MENTORSHIP */}
      <section className="relative bg-cream py-16 md:py-24">
        <div aria-hidden="true" className="absolute inset-0 bg-dots mask-fade-b opacity-70" />
        <div className="container-bb relative">
          <div className="reveal grid items-end gap-6 lg:grid-cols-2">
            <h2 className="text-4xl font-extrabold leading-[1.05] md:text-6xl">
              {t(home.mentorship.title, lang)} <span className="mark-brand">{t(home.mentorship.accent, lang)}</span>
            </h2>
            <p className="lead">{t(home.mentorship.lead, lang)}</p>
          </div>
          <div className="reveal mt-12">
            <MentorshipTabs
              label={`${t(home.mentorship.title, lang)} ${t(home.mentorship.accent, lang)}`}
              items={home.mentorship.items.map((i) => ({ title: t(i.title, lang), text: t(i.text, lang) }))}
              cta={{ href: href("/join-us", lang), label: t(ui.nav.apply, lang) }}
            />
          </div>
        </div>
      </section>

      {/* ============================================================ EXPERTS */}
      {experts.length > 0 && (
        <section className="section">
          <div className="container-bb">
            <div className="reveal flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <h2 className="text-4xl font-extrabold leading-tight md:text-6xl">{t(home.experts.title, lang)}</h2>
                <p className="lead mt-4">{t(home.experts.lead, lang)}</p>
              </div>
              <Link href={href("/experts", lang)} className="btn-dark px-5 py-3">{t(ui.common.allExperts, lang)} <Arrow /></Link>
            </div>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {experts.slice(0, 3).map((e, i) => <li key={e.slug} className="reveal"><ExpertPortrait e={e} lang={lang} index={i} /></li>)}
            </ul>
          </div>
        </section>
      )}

      {/* ============================================================ STATS */}
      {stats.length > 0 && (
        <section className="px-3 sm:px-4">
          <div className="relative overflow-hidden rounded-[28px] bg-cocoa py-16 text-white bg-grain md:py-24">
            <Petals variant="stats" />
            <div className="container-bb relative">
              <h2 className="reveal text-center text-3xl font-extrabold text-white md:text-5xl">{t(home.impact.title, lang)}</h2>
              <dl className={`mt-14 grid gap-12 text-center sm:grid-cols-2 ${stats.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} lg:gap-0 lg:divide-x lg:divide-white/10`}>
                {stats.map((s) => (
                  <div key={s.key} className="reveal flex flex-col-reverse px-6">
                    <dt className="mx-auto mt-4 max-w-[16rem] text-sm font-semibold uppercase tracking-widest text-slate-300">{t(s.label, lang)}</dt>
                    <dd className="text-7xl font-extrabold tracking-tight text-brand md:text-8xl"><CountUp value={s.value} /></dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ FAQ */}
      {faqs.length > 0 && (
        <section className="section">
          <div className="container-bb grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
            <div className="reveal lg:sticky lg:top-28 lg:self-start">
              <Kicker>FAQ</Kicker>
              <h2 className="mt-5 text-4xl font-extrabold leading-tight md:text-5xl">{t(ui.common.faq, lang)}</h2>
              <p className="lead mt-4">{t(home.contact.lead, lang)}</p>
              <a href="#contact" className="btn-dark mt-6 px-5 py-3">{t(ui.common.contactUs, lang)} <Arrow /></a>
            </div>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={f.id} className="reveal group rounded-2xl border border-slate-200 bg-white transition-colors open:border-ink open:bg-ink open:text-white" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 text-left text-lg font-bold md:px-6 [&::-webkit-details-marker]:hidden">
                    <span aria-hidden="true" className="text-sm font-extrabold text-brand-dark group-open:text-brand">{pad(i + 1)}</span>
                    <span className="flex-1">{t(f.question, lang)}</span>
                    <span aria-hidden="true" className="relative grid h-9 w-9 shrink-0 place-items-center bg-brand-soft text-ink transition-transform duration-300 petal-br group-open:rotate-45 group-open:bg-brand">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 5v14M5 12h14" /></svg>
                    </span>
                  </summary>
                  <p className="px-5 pb-6 pl-14 leading-relaxed text-slate-300 md:px-6 md:pl-[3.75rem]">{t(f.answer, lang)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ CONTACT */}
      <section className="px-3 pb-12 sm:px-4 md:pb-16" id="contact">
        <div className="relative overflow-hidden rounded-[28px] bg-ink text-white bg-grain">
          <div aria-hidden="true" className="anim-drift absolute -left-32 -top-32 -z-10 h-[460px] w-[460px] rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.35),transparent)]" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-hive opacity-25 mask-radial" />
          <div className="container-bb grid gap-12 py-14 md:py-20 lg:grid-cols-2 lg:items-center">
            <div className="reveal">
              <h2 className="text-4xl font-extrabold leading-tight text-white md:text-6xl">{t(home.contact.title, lang)}</h2>
              <p className="mt-5 max-w-lg text-lg text-slate-300">{t(home.contact.lead, lang)}</p>
              <ul className="mt-10 space-y-4">
                <li>
                  <a href={`mailto:${settings.email}`} className="group flex items-center gap-4">
                    <span aria-hidden="true" className="grid h-12 w-12 place-items-center bg-brand text-ink petal-br">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                    </span>
                    <span><span className="block text-xs uppercase tracking-widest text-slate-400">Email</span><span className="text-lg font-bold group-hover:text-brand">{settings.email}</span></span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${settings.phoneHref}`} className="group flex items-center gap-4">
                    <span aria-hidden="true" className="grid h-12 w-12 place-items-center bg-white text-ink petal-bl">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
                    </span>
                    <span><span className="block text-xs uppercase tracking-widest text-slate-400">{lang === "az" ? "Telefon" : "Phone"}</span><span className="text-lg font-bold group-hover:text-brand">{settings.phone}</span></span>
                  </a>
                </li>
              </ul>
            </div>
            <div className="reveal rounded-[24px] bg-white p-6 text-ink shadow-2xl md:p-8">
              <ContactForm labels={{
                name: t(formCopy.name, lang), email: t(formCopy.email, lang), message: t(formCopy.message, lang),
                submit: t(formCopy.submit, lang), sending: t(formCopy.sending, lang), success: t(formCopy.contactSuccess, lang), error: t(formCopy.error, lang),
              }} />
            </div>
          </div>
        </div>
      </section>

      <JsonLd data={faqJsonLd(faqs, lang)} />
    </>
  );
}

// ---------------------------------------------------------------- home-only cards
function ProjectTile({ p, lang, big, index, to }: { p: Program; lang: Locale; big: boolean; index: number; to: string }) {
  return (
    <Link href={to} className={`group relative block h-full overflow-hidden rounded-[28px] bg-ink ${big ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto" : "aspect-[4/3] lg:aspect-auto"}`}>
      <Img src={p.image} alt="" fill sizes={big ? "(min-width:1024px) 840px, 100vw" : "(min-width:1024px) 420px, (min-width:640px) 50vw, 100vw"}
        className="object-cover transition-transform duration-700 group-hover:scale-110" fallbackLabel={t(p.title, lang)} />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
      <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/25 backdrop-blur">{pad(index + 1)}</span>
      {p.status === "open" && (
        <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-xs font-bold text-ink">
          <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink" />{t(ui.common.openForApplications, lang)}
        </span>
      )}
      <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-7">
        <h3 className={`text-white ${big ? "text-2xl md:text-4xl" : "text-xl"}`}>{t(p.title, lang)}</h3>
        {p.summary && (
          <p className={`mt-2 text-sm text-white/85 transition-all duration-500 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 ${big ? "max-w-xl md:text-base" : "line-clamp-2"}`}>
            {t(p.summary, lang)}
          </p>
        )}
      </div>
      <span aria-hidden="true" className="absolute bottom-6 right-6 hidden h-11 w-11 place-items-center rounded-full bg-brand text-ink opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:opacity-100 md:grid"><Arrow /></span>
    </Link>
  );
}

function ExpertPortrait({ e, lang, index }: { e: Expert; lang: Locale; index: number }) {
  const shape = ["petal-bl", "petal-tr", "petal-br"][index % 3];
  return (
    <Link href={href(`/experts/${e.slug}`, lang)} className="group block">
      <div className="relative">
        <div aria-hidden="true" className={`absolute inset-0 translate-x-3 translate-y-3 bg-brand transition-transform duration-500 group-hover:translate-x-5 group-hover:translate-y-5 ${shape}`} />
        <div className={`relative aspect-square overflow-hidden bg-slate-100 ${shape}`}>
          <Img src={e.photo} alt="" fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw"
            className="object-cover object-top grayscale-[35%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" fallbackLabel={e.name} />
        </div>
        {e.code && <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 text-xs font-bold text-brand">{e.code}</span>}
      </div>
      <div className="mt-7 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl group-hover:underline group-hover:decoration-brand group-hover:decoration-2 group-hover:underline-offset-4">{e.name}</h3>
          {e.title && <p className="mt-1 text-sm font-semibold text-slate-600">{t(e.title, lang)}</p>}
        </div>
        <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-ink transition-all group-hover:rotate-45 group-hover:bg-ink group-hover:text-brand"><Arrow /></span>
      </div>
    </Link>
  );
}
