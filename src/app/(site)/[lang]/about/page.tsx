import Link from "next/link";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { about } from "@/content/pages";
import { getFaqs, getSettings, getTeam } from "@/lib/content";
import { PageHero, InlineStats, FeatureGrid, CtaBand, FaqList, JsonLd, faqJsonLd, SectionHeading } from "@/components/sections";
import { Img } from "@/components/Img";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/about", lang, title: about.meta.title, description: about.meta.description, image: about.hero.image });
}

export default async function AboutPage() {
  const lang = await getLang();
  const [settings, team, faqs] = await Promise.all([getSettings(), getTeam(), getFaqs("about")]);
  const stats = settings.stats.filter((s) => ["participants", "projects", "mentors"].includes(s.key));
  return (
    <>
      <PageHero
        eyebrow={t(about.hero.eyebrow, lang)}
        title={t(about.hero.title, lang)}
        text={t(about.hero.text, lang)}
        image={about.hero.image}
        actions={<div className="w-full"><InlineStats stats={stats} lang={lang} /></div>}
      />

      <section className="section">
        <div className="container-bb grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h-section">{t(about.story.title, lang)}</h2>
            <div className="mt-5 space-y-4 text-slate-600">
              {about.story.paragraphs.map((p, i) => <p key={i}>{t(p, lang)}</p>)}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Img src={about.story.image} alt="" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container-bb">
          <FeatureGrid items={about.services.map((s) => ({ title: t(s.title, lang), text: t(s.text, lang) }))} />
        </div>
      </section>

      {team.length > 0 && (
        <section className="section bg-mist">
          <div className="container-bb">
            <SectionHeading center title={t(about.team.title, lang)} />
            <ul className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {team.map((m) => (
                <li key={m.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                  <div className="relative aspect-[4/5] bg-slate-100">
                    <Img src={m.photo} alt={m.name} fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover object-top" fallbackLabel={m.name} />
                  </div>
                  <div className="p-4">
                    <p className="font-bold">{m.name}</p>
                    {m.role && <p className="text-sm text-slate-500">{t(m.role, lang)}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container-bb">
          <SectionHeading center title={t(about.values.title, lang)} lead={t(about.values.lead, lang)} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {about.values.items.map((v) => (
              <li key={v.title.az} className="rounded-2xl bg-cream p-6">
                <span className="text-4xl font-extrabold text-brand">{v.title.az[0]}</span>
                <h3 className="mt-3 text-lg">{t(v.title, lang)}</h3>
                <p className="mt-2 text-sm text-slate-600">{t(v.text, lang)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={t(about.cta.title, lang)}
        text={t(about.cta.text, lang)}
        actions={<>
          <Link href={href("/join-us", lang)} className="btn-dark">{t(ui.common.joinUs, lang)}</Link>
          <Link href={href("/for-youth", lang)} className="btn-light">{t(about.cta.secondary, lang)}</Link>
        </>}
      />

      <FaqList faqs={faqs} lang={lang} />
      <JsonLd data={faqJsonLd(faqs, lang)} />
    </>
  );
}
