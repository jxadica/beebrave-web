"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { updateTag } from "next/cache";
import { eq, sql } from "drizzle-orm";
import { requireDb, schema as s } from "@/lib/db";
import { TAGS } from "@/lib/content";
import { hashPassword, login, logout, requireAdmin } from "@/lib/admin/auth";
import { saveImage } from "@/lib/admin/storage";
import { byKey, type Field } from "@/lib/admin/resources";
import { slugify } from "@/lib/admin/slug";

const enc = encodeURIComponent;
const back = (path: string, q: string): never => redirect(`${path}${path.includes("?") ? "&" : "?"}${q}`);

// ------------------------------------------------------------------ auth
export async function loginAction(fd: FormData) {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  const r = await login(String(fd.get("email") ?? ""), String(fd.get("password") ?? ""), ip);
  if (!r.ok) redirect(`/admin/login/?e=${r.error}`);
  redirect("/admin/");
}

export async function logoutAction() {
  await logout();
  redirect("/admin/login/");
}

// ------------------------------------------------------------------ generic records
type Row = Record<string, unknown>;

async function readFields(fields: Field[], fd: FormData, isNew: boolean, existing: Row | null): Promise<Row> {
  const out: Row = {};
  for (const f of fields) {
    if (f.newOnly && !isNew) continue;
    const raw = fd.get(f.key);
    switch (f.type) {
      case "text": case "textarea": case "url": case "slug": {
        let v = String(raw ?? "").trim();
        if (f.type === "url" && v && !/^https?:\/\//i.test(v)) v = `https://${v}`;
        if (f.required && !v) throw new Error(`"${f.label}" is required.`);
        out[f.key] = v || null;
        break;
      }
      case "select": {
        const v = String(raw ?? "");
        if (!f.options?.some((o) => o.value === v)) { if (f.required) throw new Error(`Choose "${f.label}".`); out[f.key] = null; } else out[f.key] = v;
        break;
      }
      case "bool": out[f.key] = raw === "on"; break;
      case "number": { const n = parseInt(String(raw ?? ""), 10); out[f.key] = Number.isFinite(n) ? n : null; break; }
      case "datetime": { const v = String(raw ?? ""); const d = v ? new Date(v) : null; out[f.key] = d && !isNaN(+d) ? d : null; break; }
      case "pages": out[f.key] = fd.getAll(f.key).map(String).filter((v) => f.options?.some((o) => o.value === v)); break;
      case "image": {
        const file = fd.get(`${f.key}__file`);
        if (file instanceof File && file.size > 0) {
          try { out[f.key] = await saveImage(file); }
          catch (e) { throw new Error(e instanceof Error && e.message === "too-big" ? "That photo is larger than 12 MB." : "That file is not a valid image (use JPG, PNG or WebP)."); }
        } else if (fd.get(`${f.key}__clear`) === "on") out[f.key] = null;
        else out[f.key] = String(fd.get(`${f.key}__current`) ?? "") || (existing?.[f.key] as string | null) || null;
        if (f.required && !out[f.key]) throw new Error(`"${f.label}" is required.`);
        break;
      }
    }
  }
  return out;
}

export async function saveRecord(fd: FormData) {
  await requireAdmin();
  const res = byKey(String(fd.get("_res")));
  if (!res) throw new Error("Unknown resource");
  const rawId = String(fd.get("_id") ?? "");
  const isNew = !rawId;
  const base = `/admin/${res.key}/${isNew ? "new/" : `${rawId}/`}`;
  const db = requireDb();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const table = res.table as any;
  const idCol = table[res.idKey];

  let existing: Row | null = null;
  if (!isNew) {
    const [row] = await db.select().from(table).where(eq(idCol, res.idKey === "id" ? Number(rawId) : rawId));
    if (!row) redirect(`/admin/${res.key}/`);
    existing = row as Row;
  }

  try {
    const v = await readFields(res.fields, fd, isNew, existing);

    // slugs: generate when empty, never change once a QR code exists, keep unique
    const slugField = res.fields.find((f) => f.type === "slug");
    if (slugField && res.key !== "legal") {
      if (existing && res.key === "experts" && existing.qrIssuedAt) v.slug = existing.slug;
      else {
        const wanted = slugify(String(v.slug ?? "") || String(v[slugField.from ?? "name"] ?? ""));
        if (!wanted) throw new Error("Could not make a page address from that name. Type one in the \"Page address\" field.");
        let slug = wanted, n = 2;
        for (;;) {
          const [hit] = await db.select({ id: table.id }).from(table).where(eq(table.slug, slug));
          if (!hit || (existing && hit.id === existing.id)) break;
          slug = `${wanted}-${n++}`;
        }
        v.slug = slug;
      }
    }

    // experts: auto code
    if (res.key === "experts" && !v.code) {
      if (existing?.code) v.code = existing.code;
      else {
        const rows = await db.select({ code: s.experts.code }).from(s.experts);
        const max = Math.max(0, ...rows.map((r) => parseInt(/(\d+)/.exec(r.code ?? "")?.[1] ?? "0", 10)));
        v.code = `EXP-${String(max + 1).padStart(3, "0")}`;
      }
    }

    // order: new records go to the end
    if ("sortOrder" in v && (v.sortOrder === null || v.sortOrder === undefined)) {
      if (existing) v.sortOrder = existing.sortOrder ?? 0;
      else {
        const [m] = await db.select({ m: sql<number>`coalesce(max(sort_order), 0)` }).from(table);
        v.sortOrder = Number(m.m) + 10;
      }
    }
    if (res.key === "stories" && v.published && !v.publishedAt) v.publishedAt = new Date();

    let id = rawId;
    if (isNew) {
      const [r] = await db.insert(table).values(v);
      id = String((r as { insertId: number }).insertId);
    } else {
      await db.update(table).set(v).where(eq(idCol, res.idKey === "id" ? Number(rawId) : rawId));
    }
    updateTag(res.tag);
    redirect(`/admin/${res.key}/${id}/?saved=1`);
  } catch (e) {
    if (e instanceof Error && (e as { digest?: string }).digest?.startsWith("NEXT_REDIRECT")) throw e;
    console.error("[admin] save failed:", e);
    back(base, `error=${enc(e instanceof Error ? e.message : "Could not save.")}`);
  }
}

export async function deleteRecord(fd: FormData) {
  await requireAdmin();
  const res = byKey(String(fd.get("_res")));
  if (!res || res.noDelete) throw new Error("Not allowed");
  const id = Number(fd.get("_id"));
  const db = requireDb();
  if (res.key === "experts") {
    const [e] = await db.select().from(s.experts).where(eq(s.experts.id, id));
    if (e?.qrIssuedAt) back(`/admin/experts/${id}/`, `error=${enc("This expert already has a QR code printed on certificates, so the page can't be deleted. Switch off \"Show in the experts list\" to hide them instead.")}`);
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const table = res.table as any;
  await db.delete(table).where(eq(table.id, id));
  updateTag(res.tag);
  redirect(`/admin/${res.key}/?deleted=1`);
}

// ------------------------------------------------------------------ QR
export async function issueQr(fd: FormData) {
  await requireAdmin();
  const id = Number(fd.get("_id"));
  const db = requireDb();
  const [e] = await db.select().from(s.experts).where(eq(s.experts.id, id));
  if (!e) redirect("/admin/experts/");
  if (!e.qrIssuedAt) {
    await db.update(s.experts).set({ qrIssuedAt: new Date() }).where(eq(s.experts.id, id));
    updateTag(TAGS.experts);
  }
  redirect(`/admin/experts/${id}/?qr=1#qr`);
}

// ------------------------------------------------------------------ settings
export async function saveSettings(fd: FormData) {
  await requireAdmin();
  const str = (k: string) => String(fd.get(k) ?? "").trim();
  const phone = str("phone");
  const stats: Record<string, unknown[]> = {};
  for (const page of ["home", "about", "by-youth"]) {
    const rows: unknown[] = [];
    for (let i = 0; i < 6; i++) {
      const value = str(`stat.${page}.${i}.value`);
      const az = str(`stat.${page}.${i}.az`);
      if (!value || !az) continue;
      rows.push({ key: str(`stat.${page}.${i}.key`) || `s${i + 1}`, value, label: { az, en: str(`stat.${page}.${i}.en`) || null } });
    }
    stats[page] = rows;
  }
  const db = requireDb();
  const [cur] = await db.select().from(s.settings).where(eq(s.settings.key, "site"));
  const value = {
    ...((cur?.value as object) ?? {}),
    email: str("email"), phone, phoneHref: "+" + phone.replace(/\D/g, ""),
    address: { az: str("addressAz"), en: str("addressEn") || null },
    socials: { linkedin: str("linkedin"), instagram: str("instagram"), whatsapp: str("whatsapp"), facebook: str("facebook") },
    dashboardUrl: str("dashboardUrl"),
    stats,
  };
  await db.insert(s.settings).values({ key: "site", value }).onDuplicateKeyUpdate({ set: { value } });
  updateTag(TAGS.settings);
  redirect("/admin/settings/?saved=1");
}

// ------------------------------------------------------------------ inbox
export async function setApplicationStatus(fd: FormData) {
  await requireAdmin();
  const status = String(fd.get("status"));
  if (!["new", "reviewed", "accepted", "rejected"].includes(status)) return;
  await requireDb().update(s.applications).set({ status: status as "new" }).where(eq(s.applications.id, Number(fd.get("_id"))));
  redirect("/admin/applications/");
}
export async function deleteApplication(fd: FormData) {
  await requireAdmin("admin");
  await requireDb().delete(s.applications).where(eq(s.applications.id, Number(fd.get("_id"))));
  redirect("/admin/applications/");
}
export async function toggleMessageRead(fd: FormData) {
  await requireAdmin();
  const id = Number(fd.get("_id"));
  const [m] = await requireDb().select().from(s.contactMessages).where(eq(s.contactMessages.id, id));
  if (m) await requireDb().update(s.contactMessages).set({ read: !m.read }).where(eq(s.contactMessages.id, id));
  redirect("/admin/messages/");
}
export async function deleteMessage(fd: FormData) {
  await requireAdmin("admin");
  await requireDb().delete(s.contactMessages).where(eq(s.contactMessages.id, Number(fd.get("_id"))));
  redirect("/admin/messages/");
}

// ------------------------------------------------------------------ users
export async function createUser(fd: FormData) {
  await requireAdmin("admin");
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const name = String(fd.get("name") ?? "").trim();
  const password = String(fd.get("password") ?? "");
  const role = fd.get("role") === "admin" ? "admin" : "editor";
  if (!/^\S+@\S+\.\S+$/.test(email) || !name) back("/admin/users/", `error=${enc("Enter a name and a valid email.")}`);
  if (password.length < 10) back("/admin/users/", `error=${enc("The password must be at least 10 characters.")}`);
  try {
    await requireDb().insert(s.users).values({ email, name, role, passwordHash: await hashPassword(password) });
  } catch {
    back("/admin/users/", `error=${enc("A user with this email already exists.")}`);
  }
  redirect("/admin/users/?saved=1");
}
export async function toggleUser(fd: FormData) {
  const me = await requireAdmin("admin");
  const id = Number(fd.get("_id"));
  if (id === me.id) back("/admin/users/", `error=${enc("You can't deactivate your own account.")}`);
  const db = requireDb();
  const [u] = await db.select().from(s.users).where(eq(s.users.id, id));
  if (u) {
    await db.update(s.users).set({ active: !u.active }).where(eq(s.users.id, id));
    if (u.active) await db.delete(s.sessions).where(eq(s.sessions.userId, id));
  }
  redirect("/admin/users/?saved=1");
}
export async function changePassword(fd: FormData) {
  const me = await requireAdmin();
  const id = Number(fd.get("_id"));
  if (id !== me.id && me.role !== "admin") redirect("/admin/");
  const password = String(fd.get("password") ?? "");
  const dest = me.role === "admin" ? "/admin/users/" : "/admin/";
  if (password.length < 10) back(dest, `error=${enc("The password must be at least 10 characters.")}`);
  const db = requireDb();
  await db.update(s.users).set({ passwordHash: await hashPassword(password) }).where(eq(s.users.id, id));
  await db.delete(s.sessions).where(eq(s.sessions.userId, id));
  if (id === me.id) redirect("/admin/login/");
  redirect(`${dest}?saved=1`);
}
