import { NextResponse, type NextRequest } from "next/server";

/**
 * Language routing:
 *   /about/      → AZ (internally rewritten to /az/about/)
 *   /en/about/   → EN
 *   /az/about/   → 301 to /about/ (one canonical URL per page)
 * AZ stays at the root because printed certificate QR codes point to /experts/<slug>/.
 */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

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
