import { NextRequest, NextResponse } from "next/server";
import { fetchInstagramData } from "@/lib/apify";
import { processInstagramData } from "@/lib/compute-engine";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ username: string }> }
) {
  const resolvedParams = await params;
  const username = resolvedParams.username;

  try {
    const rawData = await fetchInstagramData(username);
    if (!rawData || rawData.length === 0) {
        return NextResponse.json({ error: "No data found" }, { status: 404 });
    }
    const wrapData = processInstagramData(username, rawData);
    return NextResponse.json(wrapData);
  } catch (error) {
    console.error("Error generating wrap:", error);
    return NextResponse.json({ error: "Failed to generate wrap" }, { status: 500 });
  }
}

