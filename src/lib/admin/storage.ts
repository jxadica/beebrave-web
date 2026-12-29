import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { UPLOAD_DIR } from "./paths";

export const MAX_IMAGE = 12 * 1024 * 1024;

/**
 * Turns an uploaded picture into a compressed webp (rotated, max 2200px) and stores it.
 * Returns the public path, e.g. /uploads/2026/12/<uuid>.webp. Throws on anything that isn't an image.
 */
export async function saveImage(file: File, opts: { max?: number } = {}): Promise<string> {
  if (file.size > MAX_IMAGE) throw new Error("too-big");
  const input = Buffer.from(await file.arrayBuffer());
  let out: Buffer;
  try {
    out = await sharp(input).rotate().resize({ width: opts.max ?? 2200, height: opts.max ?? 2200, fit: "inside", withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toBuffer();
  } catch {
    throw new Error("not-image");
  }
  const d = new Date();
  const rel = `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}`;
  await mkdir(path.join(UPLOAD_DIR, rel), { recursive: true });
  const name = `${randomUUID()}.webp`;
  await writeFile(path.join(UPLOAD_DIR, rel, name), out);
  return `/uploads/${rel}/${name}`;
}
