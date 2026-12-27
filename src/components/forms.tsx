"use client";

import { useActionState, useId, useState } from "react";
import { submitApplication, submitContact, type FormState } from "@/app/actions";

type Opt = { value: string; label: string };

const inputBase = "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-ink placeholder:text-slate-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";
const inputSm = inputBase.replace("px-4 py-3 text-base","px-3 py-2 text-sm");
const input = inputBase;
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

/** Country calling codes for the phone field: Azerbaijan first, then neighbours and common study/diaspora countries. */
const COUNTRY_CODES = [
  ["AZ", "+994"], ["TR", "+90"], ["GE", "+995"], ["RU", "+7"], ["KZ", "+7"], ["UZ", "+998"], ["UA", "+380"],
  ["DE", "+49"], ["GB", "+44"], ["FR", "+33"], ["IT", "+39"], ["PL", "+48"], ["NL", "+31"], ["HU", "+36"],
  ["AE", "+971"], ["US", "+1"], ["CA", "+1"],
] as const;

const MOTIVATION_MAX = 300;

export type ApplicationLabels = Record<
  "name" | "namePh" | "email" | "emailPh" | "phone" | "phonePh" | "countryCode" | "program" | "category" | "cv" | "cvHint"
  | "motivation" | "choose" | "submit" | "sending" | "success" | "error",
  string
>;

export function ApplicationForm({
  labels, programs, categories, compact = false,
}: {
  labels: ApplicationLabels;
  programs: Opt[];
  categories: Opt[];
  /** Tighter spacing for the homepage card. */
  compact?: boolean;
}) {
  const [state, action, pending] = useActionState(submitApplication, null);
  const v = state?.fields ?? {};
  const [code, setCode] = useState(v.phoneCode ?? "AZ");
  const [number, setNumber] = useState(v.phoneNumber ?? "");
  const [motivation, setMotivation] = useState(v.motivation ?? "");
  const id = useId();
  const input = compact ? inputSm : inputBase;
  if (state?.ok) return <Status state={state} success={labels.success} error={labels.error} />;
  const dial = COUNTRY_CODES.find((c) => c[0] === code)?.[1] ?? "+994";
  const f = (name: string) => `${id}-${name}`;
  return (
    <form action={action} className={`relative grid grid-cols-1 sm:grid-cols-2 ${compact ? "gap-3" : "gap-5"}`}>
      <Honeypot />
      <div className="sm:col-span-2">
        <label className={labelCls} htmlFor={f("name")}>{labels.name} *</label>
        <input id={f("name")} name="name" required autoComplete="name" placeholder={labels.namePh} defaultValue={v.name} className={input} />
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls} htmlFor={f("email")}>{labels.email} *</label>
        <input id={f("email")} name="email" type="email" required autoComplete="email" placeholder={labels.emailPh} defaultValue={v.email} className={input} />
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls} htmlFor={f("phone")}>{labels.phone} *</label>
        <div className="mt-1.5 flex rounded-lg border border-slate-300 bg-white focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/30">
          <select
            name="phoneCode" aria-label={labels.countryCode} value={code} onChange={(e) => setCode(e.target.value)}
            className={`w-[6.5rem] shrink-0 rounded-l-lg border-r border-slate-200 bg-slate-50 px-3 ${compact ? "py-2" : "py-3"} text-sm font-semibold text-ink focus:outline-none`}
          >
            {COUNTRY_CODES.map(([iso, d]) => <option key={iso} value={iso}>{`${iso} ${d}`}</option>)}
          </select>
          <input
            id={f("phone")} name="phoneNumber" type="tel" required autoComplete="tel-national" inputMode="tel"
            placeholder={labels.phonePh} value={number} onChange={(e) => setNumber(e.target.value)}
            className={`w-0 min-w-0 flex-1 rounded-r-lg bg-transparent px-3 ${compact ? "py-2 text-sm" : "py-3 text-base"} text-ink placeholder:text-slate-400 focus:outline-none`}
          />
        </div>
        {/* what the server stores: "+994 50 123 45 67" */}
        <input type="hidden" name="phone" value={number.trim() ? `${dial} ${number.trim()}` : ""} />
      </div>
      <div>
        <label className={labelCls} htmlFor={f("program")}>{labels.program} *</label>
        <select id={f("program")} name="program" required defaultValue={v.program ?? ""} className={input}>
          <option value="" disabled>{labels.choose}</option>
          {programs.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
      <div>
        <label className={labelCls} htmlFor={f("category")}>{labels.category} *</label>
        <select id={f("category")} name="category" required defaultValue={v.category ?? ""} className={input}>
          <option value="" disabled>{labels.choose}</option>
          {categories.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls} htmlFor={f("cv")}>{labels.cv} *</label>
        <input id={f("cv")} name="cv" type="file" required accept="application/pdf,.pdf" aria-describedby={f("cv-hint")}
          className={`${input} cursor-pointer py-1.5 file:mr-4 file:cursor-pointer file:rounded-md file:border-0 file:bg-ink file:px-3 file:py-1 file:text-xs file:font-semibold file:text-white`} />
        <p id={f("cv-hint")} className="mt-1.5 text-xs text-slate-600">{labels.cvHint}</p>
      </div>
      <div className="sm:col-span-2">
        <div className="flex items-end justify-between gap-3">
          <label className={labelCls} htmlFor={f("motivation")}>{labels.motivation} *</label>
          <span aria-live="polite" className={`text-xs font-semibold tabular-nums ${motivation.length >= MOTIVATION_MAX ? "text-red-700" : "text-slate-600"}`}>
            {motivation.length} / {MOTIVATION_MAX}
          </span>
        </div>
        <textarea id={f("motivation")} name="motivation" required minLength={20} maxLength={MOTIVATION_MAX} rows={compact ? 3 : 5}
          value={motivation} onChange={(e) => setMotivation(e.target.value)} className={input} />
      </div>
      <div className="space-y-4 sm:col-span-2">
        {state && !state.ok && <Status state={state} success={labels.success} error={labels.error} />}
        <button type="submit" disabled={pending} className={`btn-dark w-full ${compact ? "py-3" : "py-4"} disabled:opacity-60 ${compact ? "" : "sm:w-auto"}`}>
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
