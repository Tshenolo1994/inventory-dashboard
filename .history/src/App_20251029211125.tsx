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

  // Gmail behaviour:
  // - Desktop: mini drawer that expands on hover
  // - Mobile: temporary drawer toggled by hamburger in Navbar
  const [mini, setMini] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* 1) Full-width top navbar */}
      <Navbar
        mode={mode}
        onToggleMode={() => {
          const next = mode === "light" ? "dark" : "light";
          setMode(next);
          localStorage.setItem("mode", next);
        }}
        onOpenMobileNav={() => setMobileOpen(true)}
      />

      {/* 2) Sidebar + main content live BELOW the AppBar */}
      <Box sx={{ display: "flex", width: "100%" }}>
        {/* Sidebar (permanent on md+, temporary on xs-sm) */}
        <Sidebar
          mini={mini}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
          onHoverChange={(expand) => setMini(!expand)} // hover expands (mini=false)
        />

        {/* Main content area adjusts its left margin to sidebar width on desktop */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            minHeight: "calc(100vh - 64px)", // subtract AppBar height
            bgcolor: "background.default",
            px: { xs: 2, md: 3 },
            py: 3,
            ml: { md: mini ? `${MINI_WIDTH}px` : `${DRAWER_WIDTH}px` },
            transition: (t) =>
              t.transitions.create(["margin-left", "padding"], {
                duration: t.transitions.duration.standard,
              }),
          }}
        >
          {/* Push content below the AppBar line in desktop */}
          <Toolbar sx={{ display: { xs: "none", md: "block" } }} />
          <DevicesPage />
        </Box>
      </Box>
    </ThemeProvider>
  );
}
