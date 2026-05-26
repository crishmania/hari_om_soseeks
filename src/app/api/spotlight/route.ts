import { NextResponse } from "next/server";
import { getHomepageSpotlight } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  const spotlight = getHomepageSpotlight();
  return NextResponse.json(spotlight);
}
