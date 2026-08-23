import type { CreateFastifyContextOptions } from "@trpc/server/adapters/fastify";

import { db } from "../db";

export function createContext({
  req,
  res,
}: CreateFastifyContextOptions) {
  return {
    db,
    req,
    res,
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;
