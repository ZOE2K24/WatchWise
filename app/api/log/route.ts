import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { tmdb } from "@/lib/tmdb";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions as any);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { tmdbId, mediaType, title, posterPath, watchedAt } = await req.json();
  if (!tmdbId || !mediaType) return NextResponse.json({ error: "Bad request" }, { status: 400 });

  let genresJson: string | undefined = undefined;
  try {
    const d = await tmdb(`${mediaType}/${tmdbId}`);
    if (d?.genres) genresJson = JSON.stringify((d.genres || []).map((g: any) => g.id));
  } catch {}

  const item = await prisma.watchLog.create({
    data: {
      userId: (session.user as any).id, tmdbId, mediaType, title, posterPath,
      genresJson, watchedAt: watchedAt ? new Date(watchedAt) : undefined
    },
  });
  return NextResponse.json({ item }, { status: 201 });
}

export async function GET() {
  const session = await getServerSession(authOptions as any);
  if (!session?.user) return NextResponse.json({ items: [] });
  const items = await prisma.watchLog.findMany({
    where: { userId: (session.user as any).id },
    orderBy: { watchedAt: "desc" },
  });
  return NextResponse.json({ items });
}
