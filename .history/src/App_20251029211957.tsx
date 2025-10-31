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

  // ✅ Expanded by default; collapse only on click
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* Full-width top navbar */}
      <Navbar
        mode={mode}
        onToggleMode={() => {
          const next = mode === "light" ? "dark" : "light";
          setMode(next);
          localStorage.setItem("mode", next);
        }}
        onOpenMobileNav={() => setMobileOpen(true)}
      />

      {/* Sidebar below the AppBar + main content */}
      <Box sx={{ display: "flex", width: "100%" }}>
        <Sidebar
          collapsed={collapsed}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
          onToggleCollapse={() => setCollapsed((c) => !c)}
        />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            minHeight: "calc(100vh - 64px)", // subtract AppBar height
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
          {/* Spacer to align below AppBar on desktop */}
          <Toolbar sx={{ display: { xs: "none", md: "block" } }} />
          <DevicesPage />
        </Box>
      </Box>
    </ThemeProvider>
  );
}
