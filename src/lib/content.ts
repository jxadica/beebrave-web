import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { asc, desc, eq } from "drizzle-orm";
import { getDb, schema as s } from "./db";
import * as seed from "@/content/seed";
import type {
  Expert, Review, ReviewPage, Program, EventItem, Story, TeamMember, Partner, GalleryImage, GalleryPage,
  Faq, FaqPage, SiteSettings, LegalPage,
} from "./types";
import type { L } from "./i18n";

/**
 * Public read API. Every getter is cached and tagged; the admin calls
 * `updateTag(<tag>)` after saving so only the affected pages rebuild.
 */
export const TAGS = {
  experts: "experts",
  reviews: "reviews",
  programs: "programs",
  events: "events",
  stories: "stories",
  team: "team",
  partners: "partners",
  gallery: "gallery",
  faqs: "faqs",
  settings: "settings",
  legal: "legal",
} as const;

const l = (az: string | null | undefined, en: string | null | undefined): L | null =>
  az ? { az, en: en ?? null } : null;
const iso = (d: Date | null | undefined) => (d ? new Date(d).toISOString() : null);

// ---------------------------------------------------------------- settings
export async function getSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("max");
  cacheTag(TAGS.settings);
  const db = getDb();
  if (!db) return seed.settingsSeed;
  const rows = await db.select().from(s.settings);
  const map = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  const site = (map.site ?? {}) as Partial<SiteSettings>;
  // Older rows stored stats as a flat array; per-page stats replaced that.
  if (Array.isArray(site.stats)) delete site.stats;
  return { ...seed.settingsSeed, ...site, stats: { ...seed.settingsSeed.stats, ...site.stats } };
}

// ---------------------------------------------------------------- experts
function mapExpert(r: typeof s.experts.$inferSelect): Expert {
  return {
    slug: r.slug, code: r.code, name: r.name, type: r.type,
    title: l(r.titleAz, r.titleEn), bio: l(r.bioAz, r.bioEn), photo: r.photo,
    featured: r.featured, listed: r.listed, sortOrder: r.sortOrder, qrIssuedAt: iso(r.qrIssuedAt),
  };
}

/** All experts, including unlisted ones (their pages must keep working). */
export async function getAllExperts(): Promise<Expert[]> {
  "use cache";
  cacheLife("max");
  cacheTag(TAGS.experts);
  const db = getDb();
  if (!db) return seed.expertsSeed;
  const rows = await db.select().from(s.experts).orderBy(asc(s.experts.sortOrder), asc(s.experts.name));
  return rows.map(mapExpert);
}

export async function getListedExperts(): Promise<Expert[]> {
  return (await getAllExperts()).filter((e) => e.listed);
}

export async function getFeaturedExperts(): Promise<Expert[]> {
  return (await getListedExperts()).filter((e) => e.featured);
}

export async function getExpert(slug: string): Promise<Expert | null> {
  return (await getAllExperts()).find((e) => e.slug === slug) ?? null;
}

// ---------------------------------------------------------------- reviews
export async function getReviews(page?: ReviewPage): Promise<Review[]> {
  "use cache";
  cacheLife("max");
  cacheTag(TAGS.reviews);
  const db = getDb();
  let all: Review[];
  if (!db) all = seed.reviewsSeed;
  else {
    const rows = await db.select().from(s.reviews).where(eq(s.reviews.published, true)).orderBy(asc(s.reviews.sortOrder));
    all = rows.map((r) => ({
      id: r.id, name: r.name, role: l(r.roleAz, r.roleEn), quote: { az: r.quoteAz, en: r.quoteEn },
      photo: r.photo, category: r.category, pages: (r.pages ?? []) as ReviewPage[], sortOrder: r.sortOrder,
    }));
  }
  return page ? all.filter((r) => r.pages.includes(page)) : all;
}

// ---------------------------------------------------------------- programs
export async function getPrograms(): Promise<Program[]> {
  "use cache";
  cacheLife("max");
  cacheTag(TAGS.programs);
  const db = getDb();
  if (!db) return seed.programsSeed;
  const rows = await db.select().from(s.programs).where(eq(s.programs.published, true)).orderBy(asc(s.programs.sortOrder));
  return rows.map((r) => ({
    slug: r.slug, title: { az: r.titleAz, en: r.titleEn }, summary: l(r.summaryAz, r.summaryEn),
    description: l(r.descriptionAz, r.descriptionEn), gains: l(r.gainsAz, r.gainsEn),
    duration: l(r.durationAz, r.durationEn), audience: l(r.audienceAz, r.audienceEn), image: r.image,
    status: r.status, showOnHome: r.showOnHome, showAsActive: r.showAsActive, sortOrder: r.sortOrder,
  }));
}

