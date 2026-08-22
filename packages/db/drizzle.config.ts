import { fileURLToPath } from "node:url";

import dotenv from "dotenv";
import { defineConfig } from "drizzle-kit";

dotenv.config({
  path: fileURLToPath(new URL(".env", import.meta.url)),
});

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is required. Add it to packages/db/.env.");
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/schema.ts",
  out: "./migrations",
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});
