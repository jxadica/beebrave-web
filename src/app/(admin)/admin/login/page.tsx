import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin/auth";
import { loginAction } from "../actions";
import { btn, input } from "@/lib/admin/ui";
import { Bee } from "@/components/ui-bits";

export const instant = false;

export default async function Login({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  if (await getAdmin()) redirect("/admin/");
  const { e } = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-soft via-white to-slate-100 p-4">
      <form action={loginAction} className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-soft"><Bee className="size-7 text-brand-dark" /></span>
          <div><p className="text-lg font-extrabold leading-tight">BeBrave admin</p><p className="text-xs text-slate-500">Sign in to manage the website</p></div>
        </div>
        {e && (
          <p role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
            {e === "locked" ? "Too many attempts. Wait 15 minutes and try again." : "Wrong email or password."}
          </p>
        )}
        <label htmlFor="email" className="mb-1.5 block text-sm font-bold">Email</label>
        <input id="email" name="email" type="email" required autoComplete="username" className={input} />
        <label htmlFor="password" className="mb-1.5 mt-4 block text-sm font-bold">Password</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className={input} />
        <button type="submit" className={`${btn} mt-6 w-full`}>Sign in</button>
      </form>
    </main>
  );
}
