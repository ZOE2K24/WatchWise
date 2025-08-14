"use client";
import { Rating, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useSession, signIn } from "next-auth/react";

export default function RateStars({ tmdbId, mediaType, title, posterPath }:{
  tmdbId:number; mediaType:"movie"|"tv"; title:string; posterPath?:string;
}) {
  const { data: session } = useSession();
  const [value, setValue] = useState<number | null>(null);

  useEffect(() => {
    if (!session?.user) return;
    fetch("/api/rating").then(r => r.json()).then(d => {
      const found = (d.items || []).find((x:any) => x.tmdbId === tmdbId && x.mediaType === mediaType);
      setValue(found?.rating ?? null);
    });
  }, [session, tmdbId, mediaType]);

  async function onChange(_:any, v:number | null) {
    if (!session?.user) return signIn(undefined, { callbackUrl: location.href });
    setValue(v);
    await fetch("/api/rating", {
      method: "POST",
      headers: { "Content-Type":"application/json" },
      body: JSON.stringify({ tmdbId, mediaType, rating: v ?? 0, title, posterPath }),
    });
  }

  return (
    <Stack direction="row" spacing={1} alignItems="center">
      <Typography variant="body2">Your rating:</Typography>
      <Rating value={value} max={5} precision={1} onChange={onChange} />
    </Stack>
  );
}
