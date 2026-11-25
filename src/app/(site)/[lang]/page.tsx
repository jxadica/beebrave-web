import Link from "next/link";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { home, formCopy } from "@/content/pages";
import { getFaqs, getFeaturedExperts, getPrograms, getReviews, getSettings, getEventsSplit } from "@/lib/content";
import {
  PageHero, SectionHeading, ProgramTile, Steps, ReviewCard, FeatureGrid, BookIcon, ExpertCard, StatsBand, FaqList, JsonLd, faqJsonLd,
} from "@/components/sections";
import { Img } from "@/components/Img";
import { ContactForm } from "@/components/forms";
import { EventCard } from "@/components/EventCard";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/", lang, title: home.meta.title, description: home.meta.description, image: home.hero.image });
}

export default async function HomePage() {
  const lang = await getLang();
  const [programs, reviews, experts, settings, faqs, events] = await Promise.all([
    getPrograms(), getReviews("home"), getFeaturedExperts(), getSettings(), getFaqs("home"), getEventsSplit(),
  ]);
  const stats = settings.stats.filter((s) => ["participants", "programs", "projects"].includes(s.key));

  return (
    <>
      <PageHero
        eyebrow={t(home.hero.eyebrow, lang)}
        title={t(home.hero.title, lang)}
        accent={t(home.hero.accent, lang)}
        text={t(home.hero.text, lang)}
        image={home.hero.image}
        imageAlt="Be Brave"
        actions={<>
          <Link href={href("/join-us", lang)} className="btn-brand">{t(ui.common.joinUs, lang)}</Link>
          <Link href={href("/about", lang)} className="btn-dark">{t(ui.nav.about, lang)}</Link>
        </>}
      />

      {/* Our story */}
      <section className="section">
        <div className="container-bb grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Img src={home.story.image} alt="" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
          </div>
          <div>
            <span className="eyebrow mb-4">{t(home.story.eyebrow, lang)}</span>
            <h2 className="h-section">{t(home.story.title, lang)}</h2>
            <div className="mt-5 space-y-4 text-slate-600">
              {home.story.paragraphs.map((p, i) => <p key={i}>{t(p, lang)}</p>)}
            </div>
            <Link href={href("/about", lang)} className="mt-6 inline-block font-bold text-brand-dark underline-offset-4 hover:underline">
              {t(home.story.link, lang)} →
            </Link>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section bg-mist">
        <div className="container-bb">
          <SectionHeading center title={t(home.projects.title, lang)} accent={t(home.projects.accent, lang)} lead={t(home.projects.lead, lang)} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {programs.filter((p) => p.showOnHome).map((p) => (
              <ProgramTile key={p.slug} p={p} lang={lang} linkTo={href("/for-youth", lang)} />
            ))}
            <Link href={href("/for-youth", lang)} className="flex aspect-[4/3] flex-col justify-end rounded-3xl bg-ink p-6 text-white hover:bg-ink-2">
              <h3 className="text-xl text-white">{t(home.projects.allTitle, lang)} →</h3>
              <p className="mt-2 text-sm text-white/80">{t(home.projects.allText, lang)}</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming events (only when there are any) */}
      {events.upcoming.length > 0 && (
        <section className="section">
          <div className="container-bb">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading title={t(ui.common.upcoming, lang)} />
              <Link href={href("/events", lang)} className="font-bold text-brand-dark hover:underline">{t(ui.nav.events, lang)} →</Link>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {events.upcoming.slice(0, 3).map((e) => <EventCard key={e.slug} e={e} lang={lang} />)}
            </div>
          </div>
        </section>
      )}

      {/* Roadmap */}
      <section className="section">
        <div className="container-bb">
          <SectionHeading center title={t(home.roadmap.title, lang)} lead={t(home.roadmap.lead, lang)} />
          <div className="mt-12">
            <Steps steps={home.roadmap.steps.map((s) => ({ title: t(s.title, lang), text: t(s.text, lang) }))} />
          </div>
        </div>
      </section>

      {/* Reviews */}
      {reviews.length > 0 && (
        <section className="bg-brand py-16 md:py-20">
          <div className="container-bb">
            <h2 className="h-section">{t(home.reviews.title, lang)}</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((r) => <ReviewCard key={r.id} r={r} lang={lang} />)}
            </div>
          </div>
        </section>
      )}

      {/* Mentorship */}
      <section className="section">
        <div className="container-bb">
          <div className="grid items-end gap-6 lg:grid-cols-2">
            <h2 className="h-section">{t(home.mentorship.title, lang)} <span className="text-brand">{t(home.mentorship.accent, lang)}</span></h2>
            <p className="lead">{t(home.mentorship.lead, lang)}</p>
          </div>
          <div className="mt-12">
            <FeatureGrid items={home.mentorship.items.map((i) => ({ title: t(i.title, lang), text: t(i.text, lang), icon: BookIcon }))} />
          </div>
        </div>
      </section>

      {/* Experts */}
      {experts.length > 0 && (
        <section className="section bg-mist">
          <div className="container-bb">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading title={t(home.experts.title, lang)} lead={t(home.experts.lead, lang)} />
              <Link href={href("/experts", lang)} className="font-bold text-brand-dark hover:underline">{t(ui.common.allExperts, lang)} →</Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {experts.slice(0, 3).map((e) => <ExpertCard key={e.slug} e={e} lang={lang} />)}
            </div>
          </div>
        </section>
      )}

      <StatsBand title={t(home.impact.title, lang)} stats={stats} lang={lang} />

      <FaqList faqs={faqs} lang={lang} />

      {/* Contact */}
      <section className="section" id="contact">
        <div className="container-bb grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="h-section">{t(home.contact.title, lang)}</h2>
            <p className="lead mt-4">{t(home.contact.lead, lang)}</p>
            <ul className="mt-8 space-y-4">
              <li className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-soft text-brand-dark" aria-hidden="true">✉</span>
                <span><span className="block text-xs text-slate-500">Email</span><a className="font-bold" href={`mailto:${settings.email}`}>{settings.email}</a></span>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-soft text-brand-dark" aria-hidden="true">☎</span>
                <span><span className="block text-xs text-slate-500">{lang === "az" ? "Telefon" : "Phone"}</span><a className="font-bold" href={`tel:${settings.phoneHref}`}>{settings.phone}</a></span>
              </li>
            </ul>
            <div className="mt-8 rounded-2xl border border-slate-100 p-6 shadow-sm">
              <ContactForm labels={{
                name: t(formCopy.name, lang), email: t(formCopy.email, lang), message: t(formCopy.message, lang),
                submit: t(formCopy.submit, lang), sending: t(formCopy.sending, lang), success: t(formCopy.contactSuccess, lang), error: t(formCopy.error, lang),
              }} />
            </div>
          </div>
          <div className="relative hidden min-h-[420px] overflow-hidden rounded-3xl lg:block">
            <Img src={home.contact.image} alt="" fill sizes="600px" className="object-cover" />
          </div>
        </div>
      </section>

      <JsonLd data={faqJsonLd(faqs, lang)} />
    </>
  );
}
