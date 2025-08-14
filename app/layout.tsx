// app/layout.tsx
import type { Metadata } from "next";
import Providers from "./theme-provider";
import ThemeRegistry from "./theme-registry";
import TopBar from "@/components/TopBar"; // server version that uses getServerSession

export const metadata: Metadata = { title: "WatchWise", description: "Movies & TV" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <Providers>
            <TopBar />
            {children}
          </Providers>
        </ThemeRegistry>
      </body>
    </html>
  );
}
