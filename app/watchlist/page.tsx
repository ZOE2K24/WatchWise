import { Container, Typography, Grid, Card, CardMedia, CardContent } from "@mui/material";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export const revalidate = 0;

export default async function WatchlistPage() {
  const session = await getServerSession(authOptions as any);
  if (!session?.user) redirect("/login?callbackUrl=/watchlist");

  const items = await prisma.watchlist.findMany({
    where: { userId: (session.user as any).id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <Container sx={{ py: 3 }}>
      <Typography variant="h5" gutterBottom>My Watchlist</Typography>
      <Grid container spacing={3}>
        {items.map(i => (
          <Grid item key={`${i.mediaType}-${i.tmdbId}`} xs={6} sm={4} md={3} lg={2}>
            <Card component="a" href={`/${i.mediaType}/${i.tmdbId}`} sx={{ display: "block" }}>
              <CardMedia component="img" image={i.posterPath ? `https://image.tmdb.org/t/p/w342${i.posterPath}` : "/placeholder.svg"} />
              <CardContent sx={{ py: 1.5 }}>
                <Typography variant="body2" noWrap>{i.title}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      {items.length === 0 && <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>No items yet. Add from any card or details page.</Typography>}
    </Container>
  );
}
