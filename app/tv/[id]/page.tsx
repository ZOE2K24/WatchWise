import { Container, Grid, Typography, Chip, Stack, Card, CardMedia } from "@mui/material";
import { tmdb } from "@/lib/tmdb";
import WatchlistButton from "@/components/WatchlistButton";

export const revalidate = 1800;

async function getData(id: string) {
  const [details, credits, similar] = await Promise.all([
    tmdb(`tv/${id}`),
    tmdb(`tv/${id}/credits`),
    tmdb(`tv/${id}/similar`, { page: 1 }),
  ]);
  return { details, credits, similar };
}

export default async function TvPage({ params }: { params: { id: string } }) {
  const { details, credits, similar } = await getData(params.id);
  const year = (details.first_air_date || "").slice(0,4);

  return (
    <Container sx={{ py: 3 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardMedia component="img" image={details.poster_path ? `https://image.tmdb.org/t/p/w500${details.poster_path}` : "/placeholder.svg"} alt={details.name}/>
          </Card>
          <Stack direction="row" gap={1} sx={{ mt: 2 }}>
            <WatchlistButton tmdbId={details.id} mediaType="tv" title={details.name} posterPath={details.poster_path} />
          </Stack>
        </Grid>
        <Grid item xs={12} md={8}>
          <Typography variant="h4" gutterBottom>{details.name} {year && `(${year})`}</Typography>
          <Stack direction="row" spacing={1} sx={{ mb: 1, flexWrap: "wrap" }}>
            {details.genres?.map((g: any) => <Chip key={g.id} label={g.name} size="small" />)}
          </Stack>
          <Typography variant="body1" sx={{ mb: 2 }}>{details.overview}</Typography>
          {/* Similar + Cast rows omitted for brevity; copy from movie page */}
        </Grid>
      </Grid>
    </Container>
  );
}
