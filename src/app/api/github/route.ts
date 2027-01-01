import { NextResponse } from "next/server";
import { getGitHubSnapshot } from "@/lib/github";

export const revalidate = 1800;

export async function GET() {
  const snapshot = await getGitHubSnapshot();
  return NextResponse.json(snapshot, {
    headers: {
      "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
    },
  });
}
