import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import Link from "next/link";
import { href, t, ui } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { expertsPage, withYouth } from "@/content/pages";
import { getListedExperts, getSettings } from "@/lib/content";
import { ExpertDirectory } from "@/components/ExpertDirectory";
import { CtaBand } from "@/components/sections";
import { Spotlight } from "@/components/home/Spotlight";
import { Kicker } from "@/components/ui-bits";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/experts", lang, title: expertsPage.meta.title, description: expertsPage.meta.description });
}

export default async function ExpertsPage() {
  const lang = await getLang();
  const [experts, settings] = await Promise.all([getListedExperts(), getSettings()]);
  return (
    <>
      {/* ============================================================ HERO (compact, dark) */}
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <Spotlight className="relative overflow-hidden rounded-[28px] bg-ink text-white bg-grain">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="anim-drift absolute -right-[10%] -top-[40%] h-[100%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.34),transparent)]" />
            <div className="absolute inset-0 bg-grid opacity-60 mask-radial" />
            <div className="absolute inset-0 bg-hive opacity-40 mask-radial" />
            <div className="spotlight absolute inset-0" />
          </div>
          <div className="container-bb relative py-12 md:py-16">
            <div>
              <div className="anim-rise"><Kicker dark>{t(ui.common.verifiedExpert, lang)}</Kicker></div>
              <h1 className="anim-rise mt-5 text-[2.1rem] font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl" style={{ ["--d" as string]: ".08s" }}>{t(expertsPage.title, lang)}</h1>
              <p className="anim-rise mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-300 md:text-base" style={{ ["--d" as string]: ".16s" }}>{t(expertsPage.lead, lang)}</p>
            </div>
          </div>
        </Spotlight>
      </section>

      {/* ============================================================ DIRECTORY (white + dots) */}
      <section className="section relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 bg-dots mask-radial opacity-70" />
        <div className="container-bb relative">
          <ExpertDirectory
            lang={lang}
            experts={experts.map((e) => ({ slug: e.slug, name: e.name, type: e.type, title: e.title ? t(e.title, lang) : null, photo: e.photo ?? null, code: e.code ?? null }))}
            typeLabels={{ junior: t(expertsPage.types.junior, lang), senior: t(expertsPage.types.senior, lang), facilitator: t(expertsPage.types.facilitator, lang) }}
            allLabel={t(ui.common.all, lang)}
            searchLabel={lang === "az" ? "Ad ilə axtar" : "Search by name"}
            emptyLabel={lang === "az" ? "Uyğun ekspert tapılmadı." : "No experts match your search."}
          />
        </div>
      </section>

      {/* ============================================================ CTA */}
      <CtaBand
        title={t(withYouth.join.title, lang)}
        actions={<>
          <Link href={href("/join-us", lang)} className="btn-dark">{t(withYouth.join.button, lang)}</Link>
          <a href={`tel:${settings.phoneHref}`} className="btn-light">{t(ui.common.contactUs, lang)}</a>
        </>}
      />
    </>
  );
}
