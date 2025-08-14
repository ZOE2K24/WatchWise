import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid"; // ✅ correct import for item/container props
import { tmdb } from "@/lib/tmdb";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import MediaRow from "@/components/MediaRow";
import Hero from "@/components/Hero"; // ✅ Import Hero

type TMDBList = {
  results: any[];
};

export default async function Home() {
  const session = await getServerSession(authOptions as any);

  const [
    trending,
    popular,
    topRated,
    upcoming,
    popularTv,
    personalized,
  ]: TMDBList[] = await Promise.all([
    tmdb("trending/movie/week"),
    tmdb("movie/popular", { page: 1 }),
    tmdb("movie/top_rated", { page: 1 }),
    tmdb("movie/upcoming", { page: 1 }),
    tmdb("tv/popular", { page: 1 }),
    (async () => {
      if (!session?.user) return { results: [] as any[] };
      const r = await fetch(
        `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/api/recommendations`,
        { cache: "no-store" }
      );
      return r.ok ? r.json() : { results: [] as any[] };
    })(),
  ]);

  // Pick a hero item (first trending movie or null)
  const heroItem = trending?.results?.[0] || null;

  return (
    <Container sx={{ py: 3 }}>
      <Grid container spacing={3}>
        {heroItem && (
          <Grid item xs={12}>
            <Hero item={heroItem} hrefBase="/movie" />
          </Grid>
        )}

        {personalized.results?.length > 0 && (
          <Grid item xs={12}>
            <MediaRow
              title="Because you watched…"
              items={personalized.results}
              hrefBase="/movie"
            />
          </Grid>
        )}

        <Grid item xs={12}>
          <MediaRow
            title="Trending This Week"
            items={trending.results || []}
            hrefBase="/movie"
          />
        </Grid>

        {/* You can add more MediaRow components here for popular, topRated, upcoming, etc. */}
      </Grid>
    </Container>
  );
}
