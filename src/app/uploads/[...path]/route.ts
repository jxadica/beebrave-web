import { readFile } from "node:fs/promises";
import path from "node:path";
import { UPLOAD_DIR } from "@/lib/admin/paths";

const TYPES: Record<string, string> = { ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".jpeg": "image/jpeg" };

/** Serves files saved by the admin (photos, QR codes). Not in /public because files added after the build would not be served there. */
export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const parts = (await params).path;
  const rel = path.normalize(parts.join("/"));
  const type = TYPES[path.extname(rel).toLowerCase()];
  if (!type || rel.startsWith("..") || path.isAbsolute(rel)) return new Response("Not found", { status: 404 });
  try {
    const buf = await readFile(path.join(UPLOAD_DIR, rel));
    return new Response(new Uint8Array(buf), {
      headers: {
        "Content-Type": type,
        // names are random, so a file never changes; QR files are rewritten in place and may be refetched
        "Cache-Control": rel.startsWith("qr") ? "public, max-age=60" : "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
