import { readFile } from "node:fs/promises";
import path from "node:path";
import { eq } from "drizzle-orm";
import { getAdmin } from "@/lib/admin/auth";
import { CV_DIR } from "@/lib/admin/paths";
import { requireDb, schema as s } from "@/lib/db";

/** Applicant CVs are private: only signed-in admins can download them. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await getAdmin())) return new Response("Unauthorized", { status: 401 });
  const [a] = await requireDb().select().from(s.applications).where(eq(s.applications.id, Number((await params).id)));
  if (!a?.cvPath) return new Response("Not found", { status: 404 });
  try {
    const buf = await readFile(path.join(CV_DIR, path.basename(a.cvPath)));
    return new Response(new Uint8Array(buf), { headers: { "Content-Type": "application/pdf", "Content-Disposition": `inline; filename="cv-${a.id}.pdf"`, "Cache-Control": "private, no-store" } });
  } catch {
    return new Response("The CV file was not found on the server.", { status: 404 });
  }
}
