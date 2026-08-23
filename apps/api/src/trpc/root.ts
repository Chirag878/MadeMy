import { router } from "./init";
import { curriculumRouter } from "../modules/curriculum/curriculum.router";
import { healthRouter } from "../modules/health/health.router";
import { studentRouter } from "../modules/student/student.router";

export const appRouter = router({
  curriculum: curriculumRouter,
  health: healthRouter,
  student: studentRouter,
});

export type AppRouter = typeof appRouter;
