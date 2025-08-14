type Q = Record<string, string | number | boolean | null | undefined>;

export async function tmdb(path: string, query?: Q) {
  const base = process.env.TMDB_API_BASE;
  const token = process.env.TMDB_READ_TOKEN;
  const apiKey = process.env.TMDB_API_KEY;

  if (!base) throw new Error("Missing TMDB_API_BASE");
  if (!token && !apiKey) throw new Error("Missing TMDB_READ_TOKEN (or TMDB_API_KEY)");

  const urlObj = new URL(`${base.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`);
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v !== undefined && v !== null && v !== "") urlObj.searchParams.set(k, String(v));
    }
  }
  if (!token && apiKey) urlObj.searchParams.set("api_key", apiKey);

  const res = await fetch(urlObj.toString(), {
    headers: token
      ? { Authorization: `Bearer ${token}`, Accept: "application/json" }
      : { Accept: "application/json" },
    next: { revalidate: 60 },
  });

  if (!res.ok) throw new Error(`TMDB ${res.status}: ${await res.text()}`);
  return res.json();
}
