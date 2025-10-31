import { createTheme } from "@mui/material/styles";

const brand = {
  yellow: "#F5DA74",
  yellowDark: "#E8C85C",
  cream: "#F7F4EF",
  paper: "#FFFFFF",
  text: "#2B2924",
  textMuted: "#6B645A",
  line: "#E6E0D5",
  sidebar: "#F2EEE7",
  darkBg: "#1F1C18",
};

export function getTheme(mode: "light" | "dark") {
  const isLight = mode === "light";

  return createTheme({
    palette: {
      mode,
      primary: {
        main: brand.yellow,
        dark: brand.yellowDark,
        contrastText: "#1F1C18",
      },
      background: {
        default: isLight ? brand.cream : brand.darkBg,
        paper: isLight ? brand.paper : "#2A2622",
      },
      text: {
        primary: isLight ? brand.text : "#F7F4EF",
        secondary: isLight ? brand.textMuted : "#B8B0A5",
      },
      divider: brand.line,
      action: {
        hover: "rgba(0, 0, 0, 0.04)",
        selected: "rgba(245, 218, 116, 0.15)", // subtle yellow glow for active
      },
    },
    shape: {
      borderRadius: 12,
    },
    typography: {
      fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      h6: { fontWeight: 600 },
      button: { textTransform: "none", fontWeight: 600 },
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          outlined: { borderColor: brand.line },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            "&.Mui-selected": {
              backgroundColor: "rgba(245, 218, 116, 0.2)",
              borderLeft: `3px solid ${brand.yellow}`,
            },
          },
        },
      },
    },
  });
}
