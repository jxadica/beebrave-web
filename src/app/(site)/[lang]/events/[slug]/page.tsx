import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { abs, pageMeta } from "@/lib/seo";
import { media } from "@/lib/media";
import { getEvent, getEvents } from "@/lib/content";
import { Img } from "@/components/Img";
import { JsonLd } from "@/components/sections";
import { formatDate } from "@/components/EventCard";

export async function generateStaticParams() {
  const events = await getEvents();
  // Cache Components needs at least one param at build time; unknown slugs 404.
  return events.length ? events.map((e) => ({ slug: e.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lang = await getLang();
  const e = await getEvent(slug);
  if (!e) return {};
  return pageMeta({ path: `/events/${e.slug}`, lang, type: "article", title: `${t(e.title, lang)} | Be Brave`, description: t(e.summary, lang) || t(e.title, lang), image: e.image });
}

async function EventDetail({ params }: PageProps<"/[lang]/events/[slug]">) {
  const { slug } = await params;
  const lang = await getLang();
  const e = await getEvent(slug);
  if (!e) notFound();
  const img = media(e.image);
  return (
    <article>
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="rounded-[28px] bg-cream">
          <div className="container-bb grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
            <div>
              <p className="font-bold text-brand-dark">
                <time dateTime={e.startsAt}>{formatDate(e.startsAt, lang)}</time>
                {e.endsAt && <> – <time dateTime={e.endsAt}>{formatDate(e.endsAt, lang)}</time></>}
              </p>
              <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl">{t(e.title, lang)}</h1>
              {e.location && <p className="mt-4 text-slate-700">📍 {t(e.location, lang)}</p>}
              {e.summary && <p className="lead mt-4">{t(e.summary, lang)}</p>}
              {e.registrationUrl && <a href={e.registrationUrl} className="btn-dark mt-8" target="_blank" rel="noopener noreferrer">{t(ui.common.register, lang)}</a>}
            </div>
            {e.image && (
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                <Img src={e.image} alt="" fill priority sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
              </div>
            )}
          </div>
        </div>
      </section>
      {e.body && (
        <div className="container-bb section max-w-3xl space-y-4 text-lg leading-relaxed text-slate-700">
          {t(e.body, lang).split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)}
        </div>
      )}
      <div className="container-bb pb-16">
        <Link href={href("/events", lang)} className="font-bold text-brand-dark hover:underline">← {t(ui.nav.events, lang)}</Link>
      </div>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Event",
        name: t(e.title, lang),
        startDate: e.startsAt,
        endDate: e.endsAt ?? undefined,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: e.location ? { "@type": "Place", name: t(e.location, lang), address: t(e.location, lang) } : undefined,
        image: img ? [img.startsWith("http") ? img : abs(img)] : undefined,
        description: t(e.summary, lang) || undefined,
        organizer: { "@type": "Organization", name: "Be Brave", url: abs("/") },
      }} />
    </article>
  );
}

export default function EventPage(props: PageProps<"/[lang]/events/[slug]">) {
  return <Suspense fallback={<div className="min-h-[60vh]" />}><EventDetail {...props} /></Suspense>;
}
