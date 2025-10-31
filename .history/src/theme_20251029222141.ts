import { createTheme } from "@mui/material/styles";

/**
 * Brand palette — extracted from your screenshot (colors only).
 * - Butter / Cream: surfaces & subtle accents
 * - Warm Gold: primary brand color
 * - Taupe / Stone: neutrals & text
 */
const brand = {
  cream:    "#F6F0E6", // light background
  butter:   "#F1E6D3", // cards / alt surfaces
  gold:     "#C9A464", // primary
  goldDark: "#A38249", // primary (dark variant / hover)
  taupe:    "#6B5E4B", // text strong
  stone:    "#8C8376", // text secondary
  line:     "#E5DED3", // divider
  coal:     "#201C17", // dark bg
  slate:    "#2B261F", // dark surface
};

export function getTheme(mode: "light" | "dark") {
  const isLight = mode === "light";

  return createTheme({
    palette: {
      mode,
      primary: {
        main: brand.gold,
        dark: brand.goldDark,
        light: "#D9BE8A",
        contrastText: "#1D1407",
      },
      secondary: {
        main: brand.taupe,
        contrastText: "#FFFFFF",
      },
      background: {
        default: isLight ? brand.cream : brand.coal,
        paper:   isLight ? "#FFFFFF"   : brand.slate,
      },
      text: {
        primary:   isLight ? "#1F1B16" : "#F7F4EF",
        secondary: isLight ? brand.stone : "#CDC6BC",
      },
      divider: isLight ? brand.line : "#3A332B",
      action: {
        hover: "rgba(0,0,0,0.04)",
        selected: isLight ? "#EFE6D7" : "#3A3127", // sidebar selected bg
        disabledOpacity: 0.45,
      },
    },

    shape: {
      borderRadius: 12,
    },

    typography: {
      fontFamily:
        "Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, 'Apple Color Emoji','Segoe UI Emoji'",
      h1: { fontWeight: 700 },
      h2: { fontWeight: 700 },
      h3: { fontWeight: 700 },
      h4: { fontWeight: 700 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
      button: { textTransform: "none", fontWeight: 600 },
    },

    components: {
      MuiAppBar: {
        styleOverrides: {
          root: {
            background: "transparent",
            backdropFilter: "saturate(140%) blur(6px)",
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          outlined: {
            borderColor: isLight ? brand.line : "#3A332B",
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: 10 },
          containedPrimary: {
            boxShadow: "none",
            ":hover": { boxShadow: "none" },
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 10,
          },
        },
      },
    },
  });
}
