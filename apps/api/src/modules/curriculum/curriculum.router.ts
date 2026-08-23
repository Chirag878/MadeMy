import { z } from "zod";

import { publicProcedure, router } from "../../trpc/init";
import { getPublishedChapterBySlug } from "./curriculum.service";

export const curriculumRouter = router({
  getChapter: publicProcedure
    .input(
      z.object({
        slug: z.string().trim().min(1).max(200),
      }),
    )
    .query(({ ctx, input }) => {
      return getPublishedChapterBySlug(ctx.db, input.slug);
    }),
});
