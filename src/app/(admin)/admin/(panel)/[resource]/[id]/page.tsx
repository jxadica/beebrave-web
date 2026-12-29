import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { requireDb } from "@/lib/db";
import { byKey } from "@/lib/admin/resources";
import { expertUrl } from "@/lib/admin/qr";
import { ConfirmButton } from "@/lib/admin/ConfirmButton";
import { PageHead, Flash, FieldInput, btn, btnDanger, btnGhost, card } from "@/lib/admin/ui";
import { deleteRecord, issueQr, saveRecord } from "../../../actions";

export const instant = false;

export default async function EditRecord({ params, searchParams }: {
  params: Promise<{ resource: string; id: string }>;
  searchParams: Promise<{ saved?: string; error?: string; qr?: string }>;
}) {
  const { resource, id } = await params;
  const { saved, error, qr } = await searchParams;
  const res = byKey(resource);
  if (!res) notFound();
  const isNew = id === "new";
  if (isNew && res.noCreate) notFound();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const table = res.table as any;
  let row: Record<string, unknown> | null = null;
  if (!isNew) {
    const [r] = await requireDb().select().from(table).where(eq(table[res.idKey], res.idKey === "id" ? Number(id) : id));
    if (!r) notFound();
    row = r;
  }
  const values = row ?? res.defaults ?? {};
  const locked = res.key === "experts" && Boolean(row?.qrIssuedAt);
  const title = isNew ? `New ${res.single}` : String(row?.[res.listTitle] ?? res.single);
  const view = row && res.viewPath ? res.viewPath(row) : null;

  // pair AZ / EN fields that follow each other
  const groups: (typeof res.fields)[] = [];
  for (let i = 0; i < res.fields.length; i++) {
    const f = res.fields[i], n = res.fields[i + 1];
    if (f.lang === "az" && n?.lang === "en" && n.key !== f.key) { groups.push([f, n]); i++; } else groups.push([f]);
  }
  const bools = groups.filter((g) => g[0].type === "bool");
  const rest = groups.filter((g) => g[0].type !== "bool");

  return (
    <>
      <p className="mb-3 text-sm"><Link href={`/admin/${res.key}/`} className="font-bold text-slate-500 hover:text-ink">← {res.title}</Link></p>
      <PageHead
        title={title}
        sub={isNew ? res.hint : undefined}
        actions={view ? <a href={view} target="_blank" rel="noreferrer" className={btnGhost}>View on website ↗</a> : undefined}
      />
      <Flash saved={saved} error={error} />

      <form action={saveRecord} className="space-y-5">
        <input type="hidden" name="_res" value={res.key} />
        <input type="hidden" name="_id" value={isNew ? "" : id} />
        <div className={`${card} space-y-5`}>
          {rest.map((g) => (
            <div key={g[0].key} className={g.length === 2 ? "grid gap-5 lg:grid-cols-2" : ""}>
              {g.map((f) => <FieldInput key={f.key} f={f} value={(values as Record<string, unknown>)[f.key]} locked={f.type === "slug" && locked} />)}
            </div>
          ))}
        </div>
        {bools.length > 0 && (
          <div className="grid gap-3 sm:grid-cols-2">
            {bools.map((g) => <FieldInput key={g[0].key} f={g[0]} value={(values as Record<string, unknown>)[g[0].key]} />)}
          </div>
        )}
        <div className="sticky bottom-0 -mx-4 flex flex-wrap items-center gap-3 border-t border-slate-200 bg-slate-100/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0">
          <button type="submit" className={btn}>{isNew ? `Create ${res.single}` : "Save changes"}</button>
          <Link href={`/admin/${res.key}/`} className={btnGhost}>Cancel</Link>
        </div>
      </form>

      {res.key === "experts" && row && (
        <section id="qr" className={`${card} mt-8 scroll-mt-6`} aria-labelledby="qr-h">
          <h2 id="qr-h" className="text-lg font-extrabold">QR code for the certificate</h2>
          <p className="mt-1 text-sm text-slate-600">The QR code opens this page: <span className="break-all font-mono text-xs">{expertUrl(String(row.slug))}</span></p>
          {!row.qrIssuedAt ? (
            <form action={issueQr} className="mt-4">
              <input type="hidden" name="_id" value={id} />
              <p className="mb-3 rounded-xl bg-brand-soft px-4 py-3 text-sm text-ink">Check the name, photo and page address first. Once you create the QR code, <b>the page address is locked</b> so printed certificates never break.</p>
              <button className={btn}>Create QR code</button>
            </form>
          ) : (
            <div className="mt-4 flex flex-wrap items-start gap-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/admin/qr/${id}/?fmt=svg&v=${row.slug}`} alt={`QR code for ${row.name}`} width={200} height={200} className="size-48 rounded-xl border border-slate-200 bg-white p-2" />
              <div className="space-y-3">
                {qr && <p role="status" className="rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800">QR code created. Download it below and add it to the certificate.</p>}
                <div className="flex flex-wrap gap-2">
                  <a href={`/admin/qr/${id}/?fmt=png&dl=1`} className={btn}>Download PNG</a>
                  <a href={`/admin/qr/${id}/?fmt=svg&dl=1`} className={btnGhost}>Download SVG</a>
                </div>
                <p className="max-w-sm text-xs text-slate-500">PNG is 1200×1200 px for Word/Canva. SVG is for print (stays sharp at any size). The page address is locked and cannot be changed.</p>
              </div>
            </div>
          )}
        </section>
      )}

      {!isNew && !res.noDelete && (
        <form action={deleteRecord} className="mt-10 border-t border-slate-200 pt-6">
          <input type="hidden" name="_res" value={res.key} />
          <input type="hidden" name="_id" value={id} />
          <ConfirmButton className={btnDanger} message={`Delete this ${res.single}? This cannot be undone.`}>Delete this {res.single}</ConfirmButton>
          {locked && <p className="mt-2 text-xs text-slate-500">{"A page with a QR code can't be deleted. Switch off \"Show in the experts list\" to hide it."}</p>}
        </form>
      )}
    </>
  );
}
