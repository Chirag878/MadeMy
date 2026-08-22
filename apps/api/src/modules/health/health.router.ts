import { publicProcedure, router } from "../../trpc/init";

export const healthRouter = router({
  ping: publicProcedure.query(() => {
    return {
      ok: true,
      message: "API is running",
    };
  }),
});