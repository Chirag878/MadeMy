import { router } from "./init";
import { healthRouter } from "../modules/health/health.router";

export const appRouter = router({
  health: healthRouter,
});

export type AppRouter = typeof appRouter;