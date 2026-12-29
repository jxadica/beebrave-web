import "@fontsource-variable/montserrat";
import "../../globals.css";
import { Suspense, type ReactNode } from "react";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = { title: "BeBrave admin", robots: { index: false, follow: false } };
/** The admin is private and always dynamic: no instant-navigation validation. */
export const instant = false;
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function AdminRoot({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-100 text-ink">
        <Suspense fallback={<p className="p-8 text-sm text-slate-500">Loading…</p>}>{children}</Suspense>
      </body>
    </html>
  );
}
