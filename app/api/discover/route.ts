import { NextResponse } from "next/server";
import { tmdb } from "@/lib/tmdb";

export async function GET() {
  try {
    const data = await tmdb("discover/movie", { sort_by: "popularity.desc", page: 1 });
    return NextResponse.json(data);
  } catch (e: any) {
    console.error("Discover route failed:", e?.message || e);
    return NextResponse.json({ error: e?.message || "TMDB failed" }, { status: 500 });
  }
}
