import type { ReactNode } from "react";
import { t, ui, type Locale } from "@/lib/i18n";
import type { Review } from "@/lib/types";
import { ReviewCard } from "./sections";
import { ReviewTabs } from "./ReviewTabs";

export function ReviewGroups({ reviews, lang }: { reviews: Review[]; lang: Locale }) {
  const grid = (list: Review[]) => (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{list.map((r, i) => <ReviewCard key={r.id} r={r} lang={lang} i={i} />)}</div>
  );
  const training = reviews.filter((r) => r.category === "training");
  const mentorship = reviews.filter((r) => r.category === "mentorship");
  const other = reviews.filter((r) => r.category === "general");
  const tabs = [
    training.length && { key: "training", label: t(ui.common.trainings, lang), content: grid(training) },
    mentorship.length && { key: "mentorship", label: t(ui.common.mentorship, lang), content: grid(mentorship) },
    other.length && { key: "general", label: t(ui.common.all, lang), content: grid(other) },
  ].filter(Boolean) as { key: string; label: string; content: ReactNode }[];
  if (!tabs.length) return null;
  return tabs.length === 1 ? tabs[0].content : <ReviewTabs tabs={tabs} />;
}

