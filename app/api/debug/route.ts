import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({
    hasBase: !!process.env.TMDB_API_BASE,
    hasToken: !!process.env.TMDB_READ_TOKEN,
  });
}
