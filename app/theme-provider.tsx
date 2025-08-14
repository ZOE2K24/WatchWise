"use client";
import React from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { SessionProvider } from "next-auth/react";

export const ColorModeContext = React.createContext<{mode:"light"|"dark"; toggle:()=>void}>({
  mode: "light",
  toggle: () => {},
});

export default function Providers({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = React.useState<"light"|"dark">(() =>
    (typeof window !== "undefined" && (localStorage.getItem("ww-mode") as "light"|"dark")) || "light"
  );

  React.useEffect(() => { localStorage.setItem("ww-mode", mode); }, [mode]);

  const theme = React.useMemo(() => createTheme({ palette: { mode } }), [mode]);

  return (
    <SessionProvider>
      <ColorModeContext.Provider value={{ mode, toggle: () => setMode(m => (m === "light" ? "dark" : "light")) }}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </ColorModeContext.Provider>
    </SessionProvider>
  );
}
