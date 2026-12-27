import { NextResponse, type NextRequest } from "next/server";

/**
 * Language routing:
 *   /about/      → AZ (internally rewritten to /az/about/)
 *   /en/about/   → EN
 *   /az/about/   → 301 to /about/ (one canonical URL per page)
 * AZ stays at the root because printed certificate QR codes point to /experts/<slug>/.
 */
// Every real top-level path. Anything else is answered with a real HTTP 404 (not a "soft 404" page served as 200).
const KNOWN = new Set([
  "about", "for-youth", "by-youth", "with-youth", "partners", "join-us", "experts", "stories",
  "mexfilik-siyaseti", "istifade-sertleri", "kuki-siyaseti",
]);

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // /<lang?>/<first>/... → is <first> a page we have?
  const parts = pathname.split("/").filter(Boolean);
  const first = parts[0] === "en" || parts[0] === "az" ? parts[1] : parts[0];
  if (first && !KNOWN.has(first)) {
    const url = req.nextUrl.clone();
    url.pathname = `${parts[0] === "en" ? "/en" : "/az"}/404`;
    return NextResponse.rewrite(url, { status: 404 });
  }

  if (pathname === "/az" || pathname.startsWith("/az/")) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.replace(/^\/az/, "") || "/";
    return NextResponse.redirect(url, 301);
  }
  if (pathname === "/en" || pathname.startsWith("/en/")) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = `/az${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API, admin, old WP media and any file with an extension.
  matcher: ["/((?!_next/|api/|admin|wp-content/|uploads/|sitemap.xml|robots.txt|.*\\.[a-zA-Z0-9]+$).*)"],
};
