import { z } from "zod";

import { publicProcedure, router } from "../../trpc/init";
import { getPublishedChapter } from "./curriculum.service";

export const curriculumRouter = router({
  getChapter: publicProcedure
    .input(
      z.object({
        board: z.string().trim().min(1).max(100),
        grade: z.string().trim().min(1).max(50),
        subject: z.string().trim().min(1).max(100),
        chapterSlug: z.string().trim().min(1).max(200),
      }),
    )
    .query(({ ctx, input }) => {
      return getPublishedChapter(ctx.db, input);
    }),
});
