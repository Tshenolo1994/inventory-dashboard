import { useMemo, useState } from "react";
import { ThemeProvider, CssBaseline, Box } from "@mui/material";
import Navbar, { APPBAR_HEIGHT } from "./components/Navbar";
import Sidebar, { FULL_WIDTH, MINI_WIDTH, type NavKey } from "./components/Sidebar";
import DevicesPage from "./pages/DevicesPage";
import { getTheme } from "./theme";
import SnackbarProvider from "./components/SnackbarProvider"; // <- NEW SnackbarProvider
import "./index.css";
import "./App.css";
import "./styles.scss";

export default function App() {
  const [mode, setMode] = useState<"light" | "dark">(
    (localStorage.getItem("mode") as "light" | "dark") || "light"
  );
  const theme = useMemo(() => getTheme(mode), [mode]);

  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState<NavKey>("devices");

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* SnackbarProvider wraps the app */}
      <SnackbarProvider>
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
            appBarHeight={APPBAR_HEIGHT}
            active={active}
            onSelect={setActive}
          />

          <Box
            component="main"
            sx={{
              flexGrow: 1,
              minHeight: `calc(100vh - ${APPBAR_HEIGHT}px)`,
              bgcolor: "background.default",
              px: { xs: 2, md: 3 },
              py: 3,
              ml: { md: collapsed ? `${MINI_WIDTH}px` : `${FULL_WIDTH}px` },
              transition: (t) =>
                t.transitions.create(["margin-left", "padding"], {
                  duration: t.transitions.duration.standard,
                }),
            }}
          >
            <DevicesPage />
          </Box>
        </Box>
      </SnackbarProvider>
    </ThemeProvider>
  );
}
