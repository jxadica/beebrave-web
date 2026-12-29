"use client";
import { useEffect, useRef, useState } from "react";
import { slugify } from "./slug";

/** Page address that follows the name while you type, until you edit it by hand. Shows the final link. */
export function SlugInput({ name, from, defaultValue, locked }: { name: string; from: string; defaultValue: string; locked?: boolean }) {
  const [v, setV] = useState(defaultValue);
  const touched = useRef(Boolean(defaultValue));
  useEffect(() => {
    if (locked || defaultValue) return;
    const src = document.querySelector<HTMLInputElement>(`[name="${from}"]`);
    if (!src) return;
    const on = () => { if (!touched.current) setV(slugify(src.value)); };
    src.addEventListener("input", on);
    return () => src.removeEventListener("input", on);
  }, [from, locked, defaultValue]);
  return (
    <div>
      <input
        id={`f-${name}`} name={name} value={v} readOnly={locked} onChange={(e) => { touched.current = true; setV(slugify(e.target.value)); }}
        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-ink shadow-sm outline-none focus:border-brand focus:ring-4 focus:ring-brand/20 read-only:bg-slate-100 read-only:text-slate-500"
        placeholder="made-from-the-name"
      />
      <p className="mt-1 text-xs text-slate-500">Link: <span className="font-mono">…/{v || "…"}/</span></p>
    </div>
  );
}
