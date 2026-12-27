import type { MetadataRoute } from "next";
import { href, locales } from "@/lib/i18n";
import { abs } from "@/lib/seo";
import { getAllExperts, getStories } from "@/lib/content";

const STATIC = ["/", "/about", "/for-youth", "/by-youth", "/with-youth", "/partners", "/join-us", "/experts"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [experts, stories] = await Promise.all([getAllExperts(), getStories()]);
  const paths = [
    ...STATIC,
    ...experts.filter((e) => e.listed).map((e) => `/experts/${e.slug}`),
    ...stories.map((s) => `/stories/${s.slug}`),
  ];
  return paths.map((p) => ({
    url: abs(href(p, "az")),
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, abs(href(p, l))])) },
  }));
}
