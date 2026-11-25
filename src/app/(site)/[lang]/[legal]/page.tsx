import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { t } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getLegalPage } from "@/lib/content";

const LEGAL = ["mexfilik-siyaseti", "istifade-sertleri", "kuki-siyaseti"];

export function generateStaticParams() {
  return LEGAL.map((legal) => ({ legal }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[legal]">): Promise<Metadata> {
  const { legal } = await params;
  if (!LEGAL.includes(legal)) return {};
  const lang = await getLang();
  const p = await getLegalPage(legal);
  if (!p) return {};
  return pageMeta({ path: `/${legal}`, lang, title: `${t(p.title, lang)} | Be Brave`, description: t(p.title, lang) });
}

async function LegalBody({ params }: PageProps<"/[lang]/[legal]">) {
  const { legal } = await params;
  if (!LEGAL.includes(legal)) notFound();
  const lang = await getLang();
  const p = await getLegalPage(legal);
  if (!p) notFound();
  const body = t(p.body, lang);
  return (
    <article className="container-bb max-w-3xl py-12 md:py-20">
      <h1 className="text-3xl sm:text-4xl">{t(p.title, lang)}</h1>
      <div className="mt-8 space-y-4 leading-relaxed text-slate-700">
        {body ? body.split(/\n{2,}/).map((para, i) => <p key={i} className="whitespace-pre-line">{para}</p>) : <p className="text-slate-400">—</p>}
      </div>
    </article>
  );
}

export default function LegalPage(props: PageProps<"/[lang]/[legal]">) {
  return <Suspense fallback={<div className="min-h-[60vh]" />}><LegalBody {...props} /></Suspense>;
}
