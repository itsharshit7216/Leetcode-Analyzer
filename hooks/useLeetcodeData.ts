// hooks/useLeetcodeData.ts
// Custom React hook for fetching and managing LeetCode user data

"use client";

import { useState, useCallback } from "react";
import type { LeetCodeData } from "@/lib/leetcodeApi";

export type FetchStatus = "idle" | "loading" | "success" | "error";

export interface UseLeetcodeDataReturn {
  data: LeetCodeData | null;
  status: FetchStatus;
  error: string | null;
  fetchData: (username: string) => Promise<void>;
  reset: () => void;
}

export function useLeetcodeData(): UseLeetcodeDataReturn {
  const [data, setData] = useState<LeetCodeData | null>(null);
  const [status, setStatus] = useState<FetchStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async (username: string) => {
    if (!username.trim()) return;

    setStatus("loading");
    setError(null);
    setData(null);

    try {
      const res = await fetch(
        `/api/leetcode?username=${encodeURIComponent(username.trim())}`
      );
      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error ?? `Request failed with status ${res.status}`);
      }

      setData(json as LeetCodeData);
      setStatus("success");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred.";
      setError(message);
      setStatus("error");
    }
  }, []);

  const reset = useCallback(() => {
    setData(null);
    setStatus("idle");
    setError(null);
  }, []);

  return { data, status, error, fetchData, reset };
}
