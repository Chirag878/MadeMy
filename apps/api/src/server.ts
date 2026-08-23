import Fastify from "fastify";
import cors from "@fastify/cors";

import {
  fastifyTRPCPlugin,
  type FastifyTRPCPluginOptions,
} from "@trpc/server/adapters/fastify";

import { appRouter, type AppRouter } from "./trpc/root";
import { createContext } from "./trpc/context";
import { env } from "./config/env";
import { closeDatabase } from "./db";

async function start() {
  const server = Fastify({
    logger: true,
  });

  server.addHook("onClose", closeDatabase);

  await server.register(cors, {
    origin: env.WEB_ORIGIN,
    credentials: true,
  });

  await server.register(fastifyTRPCPlugin, {
    prefix: "/trpc",
    trpcOptions: {
      router: appRouter,
      createContext,
      onError({ path, error }) {
        server.log.error({
          path,
          error,
        });
      },
    } satisfies FastifyTRPCPluginOptions<AppRouter>["trpcOptions"],
  });

  await server.listen({
    port: env.API_PORT,
    host: "0.0.0.0",
  });
}

start().catch(async (error) => {
  console.error(error);
  await closeDatabase();
  process.exit(1);
});
