// app/theme-registry.tsx
"use client";

import * as React from "react";
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { useServerInsertedHTML } from "next/navigation";

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  const [cache] = React.useState(() => {
    const c = createCache({ key: "mui", prepend: true });
    (c as any).compat = true;
    return c;
  });

  useServerInsertedHTML(() => {
    // Build a single CSS string from Emotion's inserted map
    const inserted = (cache as any).inserted as Record<string, string | true>;
    let css = "";
    for (const k of Object.keys(inserted)) {
      const v = inserted[k];
      if (typeof v === "string") css += v;
    }
    return (
      <style
        data-emotion={`${cache.key} ${Object.keys(inserted).join(" ")}`}
        dangerouslySetInnerHTML={{ __html: css }}
      />
    );
  });

  return <CacheProvider value={cache}>{children}</CacheProvider>;
}
