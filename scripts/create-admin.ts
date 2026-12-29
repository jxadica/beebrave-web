/**
 * Creates (or resets the password of) an admin user.
 *   DATABASE_URL=... npm run admin:create -- "email@beebrave.org" "Full Name" "a-long-password"
 */
import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";
import bcrypt from "bcryptjs";
import * as s from "../src/lib/db/schema";

async function main() {
  const [email, name, password] = process.argv.slice(2);
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("Set DATABASE_URL");
  if (!email || !name || !password || password.length < 10) throw new Error('Usage: npm run admin:create -- "email" "Full Name" "password (10+ chars)"');
  const pool = mysql.createPool({ uri: url, charset: "utf8mb4" });
  const db = drizzle(pool, { schema: s, mode: "default" });
  const passwordHash = await bcrypt.hash(password, 11);
  await db.insert(s.users).values({ email: email.toLowerCase(), name, passwordHash, role: "admin" }).onDuplicateKeyUpdate({ set: { name, passwordHash, role: "admin", active: true } });
  console.log(`Admin ready: ${email}`);
  await pool.end();
}
main().catch((e) => { console.error(e.message); process.exit(1); });
