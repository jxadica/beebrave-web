/** URL slug with Azerbaijani letters transliterated: "Aidə Kərimova" → "aide-kerimova". */
export function slugify(input: string): string {
  const map: Record<string, string> = { ə: "e", Ə: "e", ı: "i", İ: "i", I: "i", ö: "o", Ö: "o", ü: "u", Ü: "u", ş: "s", Ş: "s", ç: "c", Ç: "c", ğ: "g", Ğ: "g" };
  return input
    .replace(/[əƏıİIöÖüÜşŞçÇğĞ]/g, (c) => map[c] ?? c)
    .normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
}
