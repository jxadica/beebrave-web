import type { Locale } from "@/lib/i18n";

export function formatDate(iso: string, lang: Locale) {
  return new Intl.DateTimeFormat(lang === "az" ? "az-Latn-AZ" : "en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Baku",
  }).format(new Date(iso));
}
