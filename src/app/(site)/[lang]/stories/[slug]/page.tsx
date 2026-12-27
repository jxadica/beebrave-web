import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { abs, pageMeta } from "@/lib/seo";
import { getSettings, getStories, getStory } from "@/lib/content";
import { byYouth } from "@/content/pages";
import { Spotlight } from "@/components/home/Spotlight";
import { Arrow } from "@/components/ui-bits";
import { Img } from "@/components/Img";
import { JsonLd, CtaBand } from "@/components/sections";
import { formatDate } from "@/components/format-date";

export async function generateStaticParams() {
  const stories = await getStories();
  return stories.length ? stories.map((s) => ({ slug: s.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/stories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lang = await getLang();
  const s = await getStory(slug);
  if (!s) return {};
  return pageMeta({ path: `/stories/${s.slug}`, lang, type: "article", title: `${t(s.title, lang)} | Be Brave`, description: t(s.excerpt, lang) || t(s.title, lang), image: s.image });
}

async function StoryDetail({ params }: PageProps<"/[lang]/stories/[slug]">) {
  const { slug } = await params;
  const lang = await getLang();
  const [s, settings] = await Promise.all([getStory(slug), getSettings()]);
  if (!s) notFound();
  return (
    <>
      {/* ============================================================ HERO (compact, dark) */}
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <Spotlight className="relative overflow-hidden rounded-[28px] bg-ink text-white bg-grain">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="anim-drift absolute -right-[10%] -top-[40%] h-[100%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.34),transparent)]" />
            <div className="absolute inset-0 bg-grid opacity-60 mask-radial" />
            <div className="absolute inset-0 bg-hive opacity-40 mask-radial" />
            <div className="spotlight absolute inset-0" />
          </div>
          <div className="container-bb relative max-w-4xl py-12 md:py-16">
            <Link href={href("/by-youth", lang)} className="anim-rise inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/15 transition hover:bg-white/20">
              <Arrow className="h-4 w-4 -rotate-[135deg]" />{t(ui.nav.byYouth, lang)}
            </Link>
            <h1 className="anim-rise mt-6 text-[2rem] font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl" style={{ ["--d" as string]: ".08s" }}>{t(s.title, lang)}</h1>
            {(s.author || s.publishedAt) && (
              <p className="anim-rise mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-brand" style={{ ["--d" as string]: ".14s" }}>
                {s.author && <span>{s.author}</span>}
                {s.author && s.publishedAt && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand" />}
                {s.publishedAt && <time dateTime={s.publishedAt}>{formatDate(s.publishedAt, lang)}</time>}
              </p>
            )}
          </div>
        </Spotlight>
      </section>

      {/* ============================================================ ARTICLE (white + dots) */}
      <section className="section relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-dots mask-radial opacity-70" />
        <article className="container-bb relative max-w-3xl">
          {s.image && (
            <div className="relative aspect-[16/9] overflow-hidden rounded-[28px] rounded-tr-none bg-slate-100 shadow-[0_24px_60px_-28px_rgb(15_23_42/.5)]">
              <Img src={s.image} alt="" fill priority sizes="768px" className="object-cover" />
            </div>
          )}
          <div className="mt-10 space-y-5 text-lg leading-relaxed text-slate-700 first-letter:float-left first-letter:mr-3 first-letter:text-6xl first-letter:font-extrabold first-letter:leading-[0.9] first-letter:text-brand-dark">
            {t(s.body, lang).split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </article>
      </section>

      <CtaBand
        title={t(byYouth.cta.title, lang)}
        text={t(byYouth.cta.text, lang)}
        actions={<>
          <Link href={href("/join-us", lang)} className="btn-dark">{t(byYouth.cta.button, lang)}</Link>
          <a href={`tel:${settings.phoneHref}`} className="btn-light">{t(ui.common.contactUs, lang)}</a>
        </>}
      />

      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: t(s.title, lang),
        author: s.author ? { "@type": "Person", name: s.author } : undefined, datePublished: s.publishedAt ?? undefined,
        publisher: { "@type": "Organization", name: "Be Brave", url: abs("/") },
      }} />
    </>
  );
}

export default function StoryPage(props: PageProps<"/[lang]/stories/[slug]">) {
  return <Suspense fallback={<div className="min-h-[60vh]" />}><StoryDetail {...props} /></Suspense>;
}
