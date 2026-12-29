import type { ReactNode } from "react";
import type { Field } from "./resources";
import { ImageInput } from "./ImageInput";
import { SlugInput } from "./SlugInput";

export const input = "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-ink shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-brand/20 disabled:bg-slate-100 disabled:text-slate-500";
export const btn = "inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-ink shadow-sm transition hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";
export const btnGhost = "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-ink transition hover:bg-slate-50";
export const btnDanger = "inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-700 transition hover:bg-red-100";
export const card = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6";

export function Flash({ saved, deleted, error }: { saved?: string; deleted?: string; error?: string }) {
  if (error) return <p role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">{error}</p>;
  if (saved) return <p role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">Saved. The change is live on the website.</p>;
  if (deleted) return <p role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">Deleted.</p>;
  return null;
}

export function PageHead({ title, sub, actions }: { title: string; sub?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{title}</h1>
        {sub && <p className="mt-1 max-w-2xl text-sm text-slate-600">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Label({ children, lang, help, htmlFor }: { children: ReactNode; lang?: "az" | "en"; help?: string; htmlFor?: string }) {
  return (
    <div className="mb-1.5">
      <label htmlFor={htmlFor} className="flex items-center gap-2 text-sm font-bold text-ink">
        {children}
        {lang && <span className={`rounded px-1.5 py-0.5 text-[10px] font-extrabold tracking-wider ${lang === "az" ? "bg-brand-soft text-brand-dark" : "bg-sky-100 text-sky-800"}`}>{lang.toUpperCase()}</span>}
      </label>
      {help && <p className="mt-0.5 text-xs text-slate-500">{help}</p>}
    </div>
  );
}

/** One form control for a resource field. `value` is the stored value. */
export function FieldInput({ f, value, locked }: { f: Field; value: unknown; locked?: boolean }) {
  const id = `f-${f.key}`;
  const v = value === null || value === undefined ? "" : value;
  if (f.type === "bool") {
    return (
      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
        <input type="checkbox" name={f.key} defaultChecked={Boolean(value)} className="mt-0.5 size-5 accent-[#f9a01b]" />
        <span><span className="block text-sm font-bold text-ink">{f.label}</span>{f.help && <span className="block text-xs text-slate-500">{f.help}</span>}</span>
      </label>
    );
  }
  return (
    <div>
      <Label htmlFor={id} lang={f.lang} help={f.type === "slug" && locked ? "Locked: a QR code was already created for this address." : f.help}>
        {f.label}{f.required && <span className="text-red-600" aria-hidden="true"> *</span>}
      </Label>
      {f.type === "textarea" ? (
        <textarea id={id} name={f.key} rows={f.rows ?? 4} required={f.required} defaultValue={String(v)} className={`${input} leading-relaxed`} />
      ) : f.type === "select" ? (
        <select id={id} name={f.key} required={f.required} defaultValue={String(v)} className={input}>
          {!f.required || !v ? <option value="">Choose…</option> : null}
          {f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      ) : f.type === "pages" ? (
        <div className="flex flex-wrap gap-2">
          {f.options?.map((o) => (
            <label key={o.value} className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold">
              <input type="checkbox" name={f.key} value={o.value} defaultChecked={Array.isArray(value) && (value as string[]).includes(o.value)} className="size-4 accent-[#f9a01b]" />{o.label}
            </label>
          ))}
        </div>
      ) : f.type === "image" ? (
        <ImageInput name={f.key} current={typeof value === "string" ? value : null} required={f.required} />
      ) : f.type === "slug" ? (
        <SlugInput name={f.key} from={f.from ?? "name"} defaultValue={String(v)} locked={locked} />
      ) : f.type === "number" ? (
        <input id={id} name={f.key} type="number" defaultValue={String(v)} className={input} />
      ) : f.type === "datetime" ? (
        <input id={id} name={f.key} type="datetime-local" defaultValue={v ? new Date(v as string).toISOString().slice(0, 16) : ""} className={input} />
      ) : (
        <input id={id} name={f.key} type={f.type === "url" ? "url" : "text"} required={f.required} defaultValue={String(v)} placeholder={f.ph} className={input} />
      )}
    </div>
  );
}
