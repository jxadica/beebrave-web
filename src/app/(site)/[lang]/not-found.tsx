import Link from "next/link";
import { ui } from "@/lib/i18n";
import { Spotlight } from "@/components/home/Spotlight";
import { Kicker, Arrow, Bee } from "@/components/ui-bits";

// not-found has no language param, so everything is shown in both languages
const LINKS = [
  ["/about", ui.nav.about], ["/for-youth", ui.nav.forYouth], ["/partners", ui.nav.partners], ["/join-us", ui.nav.apply],
] as const;

export default function NotFound() {
  return (
    <section className="px-3 py-3 sm:px-4 sm:py-4">
      <Spotlight className="relative overflow-hidden rounded-[28px] bg-ink text-white bg-grain">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="anim-drift absolute -left-[10%] -top-[30%] h-[90%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgb(249_160_27/.34),transparent)]" />
          <div className="anim-drift-slow absolute -bottom-[40%] -right-[5%] h-[90%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgb(234_88_12/.26),transparent)]" />
          <div className="absolute inset-0 bg-grid opacity-60 mask-radial" />
          <div className="absolute inset-0 bg-hive opacity-40 mask-radial" />
          <div className="spotlight absolute inset-0" />
        </div>
        <div className="container-bb relative flex min-h-[70vh] flex-col items-center justify-center py-16 text-center md:py-24">
          <div className="anim-rise"><Kicker dark>Error · Xəta</Kicker></div>

          <p aria-hidden="true" className="anim-rise mt-6 flex items-center justify-center gap-2 text-[7.5rem] font-extrabold leading-none tracking-tight text-white sm:gap-4 sm:text-[11rem]" style={{ ["--d" as string]: ".06s" }}>
            4
            <span className="relative grid aspect-square w-[0.8em] place-items-center bg-brand petal-tl shadow-[0_0_70px_rgb(249_160_27/.55)]">
              <Bee className="anim-float h-[58%] w-[58%]" />
            </span>
            4
          </p>

          <h1 className="anim-rise mt-8 text-2xl font-extrabold text-white sm:text-4xl" style={{ ["--d" as string]: ".14s" }}>Səhifə tapılmadı</h1>
          <p className="anim-rise mt-2 text-base text-slate-300 sm:text-lg" style={{ ["--d" as string]: ".18s" }}>Page not found</p>

          <div className="anim-rise mt-9 flex flex-wrap justify-center gap-3" style={{ ["--d" as string]: ".24s" }}>
            <Link href="/" className="btn-glow px-6 py-3">Ana səhifə · Home <Arrow /></Link>
          </div>

          <ul className="anim-rise mt-8 flex flex-wrap justify-center gap-2.5" style={{ ["--d" as string]: ".3s" }}>
            {LINKS.map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/15 transition hover:bg-brand hover:text-ink">
                  {label.az} · {label.en}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Spotlight>
    </section>
  );
}
