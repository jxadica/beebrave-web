import { eq } from "drizzle-orm";
import { getAdmin } from "@/lib/admin/auth";
import { requireDb, schema as s } from "@/lib/db";
import { expertUrl, qrPng, qrSvg } from "@/lib/admin/qr";

/** /admin/qr/<expertId>/?fmt=png|svg[&dl=1] — only for signed-in admins, only after the QR was created. */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await getAdmin())) return new Response("Unauthorized", { status: 401 });
  const { id } = await params;
  const u = new URL(req.url);
  const [e] = await requireDb().select().from(s.experts).where(eq(s.experts.id, Number(id)));
  if (!e || !e.qrIssuedAt) return new Response("Not found", { status: 404 });
  const url = expertUrl(e.slug);
  const png = u.searchParams.get("fmt") === "png";
  const body = png ? new Uint8Array(await qrPng(url)) : await qrSvg(url);
  return new Response(body, {
    headers: {
      "Content-Type": png ? "image/png" : "image/svg+xml",
      "Cache-Control": "private, no-store",
      ...(u.searchParams.get("dl") ? { "Content-Disposition": `attachment; filename="${e.slug}.${png ? "png" : "svg"}"` } : {}),
    },
  });
}
