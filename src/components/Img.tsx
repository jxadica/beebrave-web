import Image, { type ImageProps } from "next/image";
import { media } from "@/lib/media";

type Props = Omit<ImageProps, "src"> & { src: string | null | undefined; fallbackLabel?: string };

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
  return <Image src={url} alt={alt} className={className} {...rest} />;
}
