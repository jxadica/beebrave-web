"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";

/** File picker with a live preview, the current picture and a "remove" box. Large originals are compressed on the server. */
export function ImageInput({ name, current, required }: { name: string; current: string | null; required?: boolean }) {
  const [preview, setPreview] = useState<string | null>(null);
  const [clear, setClear] = useState(false);
  const [err, setErr] = useState("");
  const shown = clear ? null : preview ?? current;
  return (
    <div className="flex flex-wrap items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
      <div className="flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-400">
        {shown ? <img src={shown} alt="" className="size-full object-cover" /> : "No photo"}
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        <input type="hidden" name={`${name}__current`} value={current ?? ""} />
        <input
          type="file" name={`${name}__file`} accept="image/jpeg,image/png,image/webp,image/avif,image/heic" required={required && !current}
          aria-label="Choose a photo"
          onChange={(e) => {
            const f = e.target.files?.[0];
            setErr("");
            if (!f) return setPreview(null);
            if (f.size > 12 * 1024 * 1024) { setErr("This photo is larger than 12 MB. Please choose a smaller one."); e.target.value = ""; return setPreview(null); }
            setClear(false);
            setPreview(URL.createObjectURL(f));
          }}
          className="block w-full text-sm text-slate-600 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-ink file:px-4 file:py-2 file:text-sm file:font-bold file:text-white hover:file:bg-ink-2"
        />
        {err && <p role="alert" className="text-xs font-semibold text-red-700">{err}</p>}
        {current && !preview && (
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-600">
            <input type="checkbox" name={`${name}__clear`} checked={clear} onChange={(e) => setClear(e.target.checked)} className="size-4 accent-[#f9a01b]" /> Remove the current photo
          </label>
        )}
      </div>
    </div>
  );
}
