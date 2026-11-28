import type { L } from "./i18n";

export type ExpertType = "junior" | "senior" | "facilitator";

export interface Expert {
  slug: string;
  code?: string | null;
  name: string;
  type: ExpertType;
  title?: L | null;
  bio?: L | null;
  photo?: string | null;
  featured: boolean;
  listed: boolean;
  sortOrder: number;
  qrIssuedAt?: string | null;
}

export type ReviewPage = "home" | "about" | "by-youth" | "join-us";

export interface Review {
  id: number;
  name: string;
  role?: L | null;
  quote: L;
  photo?: string | null;
  category: "training" | "mentorship" | "general";
  pages: ReviewPage[];
  sortOrder: number;
}

export interface Program {
  slug: string;
  title: L;
  summary?: L | null;
  description?: L | null;
  gains?: L | null;
  duration?: L | null;
  audience?: L | null;
  image?: string | null;
  status: "open" | "closed" | "ongoing";
  showOnHome: boolean;
  showAsActive: boolean;
  sortOrder: number;
}

export interface EventItem {
  slug: string;
  title: L;
  summary?: L | null;
  body?: L | null;
  startsAt: string; // ISO
  endsAt?: string | null;
  location?: L | null;
  image?: string | null;
  registrationUrl?: string | null;
}

export interface Story {
  slug: string;
  title: L;
  excerpt?: L | null;
  body?: L | null;
  author?: string | null;
  image?: string | null;
  publishedAt?: string | null;
}

export interface TeamMember {
  id: number;
  name: string;
  role?: L | null;
  photo?: string | null;
  linkedin?: string | null;
  sortOrder: number;
}

export interface Partner {
  id: number;
  name: string;
  description?: L | null;
  logo?: string | null;
  url?: string | null;
  sortOrder: number;
}

export type GalleryPage = "for-youth" | "by-youth" | "with-youth";
export interface GalleryImage {
  id: number;
  page: GalleryPage;
  src: string;
  alt?: L | null;
  sortOrder: number;
}

export type FaqPage = "home" | "about" | "for-youth" | "by-youth" | "with-youth" | "partners";
export interface Faq {
  id: number;
  page: FaqPage;
  question: L;
  answer: L;
  sortOrder: number;
}

export interface Stat {
  key: string;
  value: string;
  label: L;
}

export type StatsPage = "home" | "about" | "by-youth";

export interface SiteSettings {
  email: string;
  phone: string;
  /** Number used for tel: links, digits only with + */
  phoneHref: string;
  address?: L | null;
  socials: { linkedin?: string; instagram?: string; whatsapp?: string; facebook?: string };
  dashboardUrl: string;
  /** Impact numbers per page, exactly as the old site showed them (editable in admin). */
  stats: Record<StatsPage, Stat[]>;
}

export interface LegalPage {
  slug: string;
  title: L;
  body: L;
}
