import Link from "next/link";
import { getLang } from "@/lib/lang";
import { href, t, ui } from "@/lib/i18n";
import { getSettings } from "@/lib/content";
import { Logo } from "./Logo";
import { SocialIcon } from "./SocialIcon";

export async function Footer() {
  const lang = await getLang();
  const s = await getSettings();
  const nav = [
    ["/about", ui.nav.about], ["/for-youth", ui.nav.forYouth], ["/by-youth", ui.nav.byYouth],
    ["/with-youth", ui.nav.withYouth], ["/partners", ui.nav.partners], ["/events", ui.nav.events],
  ] as const;
  const legal = [
    ["/mexfilik-siyaseti", ui.footer.privacy], ["/istifade-sertleri", ui.footer.terms], ["/kuki-siyaseti", ui.footer.cookies],
  ] as const;
  const year = 2026;
  return (
    <footer className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="overflow-hidden rounded-[28px] bg-ink-2 text-slate-300">
        <div className="container-bb grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-relaxed">{t(ui.footer.tagline, lang)}</p>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand">{t(ui.footer.navigation, lang)}</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {nav.map(([p, label]) => (
                <li key={p}><Link className="hover:text-white" href={href(p, lang)}>{t(label, lang)}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand">{t(ui.footer.legal, lang)}</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {legal.map(([p, label]) => (
                <li key={p}><Link className="hover:text-white" href={href(p, lang)}>{t(label, lang)}</Link></li>
              ))}
            </ul>
            <ul className="mt-6 space-y-2 text-sm">
              <li><a className="hover:text-white" href={`mailto:${s.email}`}>{s.email}</a></li>
              <li><a className="hover:text-white" href={`tel:${s.phoneHref}`}>{s.phone}</a></li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand">{t(ui.footer.portal, lang)}</h2>
            <p className="mt-3 text-sm">{t(ui.footer.portalText, lang)}</p>
            <a href={s.dashboardUrl} className="btn-brand mt-5 w-full">{t(ui.nav.login, lang)}</a>
            <Link href={href("/join-us", lang)} className="mt-3 block text-center text-sm font-bold text-brand hover:underline">
              {t(ui.nav.apply, lang)}
            </Link>
          </div>
        </div>
        <div className="border-t border-white/10 bg-black/10">
          <div className="container-bb flex flex-col items-center justify-between gap-4 py-6 text-xs sm:flex-row">
            <p>© {year} {t(ui.footer.copyright, lang)}</p>
            <ul className="flex gap-2">
              {(["linkedin", "instagram", "whatsapp", "facebook"] as const).map((k) =>
                s.socials[k] ? (
                  <li key={k}>
                    <a href={s.socials[k]} target="_blank" rel="noopener noreferrer" aria-label={k}
                      className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-brand hover:text-ink">
                      <SocialIcon name={k} />
                    </a>
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
