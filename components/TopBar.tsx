// components/TopBar.tsx
"use client";

import { AppBar, Toolbar, Typography, Button, Stack } from "@mui/material";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function TopBar() {
  const { data: session } = useSession();

  return (
    <AppBar position="static" color="default" elevation={0} component="header">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>WatchWise</Link>
        </Typography>

        <Stack direction="row" spacing={1} alignItems="center">
          {session?.user ? (
            <>
              <Button variant="text" size="small" component={Link} href="/watchlist">Watchlist</Button>
              <Typography variant="body2">{session.user.name || session.user.email}</Typography>
              <Button variant="outlined" size="small" onClick={() => signOut({ callbackUrl: "/" })}>
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Button variant="outlined" size="small" component={Link} href="/login">Login</Button>
              <Button variant="contained" size="small" component={Link} href="/register">Register</Button>
            </>
          )}
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
