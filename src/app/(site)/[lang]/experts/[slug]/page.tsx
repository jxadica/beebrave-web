import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { abs, pageMeta } from "@/lib/seo";
import { media } from "@/lib/media";
import { expertsPage, withYouth } from "@/content/pages";
import { getAllExperts, getExpert, getSettings } from "@/lib/content";
import { JsonLd, ExpertCard, CtaBand } from "@/components/sections";
import { Spotlight } from "@/components/home/Spotlight";
import { Kicker, Arrow, Bee } from "@/components/ui-bits";
import { Img } from "@/components/Img";

/**
 * /experts/<slug>/ — these URLs are printed as QR codes on certificates.
 * They must keep working forever, even for experts hidden from lists.
 */
export async function generateStaticParams() {
  const experts = await getAllExperts();
  return experts.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/experts/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lang = await getLang();
  const e = await getExpert(slug);
  if (!e) return {};
  const desc = e.bio ? t(e.bio, lang) : t(expertsPage.verifiedText, lang);
  return pageMeta({
    path: `/experts/${e.slug}`, lang, type: "profile",
    title: `${e.name} — ${t(ui.common.verifiedExpert, lang)} | Be Brave`,
    description: desc.slice(0, 160), image: e.photo, noindex: !e.listed,
  });
}

