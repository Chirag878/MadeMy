import { router } from "./init";
import { curriculumRouter } from "../modules/curriculum/curriculum.router";
import { healthRouter } from "../modules/health/health.router";

export const appRouter = router({
  curriculum: curriculumRouter,
  health: healthRouter,
});

export type AppRouter = typeof appRouter;
