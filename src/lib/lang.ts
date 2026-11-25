import "server-only";
import { lang as rootLang } from "next/root-params";
import { defaultLocale, isLocale, type Locale } from "./i18n";

/** Current language from the [lang] root segment. */
export async function getLang(): Promise<Locale> {
  const v = await rootLang();
  return v && isLocale(v) ? v : defaultLocale;
}
