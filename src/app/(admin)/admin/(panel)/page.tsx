import Link from "next/link";
import { connection } from "next/server";
import { eq, sql } from "drizzle-orm";
import { requireDb, schema as s } from "@/lib/db";
import { PageHead, card, btn, btnGhost } from "@/lib/admin/ui";

export const instant = false;

const ago = (d: Date | string | null) => {
  if (!d) return "never";
  const days = Math.floor((Date.now() - new Date(d).getTime()) / 86_400_000);
  return days <= 0 ? "today" : days === 1 ? "yesterday" : days < 60 ? `${days} days ago` : `${Math.floor(days / 30)} months ago`;
};

export default async function Overview() {
  await connection();
  const db = requireDb();
  const last = async (t: typeof s.experts | typeof s.teamMembers | typeof s.partners | typeof s.reviews | typeof s.programs | typeof s.stories | typeof s.galleryImages | typeof s.faqs | typeof s.settings | typeof s.legalPages) => {
    const [r] = await db.select({ d: sql<string>`max(updated_at)`, n: sql<number>`count(*)` }).from(t);
    return { at: r.d, n: Number(r.n) };
  };
  const [experts, team, partners, reviews, programs, stories, gallery, faqs, settings, legal] = await Promise.all([
    last(s.experts), last(s.teamMembers), last(s.partners), last(s.reviews), last(s.programs), last(s.stories), last(s.galleryImages), last(s.faqs), last(s.settings), last(s.legalPages),
  ]);
  const [[qr], [hidden], [newApps], [unread]] = await Promise.all([
    db.select({ n: sql<number>`count(*)` }).from(s.experts).where(sql`qr_issued_at is not null`),
    db.select({ n: sql<number>`count(*)` }).from(s.experts).where(eq(s.experts.listed, false)),
    db.select({ n: sql<number>`count(*)` }).from(s.applications).where(eq(s.applications.status, "new")),
    db.select({ n: sql<number>`count(*)` }).from(s.contactMessages).where(eq(s.contactMessages.read, false)),
  ]);
  const gp = await db.select({ page: s.galleryImages.page, n: sql<number>`count(*)` }).from(s.galleryImages).groupBy(s.galleryImages.page);

  const items: { href: string; title: string; why: string; at: string | null; n?: number }[] = [
    { href: "/admin/experts/", title: "Experts & mentors", why: "Add every new mentor here, then create their QR code.", at: experts.at, n: experts.n },
    { href: "/admin/settings/", title: "Numbers, contacts, social links", why: "The impact numbers (participants, projects…) on Home, About and By Youth change often.", at: settings.at },
    { href: "/admin/programs/", title: "Programs", why: "Mark programs open or closed as applications start and end.", at: programs.at, n: programs.n },
    { href: "/admin/reviews/", title: "Reviews", why: "Replace sample quotes with real participant feedback.", at: reviews.at, n: reviews.n },
    { href: "/admin/gallery/", title: "Gallery photos", why: "Add photos from new events. " + gp.map((g) => `${g.page}: ${g.n}`).join(" · "), at: gallery.at, n: gallery.n },
    { href: "/admin/stories/", title: "Stories", why: "Publish news and success stories.", at: stories.at, n: stories.n },
    { href: "/admin/team/", title: "Team", why: "When someone joins or leaves the team.", at: team.at, n: team.n },
    { href: "/admin/partners/", title: "Partners", why: "New partner logos and descriptions.", at: partners.at, n: partners.n },
    { href: "/admin/faqs/", title: "FAQ", why: "Answers to questions people keep asking.", at: faqs.at, n: faqs.n },
    { href: "/admin/legal/", title: "Legal pages", why: "Privacy, terms and cookie texts.", at: legal.at, n: legal.n },
  ];

  return (
    <>
      <PageHead title="Overview" sub="Everything you change here appears on the website right away." actions={<Link href="/admin/experts/new/" className={btn}>+ Add expert</Link>} />
      <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { l: "Experts", v: experts.n, s: `${hidden.n} hidden`, h: "/admin/experts/" },
          { l: "QR codes created", v: qr.n, s: "printed on certificates", h: "/admin/experts/" },
          { l: "New applications", v: newApps.n, s: "waiting for review", h: "/admin/applications/" },
          { l: "Unread messages", v: unread.n, s: "from the contact form", h: "/admin/messages/" },
        ].map((c) => (
          <Link key={c.l} href={c.h} className={`${card} !p-4 transition hover:border-brand`}>
            <p className="text-3xl font-extrabold">{Number(c.v)}</p><p className="mt-1 text-sm font-bold">{c.l}</p><p className="text-xs text-slate-500">{c.s}</p>
          </Link>
        ))}
      </div>
      <h2 className="mb-3 text-lg font-extrabold">Sections you can keep up to date</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((i) => (
          <Link key={i.href} href={i.href} className={`${card} !p-4 transition hover:border-brand`}>
            <div className="flex items-start justify-between gap-3"><p className="font-extrabold">{i.title}</p>{i.n !== undefined && <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600">{i.n}</span>}</div>
            <p className="mt-1 text-sm text-slate-600">{i.why}</p>
            <p className="mt-2 text-xs font-semibold text-slate-400">Last changed {ago(i.at)}</p>
          </Link>
        ))}
      </div>
      <p className="mt-8"><a href="/" target="_blank" rel="noreferrer" className={btnGhost}>Open the website ↗</a></p>
    </>
  );
}
