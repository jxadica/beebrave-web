import "server-only";
import { schema as s } from "@/lib/db";
import { TAGS } from "@/lib/content";

export type FieldType = "text" | "textarea" | "image" | "select" | "bool" | "number" | "datetime" | "pages" | "slug" | "url";
export type Field = {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  help?: string;
  /** shows a small AZ / EN badge and pairs fields side by side */
  lang?: "az" | "en";
  options?: { value: string; label: string }[];
  rows?: number;
  /** for slug: the field the slug is generated from */
  from?: string;
  /** placeholder text */
  ph?: string;
  /** only for new records (not shown on edit) */
  newOnly?: boolean;
};

export type Resource = {
  key: string;
  /** sidebar label / page title */
  title: string;
  single: string;
  table: typeof s.experts | typeof s.teamMembers | typeof s.partners | typeof s.reviews | typeof s.programs | typeof s.stories | typeof s.galleryImages | typeof s.faqs | typeof s.legalPages;
  idKey: "id" | "slug";
  tag: string;
  hint: string;
  fields: Field[];
  /** list columns: first is the title, others are small text */
  listTitle: string;
  listSub?: string[];
  listImage?: string;
  publishedKey?: string;
  noCreate?: boolean;
  noDelete?: boolean;
  /** public paths shown as "view on website" */
  viewPath?: (row: Record<string, unknown>) => string | null;
  defaults?: Record<string, unknown>;
};

const PAGES_GALLERY = [{ value: "for-youth", label: "For Youth" }, { value: "by-youth", label: "By Youth" }, { value: "with-youth", label: "With Youth" }];
const PAGES_FAQ = [
  { value: "home", label: "Home" }, { value: "about", label: "About" }, { value: "for-youth", label: "For Youth" },
  { value: "by-youth", label: "By Youth" }, { value: "with-youth", label: "With Youth" }, { value: "partners", label: "Partners" },
];

