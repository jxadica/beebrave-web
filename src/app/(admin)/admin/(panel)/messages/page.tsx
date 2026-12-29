import { desc } from "drizzle-orm";
import { requireDb, schema as s } from "@/lib/db";
import { requireAdmin } from "@/lib/admin/auth";
import { ConfirmButton } from "@/lib/admin/ConfirmButton";
import { PageHead, card, btnDanger, btnGhost } from "@/lib/admin/ui";
import { deleteMessage, toggleMessageRead } from "../../actions";

export const instant = false;

export default async function Messages() {
  const me = await requireAdmin();
  const rows = await requireDb().select().from(s.contactMessages).orderBy(desc(s.contactMessages.createdAt));
  return (
    <>
      <PageHead title="Messages" sub="Messages sent through the contact form." />
      {rows.length === 0 && <p className={`${card} text-center text-sm text-slate-500`}>No messages yet.</p>}
      <div className="space-y-4">
        {rows.map((m) => (
          <article key={m.id} className={`${card} ${m.read ? "opacity-75" : "border-brand"}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><h2 className="font-extrabold">{m.name}</h2><a href={`mailto:${m.email}`} className="text-sm font-semibold text-slate-600 hover:underline">{m.email}</a></div>
              <p className="text-xs text-slate-500">{new Date(m.createdAt).toLocaleString("en-GB")}</p>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed">{m.message}</p>
            <div className="mt-4 flex gap-2">
              <form action={toggleMessageRead}><input type="hidden" name="_id" value={m.id} /><button className={btnGhost}>{m.read ? "Mark as unread" : "Mark as read"}</button></form>
              {me.role === "admin" && <form action={deleteMessage}><input type="hidden" name="_id" value={m.id} /><ConfirmButton className={btnDanger} message="Delete this message?">Delete</ConfirmButton></form>}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
