"use client";

import { createTheme } from "@mui/material/styles";

// Tema base do painel. Cores provisorias ate o prototipo visual.
export const tema = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1b7f6b" },
    secondary: { main: "#3d5a80" },
    background: { default: "#f6f8f7" },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  },
});
