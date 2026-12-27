import type { ReactNode } from "react";

/** Pill label used above section titles. */
export function Kicker({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest ${dark ? "bg-white/10 text-brand ring-1 ring-white/15" : "bg-ink text-brand"}`}>
      <span aria-hidden="true" className="h-2 w-2 bg-brand petal-br" />
      {children}
    </span>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>;
}

/** Decorative floating petals — the logo's building blocks. */
export function Petals() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="anim-float absolute -left-12 -top-12 h-48 w-48 bg-brand/15 petal-br" style={{ ["--r" as string]: "8deg" }} />
      <div className="anim-float absolute -bottom-16 right-10 h-56 w-56 border-[3px] border-brand/25 petal-tl" />
    </div>
  );
}

/** Little bee: striped body, two wings, antennae. Inherits size from className; colours via CSS vars. */
export function Bee({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <ellipse className="bee-wing" cx="25" cy="20" rx="11" ry="7" transform="rotate(-28 25 20)" fill="currentColor" fillOpacity=".35" />
      <ellipse className="bee-wing" cx="40" cy="18" rx="11" ry="7" transform="rotate(24 40 18)" fill="currentColor" fillOpacity=".35" />
      <ellipse cx="32" cy="38" rx="17" ry="13" fill="#f9a01b" />
      <path d="M24 26.5c-1.5 3-1.5 20 0 23M32 25v26M40 26.5c1.5 3 1.5 20 0 23" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="49" cy="37" r="7.5" fill="#0f172a" />
      <circle cx="51" cy="35.5" r="1.8" fill="#fff" />
      <path d="M50 30c1-4 3-6 6-7M54 33c2-3 4-4 7-4" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
      <path d="M15 40l-6 3" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function IconUsers({ className = "h-6 w-6" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5" /><circle cx="17.5" cy="9" r="2.5" /><path d="M17 14.6c2.3.2 4 1.7 4.5 4.4" /></svg>;
}
export function IconRocket({ className = "h-6 w-6" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3c3.5 1.5 5.5 5 5 9l-2.5 2.5h-5L7 12c-.5-4 1.5-7.500 5-9Z" /><circle cx="12" cy="9.5" r="1.6" /><path d="M9.500 14.500 7 17l2 .5L9.500 20l2-2.500M14.500 14.500 17 17l-2 .5-.5 2.500-2-2.500" /></svg>;
}
export function IconCompass({ className = "h-6 w-6" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m15.500 8.500-2 5-5 2 2-5 5-2Z" /></svg>;
}
export function IconClock({ className = "h-5 w-5" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
}
export function IconSpark({ className = "h-5 w-5" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800L12 3ZM19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z" /></svg>;
}
