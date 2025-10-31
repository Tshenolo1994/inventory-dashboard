import { createTheme } from "@mui/material/styles";

export function getTheme(mode: "light" | "dark") {
  const palette =
    mode === "light"
      ? {
          mode,
          primary: {
            main: "#F4C542",
            light: "#FFE28A",
            dark: "#B68A00",
          },
          secondary: {
            main: "#5A5A5A",
          },
          background: {
            default: "#FAF8F5",
            paper: "#FFFFFF",
          },
          text: {
            primary: "#2B2B2B",
            secondary: "#7A7A7A",
          },
          divider: "#E6E2DC",
          success: { main: "#7AC67A" },
          warning: { main: "#F4C542" },
          error: { main: "#D87070" },
        }
      : {
          mode,
          primary: { main: "#F4C542" },
          background: {
            default: "#1E1E1E",
            paper: "#2A2A2A",
          },
          text: {
            primary: "#F5F5F5",
            secondary: "#C0C0C0",
          },
          divider: "#3A3A3A",
        };

  return createTheme({
    palette,
    shape: { borderRadius: 10 },
    typography: {
      fontFamily: "Inter, Poppins, 'Helvetica Neue', Arial, sans-serif",
    },
  });
}
