import Link from "next/link";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { getSettings } from "@/lib/content";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { LangSwitch } from "./LangSwitch";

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
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container-bb flex h-[72px] items-center justify-between gap-4">
        <Link href={href("/", lang)} aria-label="Be Brave — home" className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-6">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-[13px] font-bold uppercase tracking-wide text-ink hover:text-brand-dark">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <LangSwitch lang={lang} />
          <a href={settings.dashboardUrl} className="btn-light hidden px-4 py-2.5 sm:inline-flex">{t(ui.nav.login, lang)}</a>
          <Link href={href("/join-us", lang)} className="btn-dark hidden px-4 py-2.5 sm:inline-flex">{t(ui.nav.apply, lang)}</Link>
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
