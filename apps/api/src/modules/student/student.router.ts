import { z } from "zod";

import { publicProcedure, router } from "../../trpc/init";
import { getStudentProfile } from "./student.service";

export const studentRouter = router({
  getProfile: publicProcedure
    .input(
      z.object({
        userId: z.string().uuid(),
      }),
    )
    .query(({ ctx, input }) => {
      return getStudentProfile(ctx.db, input.userId);
    }),
});
