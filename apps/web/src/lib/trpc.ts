import { createTRPCClient, httpBatchLink } from "@trpc/client";
import type { AppRouter } from "@mademy/api";
import { env } from "@/config/env";

export const trpc = createTRPCClient<AppRouter>({
  links: [
    httpBatchLink({
      url: `${env.NEXT_PUBLIC_API_URL}/trpc`,
    }),
  ],
});