async function ExpertProfile({ params }: PageProps<"/[lang]/experts/[slug]">) {
  const { slug } = await params;
  const lang = await getLang();
  const [e, all, settings] = await Promise.all([getExpert(slug), getAllExperts(), getSettings()]);
  if (!e) notFound();
  const photo = media(e.photo);
  const others = all.filter((x) => x.listed && x.slug !== e.slug).slice(0, 3);
  const role = t(expertsPage.types[e.type], lang);
  return (
    <>
      {/* ============================================================ HERO (dark, same template for every expert) */}
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <Spotlight className="relative overflow-hidden rounded-[28px] bg-ink text-white bg-grain">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="anim-drift absolute -right-[10%] -top-[30%] h-[80%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.36),transparent)]" />
            <div className="anim-drift-slow absolute -bottom-[35%] -left-[5%] h-[80%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgb(234_88_12/.26),transparent)]" />
            <div className="absolute inset-0 bg-grid opacity-60 mask-radial" />
            <div className="absolute inset-0 bg-hive opacity-40 mask-radial" />
            <div className="spotlight absolute inset-0" />
          </div>
          <div className="container-bb relative grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
            <div className="order-2 lg:order-1">
              <Link href={href("/experts", lang)} className="anim-rise inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/15 transition hover:bg-white/20">
                <Arrow className="h-4 w-4 -rotate-[135deg]" />{t(ui.common.backToExperts, lang).replace(/^[←\s]+/, "")}
              </Link>
              <span className="anim-rise mt-6 flex w-fit items-center gap-2 rounded-full bg-green-400/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-green-300 ring-1 ring-green-400/30" style={{ ["--d" as string]: ".05s" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg>
                {t(ui.common.verifiedExpert, lang)}
              </span>
              <h1 className="anim-rise mt-5 text-[2.15rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-[3.4rem]" style={{ ["--d" as string]: ".1s" }}>{e.name}</h1>
              {e.title && <p className="anim-rise mt-4 text-base font-semibold text-brand md:text-lg" style={{ ["--d" as string]: ".16s" }}>{t(e.title, lang)}</p>}
              <div className="anim-rise mt-6 flex flex-wrap gap-2.5" style={{ ["--d" as string]: ".22s" }}>
                <span className="rounded-full bg-brand px-4 py-1.5 text-sm font-bold text-ink">{role}</span>
                {e.code && <span className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold text-white ring-1 ring-white/15">{e.code}</span>}
              </div>
            </div>
            <div className="relative order-1 mx-auto w-full max-w-[340px] lg:order-2 lg:max-w-[400px]">
              <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[32px] rounded-br-none bg-brand sm:translate-x-5 sm:translate-y-5" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] rounded-br-none bg-ink-2">
                <Img src={e.photo} alt={e.name} fill priority sizes="(min-width:1024px) 400px, 340px" className="object-cover object-top" fallbackLabel={e.name} />
              </div>
              <div aria-hidden="true" className="anim-float absolute -left-3 bottom-8 grid h-16 w-16 place-items-center rounded-full bg-white shadow-xl"><Bee className="h-10 w-10" /></div>
            </div>
          </div>
        </Spotlight>
      </section>

      {/* ============================================================ ABOUT + VERIFICATION (white + dots) */}
      <section className="section relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-dots mask-radial opacity-70" />
        <div className="container-bb relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          {e.bio && (
            <div className="reveal">
              <Kicker>{t(expertsPage.profile.about, lang)}</Kicker>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-700">
                {t(e.bio, lang).split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>
          )}
          <aside className={`reveal ${e.bio ? "" : "lg:col-span-2 lg:mx-auto lg:max-w-xl"}`}>
            <div className="relative overflow-hidden rounded-[28px] bg-ink p-7 text-white shadow-[0_24px_60px_-28px_rgb(15_23_42/.6)] md:p-8 lg:sticky lg:top-28">
              <div aria-hidden="true" className="absolute -right-10 -top-10 h-36 w-36 bg-brand/30 petal-bl" />
              <span className="relative grid h-14 w-14 place-items-center bg-green-400 text-ink petal-bl">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg>
              </span>
              <h2 className="relative mt-5 text-xl text-white">{t(expertsPage.profile.card, lang)}</h2>
              <p className="relative mt-3 text-[15px] leading-relaxed text-slate-300">{t(expertsPage.verifiedText, lang)}</p>
              <dl className="relative mt-6 divide-y divide-white/10 text-sm">
                {e.code && (
                  <div className="flex items-center justify-between gap-4 py-3"><dt className="text-slate-400">{t(expertsPage.profile.code, lang)}</dt><dd className="font-bold text-brand">{e.code}</dd></div>
                )}
                <div className="flex items-center justify-between gap-4 py-3"><dt className="text-slate-400">{t(expertsPage.profile.role, lang)}</dt><dd className="font-bold">{role}</dd></div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {/* ============================================================ OTHER EXPERTS (peach band) */}
      {others.length > 0 && (
        <section className="section relative overflow-hidden bg-brand-soft">
          <div aria-hidden="true" className="absolute inset-0 bg-hive-ink" />
          <div aria-hidden="true" className="anim-float absolute -right-14 top-12 h-48 w-48 bg-brand/25 petal-bl" />
          <div className="container-bb relative">
            <div className="reveal flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">{t(expertsPage.profile.more, lang)}</h2>
              <Link href={href("/experts", lang)} className="btn-dark">{t(ui.common.allExperts, lang)} <Arrow /></Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((x) => <div key={x.slug} className="reveal"><ExpertCard e={x} lang={lang} /></div>)}
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ CTA */}
      <CtaBand
        title={t(withYouth.join.title, lang)}
        actions={<>
          <Link href={href("/join-us", lang)} className="btn-dark">{t(withYouth.join.button, lang)}</Link>
          <a href={`tel:${settings.phoneHref}`} className="btn-light">{t(ui.common.contactUs, lang)}</a>
        </>}
      />

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Person",
        name: e.name,
        jobTitle: e.title ? t(e.title, lang) : role,
        description: e.bio ? t(e.bio, lang) : undefined,
        image: photo ? (photo.startsWith("http") ? photo : abs(photo)) : undefined,
        url: abs(href(`/experts/${e.slug}`, lang)),
        memberOf: { "@type": "NGO", name: "Be Brave", url: abs("/") },
      }} />
    </>
  );
}

export default function ExpertPage(props: PageProps<"/[lang]/experts/[slug]">) {
  return (
    <Suspense fallback={<div className="container-bb min-h-[60vh] py-20" />}>
      <ExpertProfile {...props} />
    </Suspense>
  );
}
