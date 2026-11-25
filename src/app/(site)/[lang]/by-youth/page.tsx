import Link from "next/link";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { byYouth } from "@/content/pages";
import { getFaqs, getGallery, getReviews, getSettings, getStories } from "@/lib/content";
import {
  PageHero, InlineStats, SectionHeading, FeatureGrid, Gallery, FaqList, CtaBand, JsonLd, faqJsonLd,
} from "@/components/sections";
import { ReviewGroups } from "@/components/ReviewGroups";
import { Img } from "@/components/Img";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/by-youth", lang, title: byYouth.meta.title, description: byYouth.meta.description, image: byYouth.hero.image });
}

export default async function ByYouthPage() {
  const lang = await getLang();
  const [settings, reviews, gallery, faqs, stories] = await Promise.all([
    getSettings(), getReviews("by-youth"), getGallery("by-youth"), getFaqs("by-youth"), getStories(),
  ]);
  const stats = settings.stats.filter((s) => ["participants", "projects", "success", "programs"].includes(s.key));
  return (
    <>
      <PageHero
        eyebrow={t(byYouth.hero.eyebrow, lang)}
        title={t(byYouth.hero.title, lang)}
        text={t(byYouth.hero.text, lang)}
        image={byYouth.hero.image}
        actions={<>
          <Link href={href("/join-us", lang)} className="btn-brand">{t(ui.common.joinUs, lang)}</Link>
          <a href={`tel:${settings.phoneHref}`} className="btn-dark">{t(ui.common.contactUs, lang)}</a>
          <div className="w-full"><InlineStats stats={stats} lang={lang} /></div>
        </>}
      />

      <section className="section">
        <div className="container-bb">
          <div className="rounded-[28px] bg-ink p-8 text-white md:p-12">
            <span className="eyebrow mb-5">{t(byYouth.journey.eyebrow, lang)}</span>
            <blockquote className="max-w-3xl text-xl font-semibold leading-relaxed md:text-2xl">“{t(byYouth.journey.quote, lang)}”</blockquote>
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {byYouth.journey.steps.map((s, i) => (
                <li key={i} className={`rounded-2xl p-6 ${i === 2 ? "bg-brand text-ink" : "bg-white/10"}`}>
                  <h3 className={`text-sm uppercase tracking-widest ${i === 2 ? "text-ink" : "text-brand"}`}>{t(s.title, lang)}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{t(s.text, lang)}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="section bg-mist">
          <div className="container-bb">
            <SectionHeading title={t(byYouth.reviews.title, lang)} className="mb-8" />
            <ReviewGroups reviews={reviews} lang={lang} />
          </div>
        </section>
      )}

      {stories.length > 0 && (
        <section className="section">
          <div className="container-bb">
            <SectionHeading title={t(ui.common.stories, lang)} />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {stories.slice(0, 6).map((s) => (
                <article key={s.slug} className="relative overflow-hidden rounded-3xl bg-white shadow-[var(--shadow-card)]">
                  <div className="relative aspect-[16/9] bg-slate-100"><Img src={s.image} alt="" fill sizes="400px" className="object-cover" /></div>
                  <div className="p-6">
                    <h3 className="text-lg"><Link href={href(`/stories/${s.slug}`, lang)} className="after:absolute after:inset-0">{t(s.title, lang)}</Link></h3>
                    {s.author && <p className="mt-1 text-sm text-slate-500">{s.author}</p>}
                    {s.excerpt && <p className="mt-3 text-sm text-slate-600">{t(s.excerpt, lang)}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container-bb">
          <SectionHeading center title={t(byYouth.impact.title, lang)} lead={t(byYouth.impact.lead, lang)} />
          <div className="mt-12"><FeatureGrid cols={4} items={byYouth.impact.items.map((i) => ({ title: t(i.title, lang), text: t(i.text, lang) }))} /></div>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="section bg-cream">
          <div className="container-bb">
            <SectionHeading title={t(byYouth.gallery.title, lang)} />
            <div className="mt-10"><Gallery images={gallery} lang={lang} /></div>
          </div>
        </section>
      )}

      <FaqList faqs={faqs} lang={lang} />

      <CtaBand
        title={t(byYouth.cta.title, lang)}
        text={t(byYouth.cta.text, lang)}
        actions={<>
          <Link href={href("/join-us", lang)} className="btn-dark">{t(byYouth.cta.button, lang)}</Link>
          <a href={`tel:${settings.phoneHref}`} className="btn-light">{t(ui.common.contactUs, lang)}</a>
        </>}
      />
      <JsonLd data={faqJsonLd(faqs, lang)} />
    </>
  );
}
