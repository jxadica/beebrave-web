import { t, type Locale } from "@/lib/i18n";
import { home } from "@/content/pages";
import type { Review } from "@/lib/types";
import { Img } from "./Img";
import { Carousel } from "./home/Carousel";

/** Auto-sliding review carousel shared by the home page and the by-youth page. */
export function ReviewSlider({ reviews, lang, label }: { reviews: Review[]; lang: Locale; label: string }) {
  return (
    <Carousel label={label} prev={t(home.carousel.prev, lang)} next={t(home.carousel.next, lang)}>
      {reviews.map((r, i) => (
        <li key={r.id} className="w-[86%] shrink-0 snap-start sm:w-[60%] lg:w-[calc((100%-40px)/3)]">
          <figure className={`flex h-full flex-col justify-between rounded-[28px] p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card)] md:p-8 ${i % 3 === 1 ? "bg-ink text-white" : i % 3 === 2 ? "bg-brand text-ink" : "bg-cream text-ink"}`}>
            <blockquote className={`text-base font-medium leading-relaxed ${i % 3 === 1 ? "text-slate-200" : ""}`}>“{t(r.quote, lang)}”</blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden petal-br">
                <Img src={r.photo} alt="" fill sizes="48px" className="object-cover" fallbackLabel={r.name} />
              </div>
              <div>
                <p className="font-bold">{r.name}</p>
                {r.role && <p className={`text-sm ${i % 3 === 1 ? "text-slate-400" : "text-ink/70"}`}>{t(r.role, lang)}</p>}
              </div>
            </figcaption>
          </figure>
        </li>
      ))}
    </Carousel>
  );
}
