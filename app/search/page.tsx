import { Container, Stack, TextField, Select, MenuItem, InputLabel, FormControl, Button, Typography, Card, CardMedia, CardContent } from "@mui/material";
import Grid from "@mui/material/Grid";
import { tmdb } from "@/lib/tmdb";
import Link from "next/link";

export const revalidate = 0;

async function doSearch(q?: string, type?: string, year?: string) {
  if (!q) return { results: [] };
  if (type && (type === "movie" || type === "tv")) {
    return tmdb(`search/${type}`, { query: q, include_adult: false, year });
  }
  return tmdb("search/multi", { query: q, include_adult: false, year });
}

export default async function Search({ searchParams }: { searchParams: { q?: string; type?: string; year?: string } }) {
  const q = searchParams.q?.trim();
  const type = searchParams.type || "";
  const year = searchParams.year || "";
  const data = await doSearch(q, type, year);

  return (
    <Container sx={{ py: 3 }}>
      <Typography variant="h5" gutterBottom>Search</Typography>
      <form action="/search">
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 3 }}>
          <TextField name="q" label="Title, person…" defaultValue={q || ""} fullWidth />
          <FormControl sx={{ minWidth: 140 }}>
            <InputLabel id="type">Type</InputLabel>
            <Select labelId="type" name="type" label="Type" defaultValue={type}>
              <MenuItem value="">All</MenuItem>
              <MenuItem value="movie">Movies</MenuItem>
              <MenuItem value="tv">TV</MenuItem>
            </Select>
          </FormControl>
          <TextField name="year" label="Year" inputProps={{ inputMode: "numeric", pattern: "[0-9]*" }} defaultValue={year} sx={{ width: 110 }} />
          <Button type="submit" variant="contained">Search</Button>
        </Stack>
      </form>

      {!q && <Typography variant="body2" color="text.secondary">Try searching for a title or person.</Typography>}

      <Grid container spacing={3}>
        {(data.results || []).map((r: any) => {
          const mt = r.media_type || (type || "movie");
          if (mt === "person") return null;
          const label = r.title || r.name || "";
          const poster = r.poster_path || r.profile_path;
          const href = `/${mt}/${r.id}`;

          return (
            <Grid item xs={6} sm={4} md={3} lg={2} key={`${mt}-${r.id}`}>
              <Card component={Link} href={href} sx={{ display: "block" }}>
                <CardMedia component="img" image={poster ? `https://image.tmdb.org/t/p/w342${poster}` : "/placeholder.svg"} alt={label} />
                <CardContent sx={{ py: 1.5 }}>
                  <Typography variant="body2" noWrap>{label}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {(r.release_date || r.first_air_date || "").slice(0,4)}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Container>
  );
}
