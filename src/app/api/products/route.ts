import { NextResponse } from "next/server";
import { products } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const featured = searchParams.get("featured");
  const special = searchParams.get("special");

  let result = [...products];

  if (category) {
    result = result.filter((p) => p.category === category);
  }
  if (featured === "true") {
    result = result.filter((p) => p.featured);
  }
  if (special === "true") {
    result = result.filter((p) => p.special);
  }

  return NextResponse.json(result);
}
