import { desc } from "drizzle-orm";
import { requireDb, schema as s } from "@/lib/db";
import { requireAdmin } from "@/lib/admin/auth";
import { ConfirmButton } from "@/lib/admin/ConfirmButton";
import { PageHead, card, btnDanger, btnGhost, input } from "@/lib/admin/ui";
import { deleteApplication, setApplicationStatus } from "../../actions";

export const instant = false;

const STATUS = { new: "New", reviewed: "Reviewed", accepted: "Accepted", rejected: "Rejected" } as const;
const tone = { new: "bg-brand text-ink", reviewed: "bg-sky-100 text-sky-800", accepted: "bg-emerald-100 text-emerald-800", rejected: "bg-slate-200 text-slate-600" } as const;

export default async function Applications() {
  const me = await requireAdmin();
  const rows = await requireDb().select().from(s.applications).orderBy(desc(s.applications.createdAt));
  return (
    <>
      <PageHead title="Applications" sub="People who applied through the Join Us form (also emailed to the team). CVs are private and only open here." />
      {rows.length === 0 && <p className={`${card} text-center text-sm text-slate-500`}>No applications yet.</p>}
      <div className="space-y-4">
        {rows.map((a) => (
          <article key={a.id} className={card}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-lg font-extrabold">{a.name}</h2>
                <p className="text-sm text-slate-600"><a className="font-semibold hover:underline" href={`mailto:${a.email}`}>{a.email}</a> · <a className="hover:underline" href={`tel:${a.phone}`}>{a.phone}</a></p>
                <p className="mt-1 text-xs text-slate-500">{new Date(a.createdAt).toLocaleString("en-GB")} · {a.category} · {a.program}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${tone[a.status]}`}>{STATUS[a.status]}</span>
            </div>
            <p className="mt-3 whitespace-pre-line rounded-xl bg-slate-50 p-3 text-sm leading-relaxed">{a.motivation}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {a.cvPath && <a href={`/admin/cv/${a.id}/`} target="_blank" rel="noreferrer" className={btnGhost}>Open CV (PDF)</a>}
              <form action={setApplicationStatus} className="flex items-center gap-2">
                <input type="hidden" name="_id" value={a.id} />
                <select name="status" defaultValue={a.status} aria-label="Status" className={`${input} !w-auto !py-2`}>
                  {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
                <button className={btnGhost}>Update</button>
              </form>
              {me.role === "admin" && (
                <form action={deleteApplication}><input type="hidden" name="_id" value={a.id} /><ConfirmButton className={btnDanger} message="Delete this application permanently?">Delete</ConfirmButton></form>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
