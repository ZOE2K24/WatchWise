"use client";
import { useEffect, useState } from "react";
import { IconButton, Button, Tooltip } from "@mui/material";
import BookmarkAddOutlinedIcon from "@mui/icons-material/BookmarkAddOutlined";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import { useSession, signIn } from "next-auth/react";

type Props = {
  tmdbId: number;
  mediaType: "movie" | "tv";
  title: string;
  posterPath?: string;
  size?: "small" | "medium" | "large";
  asIcon?: boolean; // default true when used on cards
};

export default function WatchlistButton(props: Props) {
  const { tmdbId, mediaType, title, posterPath, size = "medium", asIcon = true } = props;
  const { data: session } = useSession();
  const [saved, setSaved] = useState(false);

  // Initial state: naive fetch of list; optimize later
  useEffect(() => {
    if (!session?.user) return;
    fetch("/api/watchlist")
      .then(r => r.json())
      .then(d => {
        const exists = (d.items || []).some((x: any) => x.tmdbId === tmdbId && x.mediaType === mediaType);
        setSaved(exists);
      })
      .catch(() => {});
  }, [session, tmdbId, mediaType]);

  async function toggle() {
    if (!session?.user) {
      await signIn(undefined, { callbackUrl: location.href });
      return;
    }
    setSaved(s => !s);
    const method = saved ? "DELETE" : "POST";
    const res = await fetch("/api/watchlist", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tmdbId, mediaType, title, posterPath }),
    });
    if (!res.ok) setSaved(s => !s); // revert on failure
  }

  if (asIcon) {
    return (
      <Tooltip title={saved ? "Remove from Watchlist" : "Add to Watchlist"}>
        <IconButton color={saved ? "primary" : "default"} size={size} onClick={toggle}>
          {saved ? <BookmarkIcon /> : <BookmarkAddOutlinedIcon />}
        </IconButton>
      </Tooltip>
    );
  }

  return (
    <Button onClick={toggle} variant={saved ? "contained" : "outlined"} startIcon={saved ? <BookmarkIcon/> : <BookmarkAddOutlinedIcon/>}>
      {saved ? "In Watchlist" : "Add to Watchlist"}
    </Button>
  );
}
