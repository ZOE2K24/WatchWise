import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { tmdb } from "@/lib/tmdb";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions as any);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { tmdbId, mediaType, rating, title, posterPath } = await req.json();
  if (!tmdbId || !mediaType || !rating) return NextResponse.json({ error: "Bad request" }, { status: 400 });

  // Cache genres for simple recommendations
  let genresJson: string | undefined = undefined;
  try {
    const d = await tmdb(`${mediaType}/${tmdbId}`);
    if (d?.genres) genresJson = JSON.stringify((d.genres || []).map((g: any) => g.id));
  } catch {}

  const item = await prisma.rating.upsert({
    where: { userId_tmdbId_mediaType: { userId: (session.user as any).id, tmdbId, mediaType } },
    update: { rating, title, posterPath, genresJson },
    create: { userId: (session.user as any).id, tmdbId, mediaType, rating, title, posterPath, genresJson },
  });

  return NextResponse.json({ item }, { status: 201 });
}

export async function GET() {
  const session = await getServerSession(authOptions as any);
  if (!session?.user) return NextResponse.json({ items: [] });
  const items = await prisma.rating.findMany({
    where: { userId: (session.user as any).id },
    orderBy: { reviewedAt: "desc" },
  });
  return NextResponse.json({ items });
}
