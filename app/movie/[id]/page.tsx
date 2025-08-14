import { Container, Grid, Typography, Chip, Stack, Card, CardMedia } from "@mui/material";
import { tmdb } from "@/lib/tmdb";
import WatchlistButton from "@/components/WatchlistButton";
import RateStars from "@/components/RateStars";
import LogWatchedButton from "@/components/LogWatchedButton";

export const revalidate = 1800;

type MovieDetails = {
  id: number;
  title: string;
  release_date?: string;
  poster_path?: string;
  overview?: string;
  genres?: { id: number; name: string }[];
};

type CastMember = {
  cast_id: number;
  name: string;
  character: string;
  profile_path?: string;
};

type SimilarResult = {
  id: number;
  title: string;
  poster_path?: string;
};

async function getData(id: string) {
  const [details, credits, similar] = await Promise.all([
    tmdb(`movie/${id}`) as Promise<MovieDetails>,
    tmdb(`movie/${id}/credits`) as Promise<{ cast: CastMember[] }>,
    tmdb(`movie/${id}/similar`, { page: 1 }) as Promise<{ results: SimilarResult[] }>,
  ]);
  return { details, credits, similar };
}

export default async function MoviePage({ params }: { params: { id: string } }) {
  const { details, credits, similar } = await getData(params.id);
  const year = details.release_date ? details.release_date.slice(0, 4) : "";

  return (
    <Container sx={{ py: 3 }}>
      <Grid container spacing={3}>
        {/* LEFT COLUMN */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardMedia
              component="img"
              image={
                details.poster_path
                  ? `https://image.tmdb.org/t/p/w500${details.poster_path}`
                  : "/placeholder.svg"
              }
              alt={details.title}
            />
          </Card>

          <Stack direction="row" gap={1} sx={{ mt: 2, flexWrap: "wrap" }}>
            <WatchlistButton
              tmdbId={details.id}
              mediaType="movie"
              title={details.title}
              posterPath={details.poster_path}
            />
            <LogWatchedButton
              tmdbId={details.id}
              mediaType="movie"
              title={details.title}
              posterPath={details.poster_path}
            />
            <RateStars
              tmdbId={details.id}
              mediaType="movie"
              title={details.title}
              posterPath={details.poster_path}
            />
          </Stack>
        </Grid>

        {/* RIGHT COLUMN */}
        <Grid item xs={12} md={8}>
          <Typography variant="h4" gutterBottom>
            {details.title} {year && `(${year})`}
          </Typography>

          <Stack direction="row" spacing={1} sx={{ mb: 1, flexWrap: "wrap" }}>
            {details.genres?.map((g) => (
              <Chip key={g.id} label={g.name} size="small" />
            ))}
          </Stack>

          <Typography variant="body1" sx={{ mb: 2 }}>
            {details.overview}
          </Typography>

          {/* Top Cast */}
          <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
            Top Cast
          </Typography>
          <Stack direction="row" spacing={2} sx={{ overflowX: "auto", pb: 1 }}>
            {credits.cast?.slice(0, 10).map((c) => (
              <Stack key={c.cast_id} sx={{ minWidth: 120 }}>
                <CardMedia
                  component="img"
                  sx={{ borderRadius: 1 }}
                  image={
                    c.profile_path
                      ? `https://image.tmdb.org/t/p/w185${c.profile_path}`
                      : "/placeholder.svg"
                  }
                  alt={c.name}
                />
                <Typography variant="body2" noWrap>
                  {c.name}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap>
                  {c.character}
                </Typography>
              </Stack>
            ))}
          </Stack>

          {/* Similar Movies */}
          <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
            Similar
          </Typography>
          <Stack direction="row" spacing={2} sx={{ overflowX: "auto", pb: 1 }}>
            {similar.results?.slice(0, 10).map((m) => (
              <Card key={m.id} sx={{ minWidth: 140 }}>
                <a href={`/movie/${m.id}`}>
                  <CardMedia
                    component="img"
                    image={
                      m.poster_path
                        ? `https://image.tmdb.org/t/p/w342${m.poster_path}`
                        : "/placeholder.svg"
                    }
                    alt={m.title}
                  />
                </a>
              </Card>
            ))}
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );
}
