import * as React from "react";
import { Box, useTheme } from "@mui/material";
import Navbar, { APPBAR_HEIGHT } from "../components/Navbar";
import Sidebar, { FULL_WIDTH, MINI_WIDTH, NavKey } from "../components/Sidebar";
import { Outlet, useNavigate, useLocation } from "react-router-dom";

export default function Layout() {
  const theme = useTheme();
  const [collapsed, setCollapsed] = React.useState(false);
  const [active, setActive] = React.useState<NavKey>("devices");

  const navigate = useNavigate();
  const location = useLocation();

  // Sync sidebar highlight with the route path
  React.useEffect(() => {
    const path = location.pathname.replace("/", "") as NavKey;
    if (["devices", "history", "settings"].includes(path)) {
      setActive(path);
    }
  }, [location]);

  const handleSelect = (key: NavKey) => {
    setActive(key);
    navigate(`/${key}`);
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        bgcolor: theme.palette.background.default,
      }}
    >
      {/* Top App Bar */}
      <Navbar mode="light" onToggleMode={() => {}} />

      {/* Main Layout */}
      <Box sx={{ display: "flex", flex: 1 }}>
        {/* Sidebar */}
        <Sidebar
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed(!collapsed)}
          appBarHeight={APPBAR_HEIGHT}
          active={active}
          onSelect={handleSelect}
        />

        {/* Routed content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            overflowY: "auto",
            p: { xs: 2, md: 3 },
            transition: "margin-left 0.2s ease",
            ml: { md: collapsed ? `${MINI_WIDTH}px` : `${FULL_WIDTH}px` },
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}