export const RESOURCES: Resource[] = [
  {
    key: "experts", title: "Experts & mentors", single: "expert", table: s.experts, idKey: "id", tag: TAGS.experts,
    hint: "Every expert gets their own page at /experts/<name>/ and can have a QR code for the certificate.",
    listTitle: "name", listSub: ["code", "type"], listImage: "photo", publishedKey: "listed",
    viewPath: (r) => `/experts/${r.slug}/`,
    defaults: { type: "facilitator", listed: true, featured: false },
    fields: [
      { key: "name", label: "Full name", type: "text", required: true, ph: "e.g. Aidə Kərimova" },
      { key: "photo", label: "Photo", type: "image", help: "Portrait, ideally square or 4:5. Any size: it is compressed automatically." },
      { key: "type", label: "Role level", type: "select", required: true, options: [
        { value: "junior", label: "Junior expert" }, { value: "senior", label: "Senior expert" }, { value: "facilitator", label: "Facilitator" },
      ] },
      { key: "titleAz", label: "Job title", type: "text", lang: "az", ph: "e.g. Karyera mentoru" },
      { key: "titleEn", label: "Job title", type: "text", lang: "en", ph: "e.g. Career mentor" },
      { key: "bioAz", label: "About", type: "textarea", lang: "az", rows: 7 },
      { key: "bioEn", label: "About", type: "textarea", lang: "en", rows: 7, help: "Optional. If empty, the Azerbaijani text is shown on the English site." },
      { key: "slug", label: "Page address", type: "slug", from: "name", help: "Used in the page link and the QR code. It cannot be changed once the QR code is created." },
      { key: "code", label: "Expert code", type: "text", help: "Shown on the page, e.g. EXP-028. Leave empty to assign the next free number.", ph: "EXP-028" },
      { key: "featured", label: "Show on Home page", type: "bool" },
      { key: "listed", label: "Show in the experts list", type: "bool", help: "If switched off, the list hides this person but the personal page (and QR code) keep working." },
      { key: "sortOrder", label: "Order in the list", type: "number", help: "Smaller number = earlier. New people go to the end." },
    ],
  },
  {
    key: "team", title: "Team", single: "team member", table: s.teamMembers, idKey: "id", tag: TAGS.team,
    hint: "People shown in the team section of the About page.",
    listTitle: "name", listSub: ["roleAz"], listImage: "photo", publishedKey: "published", defaults: { published: true },
    fields: [
      { key: "name", label: "Full name", type: "text", required: true },
      { key: "photo", label: "Photo", type: "image" },
      { key: "roleAz", label: "Role", type: "text", lang: "az" },
      { key: "roleEn", label: "Role", type: "text", lang: "en" },
      { key: "linkedin", label: "LinkedIn link", type: "url", ph: "https://www.linkedin.com/in/..." },
      { key: "published", label: "Visible on website", type: "bool" },
      { key: "sortOrder", label: "Order", type: "number" },
    ],
  },
  {
    key: "partners", title: "Partners", single: "partner", table: s.partners, idKey: "id", tag: TAGS.partners,
    hint: "Logos and short descriptions on the Partners page.",
    listTitle: "name", listSub: ["url"], listImage: "logo", publishedKey: "published", defaults: { published: true },
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "logo", label: "Logo", type: "image", help: "A transparent or white background works best." },
      { key: "descriptionAz", label: "Description", type: "textarea", lang: "az", rows: 4 },
      { key: "descriptionEn", label: "Description", type: "textarea", lang: "en", rows: 4 },
      { key: "url", label: "Website", type: "url", ph: "https://" },
      { key: "published", label: "Visible on website", type: "bool" },
      { key: "sortOrder", label: "Order", type: "number" },
    ],
  },
  {
    key: "reviews", title: "Reviews", single: "review", table: s.reviews, idKey: "id", tag: TAGS.reviews,
    hint: "Participant quotes. Choose which pages each one appears on.",
    listTitle: "name", listSub: ["roleAz", "category"], listImage: "photo", publishedKey: "published", defaults: { published: true, category: "general", pages: ["home"] },
    fields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "photo", label: "Photo (optional)", type: "image" },
      { key: "roleAz", label: "Role / description", type: "text", lang: "az" },
      { key: "roleEn", label: "Role / description", type: "text", lang: "en" },
      { key: "quoteAz", label: "Quote", type: "textarea", lang: "az", required: true, rows: 5 },
      { key: "quoteEn", label: "Quote", type: "textarea", lang: "en", rows: 5 },
      { key: "category", label: "Type", type: "select", required: true, options: [
        { value: "training", label: "Training" }, { value: "mentorship", label: "Mentorship" }, { value: "general", label: "General" },
      ] },
      { key: "pages", label: "Show on pages", type: "pages", options: [
        { value: "home", label: "Home" }, { value: "about", label: "About" }, { value: "by-youth", label: "By Youth" }, { value: "join-us", label: "Join Us" },
      ] },
      { key: "published", label: "Visible on website", type: "bool" },
      { key: "sortOrder", label: "Order", type: "number" },
    ],
  },
  {
    key: "programs", title: "Programs", single: "program", table: s.programs, idKey: "id", tag: TAGS.programs,
    hint: "Programs and projects shown on Home and For Youth.",
    listTitle: "titleAz", listSub: ["status"], listImage: "image", publishedKey: "published", defaults: { published: true, status: "ongoing", showOnHome: true },
    fields: [
      { key: "titleAz", label: "Title", type: "text", lang: "az", required: true },
      { key: "titleEn", label: "Title", type: "text", lang: "en" },
      { key: "image", label: "Image", type: "image" },
      { key: "summaryAz", label: "Short summary", type: "textarea", lang: "az", rows: 3 },
      { key: "summaryEn", label: "Short summary", type: "textarea", lang: "en", rows: 3 },
      { key: "descriptionAz", label: "Description", type: "textarea", lang: "az", rows: 5 },
      { key: "descriptionEn", label: "Description", type: "textarea", lang: "en", rows: 5 },
      { key: "gainsAz", label: "What participants gain", type: "textarea", lang: "az", rows: 4 },
      { key: "gainsEn", label: "What participants gain", type: "textarea", lang: "en", rows: 4 },
      { key: "durationAz", label: "Duration", type: "text", lang: "az" },
      { key: "durationEn", label: "Duration", type: "text", lang: "en" },
      { key: "audienceAz", label: "Who it is for", type: "textarea", lang: "az", rows: 3 },
      { key: "audienceEn", label: "Who it is for", type: "textarea", lang: "en", rows: 3 },
      { key: "status", label: "Status", type: "select", required: true, options: [
        { value: "open", label: "Open for applications" }, { value: "ongoing", label: "Ongoing" }, { value: "closed", label: "Closed" },
      ] },
      { key: "slug", label: "Page address", type: "slug", from: "titleAz" },
      { key: "showOnHome", label: "Show on Home", type: "bool" },
      { key: "showAsActive", label: "Show as an active program (For Youth)", type: "bool" },
      { key: "published", label: "Visible on website", type: "bool" },
      { key: "sortOrder", label: "Order", type: "number" },
    ],
  },
  {
    key: "stories", title: "Stories", single: "story", table: s.stories, idKey: "id", tag: TAGS.stories,
    hint: "Articles and success stories at /stories/.",
    listTitle: "titleAz", listSub: ["author"], listImage: "image", publishedKey: "published", viewPath: (r) => `/stories/${r.slug}/`,
    defaults: { published: false },
    fields: [
      { key: "titleAz", label: "Title", type: "text", lang: "az", required: true },
      { key: "titleEn", label: "Title", type: "text", lang: "en" },
      { key: "image", label: "Cover image", type: "image" },
      { key: "excerptAz", label: "Short intro", type: "textarea", lang: "az", rows: 3 },
      { key: "excerptEn", label: "Short intro", type: "textarea", lang: "en", rows: 3 },
      { key: "bodyAz", label: "Story text", type: "textarea", lang: "az", rows: 14, help: "Separate paragraphs with an empty line." },
      { key: "bodyEn", label: "Story text", type: "textarea", lang: "en", rows: 14 },
      { key: "author", label: "Author", type: "text" },
      { key: "publishedAt", label: "Publish date", type: "datetime" },
      { key: "slug", label: "Page address", type: "slug", from: "titleAz" },
      { key: "published", label: "Visible on website", type: "bool" },
    ],
  },
  {
    key: "gallery", title: "Gallery photos", single: "photo", table: s.galleryImages, idKey: "id", tag: TAGS.gallery,
    hint: "Photos in the gallery slider on For Youth, By Youth and With Youth. 5 or more per page looks best.",
    listTitle: "page", listSub: ["altAz"], listImage: "src", defaults: {},
    fields: [
      { key: "page", label: "Page", type: "select", required: true, options: PAGES_GALLERY },
      { key: "src", label: "Photo", type: "image", required: true, help: "Landscape photos work best." },
      { key: "altAz", label: "Description (for screen readers)", type: "text", lang: "az" },
      { key: "altEn", label: "Description (for screen readers)", type: "text", lang: "en" },
      { key: "sortOrder", label: "Order", type: "number" },
    ],
  },
  {
    key: "faqs", title: "FAQ", single: "question", table: s.faqs, idKey: "id", tag: TAGS.faqs,
    hint: "Frequently asked questions at the bottom of each page.",
    listTitle: "questionAz", listSub: ["page"], defaults: {},
    fields: [
      { key: "page", label: "Page", type: "select", required: true, options: PAGES_FAQ },
      { key: "questionAz", label: "Question", type: "textarea", lang: "az", required: true, rows: 2 },
      { key: "questionEn", label: "Question", type: "textarea", lang: "en", rows: 2 },
      { key: "answerAz", label: "Answer", type: "textarea", lang: "az", required: true, rows: 5 },
      { key: "answerEn", label: "Answer", type: "textarea", lang: "en", rows: 5 },
      { key: "sortOrder", label: "Order", type: "number" },
    ],
  },
  {
    key: "legal", title: "Legal pages", single: "legal page", table: s.legalPages, idKey: "slug", tag: TAGS.legal,
    hint: "Privacy policy, terms of use and cookie policy. Use \"## \" at the start of a line for a section heading.",
    listTitle: "titleAz", listSub: ["slug"], noCreate: true, noDelete: true, viewPath: (r) => `/${r.slug}/`,
    fields: [
      { key: "titleAz", label: "Title", type: "text", lang: "az", required: true },
      { key: "titleEn", label: "Title", type: "text", lang: "en" },
      { key: "bodyAz", label: "Text", type: "textarea", lang: "az", required: true, rows: 22, help: "Start a section with \"## Heading\". Separate paragraphs with an empty line." },
      { key: "bodyEn", label: "Text", type: "textarea", lang: "en", rows: 22 },
    ],
  },
];

export const byKey = (k: string) => RESOURCES.find((r) => r.key === k) ?? null;
