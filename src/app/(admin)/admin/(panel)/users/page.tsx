import { asc } from "drizzle-orm";
import { requireDb, schema as s } from "@/lib/db";
import { requireAdmin } from "@/lib/admin/auth";
import { PageHead, Flash, card, btn, btnGhost, input, Label } from "@/lib/admin/ui";
import { changePassword, createUser, toggleUser } from "../../actions";

export const instant = false;

export default async function Users({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const me = await requireAdmin("admin");
  const { saved, error } = await searchParams;
  const rows = await requireDb().select().from(s.users).orderBy(asc(s.users.id));
  return (
    <>
      <PageHead title="Admin users" sub="Admins can do everything. Editors can change content and read applications but can't delete messages/applications or manage users." />
      <Flash saved={saved} error={error} />
      <div className={`${card} mb-8 !p-0`}>
        <ul className="divide-y divide-slate-100">
          {rows.map((u) => (
            <li key={u.id} className="flex flex-wrap items-center gap-3 px-5 py-4">
              <div className="min-w-0 flex-1">
                <p className="font-bold">{u.name} {u.id === me.id && <span className="text-xs font-semibold text-slate-400">(you)</span>}</p>
                <p className="text-xs text-slate-500">{u.email} · {u.role}{!u.active && " · deactivated"}</p>
              </div>
              <form action={changePassword} className="flex items-center gap-2">
                <input type="hidden" name="_id" value={u.id} />
                <input name="password" type="password" minLength={10} required autoComplete="new-password" placeholder="New password" aria-label={`New password for ${u.name}`} className={`${input} !w-44 !py-2`} />
                <button className={btnGhost}>Set</button>
              </form>
              {u.id !== me.id && <form action={toggleUser}><input type="hidden" name="_id" value={u.id} /><button className={btnGhost}>{u.active ? "Deactivate" : "Activate"}</button></form>}
            </li>
          ))}
        </ul>
      </div>
      <form action={createUser} className={`${card} grid gap-4 sm:grid-cols-2`}>
        <h2 className="text-lg font-extrabold sm:col-span-2">Add a user</h2>
        <div><Label htmlFor="n">Name</Label><input id="n" name="name" required className={input} /></div>
        <div><Label htmlFor="e">Email</Label><input id="e" name="email" type="email" required className={input} /></div>
        <div><Label htmlFor="p" help="At least 10 characters.">Password</Label><input id="p" name="password" type="password" minLength={10} required autoComplete="new-password" className={input} /></div>
        <div><Label htmlFor="r">Role</Label><select id="r" name="role" className={input}><option value="editor">Editor</option><option value="admin">Admin</option></select></div>
        <div className="sm:col-span-2"><button className={btn}>Create user</button></div>
      </form>
    </>
  );
}
