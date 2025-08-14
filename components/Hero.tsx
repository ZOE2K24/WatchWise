import { Box, Button, Stack, Typography } from "@mui/material";

export default function Hero({ item, hrefBase }: { item: any; hrefBase: "/movie" | "/tv" }) {
  const title = item?.title || item?.name || "";
  const overview = item?.overview || "";
  const img = item?.backdrop_path ? `https://image.tmdb.org/t/p/original${item.backdrop_path}` : undefined;

  return (
    <Box
      sx={{
        position: "relative", borderRadius: 2, overflow: "hidden",
        height: { xs: 240, md: 400 }, mb: 4,
        background: img ? `url(${img}) center/cover no-repeat` : "#111", color: "white",
      }}
    >
      <Box sx={{ position: "absolute", inset: 0, bgcolor: "rgba(0,0,0,0.45)" }} />
      <Stack sx={{ position: "absolute", left: 24, bottom: 24, right: 24, gap: 1 }}>
        <Typography variant="h4">{title}</Typography>
        <Typography variant="body2" sx={{ maxWidth: 700 }} noWrap>{overview}</Typography>
        <Stack direction="row" gap={1}>
          <Button variant="contained" size="small" href={`${hrefBase}/${item?.id}`}>Details</Button>
        </Stack>
      </Stack>
    </Box>
  );
}
