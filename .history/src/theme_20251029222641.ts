// src/theme.ts
import { createTheme } from "@mui/material/styles";

const brand = {
  // from your screenshot
  yellow: "#F5DA74",
  yellowDark: "#E8C85C",

  creamBg: "#F7F4EF",   // background default
  paper:   "#FFFFFF",   // cards
  sidebar: "#F2EEE7",   // left rail

  text:       "#2B2924",
  textMuted:  "#6B645A",
  divider:    "#E6E0D5",
};

export function getTheme(mode: "light" | "dark") {
  // we’re using light only right now
  return createTheme({
    palette: {
      mode: "light",
      primary: {
        main: brand.yellow,
        dark: brand.yellowDark,
        contrastText: "#1F1C18",
      },
      background: {
        default: brand.creamBg,
        paper: brand.paper,
      },
      text: {
        primary: brand.text,
        secondary: brand.textMuted,
      },
      divider: brand.divider,
      action: {
        hover: "rgba(0,0,0,0.04)",
        selected: "rgba(245, 218, 116, 0.18)", // soft yellow tint
      },
    },
    shape: { borderRadius: 12 },
    typography: {
      fontFamily:
        "Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
      h6: { fontWeight: 600 },
      button: { textTransform: "none", fontWeight: 600 },
    },
    components: {
      // AppBar: warm neutral, thin divider
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: brand.sidebar,
            color: brand.text,
            borderBottom: `1px solid ${brand.divider}`,
            boxShadow: "none",
          },
        },
      },
      // Sidebar paper: warm off-white
      MuiPaper: {
        styleOverrides: {
          root: {
            "&[data-variant=sidebar]": {
              backgroundColor: brand.sidebar,
            },
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            "&.Mui-selected": {
              backgroundColor: "rgba(245, 218, 116, 0.22)",
            },
            "&.Mui-selected:hover": {
              backgroundColor: "rgba(245, 218, 116, 0.26)",
            },
          },
        },
      },
    },
  });
}
