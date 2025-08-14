"use client";
import { Button } from "@mui/material";
import { useSession, signIn } from "next-auth/react";
import { useState } from "react";

export default function LogWatchedButton({ tmdbId, mediaType, title, posterPath }:{
  tmdbId:number; mediaType:"movie"|"tv"; title:string; posterPath?:string;
}) {
  const { data: session } = useSession();
  const [saving, setSaving] = useState(false);

  async function log() {
    if (!session?.user) return signIn(undefined, { callbackUrl: location.href });
    setSaving(true);
    await fetch("/api/log", {
      method: "POST",
      headers: { "Content-Type":"application/json" },
      body: JSON.stringify({ tmdbId, mediaType, title, posterPath }),
    });
    setSaving(false);
  }

  return <Button onClick={log} disabled={saving} variant="outlined">Log watched</Button>;
}
