"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useIsActive } from "./NavLinks";

type LinkItem = { href: string; label: string };

export function MobileMenu({
  links, login, apply, labels,
}: { links: LinkItem[]; login: LinkItem; apply: LinkItem; labels: { open: string; close: string } }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = useIsActive();

  // Close the menu after navigation (adjusting state during render, per React docs)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((v) => !v)}
        className={`grid h-11 w-11 place-items-center rounded-full transition-colors ${open ? "bg-brand text-ink" : "bg-ink text-white"}`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h10" />}
        </svg>
      </button>
      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-x-3 bottom-3 top-[84px] z-40 overflow-y-auto rounded-[28px] bg-ink p-5 text-white shadow-2xl bg-grain sm:inset-x-4 sm:p-8"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hive opacity-30 mask-radial" />
        <nav aria-label="Mobile" className="relative">
          <ul className="divide-y divide-white/10">
            {links.map((l, i) => {
              const on = isActive(l.href);
              return (
                <li key={l.href} className="anim-rise" style={{ ["--d" as string]: `${i * 0.04}s` }}>
                  <Link
                    href={l.href}
                    aria-current={on ? "page" : undefined}
                    className={`flex items-center gap-4 py-4 text-xl font-bold ${on ? "text-brand" : "text-white hover:text-brand"}`}
                  >
                    <span aria-hidden="true" className="w-7 text-xs font-extrabold text-white/40">{String(i + 1).padStart(2, "0")}</span>
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="relative mt-8 grid gap-3 sm:grid-cols-2">
          <Link href={apply.href} className="btn-glow w-full rounded-full py-4">{apply.label} <span aria-hidden="true">→</span></Link>
          <a href={login.href} className="btn-ghost w-full rounded-full py-4">{login.label}</a>
        </div>
      </div>
    </div>
  );
}
