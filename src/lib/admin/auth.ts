import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { and, eq, gt } from "drizzle-orm";
import { requireDb, schema as s } from "@/lib/db";

const COOKIE = "bb_admin";
const DAYS = 7;
export type AdminUser = { id: number; email: string; name: string; role: "admin" | "editor" };

const sha = (t: string) => createHash("sha256").update(t).digest("hex");

// --- tiny in-memory login throttle (per email+ip): 6 failures / 15 min
const g = globalThis as unknown as { __bbTries?: Map<string, { n: number; until: number }> };
const tries = (g.__bbTries ??= new Map());

export async function login(email: string, password: string, ip: string): Promise<{ ok: true } | { ok: false; error: "invalid" | "locked" }> {
  const key = `${email.toLowerCase()}|${ip}`;
  const t = tries.get(key);
  if (t && t.n >= 6 && t.until > Date.now()) return { ok: false, error: "locked" };

  const db = requireDb();
  const [u] = await db.select().from(s.users).where(eq(s.users.email, email.toLowerCase().trim()));
  // always run a bcrypt compare so response time doesn't reveal whether the email exists
  const okPw = await bcrypt.compare(password, u?.passwordHash ?? "$2b$10$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidin");
  if (!u || !u.active || !okPw) {
    const n = (t && t.until > Date.now() ? t.n : 0) + 1;
    tries.set(key, { n, until: Date.now() + 15 * 60_000 });
    return { ok: false, error: "invalid" };
  }
  tries.delete(key);

  const token = randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + DAYS * 86_400_000);
  await db.insert(s.sessions).values({ id: sha(token), userId: u.id, expiresAt: expires });
  (await cookies()).set(COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", expires });
  return { ok: true };
}

export async function logout() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await requireDb().delete(s.sessions).where(eq(s.sessions.id, sha(token)));
  jar.delete(COOKIE);
}

/** Current admin user or null. */
export const getAdmin = cache(async (): Promise<AdminUser | null> => {
  await connection(); // always per-request: reads the session, uses the current time
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const db = requireDb();
  const [row] = await db
    .select({ id: s.users.id, email: s.users.email, name: s.users.name, role: s.users.role, active: s.users.active })
    .from(s.sessions)
    .innerJoin(s.users, eq(s.users.id, s.sessions.userId))
    .where(and(eq(s.sessions.id, sha(token)), gt(s.sessions.expiresAt, new Date())));
  if (!row || !row.active) return null;
  return { id: row.id, email: row.email, name: row.name, role: row.role };
});

/** For pages and actions: redirect to the login page when nobody is signed in. */
export async function requireAdmin(role?: "admin"): Promise<AdminUser> {
  const u = await getAdmin();
  if (!u) redirect("/admin/login");
  if (role && u.role !== role) redirect("/admin");
  return u;
}

export const hashPassword = (pw: string) => bcrypt.hash(pw, 11);
