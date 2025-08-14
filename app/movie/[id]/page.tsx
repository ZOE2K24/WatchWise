import { Container, Grid, Typography, Chip, Stack, Card, CardMedia, CardContent } from "@mui/material";
import { tmdb } from "@/lib/tmdb";
import WatchlistButton from "@/components/WatchlistButton";

export const revalidate = 1800;

async function getData(id: string) {
  const [details, credits, similar] = await Promise.all([
    tmdb(`movie/${id}`),
    tmdb(`movie/${id}/credits`),
    tmdb(`movie/${id}/similar`, { page: 1 }),
  ]);
  return { details, credits, similar };
}

export default async function MoviePage({ params }: { params: { id: string } }) {
  const { details, credits, similar } = await getData(params.id);
  const year = (details.release_date || "").slice(0,4);

  return (
    <Container sx={{ py: 3 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardMedia
              component="img"
              image={details.poster_path ? `https://image.tmdb.org/t/p/w500${details.poster_path}` : "/placeholder.svg"}
              alt={details.title}
            />
          </Card>
          <Stack direction="row" gap={1} sx={{ mt: 2 }}>
            <WatchlistButton
              tmdbId={details.id}
              mediaType="movie"
              title={details.title}
              posterPath={details.poster_path}
            />
          </Stack>
        </Grid>

        <Grid item xs={12} md={8}>
          <Typography variant="h4" gutterBottom>{details.title} {year && `(${year})`}</Typography>
          <Stack direction="row" spacing={1} sx={{ mb: 1, flexWrap: "wrap" }}>
            {details.genres?.map((g: any) => <Chip key={g.id} label={g.name} size="small" />)}
          </Stack>
          <Typography variant="body1" sx={{ mb: 2 }}>{details.overview}</Typography>

          <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>Top Cast</Typography>
          <Stack direction="row" spacing={2} sx={{ overflowX: "auto", pb: 1 }}>
            {(credits.cast || []).slice(0, 10).map((c: any) => (
              <Stack key={c.cast_id} sx={{ minWidth: 120 }}>
                <CardMedia
                  component="img"
                  sx={{ borderRadius: 1 }}
                  image={c.profile_path ? `https://image.tmdb.org/t/p/w185${c.profile_path}` : "/placeholder.svg"}
                  alt={c.name}
                />
                <Typography variant="body2" noWrap>{c.name}</Typography>
                <Typography variant="caption" color="text.secondary" noWrap>{c.character}</Typography>
              </Stack>
            ))}
          </Stack>

          <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>Similar</Typography>
          <Stack direction="row" spacing={2} sx={{ overflowX: "auto", pb: 1 }}>
            {(similar.results || []).slice(0, 10).map((m: any) => (
              <Card key={m.id} sx={{ minWidth: 140 }} >
                <a href={`/movie/${m.id}`}>
                  <CardMedia component="img" image={`https://image.tmdb.org/t/p/w342${m.poster_path}`} alt={m.title} />
                </a>
              </Card>
            ))}
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );
}
