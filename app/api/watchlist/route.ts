import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions as any);
  if (!session?.user) return NextResponse.json({ items: [] });
  const items = await prisma.watchlist.findMany({
    where: { userId: (session.user as any).id },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions as any);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const { tmdbId, mediaType, title, posterPath } = body || {};
  if (!tmdbId || !mediaType || !title) return NextResponse.json({ error: "Bad request" }, { status: 400 });

  const item = await prisma.watchlist.upsert({
    where: { userId_tmdbId_mediaType: { userId: (session.user as any).id, tmdbId, mediaType } },
    update: { title, posterPath },
    create: { userId: (session.user as any).id, tmdbId, mediaType, title, posterPath },
  });
  return NextResponse.json({ item }, { status: 201 });
}

export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions as any);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { tmdbId, mediaType } = await req.json();
  if (!tmdbId || !mediaType) return NextResponse.json({ error: "Bad request" }, { status: 400 });

  await prisma.watchlist.delete({
    where: { userId_tmdbId_mediaType: { userId: (session.user as any).id, tmdbId, mediaType } },
  });
  return NextResponse.json({ ok: true });
}
