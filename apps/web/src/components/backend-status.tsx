"use client";

import { useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";

type Status = "loading" | "connected" | "error";

export function BackendStatus() {
  const [status, setStatus] = useState<Status>("loading");
  const [message, setMessage] = useState<string>();

  useEffect(() => {
    trpc.health.ping
      .query()
      .then((result) => {
        setMessage(result.message);
        setStatus("connected");
      })
      .catch(() => {
        setStatus("error");
      });
  }, []);

  return (
    <div className="mt-6 space-y-2 text-zinc-700 dark:text-zinc-300">
      {status === "loading" && <p>Connecting...</p>}
      {status === "connected" && (
        <>
          <p className="font-medium text-green-600">Connected</p>
          <p>{message}</p>
        </>
      )}
      {status === "error" && (
        <p className="text-red-600">Unable to connect to the backend.</p>
      )}
    </div>
  );
}
