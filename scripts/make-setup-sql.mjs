/**
 * Builds deploy/hostinger-setup.sql: all tables + the starting content, to import in phpMyAdmin
 * (for hosts without a terminal). Needs a database that was filled with `db:push` + `db:seed`.
 *   DATABASE_URL=mysql://... node scripts/make-setup-sql.mjs
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import mysql from "mysql2/promise";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("Set DATABASE_URL");
const ddl = execFileSync("npx", ["drizzle-kit", "export", "--sql"], { shell: process.platform === "win32", env: process.env, encoding: "utf8" })
  .split("\n").filter((l) => !/^(Reading schema|C:\\|\/)/.test(l)).join("\n").replace(/--> statement-breakpoint\n?/g, "").trim();
const tables = [...ddl.matchAll(/CREATE TABLE `(\w+)`/g)].map((m) => m[1]);
const sql = [
  "SET NAMES utf8mb4;", "SET FOREIGN_KEY_CHECKS=0;", "",
  ddl.replace(/\n\);/g, "\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;"), "",
];
const conn = await mysql.createConnection({ uri: url, charset: "utf8mb4", dateStrings: true });
for (const t of tables) {
  if (["users", "sessions", "applications", "contact_messages"].includes(t)) continue;
  const [rows] = await conn.query(`SELECT * FROM \`${t}\``);
  if (!rows.length) continue;
  const cols = Object.keys(rows[0]);
  sql.push(`INSERT INTO \`${t}\` (${cols.map((c) => `\`${c}\``).join(", ")}) VALUES`);
  sql.push(rows.map((r) => "(" + cols.map((c) => (typeof r[c] === "object" && r[c] !== null ? conn.escape(JSON.stringify(r[c])) : conn.escape(r[c]))).join(", ") + ")").join(",\n") + ";", "");
}
sql.push("SET FOREIGN_KEY_CHECKS=1;");
await conn.end();
mkdirSync("deploy", { recursive: true });
writeFileSync("deploy/hostinger-setup.sql", sql.join("\n"), "utf8");
console.log("deploy/hostinger-setup.sql written:", tables.length, "tables");
