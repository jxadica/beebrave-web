import Link from "next/link";
import type { ReactNode } from "react";
import { Img } from "./Img";
import { GallerySlider } from "./GallerySlider";
import { t, type L, type Locale, ui, href } from "@/lib/i18n";
import { Kicker, Arrow, Bee, IconUsers, IconClock, IconSpark } from "./ui-bits";
import { home } from "@/content/pages";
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
          {it.tag && <p className="mb-2 text-xs font-bold uppercase tracking-widest text-brand-dark">{it.tag}</p>}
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
    <section className="section relative mx-3 my-4 overflow-hidden rounded-[28px] bg-slate-200/70 sm:mx-4 sm:my-6">
      <div aria-hidden="true" className="absolute inset-0 bg-hive-ink mask-radial" />
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1/3 bg-dots mask-fade-b opacity-70" />
      <div aria-hidden="true" className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.16),transparent)]" />
      <div className="container-bb relative grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <Kicker>FAQ</Kicker>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-4xl">{title ?? t(ui.common.faq, lang)}</h2>
          <p className="lead mt-4">{t(home.contact.lead, lang)}</p>
          <Link href={`${href("/", lang)}#contact`} className="btn-dark mt-6 px-5 py-3">{t(ui.common.contactUs, lang)} <Arrow /></Link>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details key={f.id} className="reveal group rounded-2xl border border-slate-200 bg-white transition-colors open:border-ink open:bg-ink open:text-white" name="faq" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-4 text-left text-base font-bold md:px-6 md:text-[17px] [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className="text-sm font-extrabold text-brand-dark group-open:text-brand">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">{t(f.question, lang)}</span>
                <span aria-hidden="true" className="relative grid h-9 w-9 shrink-0 place-items-center bg-brand-soft text-ink transition-transform duration-300 petal-br group-open:rotate-45 group-open:bg-brand">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </summary>
              <p className="px-5 pb-6 pl-14 text-[15px] leading-relaxed text-slate-300 md:px-6 md:pl-[3.75rem]">{t(f.answer, lang)}</p>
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
export function ReviewCard({ r, lang, i = 0 }: { r: Review; lang: Locale; i?: number }) {
  const tone = i % 3;
  return (
    <figure className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card)] md:p-8 ${tone === 1 ? "bg-ink text-white" : tone === 2 ? "bg-brand text-ink" : "bg-cream text-ink ring-1 ring-ink/5"}`}>
      <span aria-hidden="true" className={`absolute -right-2 -top-6 select-none text-[7rem] font-extrabold leading-none ${tone === 1 ? "text-brand/30" : tone === 2 ? "text-ink/15" : "text-brand/30"}`}>“</span>
      <blockquote className={`relative text-base font-medium leading-relaxed ${tone === 1 ? "text-slate-200" : ""}`}>“{t(r.quote, lang)}”</blockquote>
      <figcaption className="relative mt-8 flex items-center gap-3">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden petal-br">
          <Img src={r.photo} alt="" fill sizes="48px" className="object-cover" fallbackLabel={r.name} />
        </div>
        <div>
          <p className="font-bold">{r.name}</p>
          {r.role && <p className={`text-sm ${tone === 1 ? "text-slate-400" : "text-ink/70"}`}>{t(r.role, lang)}</p>}
        </div>
      </figcaption>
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

export function ActiveProgramCard({ p, lang, flip = false }: { p: Program; lang: Locale; flip?: boolean }) {
  const open = p.status === "open";
  const chip = "flex items-start gap-2.5 rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold leading-snug text-ink";
  return (
    <article className="group grid overflow-hidden rounded-[32px] bg-white shadow-[0_20px_56px_-26px_rgb(15_23_42/.35)] ring-1 ring-ink/5 transition-shadow duration-500 hover:shadow-[0_32px_70px_-28px_rgb(249_160_27/.55)] md:grid-cols-2">
      <div className={`relative min-h-[240px] overflow-hidden bg-ink md:min-h-[360px] ${flip ? "md:order-2" : ""}`}>
        <Img src={p.image} alt="" fill sizes="(min-width:768px) 540px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" fallbackLabel={t(p.title, lang)} />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
        <div aria-hidden="true" className={`absolute -bottom-10 h-28 w-28 bg-brand petal-tl ${flip ? "-right-10" : "-left-10"}`} />
        <span className={`absolute top-5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${flip ? "right-5" : "left-5"} ${open ? "bg-brand text-ink" : "bg-white/90 text-slate-700"}`}>
          {open && <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink" />}
          {open ? t(ui.common.openForApplications, lang) : t(ui.common.closed, lang)}
        </span>
      </div>
      <div className="flex flex-col justify-center p-7 md:p-10">
        <h3 className="text-2xl md:text-3xl">{t(p.title, lang)}</h3>
        {(p.duration || p.audience) && (
          <div className="mt-4 grid gap-2">
            {p.duration && <span className={chip}><IconClock className="mt-px h-5 w-5 shrink-0 text-brand-dark" />{t(p.duration, lang)}</span>}
            {p.audience && <span className={chip}><IconUsers className="mt-px h-5 w-5 shrink-0 text-brand-dark" />{t(p.audience, lang)}</span>}
          </div>
        )}
        {p.description && <p className="mt-5 text-[15px] leading-relaxed text-slate-600">{t(p.description, lang)}</p>}
        {p.gains && (
          <div className="mt-5 flex gap-3 rounded-2xl bg-brand-soft p-4">
            <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center bg-brand text-ink petal-bl"><IconSpark /></span>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-dark">{t(ui.common.whatYouGain, lang)}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-slate-700">{t(p.gains, lang)}</p>
            </div>
          </div>
        )}
        {open && <div className="mt-7"><Link href={href("/join-us", lang)} className="btn-dark">{t(ui.nav.apply, lang)} <Arrow /></Link></div>}
      </div>
    </article>
  );
}

// ---------------------------------------------------------------- experts
export function ExpertCard({ e, lang }: { e: Expert; lang: Locale }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white p-3 shadow-[var(--shadow-card)]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
        <Img src={e.photo} alt={e.name} fill sizes="(min-width:1024px) 380px, (min-width:640px) 50vw, 100vw" className="object-cover object-top" fallbackLabel={e.name} />
        {e.code && <span className="absolute right-3 top-3 rounded-full bg-brand px-2.5 py-1 text-xs font-bold text-ink">{e.code}</span>}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg">{e.name}</h3>
        {e.title && <p className="mt-1 text-xs font-bold uppercase tracking-wider text-brand-dark">{t(e.title, lang)}</p>}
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
/** Shared photo gallery: mosaic slider with a full-size viewer. */
export function Gallery({ images, lang, label }: { images: GalleryImage[]; lang: Locale; label?: string }) {
  if (!images.length) return null;
  return (
    <GallerySlider
      photos={images.map((g) => ({ id: g.id, src: g.src, alt: t(g.alt, lang) }))}
      labels={{
        label: label ?? "Gallery",
        prev: t(ui.common.galleryPrev, lang), next: t(ui.common.galleryNext, lang),
        open: t(ui.common.photoOpen, lang), close: t(ui.common.photoClose, lang),
      }}
    />
  );
}

// ---------------------------------------------------------------- CTA band
export function CtaBand({ title, text, actions }: { title: string; text?: string; actions: ReactNode }) {
  return (
    <section className="section">
      <div className="container-bb">
        <div className="relative overflow-hidden rounded-[28px] bg-brand px-6 py-14 text-center md:px-12 md:py-20">
          <div aria-hidden="true" className="absolute inset-0 bg-hive-ink opacity-80 mask-radial" />
          <div aria-hidden="true" className="anim-float absolute -left-10 -top-10 h-40 w-40 bg-ink/10 petal-br" />
          <div aria-hidden="true" className="anim-float absolute -bottom-12 -right-8 h-48 w-48 border-[3px] border-ink/20 petal-tl" />
          <Bee className="anim-float absolute bottom-6 left-6 hidden h-12 w-12 sm:block" />
          <h2 className="relative mx-auto max-w-3xl text-3xl font-extrabold md:text-5xl">{title}</h2>
          {text && <p className="relative mx-auto mt-4 max-w-2xl text-ink/80">{text}</p>}
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">{actions}</div>
        </div>
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export type { L };
