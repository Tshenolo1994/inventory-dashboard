import { useMemo, useState } from "react";
import { ThemeProvider, CssBaseline, Box } from "@mui/material";
import Navbar, { APPBAR_HEIGHT } from "./components/Navbar";
import Sidebar, { FULL_WIDTH, MINI_WIDTH } from "./components/Sidebar";
import DevicesPage from "./pages/DevicesPage";
import { getTheme } from "./theme";
import "./index.css";
import "./App.css";
import "./styles.scss";

export default function App() {
  const [mode, setMode] = useState<"light" | "dark">(
    (localStorage.getItem("mode") as "light" | "dark") || "light"
  );
  const theme = useMemo(() => getTheme(mode), [mode]);

  // Collapsed by default (mini)
  const [collapsed, setCollapsed] = useState(false);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* 1) Top bar in normal flow */}
      <Navbar
        mode={mode}
        onToggleMode={() => {
          const next = mode === "light" ? "dark" : "light";
          setMode(next);
          localStorage.setItem("mode", next);
        }}
      />

      {/* 2) Row: sidebar + main content (no z-index, no overlay) */}
      <Box sx={{ display: "flex", width: "100%" }}>
        <Sidebar
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((c) => !c)}
          appBarHeight={APPBAR_HEIGHT}
        />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            minHeight: `calc(100vh - ${APPBAR_HEIGHT}px)`,
            bgcolor: "background.default",
            px: { xs: 2, md: 3 },
            py: 3,
            ml: { md: collapsed ? `${MINI_WIDTH}px` : `${FULL_WIDTH}px` }, // keeps content aligned
            transition: (t) =>
              t.transitions.create(["margin-left", "padding"], {
                duration: t.transitions.duration.standard,
              }),
          }}
        >
          <DevicesPage />
        </Box>
      </Box>
    </ThemeProvider>
  );
}
