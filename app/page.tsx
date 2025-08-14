import { Container } from "@mui/material";
import { tmdb } from "@/lib/tmdb";
import MediaRow from "@/components/MediaRow";
import Hero from "@/components/Hero";

export const revalidate = 1800; // 30 min cache on server fetches

export default async function Home() {
  const [trending, popular, topRated, upcoming, popularTv] = await Promise.all([
    tmdb("trending/movie/week"),
    tmdb("movie/popular", { page: 1 }),
    tmdb("movie/top_rated", { page: 1 }),
    tmdb("movie/upcoming", { page: 1 }),
    tmdb("tv/popular", { page: 1 }),
  ]);
  const heroItem = trending.results?.[0] || popular.results?.[0];

  return (
    <Container sx={{ py: 3 }}>
      {heroItem && <Hero item={heroItem} hrefBase="/movie" />}
      <MediaRow title="Trending This Week" items={trending.results || []} hrefBase="/movie" />
      <MediaRow title="Popular Movies"   items={popular.results   || []} hrefBase="/movie" />
      <MediaRow title="Top Rated"        items={topRated.results  || []} hrefBase="/movie" />
      <MediaRow title="Upcoming"         items={upcoming.results  || []} hrefBase="/movie" />
      <MediaRow title="Popular TV"       items={popularTv.results || []} hrefBase="/tv" />
    </Container>
  );
}
