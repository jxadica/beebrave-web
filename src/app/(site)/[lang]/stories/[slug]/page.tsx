import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { abs, pageMeta } from "@/lib/seo";
import { getStories, getStory } from "@/lib/content";
import { Img } from "@/components/Img";
import { JsonLd } from "@/components/sections";
import { formatDate } from "@/components/EventCard";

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
  const s = await getStory(slug);
  if (!s) notFound();
  return (
    <article className="container-bb max-w-3xl py-12 md:py-20">
      <Link href={href("/by-youth", lang)} className="text-sm font-bold text-brand-dark hover:underline">← {t(ui.nav.byYouth, lang)}</Link>
      <h1 className="mt-6 text-3xl sm:text-4xl lg:text-5xl">{t(s.title, lang)}</h1>
      <p className="mt-4 text-sm text-slate-500">
        {s.author}{s.author && s.publishedAt && " · "}{s.publishedAt && <time dateTime={s.publishedAt}>{formatDate(s.publishedAt, lang)}</time>}
      </p>
      {s.image && (
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl">
          <Img src={s.image} alt="" fill priority sizes="768px" className="object-cover" />
        </div>
      )}
      <div className="mt-10 space-y-5 text-lg leading-relaxed text-slate-700">
        {t(s.body, lang).split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: t(s.title, lang),
        author: s.author ? { "@type": "Person", name: s.author } : undefined, datePublished: s.publishedAt ?? undefined,
        publisher: { "@type": "Organization", name: "Be Brave", url: abs("/") },
      }} />
    </article>
  );
}

export default function StoryPage(props: PageProps<"/[lang]/stories/[slug]">) {
  return <Suspense fallback={<div className="min-h-[60vh]" />}><StoryDetail {...props} /></Suspense>;
}
