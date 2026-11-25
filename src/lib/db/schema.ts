import {
  mysqlTable, int, varchar, text, boolean, datetime, mysqlEnum, json, index, uniqueIndex, timestamp,
} from "drizzle-orm/mysql-core";

/**
 * Every editable text has an `_az` and `_en` column. EN may be empty; the site
 * then falls back to AZ.
 */

const timestamps = {
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
};

// ---------- Admin users ----------
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 191 }).notNull(),
  name: varchar("name", { length: 191 }).notNull(),
  passwordHash: varchar("password_hash", { length: 191 }).notNull(),
  role: mysqlEnum("role", ["admin", "editor"]).notNull().default("editor"),
  active: boolean("active").notNull().default(true),
  ...timestamps,
}, (t) => [uniqueIndex("users_email_uq").on(t.email)]);

export const sessions = mysqlTable("sessions", {
  id: varchar("id", { length: 64 }).primaryKey(),
  userId: int("user_id").notNull(),
  expiresAt: datetime("expires_at").notNull(),
});

// ---------- Experts ----------
export const experts = mysqlTable("experts", {
  id: int("id").autoincrement().primaryKey(),
  /** URL slug. Locked (cannot change) once `qrIssuedAt` is set. */
  slug: varchar("slug", { length: 191 }).notNull(),
  code: varchar("code", { length: 32 }), // e.g. EXP-024
  name: varchar("name", { length: 191 }).notNull(),
  type: mysqlEnum("type", ["junior", "senior", "facilitator"]).notNull().default("facilitator"),
  titleAz: varchar("title_az", { length: 191 }),
  titleEn: varchar("title_en", { length: 191 }),
  bioAz: text("bio_az"),
  bioEn: text("bio_en"),
  photo: varchar("photo", { length: 512 }),
  featured: boolean("featured").notNull().default(false),
  /** Hidden experts disappear from lists but their page keeps working (QR codes). */
  listed: boolean("listed").notNull().default(true),
  sortOrder: int("sort_order").notNull().default(0),
  qrIssuedAt: datetime("qr_issued_at"),
  ...timestamps,
}, (t) => [uniqueIndex("experts_slug_uq").on(t.slug)]);

// ---------- Reviews / testimonials ----------
export const reviews = mysqlTable("reviews", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 191 }).notNull(),
  roleAz: varchar("role_az", { length: 191 }),
  roleEn: varchar("role_en", { length: 191 }),
  quoteAz: text("quote_az").notNull(),
  quoteEn: text("quote_en"),
  photo: varchar("photo", { length: 512 }),
  category: mysqlEnum("category", ["training", "mentorship", "general"]).notNull().default("general"),
  /** Page keys where this review is shown: home, by-youth, join-us, about */
  pages: json("pages").$type<string[]>().notNull(),
  published: boolean("published").notNull().default(true),
  sortOrder: int("sort_order").notNull().default(0),
  ...timestamps,
});

// ---------- Programs / projects ----------
export const programs = mysqlTable("programs", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 191 }).notNull(),
  titleAz: varchar("title_az", { length: 191 }).notNull(),
  titleEn: varchar("title_en", { length: 191 }),
  summaryAz: text("summary_az"),
  summaryEn: text("summary_en"),
  /** Longer intro shown on the For Youth "active programs" cards */
  descriptionAz: text("description_az"),
  descriptionEn: text("description_en"),
  gainsAz: text("gains_az"),
  gainsEn: text("gains_en"),
  durationAz: varchar("duration_az", { length: 191 }),
  durationEn: varchar("duration_en", { length: 191 }),
  audienceAz: text("audience_az"),
  audienceEn: text("audience_en"),
  image: varchar("image", { length: 512 }),
  status: mysqlEnum("status", ["open", "closed", "ongoing"]).notNull().default("ongoing"),
  showOnHome: boolean("show_on_home").notNull().default(true),
  showAsActive: boolean("show_as_active").notNull().default(false),
  published: boolean("published").notNull().default(true),
  sortOrder: int("sort_order").notNull().default(0),
  ...timestamps,
}, (t) => [uniqueIndex("programs_slug_uq").on(t.slug)]);

// ---------- Events ----------
export const events = mysqlTable("events", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 191 }).notNull(),
  titleAz: varchar("title_az", { length: 191 }).notNull(),
  titleEn: varchar("title_en", { length: 191 }),
  summaryAz: text("summary_az"),
  summaryEn: text("summary_en"),
  bodyAz: text("body_az"),
  bodyEn: text("body_en"),
  startsAt: datetime("starts_at").notNull(),
  endsAt: datetime("ends_at"),
  locationAz: varchar("location_az", { length: 191 }),
  locationEn: varchar("location_en", { length: 191 }),
  image: varchar("image", { length: 512 }),
  registrationUrl: varchar("registration_url", { length: 512 }),
  published: boolean("published").notNull().default(true),
  ...timestamps,
}, (t) => [uniqueIndex("events_slug_uq").on(t.slug), index("events_starts_idx").on(t.startsAt)]);

