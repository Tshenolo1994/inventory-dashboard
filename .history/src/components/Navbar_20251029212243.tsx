// src/components/Navbar.tsx
import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Box from "@mui/material/Box";
import MenuIcon from "@mui/icons-material/Menu";
import Brightness4 from "@mui/icons-material/Brightness4";
import Brightness7 from "@mui/icons-material/Brightness7";

type Props = {
  mode: "light" | "dark";
  onToggleMode: () => void;
  onOpenMobileNav: () => void; // ← add this
};

export default function Navbar({ mode, onToggleMode, onOpenMobileNav }: Props) {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: "divider" }}
    >
      <Toolbar>
        {/* Hamburger only on mobile to open the sidebar */}
        <IconButton
          edge="start"
          onClick={onOpenMobileNav}
          sx={{ mr: 1, display: { xs: "inline-flex", md: "none" } }}
          aria-label="open navigation"
        >
          <MenuIcon />
        </IconButton>

        <Typography variant="h6" fontWeight={700}>
          Network Device Inventory
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <IconButton onClick={onToggleMode} aria-label="toggle theme">
          {mode === "dark" ? <Brightness7 /> : <Brightness4 />}
        </IconButton>

        <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ ml: 1 }}>
          <Avatar sx={{ width: 34, height: 34 }}>T</Avatar>
        </IconButton>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
        >
          <MenuItem onClick={() => setAnchorEl(null)}>Profile</MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)}>Settings</MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)} style={{ color: "#d32f2f" }}>
            Sign out
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
