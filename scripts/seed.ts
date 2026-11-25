/**
 * Fills an empty database with the content from src/content/seed.ts.
 * Safe to re-run: tables that already have rows are skipped.
 *   DATABASE_URL=... npm run db:seed
 */
import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";
import { sql } from "drizzle-orm";
import * as s from "../src/lib/db/schema";
import * as seed from "../src/content/seed";

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("Set DATABASE_URL");
  const pool = mysql.createPool({ uri: url, charset: "utf8mb4" });
  const db = drizzle(pool, { schema: s, mode: "default" });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const empty = async (table: any) => {
    const [row] = await db.select({ n: sql<number>`count(*)` }).from(table);
    return Number(row.n) === 0;
  };

  if (await empty(s.settings)) {
    await db.insert(s.settings).values({ key: "site", value: seed.settingsSeed });
    console.log("settings ✓");
  }
  if (await empty(s.experts)) {
    await db.insert(s.experts).values(seed.expertsSeed.map((e) => ({
      slug: e.slug, code: e.code ?? null, name: e.name, type: e.type,
      titleAz: e.title?.az ?? null, titleEn: e.title?.en ?? null, bioAz: e.bio?.az ?? null, bioEn: e.bio?.en ?? null,
      photo: e.photo ?? null, featured: e.featured, listed: e.listed, sortOrder: e.sortOrder,
      qrIssuedAt: e.qrIssuedAt ? new Date(e.qrIssuedAt) : null,
    })));
    console.log(`experts ✓ (${seed.expertsSeed.length})`);
  }
  if (await empty(s.reviews)) {
    await db.insert(s.reviews).values(seed.reviewsSeed.map((r) => ({
      name: r.name, roleAz: r.role?.az ?? null, roleEn: r.role?.en ?? null, quoteAz: r.quote.az, quoteEn: r.quote.en ?? null,
      photo: r.photo ?? null, category: r.category, pages: r.pages, sortOrder: r.sortOrder,
    })));
    console.log("reviews ✓");
  }
  if (await empty(s.programs)) {
    await db.insert(s.programs).values(seed.programsSeed.map((p) => ({
      slug: p.slug, titleAz: p.title.az, titleEn: p.title.en ?? null,
      summaryAz: p.summary?.az ?? null, summaryEn: p.summary?.en ?? null,
      descriptionAz: p.description?.az ?? null, descriptionEn: p.description?.en ?? null,
      gainsAz: p.gains?.az ?? null, gainsEn: p.gains?.en ?? null,
      durationAz: p.duration?.az ?? null, durationEn: p.duration?.en ?? null,
      audienceAz: p.audience?.az ?? null, audienceEn: p.audience?.en ?? null,
      image: p.image ?? null, status: p.status, showOnHome: p.showOnHome, showAsActive: p.showAsActive, sortOrder: p.sortOrder,
    })));
    console.log("programs ✓");
  }
  if (await empty(s.teamMembers)) {
    await db.insert(s.teamMembers).values(seed.teamSeed.map((m) => ({
      name: m.name, roleAz: m.role?.az ?? null, roleEn: m.role?.en ?? null, photo: m.photo ?? null, sortOrder: m.sortOrder,
    })));
    console.log("team ✓");
  }
  if (await empty(s.partners)) {
    await db.insert(s.partners).values(seed.partnersSeed.map((p) => ({
      name: p.name, descriptionAz: p.description?.az ?? null, descriptionEn: p.description?.en ?? null, logo: p.logo ?? null, url: p.url ?? null, sortOrder: p.sortOrder,
    })));
    console.log("partners ✓");
  }
  if (await empty(s.galleryImages)) {
    await db.insert(s.galleryImages).values(seed.gallerySeed.map((g) => ({ page: g.page, src: g.src, sortOrder: g.sortOrder })));
    console.log("gallery ✓");
  }
  if (await empty(s.faqs)) {
    await db.insert(s.faqs).values(seed.faqsSeed.map((f) => ({
      page: f.page, questionAz: f.question.az, questionEn: f.question.en ?? null, answerAz: f.answer.az, answerEn: f.answer.en ?? null, sortOrder: f.sortOrder,
    })));
    console.log("faqs ✓");
  }
  if (await empty(s.legalPages)) {
    await db.insert(s.legalPages).values(seed.legalSeed.map((p) => ({
      slug: p.slug, titleAz: p.title.az, titleEn: p.title.en ?? null, bodyAz: p.body.az, bodyEn: p.body.en ?? null,
    })));
    console.log("legal ✓");
  }
  await pool.end();
}

main().catch((e) => { console.error(e); process.exit(1); });
