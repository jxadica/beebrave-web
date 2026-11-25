import Link from "next/link";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { href, t } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { partnersPage } from "@/content/pages";
import { getFaqs, getPartners, getSettings } from "@/lib/content";
import { PageHero, SectionHeading, FeatureGrid, FaqList, CtaBand, JsonLd, faqJsonLd } from "@/components/sections";
import { Img } from "@/components/Img";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/partners", lang, title: partnersPage.meta.title, description: partnersPage.meta.description });
}

export default async function PartnersPage() {
  const lang = await getLang();
  const [partners, faqs, settings] = await Promise.all([getPartners(), getFaqs("partners"), getSettings()]);
  return (
    <>
      <PageHero eyebrow={t(partnersPage.hero.eyebrow, lang)} title={t(partnersPage.hero.title, lang)} text={t(partnersPage.hero.text, lang)} />

      <section className="section">
        <div className="container-bb">
          <SectionHeading center title={t(partnersPage.list.title, lang)} />
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {partners.map((p) => (
              <li key={p.id} className="card flex flex-col p-7">
                <div className="relative h-20 w-full">
                  <Img src={p.logo} alt={p.name} fill sizes="300px" className="object-contain object-left" fallbackLabel={p.name} />
                </div>
                <h3 className="mt-6 text-xl">
                  {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer" className="hover:text-brand-dark">{p.name}</a> : p.name}
                </h3>
                {p.description && <p className="mt-2 text-slate-600">{t(p.description, lang)}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-bb">
          <SectionHeading center title={t(partnersPage.benefits.title, lang)} />
          <div className="mt-12"><FeatureGrid items={partnersPage.benefits.items.map((i) => ({ title: t(i.title, lang), text: t(i.text, lang) }))} /></div>
          <p className="mt-8 text-center">
            <Link href={href("/for-youth", lang)} className="font-bold text-brand-dark hover:underline">{lang === "az" ? "Bütün proqramlara nəzər yetir" : "See all programs"} →</Link>
          </p>
        </div>
      </section>

      <FaqList faqs={faqs} lang={lang} />

      <CtaBand
        title={t(partnersPage.cta.title, lang)}
        text={t(partnersPage.cta.text, lang)}
        actions={<a href={`mailto:${settings.email}`} className="btn-dark">{t(partnersPage.cta.button, lang)}</a>}
      />
      <JsonLd data={faqJsonLd(faqs, lang)} />
    </>
  );
}
