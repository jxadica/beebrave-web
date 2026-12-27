import Image, { type ImageProps } from "next/image";
import { media } from "@/lib/media";

type Props = Omit<ImageProps, "src"> & { src: string | null | undefined; fallbackLabel?: string };

/**
 * `sizes` hints written for the *box* under-fetch whenever object-cover crops a landscape photo
 * into a tall/small frame (the browser then upscales a thumbnail). Anything that claims to be
 * smaller than a full-width image is raised to a generous hint so the optimizer serves a sharp file.
 */
function safeSizes(sizes: string | undefined, fill: boolean | undefined) {
  if (!fill) return sizes;
  if (!sizes) return "(min-width:1024px) 75vw, 150vw";
  const widest = Math.max(0, ...[...sizes.matchAll(/(\d+(?:\.\d+)?)(px|vw)/g)]
    .filter((m) => !/min-width|max-width/.test(sizes.slice(Math.max(0, m.index! - 12), m.index!)))
    .map((m) => (m[2] === "vw" ? (parseFloat(m[1]) / 100) * 1440 : parseFloat(m[1]))));
  return widest < 1300 ? "(min-width:1024px) 75vw, 150vw" : sizes;
}

/** next/image with media-origin handling and a soft placeholder when no image is set. */
export function Img({ src, alt, className, fallbackLabel, ...rest }: Props) {
  const url = media(src);
  if (!url) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || ""}
        className={`flex items-center justify-center bg-gradient-to-br from-brand-soft to-slate-100 text-4xl font-bold text-brand/60 ${rest.fill ? "absolute inset-0 h-full w-full" : ""} ${className ?? ""}`}
      >
        {fallbackLabel ? fallbackLabel.slice(0, 1) : ""}
      </div>
    );
  }
  return <Image src={url} alt={alt} className={className} quality={88} {...rest} sizes={safeSizes(rest.sizes, rest.fill)} />;
}
