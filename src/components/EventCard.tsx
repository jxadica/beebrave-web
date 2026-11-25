import Link from "next/link";
import { Img } from "./Img";
import { href, t, type Locale } from "@/lib/i18n";
import type { EventItem } from "@/lib/types";

export function formatDate(iso: string, lang: Locale) {
  return new Intl.DateTimeFormat(lang === "az" ? "az-Latn-AZ" : "en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Baku",
  }).format(new Date(iso));
}

export function EventCard({ e, lang }: { e: EventItem; lang: Locale }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[var(--shadow-card)]">
      <div className="relative aspect-[16/9] bg-slate-100">
        <Img src={e.image} alt="" fill sizes="(min-width:1024px) 400px, 100vw" className="object-cover" fallbackLabel={t(e.title, lang)} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-bold text-brand-dark">
          <time dateTime={e.startsAt}>{formatDate(e.startsAt, lang)}</time>
          {e.location && <> · {t(e.location, lang)}</>}
        </p>
        <h3 className="mt-2 text-lg">
          <Link href={href(`/events/${e.slug}`, lang)} className="after:absolute after:inset-0 group-hover:text-brand-dark">{t(e.title, lang)}</Link>
        </h3>
        {e.summary && <p className="mt-2 line-clamp-3 text-sm text-slate-600">{t(e.summary, lang)}</p>}
      </div>
    </article>
  );
}
