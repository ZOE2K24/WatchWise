"use client";
import { useState } from "react";
import { Container, TextField, Button, Typography, Stack, Alert } from "@mui/material";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const router = useRouter();
  const params = useSearchParams();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,         // 👈 prevent redirect to /api/auth/error
      callbackUrl: params.get("callbackUrl") || "/",
    });

    if (res?.error) {
      setErr("Invalid email or password");
      return;
    }
    router.push(res?.url || "/");
  }

  return (
    <Container sx={{ py: 4, maxWidth: 480 }}>
      <Typography variant="h5" gutterBottom>Sign in</Typography>
      {err && <Alert severity="error" sx={{ mb: 2 }}>{err}</Alert>}
      <form onSubmit={submit}>
        <Stack spacing={2}>
          <TextField label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          <Button type="submit" variant="contained">Sign in</Button>
        </Stack>
      </form>
    </Container>
  );
}
