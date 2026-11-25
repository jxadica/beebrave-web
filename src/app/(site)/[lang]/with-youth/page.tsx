import Link from "next/link";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { withYouth } from "@/content/pages";
import { getFaqs, getFeaturedExperts, getGallery, getSettings } from "@/lib/content";
import { PageHero, SectionHeading, FeatureGrid, Steps, ExpertCard, Gallery, FaqList, JsonLd, faqJsonLd } from "@/components/sections";
import { Img } from "@/components/Img";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/with-youth", lang, title: withYouth.meta.title, description: withYouth.meta.description, image: withYouth.hero.image });
}

export default async function WithYouthPage() {
  const lang = await getLang();
  const [experts, gallery, faqs, settings] = await Promise.all([getFeaturedExperts(), getGallery("with-youth"), getFaqs("with-youth"), getSettings()]);
  return (
    <>
      <PageHero
        eyebrow={t(withYouth.hero.eyebrow, lang)}
        title={t(withYouth.hero.title, lang)}
        text={t(withYouth.hero.text, lang)}
        image={withYouth.hero.image}
        actions={<>
          <Link href={href("/join-us", lang)} className="btn-brand">{t(withYouth.hero.primary, lang)}</Link>
          <Link href="#pool" className="btn-dark">{t(withYouth.hero.secondary, lang)}</Link>
        </>}
      />

      <section className="section" id="pool">
        <div className="container-bb grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading title={t(withYouth.pool.title, lang)} lead={t(withYouth.pool.lead, lang)} />
            <ul className="mt-8 space-y-5">
              {withYouth.pool.items.map((i) => (
                <li key={i.title.az} className="flex gap-4">
                  <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold" aria-hidden="true">✓</span>
                  <div><h3 className="text-base">{t(i.title, lang)}</h3><p className="mt-1 text-sm text-slate-600">{t(i.text, lang)}</p></div>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-slate-600">
              {t(withYouth.pool.note, lang)} <Link href={href("/for-youth", lang)} className="font-bold text-brand-dark hover:underline">→</Link>
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Img src={withYouth.pool.image} alt="" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-bb">
          <SectionHeading center title={t(withYouth.journey.title, lang)} />
          <div className="mt-12"><Steps steps={withYouth.journey.steps.map((s) => ({ title: t(s.title, lang), text: t(s.text, lang) }))} /></div>
        </div>
      </section>

      {experts.length > 0 && (
        <section className="section">
          <div className="container-bb">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading title={t(withYouth.experts.title, lang)} lead={t(withYouth.experts.lead, lang)} />
              <Link href={href("/experts", lang)} className="font-bold text-brand-dark hover:underline">{t(ui.common.allExperts, lang)} →</Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {experts.slice(0, 3).map((e) => <ExpertCard key={e.slug} e={e} lang={lang} />)}
            </div>
          </div>
        </section>
      )}

      <section className="px-3 sm:px-4">
        <div className="container-bb flex flex-col items-center justify-between gap-6 rounded-[28px] bg-brand px-6 py-10 text-center md:flex-row md:px-12 md:text-left">
          <h2 className="text-2xl md:text-3xl">{t(withYouth.join.title, lang)}</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href={href("/join-us", lang)} className="btn-dark">{t(withYouth.join.button, lang)}</Link>
            <a href={`tel:${settings.phoneHref}`} className="btn-light">{t(ui.common.contactUs, lang)}</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-bb">
          <SectionHeading center title={t(withYouth.groups.title, lang)} lead={t(withYouth.groups.lead, lang)} />
          <div className="mt-12">
            <FeatureGrid cols={5} items={withYouth.groups.items.map((i) => ({ title: t(i.title, lang), text: t(i.text, lang), tag: i.tag ? t(i.tag, lang) : undefined }))} />
          </div>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="section bg-cream">
          <div className="container-bb">
            <SectionHeading title={t(withYouth.gallery.title, lang)} lead={t(withYouth.gallery.lead, lang)} />
            <div className="mt-10"><Gallery images={gallery} lang={lang} /></div>
          </div>
        </section>
      )}

      <FaqList faqs={faqs} lang={lang} />
      <JsonLd data={faqJsonLd(faqs, lang)} />
    </>
  );
}
