import type { Metadata } from "next";
import { href, t, type L, type Locale } from "./i18n";
import { media } from "./media";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://beebrave.org").replace(/\/$/, "");

export function abs(path: string) {
  return SITE_URL + path;
}

/** Metadata with canonical + hreflang alternates for a path in both languages. */
export function pageMeta({
  path, lang, title, description, image, noindex = false, type = "website",
}: {
  path: string; lang: Locale; title: L | string; description: L | string; image?: string | null; noindex?: boolean; type?: "website" | "article" | "profile";
}): Metadata {
  const ttl = t(title, lang);
  const desc = t(description, lang);
  const img = media(image ?? "/wp-content/uploads/2026/03/1.4-2.png");
  return {
    title: { absolute: ttl },
    description: desc,
    alternates: {
      canonical: abs(href(path, lang)),
      languages: { az: abs(href(path, "az")), en: abs(href(path, "en")), "x-default": abs(href(path, "az")) },
    },
    openGraph: {
      type,
      url: abs(href(path, lang)),
      title: ttl,
      description: desc,
      siteName: "Be Brave",
      locale: lang === "az" ? "az_AZ" : "en_US",
      alternateLocale: lang === "az" ? "en_US" : "az_AZ",
      images: img ? [{ url: img.startsWith("http") ? img : abs(img) }] : undefined,
    },
    twitter: { card: "summary_large_image", title: ttl, description: desc },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
  };
}

export function organizationJsonLd(settings: { email: string; phoneHref: string; socials: Record<string, string | undefined> }) {
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: "Be Brave",
    alternateName: "BeeBrave",
    url: SITE_URL,
    logo: abs("/wp-content/uploads/2026/03/bebrave-logo.svg"),
    email: settings.email,
    telephone: settings.phoneHref,
    address: { "@type": "PostalAddress", addressLocality: "Baku", addressCountry: "AZ" },
    sameAs: Object.values(settings.socials).filter(Boolean),
  };
}
