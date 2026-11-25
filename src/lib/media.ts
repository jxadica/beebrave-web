/**
 * Image paths are stored as site paths (/wp-content/uploads/..., /uploads/...).
 * Until the old /wp-content/uploads folder is copied into /public, set
 * NEXT_PUBLIC_MEDIA_ORIGIN=https://beebrave.org so they load from the live site.
 */
export function media(src: string | null | undefined): string | null {
  if (!src) return null;
  if (/^https?:\/\//.test(src)) return src;
  const origin = process.env.NEXT_PUBLIC_MEDIA_ORIGIN ?? "";
  return src.startsWith("/wp-content/") ? origin + src : src;
}
