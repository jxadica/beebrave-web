"use client";

import { useActionState } from "react";
import { submitApplication, submitContact, type FormState } from "@/app/actions";

type Opt = { value: string; label: string };

const input = "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-ink placeholder:text-slate-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";
const labelCls = "block text-sm font-semibold text-ink";

function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}

function Status({ state, success, error }: { state: FormState; success: string; error: string }) {
  if (!state) return null;
  return (
    <p role="status" className={`rounded-lg p-4 text-sm font-semibold ${state.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}>
      {state.ok ? success : error}
    </p>
  );
}

export function ApplicationForm({
  labels, programs, categories,
}: {
  labels: Record<"name" | "email" | "phone" | "program" | "category" | "cv" | "motivation" | "choose" | "submit" | "sending" | "success" | "error", string>;
  programs: Opt[];
  categories: Opt[];
}) {
  const [state, action, pending] = useActionState(submitApplication, null);
  if (state?.ok) return <Status state={state} success={labels.success} error={labels.error} />;
  const v = state?.fields ?? {};
  return (
    <form action={action} className="relative grid gap-5 sm:grid-cols-2" noValidate={false}>
      <Honeypot />
      <div className="sm:col-span-2">
        <label className={labelCls} htmlFor="ap-name">{labels.name} *</label>
        <input id="ap-name" name="name" required autoComplete="name" defaultValue={v.name} className={input} />
      </div>
      <div>
        <label className={labelCls} htmlFor="ap-email">{labels.email} *</label>
        <input id="ap-email" name="email" type="email" required autoComplete="email" defaultValue={v.email} className={input} />
      </div>
      <div>
        <label className={labelCls} htmlFor="ap-phone">{labels.phone} *</label>
        <input id="ap-phone" name="phone" type="tel" required autoComplete="tel" placeholder="+994 50 000 00 00" defaultValue={v.phone} className={input} />
      </div>
      <div>
        <label className={labelCls} htmlFor="ap-program">{labels.program} *</label>
        <select id="ap-program" name="program" required defaultValue={v.program ?? ""} className={input}>
          <option value="" disabled>{labels.choose}</option>
          {programs.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
      <div>
        <label className={labelCls} htmlFor="ap-category">{labels.category} *</label>
        <select id="ap-category" name="category" required defaultValue={v.category ?? ""} className={input}>
          <option value="" disabled>{labels.choose}</option>
          {categories.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls} htmlFor="ap-cv">{labels.cv} *</label>
        <input id="ap-cv" name="cv" type="file" required accept="application/pdf,.pdf"
          className={`${input} file:mr-4 file:rounded-md file:border-0 file:bg-brand-soft file:px-3 file:py-1.5 file:font-semibold`} />
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls} htmlFor="ap-motivation">{labels.motivation} *</label>
        <textarea id="ap-motivation" name="motivation" required minLength={20} maxLength={3000} rows={6} defaultValue={v.motivation} className={input} />
      </div>
      <div className="sm:col-span-2 space-y-4">
        {state && !state.ok && <Status state={state} success={labels.success} error={labels.error} />}
        <button type="submit" disabled={pending} className="btn-dark w-full py-4 sm:w-auto disabled:opacity-60">
          {pending ? labels.sending : labels.submit}
        </button>
      </div>
    </form>
  );
}

export function ContactForm({ labels }: { labels: Record<"name" | "email" | "message" | "submit" | "sending" | "success" | "error", string> }) {
  const [state, action, pending] = useActionState(submitContact, null);
  if (state?.ok) return <Status state={state} success={labels.success} error={labels.error} />;
  const v = state?.fields ?? {};
  return (
    <form action={action} className="relative grid gap-4">
      <Honeypot />
      <div>
        <label className={labelCls} htmlFor="ct-name">{labels.name} *</label>
        <input id="ct-name" name="name" required autoComplete="name" defaultValue={v.name} className={input} />
      </div>
      <div>
        <label className={labelCls} htmlFor="ct-email">{labels.email} *</label>
        <input id="ct-email" name="email" type="email" required autoComplete="email" defaultValue={v.email} className={input} />
      </div>
      <div>
        <label className={labelCls} htmlFor="ct-message">{labels.message} *</label>
        <textarea id="ct-message" name="message" required rows={4} defaultValue={v.message} className={input} />
      </div>
      {state && !state.ok && <Status state={state} success={labels.success} error={labels.error} />}
      <button type="submit" disabled={pending} className="btn-dark w-full py-4 disabled:opacity-60">{pending ? labels.sending : labels.submit}</button>
    </form>
  );
}
