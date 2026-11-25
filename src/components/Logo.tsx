import { media } from "@/lib/media";

/** The real Be Brave logo files from the old media library (dark and light versions). */
export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  const src = media(light ? "/wp-content/uploads/2026/03/bebrave-light-logo.svg" : "/wp-content/uploads/2026/03/bebrave-logo.svg")!;
  // eslint-disable-next-line @next/next/no-img-element -- SVG, no optimization needed
  return <img src={src} alt="Be Brave" width={120} height={48} className={`h-11 w-auto ${className}`} fetchPriority="high" />;
}
