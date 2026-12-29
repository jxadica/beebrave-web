import Link from "next/link";
import type { ReactNode } from "react";
import { eq, sql } from "drizzle-orm";
import { requireAdmin } from "@/lib/admin/auth";
import { requireDb, schema as s } from "@/lib/db";
import { RESOURCES } from "@/lib/admin/resources";
import { logoutAction } from "../actions";
import { Bee } from "@/components/ui-bits";

export const instant = false;

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const user = await requireAdmin();
  const db = requireDb();
  const [[a], [m]] = await Promise.all([
    db.select({ n: sql<number>`count(*)` }).from(s.applications).where(eq(s.applications.status, "new")),
    db.select({ n: sql<number>`count(*)` }).from(s.contactMessages).where(eq(s.contactMessages.read, false)),
  ]);
  const link = "flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-brand-soft hover:text-ink";
  const badge = (n: number) => (n > 0 ? <span className="rounded-full bg-brand px-2 py-0.5 text-xs font-extrabold text-ink">{Number(n)}</span> : null);
  return (
    <div className="lg:grid lg:min-h-screen lg:grid-cols-[17rem_1fr]">
      <aside className="border-b border-slate-200 bg-white lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between gap-3 p-4 lg:p-5">
          <Link href="/admin/" className="flex items-center gap-2.5 font-extrabold">
            <span className="flex size-9 items-center justify-center rounded-xl bg-brand-soft"><Bee className="size-6 text-brand-dark" /></span>BeBrave admin
          </Link>
          <a href="/" target="_blank" rel="noreferrer" className="text-xs font-bold text-slate-500 hover:text-ink lg:hidden">Website ↗</a>
        </div>
        <nav aria-label="Admin" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:block lg:space-y-0.5 lg:overflow-visible lg:px-3 lg:pb-6">
          <Link href="/admin/" className={link}>Overview</Link>
          <p className="hidden px-3.5 pb-1 pt-4 text-[11px] font-extrabold uppercase tracking-wider text-slate-400 lg:block">Content</p>
          {RESOURCES.map((r) => <Link key={r.key} href={`/admin/${r.key}/`} className={`${link} whitespace-nowrap`}>{r.title}</Link>)}
          <Link href="/admin/settings/" className={`${link} whitespace-nowrap`}>Contacts & numbers</Link>
          <p className="hidden px-3.5 pb-1 pt-4 text-[11px] font-extrabold uppercase tracking-wider text-slate-400 lg:block">Inbox</p>
          <Link href="/admin/applications/" className={`${link} whitespace-nowrap`}>Applications {badge(a.n)}</Link>
          <Link href="/admin/messages/" className={`${link} whitespace-nowrap`}>Messages {badge(m.n)}</Link>
          {user.role === "admin" && <><p className="hidden px-3.5 pb-1 pt-4 text-[11px] font-extrabold uppercase tracking-wider text-slate-400 lg:block">Access</p>
          <Link href="/admin/users/" className={`${link} whitespace-nowrap`}>Admin users</Link></>}
        </nav>
        <div className="hidden border-t border-slate-200 p-4 lg:block">
          <a href="/" target="_blank" rel="noreferrer" className="mb-3 block text-sm font-bold text-slate-600 hover:text-ink">View website ↗</a>
          <p className="truncate text-sm font-bold">{user.name}</p>
          <p className="truncate text-xs text-slate-500">{user.email} · {user.role}</p>
          <form action={logoutAction}><button className="mt-3 text-sm font-bold text-red-700 hover:underline">Sign out</button></form>
        </div>
      </aside>
      <main id="main" className="min-w-0 p-4 sm:p-6 lg:p-10">
        <div className="mx-auto max-w-5xl">{children}</div>
        <form action={logoutAction} className="mt-10 text-center lg:hidden"><button className="text-sm font-bold text-red-700">Sign out ({user.name})</button></form>
      </main>
    </div>
  );
}
