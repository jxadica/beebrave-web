import "server-only";
import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

export type DB = MySql2Database<typeof schema>;

const g = globalThis as unknown as { __bbDb?: DB };

/** Returns null when DATABASE_URL isn't configured (the site then uses seed content). */
export function getDb(): DB | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!g.__bbDb) {
    const pool = mysql.createPool({ uri: url, connectionLimit: 5, charset: "utf8mb4" });
    g.__bbDb = drizzle(pool, { schema, mode: "default" });
  }
  return g.__bbDb;
}

export function requireDb(): DB {
  const db = getDb();
  if (!db) throw new Error("DATABASE_URL is not set");
  return db;
}

export { schema };