// ---------- Stories / articles ----------
export const stories = mysqlTable("stories", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 191 }).notNull(),
  titleAz: varchar("title_az", { length: 191 }).notNull(),
  titleEn: varchar("title_en", { length: 191 }),
  excerptAz: text("excerpt_az"),
  excerptEn: text("excerpt_en"),
  bodyAz: text("body_az"),
  bodyEn: text("body_en"),
  author: varchar("author", { length: 191 }),
  image: varchar("image", { length: 512 }),
  publishedAt: datetime("published_at"),
  published: boolean("published").notNull().default(false),
  ...timestamps,
}, (t) => [uniqueIndex("stories_slug_uq").on(t.slug)]);

// ---------- Team ----------
export const teamMembers = mysqlTable("team_members", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 191 }).notNull(),
  roleAz: varchar("role_az", { length: 191 }),
  roleEn: varchar("role_en", { length: 191 }),
  photo: varchar("photo", { length: 512 }),
  linkedin: varchar("linkedin", { length: 512 }),
  published: boolean("published").notNull().default(true),
  sortOrder: int("sort_order").notNull().default(0),
  ...timestamps,
});

// ---------- Partners ----------
export const partners = mysqlTable("partners", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 191 }).notNull(),
  descriptionAz: text("description_az"),
  descriptionEn: text("description_en"),
  logo: varchar("logo", { length: 512 }),
  url: varchar("url", { length: 512 }),
  published: boolean("published").notNull().default(true),
  sortOrder: int("sort_order").notNull().default(0),
  ...timestamps,
});

// ---------- Gallery ----------
export const galleryImages = mysqlTable("gallery_images", {
  id: int("id").autoincrement().primaryKey(),
  /** for-youth | by-youth | with-youth */
  page: varchar("page", { length: 64 }).notNull(),
  src: varchar("src", { length: 512 }).notNull(),
  altAz: varchar("alt_az", { length: 255 }),
  altEn: varchar("alt_en", { length: 255 }),
  sortOrder: int("sort_order").notNull().default(0),
  ...timestamps,
}, (t) => [index("gallery_page_idx").on(t.page)]);

// ---------- FAQs ----------
export const faqs = mysqlTable("faqs", {
  id: int("id").autoincrement().primaryKey(),
  /** home | about | for-youth | by-youth | with-youth | partners */
  page: varchar("page", { length: 64 }).notNull(),
  questionAz: text("question_az").notNull(),
  questionEn: text("question_en"),
  answerAz: text("answer_az").notNull(),
  answerEn: text("answer_en"),
  sortOrder: int("sort_order").notNull().default(0),
  ...timestamps,
}, (t) => [index("faqs_page_idx").on(t.page)]);

// ---------- Site settings (stats, contacts, socials) ----------
export const settings = mysqlTable("settings", {
  key: varchar("key", { length: 64 }).primaryKey(),
  value: json("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// ---------- Legal pages ----------
export const legalPages = mysqlTable("legal_pages", {
  slug: varchar("slug", { length: 64 }).primaryKey(), // mexfilik-siyaseti | istifade-sertleri | kuki-siyaseti
  titleAz: varchar("title_az", { length: 191 }).notNull(),
  titleEn: varchar("title_en", { length: 191 }),
  bodyAz: text("body_az").notNull(),
  bodyEn: text("body_en"),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// ---------- Form submissions ----------
export const applications = mysqlTable("applications", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 191 }).notNull(),
  email: varchar("email", { length: 191 }).notNull(),
  phone: varchar("phone", { length: 64 }).notNull(),
  program: varchar("program", { length: 191 }).notNull(),
  category: varchar("category", { length: 64 }).notNull(),
  motivation: text("motivation").notNull(),
  cvPath: varchar("cv_path", { length: 512 }),
  status: mysqlEnum("status", ["new", "reviewed", "accepted", "rejected"]).notNull().default("new"),
  ...timestamps,
});

export const contactMessages = mysqlTable("contact_messages", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 191 }).notNull(),
  email: varchar("email", { length: 191 }).notNull(),
  message: text("message").notNull(),
  read: boolean("read").notNull().default(false),
  ...timestamps,
});
