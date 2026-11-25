import Link from "next/link";
import type { ReactNode } from "react";
import { Img } from "./Img";
import { t, type L, type Locale, ui, href } from "@/lib/i18n";
import type { Faq, Review, Program, Expert, Stat, GalleryImage } from "@/lib/types";

// ---------------------------------------------------------------- headings
export function SectionHeading({
  eyebrow, title, accent, lead, center = false, className = "",
}: { eyebrow?: string; title: string; accent?: string; lead?: string; center?: boolean; className?: string }) {
  return (
    <div className={`${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}>
      {eyebrow && <span className="eyebrow mb-4">{eyebrow}</span>}
      <h2 className="h-section">
        {title}
        {accent && <> <span className="text-brand">{accent}</span></>}
      </h2>
      {lead && <p className="lead mt-4">{lead}</p>}
    </div>
  );
}

// ---------------------------------------------------------------- hero
export function PageHero({
  eyebrow, title, accent, text, actions, image, imageAlt, priority = true,
}: {
  eyebrow?: string; title: string; accent?: string; text: string; actions?: ReactNode;
  image?: string | null; imageAlt?: string; priority?: boolean;
}) {
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="rounded-[28px] bg-cream">
        <div className="container-bb grid items-center gap-10 py-12 md:py-16 lg:grid-cols-2 lg:py-20">
          <div>
            {eyebrow && <span className="eyebrow mb-5">{eyebrow}</span>}
            <h1 className="text-[2rem] leading-[1.15] sm:text-4xl lg:text-5xl">
              {title}
              {accent && <><br /><span className="text-brand">{accent}</span></>}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 md:text-lg">{text}</p>
            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
          </div>
          {image !== undefined && (
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
              <Img src={image} alt={imageAlt ?? ""} fill priority={priority} sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- feature cards
export function FeatureGrid({ items, cols = 3 }: { items: { title: string; text: string; icon?: ReactNode; tag?: string }[]; cols?: 2 | 3 | 4 | 5 }) {
  const grid = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4", 5: "md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" }[cols];
  return (
    <ul className={`grid gap-5 ${grid}`}>
      {items.map((it) => (
        <li key={it.title} className="rounded-2xl bg-cream p-6">
          {it.tag && <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-brand-dark">{it.tag}</p>}
          {it.icon && <div className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-brand-soft text-brand-dark">{it.icon}</div>}
          <h3 className="text-lg">{it.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{it.text}</p>
        </li>
      ))}
    </ul>
  );
}

export const BookIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h5v16H6a2 2 0 0 0-2 2zM20 5a2 2 0 0 0-2-2h-5v16h5a2 2 0 0 1 2 2z" /></svg>
);

// ---------------------------------------------------------------- steps
export function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.title} className="text-center">
          <span className={`mx-auto grid h-16 w-16 place-items-center rounded-2xl border-2 bg-white text-2xl font-extrabold ${i % 2 ? "border-ink" : "border-brand"}`}>
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-5 text-base">{s.title}</h3>
          <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate-600">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

// ---------------------------------------------------------------- stats
export function StatsBand({ title, stats, lang }: { title?: string; stats: Stat[]; lang: Locale }) {
  return (
    <section className="bg-cocoa py-16 text-white md:py-20">
      <div className="container-bb">
        {title && <h2 className="h-section text-center text-white">{title}</h2>}
        <dl className={`mt-10 grid gap-10 text-center sm:grid-cols-2 ${stats.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {stats.map((s) => (
            <div key={s.key}>
              <dt className="sr-only">{t(s.label, lang)}</dt>
              <dd className="text-5xl font-extrabold text-brand">{s.value}</dd>
              <dd className="mt-3 text-xs font-semibold uppercase tracking-widest text-slate-300">{t(s.label, lang)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function InlineStats({ stats, lang }: { stats: Stat[]; lang: Locale }) {
  return (
    <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
      {stats.map((s) => (
        <div key={s.key}>
          <dd className="text-3xl font-extrabold text-ink">{s.value}</dd>
          <dt className="text-sm text-slate-600">{t(s.label, lang)}</dt>
        </div>
      ))}
    </dl>
  );
}

// ---------------------------------------------------------------- FAQ (no JS: <details>)
export function FaqList({ faqs, lang, title }: { faqs: Faq[]; lang: Locale; title?: string }) {
  if (!faqs.length) return null;
  return (
    <section className="bg-cream py-16 md:py-20">
      <div className="container-bb max-w-4xl">
        <h2 className="h-section text-center">{title ?? t(ui.common.faq, lang)}</h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f) => (
            <details key={f.id} className="group rounded-xl bg-white p-0 shadow-sm open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-semibold [&::-webkit-details-marker]:hidden">
                {t(f.question, lang)}
                <svg className="shrink-0 transition-transform group-open:rotate-180" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </summary>
              <p className="px-5 pb-5 text-slate-600">{t(f.answer, lang)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function faqJsonLd(faqs: Faq[], lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: t(f.question, lang),
      acceptedAnswer: { "@type": "Answer", text: t(f.answer, lang) },
    })),
  };
}

// ---------------------------------------------------------------- reviews
export function ReviewCard({ r, lang }: { r: Review; lang: Locale }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm">
      <figcaption className="flex items-center gap-3">
        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
          <Img src={r.photo} alt="" fill sizes="44px" className="object-cover" fallbackLabel={r.name} />
        </div>
        <div>
          <p className="text-sm font-bold text-ink">{r.name}</p>
          {r.role && <p className="text-xs text-slate-500">{t(r.role, lang)}</p>}
        </div>
      </figcaption>
      <blockquote className="mt-4 text-sm italic leading-relaxed text-slate-700">“{t(r.quote, lang)}”</blockquote>
    </figure>
  );
}

// ---------------------------------------------------------------- programs
export function ProgramTile({ p, lang, linkTo }: { p: Program; lang: Locale; linkTo?: string }) {
  const body = (
    <>
      <Img src={p.image} alt="" fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" fallbackLabel={t(p.title, lang)} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <h3 className="text-xl text-white">{t(p.title, lang)}</h3>
        {p.summary && <p className="mt-2 text-sm text-white/85">{t(p.summary, lang)}</p>}
      </div>
    </>
  );
  const cls = "group relative block aspect-[4/3] overflow-hidden rounded-3xl bg-ink";
  return linkTo ? <Link href={linkTo} className={cls}>{body}</Link> : <div className={cls}>{body}</div>;
}

export function ActiveProgramCard({ p, lang }: { p: Program; lang: Locale }) {
  const open = p.status === "open";
  return (
    <article className="flex flex-col rounded-3xl border border-slate-100 bg-white p-7 shadow-[var(--shadow-card)]">
      <span className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${open ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-600"}`}>
        {open ? t(ui.common.openForApplications, lang) : t(ui.common.closed, lang)}
      </span>
      <h3 className="mt-4 text-xl">{t(p.title, lang)}</h3>
      {p.description && <p className="mt-2 text-slate-600">{t(p.description, lang)}</p>}
      <dl className="mt-6 space-y-4 text-sm">
        {p.gains && <div><dt className="text-[11px] font-bold uppercase tracking-widest text-brand-dark">{t(ui.common.whatYouGain, lang)}</dt><dd className="mt-1 text-slate-700">{t(p.gains, lang)}</dd></div>}
        {p.duration && <div><dt className="text-[11px] font-bold uppercase tracking-widest text-brand-dark">{t(ui.common.duration, lang)}</dt><dd className="mt-1 text-slate-700">{t(p.duration, lang)}</dd></div>}
        {p.audience && <div><dt className="text-[11px] font-bold uppercase tracking-widest text-brand-dark">{t(ui.common.whoFor, lang)}</dt><dd className="mt-1 text-slate-700">{t(p.audience, lang)}</dd></div>}
      </dl>
      {open && <div className="mt-auto pt-7"><Link href={href("/join-us", lang)} className="btn-dark">{t(ui.nav.apply, lang)}</Link></div>}
    </article>
  );
}

// ---------------------------------------------------------------- experts
export function ExpertCard({ e, lang }: { e: Expert; lang: Locale }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white p-3 shadow-[var(--shadow-card)]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
        <Img src={e.photo} alt={e.name} fill sizes="(min-width:1024px) 380px, (min-width:640px) 50vw, 100vw" className="object-cover object-top" fallbackLabel={e.name} />
        {e.code && <span className="absolute right-3 top-3 rounded-full bg-brand px-2.5 py-1 text-[11px] font-bold text-ink">{e.code}</span>}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg">{e.name}</h3>
        {e.title && <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-brand-dark">{t(e.title, lang)}</p>}
        {e.bio && <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-slate-600">{t(e.bio, lang)}</p>}
        <div className="mt-auto pt-5">
          <Link href={href(`/experts/${e.slug}`, lang)} className="block rounded-xl bg-cream py-3 text-center text-sm font-bold hover:bg-brand-soft">
            {t(ui.common.learnMore, lang)}<span className="sr-only">: {e.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

// ---------------------------------------------------------------- gallery
export function Gallery({ images, lang }: { images: GalleryImage[]; lang: Locale }) {
  if (!images.length) return null;
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
      {images.map((g, i) => (
        <li key={g.id} className={`relative overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-square"}`}>
          <Img src={g.src} alt={t(g.alt, lang)} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
        </li>
      ))}
    </ul>
  );
}

// ---------------------------------------------------------------- CTA band
export function CtaBand({ title, text, actions }: { title: string; text?: string; actions: ReactNode }) {
  return (
    <section className="section">
      <div className="container-bb">
        <div className="rounded-[28px] bg-brand px-6 py-12 text-center md:px-12 md:py-16">
          <h2 className="h-section mx-auto max-w-3xl">{title}</h2>
          {text && <p className="mx-auto mt-4 max-w-2xl text-ink/80">{text}</p>}
          <div className="mt-8 flex flex-wrap justify-center gap-3">{actions}</div>
        </div>
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export type { L };
