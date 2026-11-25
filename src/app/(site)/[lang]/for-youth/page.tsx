import Link from "next/link";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { forYouth } from "@/content/pages";
import { getFaqs, getGallery, getPrograms, getSettings } from "@/lib/content";
import {
  PageHero, SectionHeading, FeatureGrid, Steps, ActiveProgramCard, Gallery, FaqList, CtaBand, JsonLd, faqJsonLd,
} from "@/components/sections";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/for-youth", lang, title: forYouth.meta.title, description: forYouth.meta.description, image: forYouth.hero.image });
}

export default async function ForYouthPage() {
  const lang = await getLang();
  const [programs, gallery, faqs, settings] = await Promise.all([getPrograms(), getGallery("for-youth"), getFaqs("for-youth"), getSettings()]);
  const active = programs.filter((p) => p.showAsActive);
  return (
    <>
      <PageHero
        eyebrow={t(forYouth.hero.eyebrow, lang)}
        title={t(forYouth.hero.title, lang)}
        text={t(forYouth.hero.text, lang)}
        image={forYouth.hero.image}
        actions={<>
          <Link href={href("/join-us", lang)} className="btn-brand">{t(ui.common.joinUs, lang)}</Link>
          <a href={`tel:${settings.phoneHref}`} className="btn-dark">{t(ui.common.contactUs, lang)}</a>
        </>}
      />

      <section className="section">
        <div className="container-bb">
          <SectionHeading center title={t(forYouth.offers.title, lang)} lead={t(forYouth.offers.lead, lang)} />
          <div className="mt-12">
            <FeatureGrid cols={5} items={forYouth.offers.items.map((i) => ({ title: t(i.title, lang), text: t(i.text, lang) }))} />
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-bb">
          <SectionHeading center title={t(forYouth.roadmap.title, lang)} lead={t(forYouth.roadmap.lead, lang)} />
          <div className="mt-12"><Steps steps={forYouth.roadmap.steps.map((s) => ({ title: t(s.title, lang), text: t(s.text, lang) }))} /></div>
        </div>
      </section>

      {active.length > 0 && (
        <section className="section" id="programs">
          <div className="container-bb">
            <SectionHeading center title={t(forYouth.active.title, lang)} />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {active.map((p) => <ActiveProgramCard key={p.slug} p={p} lang={lang} />)}
            </div>
          </div>
        </section>
      )}

      <section className="section bg-cream">
        <div className="container-bb">
          <SectionHeading title={t(forYouth.community.title, lang)} lead={t(forYouth.community.text, lang)} />
          <div className="mt-10"><Gallery images={gallery} lang={lang} /></div>
        </div>
      </section>

      <FaqList faqs={faqs} lang={lang} />

      <CtaBand
        title={t(forYouth.cta.title, lang)}
        text={t(forYouth.cta.text, lang)}
        actions={<>
          <Link href={href("/join-us", lang)} className="btn-dark">{t(forYouth.cta.button, lang)}</Link>
          <a href={`tel:${settings.phoneHref}`} className="btn-light">{t(ui.common.contactUs, lang)}</a>
        </>}
      />
      <JsonLd data={faqJsonLd(faqs, lang)} />
    </>
  );
}
