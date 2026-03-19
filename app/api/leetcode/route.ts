// app/api/leetcode/route.ts
// Server-side proxy to LeetCode GraphQL API (avoids browser CORS restrictions)

import { fetchLeetCodeData } from "@/lib/leetcodeApi";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username")?.trim();

  if (!username) {
    return NextResponse.json(
      { error: "Missing required query parameter: username" },
      { status: 400 }
    );
  }

  if (!/^[a-zA-Z0-9_-]{2,30}$/.test(username)) {
    return NextResponse.json(
      { error: "Invalid username format." },
      { status: 400 }
    );
  }

  try {
    const data = await fetchLeetCodeData(username);
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "s-maxage=60, stale-while-revalidate=120",
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    const status = message.includes("not found") ? 404 : 502;
    return NextResponse.json({ error: message }, { status });
  }
}
