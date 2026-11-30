"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type LinkItem = { href: string; label: string };

const trim = (p: string) => p.replace(/\/+$/, "") || "/";

/** True when the current URL is this link's page or one of its sub-pages. */
export function useIsActive() {
  const path = trim(usePathname() || "/");
  return (to: string) => {
    const h = trim(to);
    return path === h || path.startsWith(h + "/");
  };
}

/** Desktop navigation: pill links with an active state (aria-current). */
export function NavLinks({ links }: { links: LinkItem[] }) {
  const isActive = useIsActive();
  return (
    <ul className="flex items-center gap-1">
      {links.map((l) => {
        const on = isActive(l.href);
        return (
          <li key={l.href}>
            <Link
              href={l.href}
              aria-current={on ? "page" : undefined}
              className={`relative block rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                on ? "bg-ink text-white" : "text-ink hover:bg-brand-soft"
              }`}
            >
              {l.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
