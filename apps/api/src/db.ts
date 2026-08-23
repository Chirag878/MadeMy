import { createDb } from "@mademy/db";

import { env } from "./config/env";

const connection = createDb(env.DATABASE_URL);

export const db = connection.db;

export function closeDatabase() {
  return connection.close();
}
