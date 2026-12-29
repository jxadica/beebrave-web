import "@fontsource-variable/montserrat";
import "../../globals.css";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/sections";
import { getLang } from "@/lib/lang";
import { isLocale, locales } from "@/lib/i18n";
import { getSettings } from "@/lib/content";
import { SITE_URL, organizationJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#f9a01b",
  width: "device-width",
  initialScale: 1,
};

export default async function SiteLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang = await getLang();
  const settings = await getSettings();
  return (
    <html lang={lang}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:p-3">
          {lang === "az" ? "Məzmuna keç" : "Skip to content"}
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={organizationJsonLd(settings)} />
      </body>
    </html>
  );
}
