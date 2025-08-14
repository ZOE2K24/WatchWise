type Q = Record<string, string | number | boolean | null | undefined>;

function joinUrl(base: string, path: string) {
  // keep the /3 and avoid the leading-slash bug
  const cleanBase = base.replace(/\/+$/, "");
  const cleanPath = path.replace(/^\/+/, "");
  return `${cleanBase}/${cleanPath}`;
}

export async function tmdb(path: string, query?: Q) {
  const base = process.env.TMDB_API_BASE;
  const token = process.env.TMDB_READ_TOKEN;
  const apiKey = process.env.TMDB_API_KEY; // optional

  if (!base) throw new Error("Missing TMDB_API_BASE");
  if (!token && !apiKey) throw new Error("Missing TMDB_READ_TOKEN (or TMDB_API_KEY fallback)");

  const urlObj = new URL(joinUrl(base, path));
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v !== undefined && v !== null && v !== "") urlObj.searchParams.set(k, String(v));
    }
  }
  // If no v4 token, fall back to v3 query param (server-side ONLY)
  if (!token && apiKey) urlObj.searchParams.set("api_key", apiKey);

  const res = await fetch(urlObj.toString(), {
    headers: token ? { Authorization: `Bearer ${token}`, Accept: "application/json" } : { Accept: "application/json" },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`TMDB ${res.status}: ${body}`);
  }
  return res.json();
}
