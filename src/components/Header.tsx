import Link from "next/link";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { getSettings } from "@/lib/content";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { LangSwitch } from "./LangSwitch";
import { NavLinks } from "./NavLinks";

export async function Header() {
  const lang = await getLang();
  const settings = await getSettings();
  const links = [
    { href: href("/about", lang), label: t(ui.nav.about, lang) },
    { href: href("/for-youth", lang), label: t(ui.nav.forYouth, lang) },
    { href: href("/by-youth", lang), label: t(ui.nav.byYouth, lang) },
    { href: href("/with-youth", lang), label: t(ui.nav.withYouth, lang) },
    { href: href("/partners", lang), label: t(ui.nav.partners, lang) },
    { href: href("/events", lang), label: t(ui.nav.events, lang) },
  ];
  return (
    // Floating glass pill; the page shows through the gutters around it.
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4">
      <div className="relative isolate mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 pl-4 pr-2 sm:pl-6">
        {/* blur lives on its own layer: backdrop-filter on the parent would trap the fixed mobile menu */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 rounded-full bg-white/85 shadow-[0_10px_30px_-14px_rgb(15_23_42/.35)] ring-1 ring-ink/5 backdrop-blur-xl" />
        <Link href={href("/", lang)} aria-label="Be Brave — home" className="shrink-0">
          <Logo className="h-9!" />
        </Link>
        <nav aria-label="Main" className="hidden xl:block">
          <NavLinks links={links} />
        </nav>
        <div className="flex items-center gap-1.5">
          <LangSwitch lang={lang} />
          <a href={settings.dashboardUrl} className="hidden h-10 items-center gap-2 rounded-full px-3.5 text-[13px] font-semibold text-ink transition-colors hover:bg-slate-100 sm:inline-flex">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
            {t(ui.nav.login, lang)}
          </a>
          <Link href={href("/join-us", lang)} className="group hidden h-11 items-center gap-2 rounded-full bg-brand pl-4 pr-1.5 text-[13px] font-bold text-ink transition-colors hover:bg-brand-dark sm:inline-flex">
            {t(ui.nav.apply, lang)}
            <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full bg-ink text-brand transition-transform duration-300 group-hover:rotate-45">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </span>
          </Link>
          <MobileMenu
            links={links}
            login={{ href: settings.dashboardUrl, label: t(ui.nav.login, lang) }}
            apply={{ href: href("/join-us", lang), label: t(ui.nav.apply, lang) }}
            labels={{ open: t(ui.nav.menu, lang), close: t(ui.nav.close, lang) }}
          />
        </div>
      </div>
    </header>
  );
}
