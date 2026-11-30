import { t, type Locale } from "@/lib/i18n";
import { formCopy } from "@/content/pages";

/** Everything <ApplicationForm> needs, translated — shared by the homepage and /join-us. */
export function applicationFormProps(lang: Locale) {
  return {
    programs: formCopy.programs.map((p) => ({ value: typeof p === "string" ? p : p.az, label: t(p, lang) })),
    categories: formCopy.categories.map((c) => ({ value: c.value, label: t(c.label, lang) })),
    labels: {
      name: t(formCopy.name, lang), namePh: t(formCopy.namePh, lang),
      email: t(formCopy.email, lang), emailPh: t(formCopy.emailPh, lang),
      phone: t(formCopy.phone, lang), phonePh: t(formCopy.phonePh, lang), countryCode: t(formCopy.countryCode, lang),
      program: t(formCopy.program, lang), category: t(formCopy.category, lang),
      cv: t(formCopy.cv, lang), cvHint: t(formCopy.cvHint, lang),
      motivation: t(formCopy.motivation, lang), choose: t(formCopy.choose, lang), submit: t(formCopy.submit, lang),
      sending: t(formCopy.sending, lang), success: t(formCopy.success, lang), error: t(formCopy.error, lang),
    },
  };
}
