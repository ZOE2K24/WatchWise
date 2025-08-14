// components/SignOutButton.tsx
"use client";
import { Button } from "@mui/material";
import { signOut } from "next-auth/react";

export default function SignOutButton() {
  return (
    <Button variant="outlined" size="small" onClick={() => signOut({ callbackUrl: "/" })}>
      Sign out
    </Button>
  );
}
