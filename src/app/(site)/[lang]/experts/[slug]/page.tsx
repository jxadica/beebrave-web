import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { abs, pageMeta } from "@/lib/seo";
import { media } from "@/lib/media";
import { expertsPage } from "@/content/pages";
import { getAllExperts, getExpert } from "@/lib/content";
import { JsonLd } from "@/components/sections";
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
  const e = await getExpert(slug);
  if (!e) notFound();
  const photo = media(e.photo);
  return (
    <>
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="rounded-[28px] bg-cream">
          <div className="container-bb grid items-center gap-8 py-10 md:grid-cols-[320px_1fr] md:gap-12 md:py-16">
            <div className="relative mx-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-3xl bg-slate-200">
              <Img src={e.photo} alt={e.name} fill priority sizes="320px" className="object-cover object-top" fallbackLabel={e.name} />
            </div>
            <div className="text-center md:text-left">
              <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg>
                {t(ui.common.verifiedExpert, lang)}
              </span>
              <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">{e.name}</h1>
              <p className="mt-3 text-sm font-bold uppercase tracking-wider text-brand-dark">
                {t(expertsPage.types[e.type], lang)}
                {e.title && <> · {t(e.title, lang)}</>}
                {e.code && <> · {e.code}</>}
              </p>
              <p className="mx-auto mt-5 max-w-xl text-sm text-slate-600 md:mx-0">{t(expertsPage.verifiedText, lang)}</p>
            </div>
          </div>
        </div>
      </section>

      {e.bio && (
        <section className="section">
          <div className="container-bb max-w-3xl">
            <div className="space-y-4 text-lg leading-relaxed text-slate-700">
              {t(e.bio, lang).split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
        </section>
      )}

      <div className="container-bb pb-16 pt-8">
        <Link href={href("/experts", lang)} className="font-bold text-brand-dark hover:underline">{t(ui.common.backToExperts, lang)}</Link>
      </div>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Person",
        name: e.name,
        jobTitle: e.title ? t(e.title, lang) : t(expertsPage.types[e.type], lang),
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
