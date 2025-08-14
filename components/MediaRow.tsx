"use client";
import { Box, Typography, Card, CardMedia, CardContent, IconButton, Tooltip } from "@mui/material";
import Link from "next/link";
import WatchlistButton from "./WatchlistButton";

type Item = {
  id: number; poster_path?: string; backdrop_path?: string;
  title?: string; name?: string; release_date?: string; first_air_date?: string;
};

export default function MediaRow({ title, items, hrefBase }: {
  title: string; items: Item[]; hrefBase: "/movie" | "/tv";
}) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ mb: 1 }}>{title}</Typography>
      <Box sx={{ display: "flex", gap: 2, overflowX: "auto", pb: 1 }}>
        {items.map(m => {
          const label = m.title || m.name || "";
          return (
            <Card key={m.id} sx={{ minWidth: 160, maxWidth: 160, flex: "0 0 auto", position: "relative" }}>
              <Link href={`${hrefBase}/${m.id}`}>
                <CardMedia
                  component="img"
                  image={m.poster_path ? `https://image.tmdb.org/t/p/w342${m.poster_path}` : "/placeholder.svg"}
                  alt={label}
                />
              </Link>
              <CardContent sx={{ py: 1.5 }}>
                <Typography variant="body2" noWrap>{label}</Typography>
                <Typography variant="caption" color="text.secondary">
                  {(m.release_date || m.first_air_date || "").slice(0,4)}
                </Typography>
              </CardContent>
              <Box sx={{ position: "absolute", top: 6, right: 6 }}>
                <WatchlistButton
                  tmdbId={m.id}
                  mediaType={hrefBase === "/movie" ? "movie" : "tv"}
                  title={label}
                  posterPath={m.poster_path}
                  size="small"
                />
              </Box>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
}
