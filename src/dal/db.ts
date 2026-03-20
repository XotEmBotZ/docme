import { sql } from "bun";

// DATABASE_URL must be in .env: postgresql://user:password@host:port/dbname
export const db = sql;

// Usage:
// import { db } from "@/dal/db";
// const users = await db`SELECT * FROM users`;
