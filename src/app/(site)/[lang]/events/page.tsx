import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { t, ui } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { eventsPage } from "@/content/pages";
import { getEventsSplit } from "@/lib/content";
import { PageHero, SectionHeading } from "@/components/sections";
import { EventCard } from "@/components/EventCard";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/events", lang, title: eventsPage.meta.title, description: eventsPage.meta.description });
}

export default async function EventsPage() {
  const lang = await getLang();
  const { upcoming, past } = await getEventsSplit();
  return (
    <>
      <PageHero eyebrow={t(eventsPage.hero.eyebrow, lang)} title={t(eventsPage.hero.title, lang)} text={t(eventsPage.hero.text, lang)} />
      <section className="section">
        <div className="container-bb">
          <SectionHeading title={t(ui.common.upcoming, lang)} />
          {upcoming.length ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{upcoming.map((e) => <EventCard key={e.slug} e={e} lang={lang} />)}</div>
          ) : (
            <p className="mt-6 rounded-2xl bg-cream p-6 text-slate-600">{t(ui.common.noEvents, lang)}</p>
          )}
        </div>
      </section>
      {past.length > 0 && (
        <section className="section bg-mist">
          <div className="container-bb">
            <SectionHeading title={t(ui.common.past, lang)} />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{past.map((e) => <EventCard key={e.slug} e={e} lang={lang} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
