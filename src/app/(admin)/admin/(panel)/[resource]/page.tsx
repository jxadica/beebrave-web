import Link from "next/link";
import { notFound } from "next/navigation";
import { asc } from "drizzle-orm";
import { requireDb } from "@/lib/db";
import { byKey } from "@/lib/admin/resources";
import { media } from "@/lib/media";
import { PageHead, Flash, btn, input, card } from "@/lib/admin/ui";

export const instant = false;

export default async function ResourceList({ params, searchParams }: { params: Promise<{ resource: string }>; searchParams: Promise<{ q?: string; deleted?: string }> }) {
  const { resource } = await params;
  const { q = "", deleted } = await searchParams;
  const res = byKey(resource);
  if (!res) notFound();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const table = res.table as any;
  const order = res.key === "legal" ? [asc(table.slug)] : res.key === "gallery" ? [asc(table.page), asc(table.sortOrder)] : table.sortOrder ? [asc(table.sortOrder), asc(table.id)] : [asc(table.id)];
  let rows = (await requireDb().select().from(table).orderBy(...order)) as Record<string, unknown>[];
  const needle = q.trim().toLowerCase();
  if (needle) rows = rows.filter((r) => String(r[res.listTitle] ?? "").toLowerCase().includes(needle) || String(r.slug ?? "").includes(needle));
  const pubKey = res.publishedKey;

  return (
    <>
      <PageHead title={res.title} sub={res.hint} actions={!res.noCreate && <Link href={`/admin/${res.key}/new/`} className={btn}>+ Add {res.single}</Link>} />
      <Flash deleted={deleted} />
      {(rows.length > 8 || needle) && (
        <form className="mb-4"><input name="q" defaultValue={q} placeholder={`Search ${res.title.toLowerCase()}…`} aria-label="Search" className={`${input} max-w-sm`} /></form>
      )}
      <div className={`${card} !p-0 overflow-hidden`}>
        {rows.length === 0 ? <p className="p-8 text-center text-sm text-slate-500">Nothing here yet.</p> : (
          <ul className="divide-y divide-slate-100">
            {rows.map((r) => {
              const id = String(r[res.idKey]);
              const img = res.listImage ? media(r[res.listImage] as string | null) : null;
              const off = pubKey ? r[pubKey] === false : false;
              return (
                <li key={id}>
                  <Link href={`/admin/${res.key}/${id}/`} className="flex items-center gap-4 px-4 py-3 transition hover:bg-brand-soft/60 sm:px-5">
                    {res.listImage && (
                      <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-100 text-xs font-bold text-slate-400">
                        {img ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={img} alt="" loading="lazy" className="size-full object-cover" /> : String(r[res.listTitle] ?? "?").slice(0, 1)}
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-bold">{String(r[res.listTitle] ?? "—")}</span>
                      <span className="block truncate text-xs text-slate-500">{res.listSub?.map((k) => String(r[k] ?? "")).filter(Boolean).join(" · ")}</span>
                    </span>
                    {res.key === "experts" && Boolean(r.qrIssuedAt) && <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">QR ✓</span>}
                    {off && <span className="shrink-0 rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-bold text-slate-600">{res.key === "experts" ? "Hidden" : "Off"}</span>}
                    <span aria-hidden="true" className="text-slate-300">›</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}
