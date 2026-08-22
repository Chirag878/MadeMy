import { fileURLToPath } from "node:url";

import dotenv from "dotenv";
import { sql } from "drizzle-orm";

import { createDb } from "./client.js";

dotenv.config({
  path: fileURLToPath(new URL("../.env", import.meta.url)),
});

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required. Add it to packages/db/.env.");
}

const connection = createDb(databaseUrl);

try {
  await connection.db.execute(sql`SELECT 1`);
  console.log("Database connection successful.");
} finally {
  await connection.close();
}
