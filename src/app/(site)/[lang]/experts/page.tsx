import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { t } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { expertsPage } from "@/content/pages";
import { getListedExperts } from "@/lib/content";
import { ExpertDirectory } from "@/components/ExpertDirectory";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/experts", lang, title: expertsPage.meta.title, description: expertsPage.meta.description });
}

export default async function ExpertsPage() {
  const lang = await getLang();
  const experts = await getListedExperts();
  return (
    <>
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="rounded-[28px] bg-cream">
          <div className="container-bb py-12 md:py-16">
            <h1 className="text-4xl lg:text-5xl">{t(expertsPage.title, lang)}</h1>
            <p className="lead mt-4 max-w-2xl">{t(expertsPage.lead, lang)}</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-bb">
          <ExpertDirectory
            lang={lang}
            experts={experts.map((e) => ({ slug: e.slug, name: e.name, type: e.type, title: e.title ? t(e.title, lang) : null, photo: e.photo ?? null, code: e.code ?? null }))}
            typeLabels={{ junior: t(expertsPage.types.junior, lang), senior: t(expertsPage.types.senior, lang), facilitator: t(expertsPage.types.facilitator, lang) }}
            allLabel={lang === "az" ? "Hamısı" : "All"}
            searchLabel={lang === "az" ? "Ad ilə axtar" : "Search by name"}
            emptyLabel={lang === "az" ? "Uyğun ekspert tapılmadı." : "No experts match your search."}
          />
        </div>
      </section>
    </>
  );
}
