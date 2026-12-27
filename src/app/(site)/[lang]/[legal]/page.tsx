import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import Link from "next/link";
import { href, t, ui } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getLegalPage } from "@/lib/content";
import { RichText } from "@/components/RichText";
import { Spotlight } from "@/components/home/Spotlight";
import { Kicker } from "@/components/ui-bits";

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

function slugify(h: string) {
  return h.toLowerCase().replace(/ə/g, "e").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ç/g, "c").replace(/ş/g, "s").replace(/ğ/g, "g")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/** split "## " formatted text into an intro and numbered sections */
function parse(body: string) {
  const parts = body.replace(/\r\n/g, "\n").split(/^## /m);
  const intro = parts.shift()?.trim() ?? "";
  const sections = parts.map((p, i) => {
    const nl = p.indexOf("\n");
    const title = (nl === -1 ? p : p.slice(0, nl)).trim();
    return { id: `${i + 1}-${slugify(title)}`, title, text: nl === -1 ? "" : p.slice(nl + 1).trim() };
  });
  // the first line of the intro is normally "Last updated: ..."
  const [first, ...rest] = intro.split("\n").filter((l) => l.trim());
  const dated = first && /\d{4}/.test(first) && first.length < 60;
  return { updated: dated ? first : "", intro: (dated ? rest : [first, ...rest]).filter(Boolean).join("\n\n"), sections };
}

async function LegalBody({ params }: PageProps<"/[lang]/[legal]">) {
  const { legal } = await params;
  if (!LEGAL.includes(legal)) notFound();
  const lang = await getLang();
  const p = await getLegalPage(legal);
  if (!p) notFound();
  const { updated, intro, sections } = parse(t(p.body, lang));
  const switcher = [["mexfilik-siyaseti", ui.footer.privacy], ["istifade-sertleri", ui.footer.terms], ["kuki-siyaseti", ui.footer.cookies]] as const;
  return (
    <>
      {/* ============================================================ HERO (compact, dark) */}
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <Spotlight className="relative overflow-hidden rounded-[28px] bg-ink text-white bg-grain">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="anim-drift absolute -right-[10%] -top-[40%] h-[100%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.32),transparent)]" />
            <div className="absolute inset-0 bg-grid opacity-60 mask-radial" />
            <div className="absolute inset-0 bg-hive opacity-40 mask-radial" />
            <div className="spotlight absolute inset-0" />
          </div>
          <div className="container-bb relative py-12 md:py-16">
            <div className="anim-rise"><Kicker dark>{t(ui.footer.legal, lang)}</Kicker></div>
            <h1 className="anim-rise mt-5 text-[2.1rem] font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl" style={{ ["--d" as string]: ".08s" }}>{t(p.title, lang)}</h1>
            {updated && <p className="anim-rise mt-4 text-sm font-semibold text-brand" style={{ ["--d" as string]: ".14s" }}>{updated}</p>}
            <nav aria-label={t(ui.footer.legal, lang)} className="anim-rise mt-8 flex flex-wrap gap-2.5" style={{ ["--d" as string]: ".2s" }}>
              {switcher.map(([slug, label]) => (
                <Link key={slug} href={href(`/${slug}`, lang)} aria-current={slug === legal ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition ${slug === legal ? "bg-brand text-ink" : "bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/20"}`}>
                  {t(label, lang)}
                </Link>
              ))}
            </nav>
          </div>
        </Spotlight>
      </section>

      {/* ============================================================ DOCUMENT (white + dots) */}
      <section className="section relative overflow-clip">
        <div aria-hidden="true" className="absolute inset-0 bg-dots mask-radial opacity-70" />
        <div className="container-bb relative grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-12">
          {sections.length > 1 && (
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <nav aria-label={t(p.title, lang)} className="rounded-[28px] bg-cream p-5 ring-1 ring-ink/5">
                <ol className="space-y-1">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="group flex items-start gap-3 rounded-2xl px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white hover:text-ink">
                        <span className="mt-px grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-brand/25 text-xs font-extrabold text-ink transition group-hover:bg-brand">{i + 1}</span>
                        <span>{s.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>
          )}
          <div className={`space-y-5 ${sections.length > 1 ? "" : "mx-auto max-w-3xl"}`}>
            {intro && (
              <div className="rounded-[28px] bg-brand-soft p-6 md:p-8">
                <RichText text={intro} className="text-[17px] text-ink/85" />
              </div>
            )}
            {sections.map((s, i) => (
              <article key={s.id} id={s.id} className="scroll-mt-28 rounded-[28px] bg-white p-6 shadow-[0_16px_44px_-28px_rgb(15_23_42/.35)] ring-1 ring-ink/5 md:p-8">
                <div className="flex items-center gap-4">
                  <span aria-hidden="true" className={`grid h-11 w-11 shrink-0 place-items-center bg-brand text-base font-extrabold text-ink ${i % 2 ? "petal-tr" : "petal-bl"}`}>{i + 1}</span>
                  <h2 className="text-xl text-ink md:text-2xl">{s.title}</h2>
                </div>
                {s.text && <RichText text={s.text} className="mt-5" />}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function LegalPage(props: PageProps<"/[lang]/[legal]">) {
  return <Suspense fallback={<div className="min-h-[60vh]" />}><LegalBody {...props} /></Suspense>;
}
