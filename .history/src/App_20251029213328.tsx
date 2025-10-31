import { useMemo, useState } from "react";
import { ThemeProvider, CssBaseline, Box, Toolbar } from "@mui/material";
import Navbar from "./components/Navbar";
import Sidebar, { DRAWER_WIDTH, MINI_WIDTH } from "./components/Sidebar";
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

  // Sidebar expanded by default; collapse only on its own chevron
  const [collapsed, setCollapsed] = useState(false);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navbar
        mode={mode}
        onToggleMode={() => {
          const next = mode === "light" ? "dark" : "light";
          setMode(next);
          localStorage.setItem("mode", next);
        }}
      />

      <Box sx={{ display: "flex", width: "100%" }}>
        <Sidebar
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((c) => !c)}
        />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            minHeight: "calc(100vh - 64px)",
            bgcolor: "background.default",
            px: { xs: 2, md: 3 },
            py: 3,
            ml: { md: collapsed ? `${MINI_WIDTH}px` : `${DRAWER_WIDTH}px` },
            transition: (t) =>
              t.transitions.create(["margin-left", "padding"], {
                duration: t.transitions.duration.standard,
              }),
          }}
        >
          {/* Spacer for aligning below AppBar on desktop */}
          <Toolbar sx={{ display: { xs: "none", md: "block" } }} />
          <DevicesPage />
        </Box>
      </Box>
    </ThemeProvider>
  );
}
