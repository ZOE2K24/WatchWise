import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { tmdb } from "@/lib/tmdb";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return NextResponse.json({ results: [] });
  }

  const userId = session.user.id; // ✅ now typed

  const [ratings, logs] = await Promise.all([
    prisma.rating.findMany({ where: { userId }, orderBy: { reviewedAt: "desc" }, take: 50 }),
    prisma.watchLog.findMany({ where: { userId }, orderBy: { watchedAt: "desc" }, take: 50 })
  ]);

  const genreCounts = new Map<number, number>();
  const bump = (ids?: number[] | null, weight=1) => {
    (ids || []).forEach(id => genreCounts.set(id, (genreCounts.get(id) || 0) + weight));
  };

  ratings.forEach(r => bump(JSON.parse(r.genresJson || "[]"), Math.max(1, r.rating)));
  logs.forEach(l => bump(JSON.parse(l.genresJson || "[]"), 1));

  const topGenres = [...genreCounts.entries()].sort((a,b)=>b[1]-a[1]).slice(0,3).map(([g])=>g);
  let discover: any = { results: [] };
  if (topGenres.length) {
    discover = await tmdb("discover/movie", {
      with_genres: topGenres.join(","),
      sort_by: "popularity.desc",
      include_adult: false,
      page: 1,
    });
  }

  // Blend in TMDB recommendations from up to 3 last highly rated items
  const seed = ratings.filter(r => r.rating >= 4).slice(0,3);
  const recs: any[] = [];
  for (const r of seed) {
    try {
      const d = await tmdb(`${r.mediaType}/${r.tmdbId}/recommendations`, { page: 1 });
      recs.push(...(d.results || []));
    } catch {}
  }

  // Merge + de-dup by id
  const map = new Map<number, any>();
  [...(discover.results || []), ...recs].forEach((m:any) => {
    if (m && m.id) map.set(m.id, m);
  });

  return NextResponse.json({ results: [...map.values()].slice(0, 20) });
}
