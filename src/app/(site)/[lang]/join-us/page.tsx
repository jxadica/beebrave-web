import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { t } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { joinUs, formCopy } from "@/content/pages";
import { getReviews } from "@/lib/content";
import { SectionHeading, FeatureGrid } from "@/components/sections";
import { ReviewGroups } from "@/components/ReviewGroups";
import { ApplicationForm } from "@/components/forms";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/join-us", lang, title: joinUs.meta.title, description: joinUs.meta.description });
}

export default async function JoinUsPage() {
  const lang = await getLang();
  const reviews = await getReviews("join-us");
  const programs = formCopy.programs.map((p) => ({ value: typeof p === "string" ? p : p.az, label: t(p, lang) }));
  const categories = formCopy.categories.map((c) => ({ value: c.value, label: t(c.label, lang) }));
  return (
    <>
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="rounded-[28px] bg-cream">
          <div className="container-bb grid gap-10 py-12 md:py-16 lg:grid-cols-[1fr_1.1fr] lg:py-20">
            <div>
              <span className="eyebrow mb-5">{t(joinUs.hero.eyebrow, lang)}</span>
              <h1 className="text-[2rem] leading-[1.15] sm:text-4xl lg:text-5xl">{t(joinUs.hero.title, lang)}</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 md:text-lg">{t(joinUs.hero.text, lang)}</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-[var(--shadow-card)] md:p-8" id="apply">
              <h2 className="mb-6 text-2xl">{t(joinUs.form.title, lang)}</h2>
              <ApplicationForm
                programs={programs}
                categories={categories}
                labels={{
                  name: t(formCopy.name, lang), email: t(formCopy.email, lang), phone: t(formCopy.phone, lang),
                  program: t(formCopy.program, lang), category: t(formCopy.category, lang), cv: t(formCopy.cv, lang),
                  motivation: t(formCopy.motivation, lang), choose: t(formCopy.choose, lang), submit: t(formCopy.submit, lang),
                  sending: t(formCopy.sending, lang), success: t(formCopy.success, lang), error: t(formCopy.error, lang),
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-bb">
          <SectionHeading center title={t(joinUs.audience.title, lang)} />
          <div className="mt-12"><FeatureGrid cols={4} items={joinUs.audience.items.map((i) => ({ title: t(i.title, lang), text: t(i.text, lang) }))} /></div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-bb">
          <SectionHeading center title={t(joinUs.why.title, lang)} />
          <div className="mt-12"><FeatureGrid cols={4} items={joinUs.why.items.map((i) => ({ title: t(i.title, lang), text: t(i.text, lang), tag: i.tag ? t(i.tag, lang) : undefined }))} /></div>
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="section">
          <div className="container-bb">
            <SectionHeading title={t(joinUs.reviews.title, lang)} className="mb-8" />
            <ReviewGroups reviews={reviews} lang={lang} />
          </div>
        </section>
      )}
    </>
  );
}
