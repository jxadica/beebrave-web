"use server";

import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { getDb, schema } from "@/lib/db";
import { sendMail } from "@/lib/mail";

export type FormState = { ok: boolean; error?: string | null; fields?: Record<string, string> } | null;

const MAX_CV = 5 * 1024 * 1024;
/** CVs are stored outside /public so they can't be opened by URL. */
const PRIVATE_DIR = process.env.PRIVATE_UPLOAD_DIR ?? path.join(process.cwd(), "storage", "cv");

const applicationSchema = z.object({
  name: z.string().trim().min(2).max(191),
  email: z.string().trim().email().max(191),
  phone: z.string().trim().min(5).max(64),
  program: z.string().trim().min(1).max(191),
  category: z.string().trim().min(1).max(64),
  motivation: z.string().trim().min(20).max(300),
});

export async function submitApplication(_prev: FormState, form: FormData): Promise<FormState> {
  if (form.get("website")) return { ok: true }; // honeypot: silently drop bots
  const parsed = applicationSchema.safeParse(Object.fromEntries(form));
  const fields = Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string")) as Record<string, string>;
  if (!parsed.success) return { ok: false, error: "invalid", fields };

  const cv = form.get("cv");
  let cvPath: string | null = null;
  let cvBuf: Buffer | null = null;
  if (cv instanceof File && cv.size > 0) {
    const isPdf = cv.type === "application/pdf" || cv.name.toLowerCase().endsWith(".pdf");
    if (!isPdf || cv.size > MAX_CV) return { ok: false, error: "cv", fields };
    const buf = Buffer.from(await cv.arrayBuffer());
    if (buf.subarray(0, 4).toString() !== "%PDF") return { ok: false, error: "cv", fields };
    await mkdir(PRIVATE_DIR, { recursive: true });
    const file = `${new Date().toISOString().slice(0, 10)}-${randomUUID()}.pdf`;
    await writeFile(path.join(PRIVATE_DIR, file), buf);
    cvPath = file;
    cvBuf = buf;
  } else {
    return { ok: false, error: "cv", fields };
  }

  const db = getDb();
  if (db) {
    await db.insert(schema.applications).values({ ...parsed.data, cvPath });
  } else {
    console.info("[application] (no DATABASE_URL)", parsed.data.email, cvPath);
  }
  const d = parsed.data;
  await sendMail({
    subject: `New application: ${d.name} (${d.category}, ${d.program})`,
    replyTo: d.email,
    text: [
      "A new application was submitted on beebrave.org.", "",
      `Name: ${d.name}`, `Email: ${d.email}`, `Phone: ${d.phone}`,
      `Service area: ${d.program}`, `Category: ${d.category}`, "",
      "Motivation:", d.motivation, "",
      cvBuf ? "The CV is attached." : "",
    ].join("\n"),
    attachments: cvBuf ? [{ filename: `${d.name.replace(/[^\p{L}\p{N}]+/gu, "-")}-CV.pdf`, content: cvBuf }] : undefined,
  });
  return { ok: true };
}

const contactSchema = z.object({
  name: z.string().trim().min(2).max(191),
  email: z.string().trim().email().max(191),
  message: z.string().trim().min(5).max(3000),
});

export async function submitContact(_prev: FormState, form: FormData): Promise<FormState> {
  if (form.get("website")) return { ok: true };
  const fields = Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string")) as Record<string, string>;
  const parsed = contactSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, error: "invalid", fields };
  const db = getDb();
  if (db) await db.insert(schema.contactMessages).values(parsed.data);
  else console.info("[contact] (no DATABASE_URL)", parsed.data.email);
  return { ok: true };
}
