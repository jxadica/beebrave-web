import "server-only";
import path from "node:path";

/** Admin-uploaded images (photos, logos, QR codes). Served by /uploads/[...path]. Keep outside the build folder. */
export const UPLOAD_DIR = process.env.UPLOAD_DIR ?? path.join(process.cwd(), "storage", "uploads");
/** CVs sent through the application form (never public). */
export const CV_DIR = process.env.PRIVATE_UPLOAD_DIR ?? path.join(process.cwd(), "storage", "cv");