// ---------------------------------------------------------------- events
export async function getEvents(): Promise<EventItem[]> {
  "use cache";
  cacheLife("hours"); // upcoming/past split moves with time
  cacheTag(TAGS.events);
  const db = getDb();
  if (!db) return seed.eventsSeed;
  const rows = await db.select().from(s.events).where(eq(s.events.published, true)).orderBy(asc(s.events.startsAt));
  return rows.map((r) => ({
    slug: r.slug, title: { az: r.titleAz, en: r.titleEn }, summary: l(r.summaryAz, r.summaryEn),
    body: l(r.bodyAz, r.bodyEn), startsAt: iso(r.startsAt)!, endsAt: iso(r.endsAt),
    location: l(r.locationAz, r.locationEn), image: r.image, registrationUrl: r.registrationUrl,
  }));
}

export async function getEventsSplit(): Promise<{ upcoming: EventItem[]; past: EventItem[] }> {
  "use cache";
  cacheLife("hours");
  cacheTag(TAGS.events);
  const all = await getEvents();
  const now = Date.now();
  const end = (e: EventItem) => new Date(e.endsAt ?? e.startsAt).getTime();
  return {
    upcoming: all.filter((e) => end(e) >= now),
    past: all.filter((e) => end(e) < now).reverse(),
  };
}

export async function getEvent(slug: string) {
  return (await getEvents()).find((e) => e.slug === slug) ?? null;
}

// ---------------------------------------------------------------- stories
export async function getStories(): Promise<Story[]> {
  "use cache";
  cacheLife("max");
  cacheTag(TAGS.stories);
  const db = getDb();
  if (!db) return seed.storiesSeed;
  const rows = await db.select().from(s.stories).where(eq(s.stories.published, true)).orderBy(desc(s.stories.publishedAt));
  return rows.map((r) => ({
    slug: r.slug, title: { az: r.titleAz, en: r.titleEn }, excerpt: l(r.excerptAz, r.excerptEn),
    body: l(r.bodyAz, r.bodyEn), author: r.author, image: r.image, publishedAt: iso(r.publishedAt),
  }));
}

export async function getStory(slug: string) {
  return (await getStories()).find((x) => x.slug === slug) ?? null;
}

// ---------------------------------------------------------------- team / partners / gallery
export async function getTeam(): Promise<TeamMember[]> {
  "use cache";
  cacheLife("max");
  cacheTag(TAGS.team);
  const db = getDb();
  if (!db) return seed.teamSeed;
  const rows = await db.select().from(s.teamMembers).where(eq(s.teamMembers.published, true)).orderBy(asc(s.teamMembers.sortOrder));
  return rows.map((r) => ({ id: r.id, name: r.name, role: l(r.roleAz, r.roleEn), photo: r.photo, linkedin: r.linkedin, sortOrder: r.sortOrder }));
}

export async function getPartners(): Promise<Partner[]> {
  "use cache";
  cacheLife("max");
  cacheTag(TAGS.partners);
  const db = getDb();
  if (!db) return seed.partnersSeed;
  const rows = await db.select().from(s.partners).where(eq(s.partners.published, true)).orderBy(asc(s.partners.sortOrder));
  return rows.map((r) => ({ id: r.id, name: r.name, description: l(r.descriptionAz, r.descriptionEn), logo: r.logo, url: r.url, sortOrder: r.sortOrder }));
}

export async function getGallery(page: GalleryPage): Promise<GalleryImage[]> {
  "use cache";
  cacheLife("max");
  cacheTag(TAGS.gallery);
  const db = getDb();
  if (!db) return seed.gallerySeed.filter((g) => g.page === page);
  const rows = await db.select().from(s.galleryImages).where(eq(s.galleryImages.page, page)).orderBy(asc(s.galleryImages.sortOrder));
  return rows.map((r) => ({ id: r.id, page: r.page as GalleryPage, src: r.src, alt: l(r.altAz, r.altEn), sortOrder: r.sortOrder }));
}

// ---------------------------------------------------------------- faqs / legal
export async function getFaqs(page: FaqPage): Promise<Faq[]> {
  "use cache";
  cacheLife("max");
  cacheTag(TAGS.faqs);
  const db = getDb();
  if (!db) return seed.faqsSeed.filter((q) => q.page === page);
  const rows = await db.select().from(s.faqs).where(eq(s.faqs.page, page)).orderBy(asc(s.faqs.sortOrder));
  return rows.map((r) => ({ id: r.id, page: r.page as FaqPage, question: { az: r.questionAz, en: r.questionEn }, answer: { az: r.answerAz, en: r.answerEn }, sortOrder: r.sortOrder }));
}

export async function getLegalPage(slug: string): Promise<LegalPage | null> {
  "use cache";
  cacheLife("max");
  cacheTag(TAGS.legal);
  const db = getDb();
  if (!db) return seed.legalSeed.find((p) => p.slug === slug) ?? null;
  const [r] = await db.select().from(s.legalPages).where(eq(s.legalPages.slug, slug));
  return r ? { slug: r.slug, title: { az: r.titleAz, en: r.titleEn }, body: { az: r.bodyAz, en: r.bodyEn } } : null;
}
