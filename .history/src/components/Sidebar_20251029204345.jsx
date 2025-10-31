import * as React from "react";
import {
  Drawer,
  Toolbar,
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Divider,
} from "@mui/material";
import DevicesIcon from "@mui/icons-material/Devices";
import HistoryIcon from "@mui/icons-material/History";
import SettingsIcon from "@mui/icons-material/Settings";

export const DRAWER_WIDTH = 240;
export const MINI_WIDTH = 72;

type SidebarProps = {
  openMini: boolean;              // desktop: mini vs expanded width
  mobileOpen: boolean;            // mobile: temporary drawer visibility
  onCloseMobile: () => void;      // mobile: close handler
  onHoverChange?: (open: boolean) => void; // optional: expand on hover
};

export default function Sidebar({
  openMini,
  mobileOpen,
  onCloseMobile,
  onHoverChange,
}: SidebarProps) {
  // Desktop "permanent" mini-variant
  const desktop = (
    <Box
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseLeave={() => onHoverChange?.(false)}
      sx={{
        width: openMini ? MINI_WIDTH : DRAWER_WIDTH,
        flexShrink: 0,
        transition: (t) =>
          t.transitions.create("width", {
            duration: t.transitions.duration.standard,
          }),
        "& .MuiDrawer-paper": {
          width: openMini ? MINI_WIDTH : DRAWER_WIDTH,
          boxSizing: "border-box",
          borderRight: "1px solid",
          borderColor: "divider",
          overflowX: "hidden",
          transition: (t) =>
            t.transitions.create("width", {
              duration: t.transitions.duration.standard,
            }),
        },
        display: { xs: "none", md: "block" },
      }}
    >
      <Drawer variant="permanent" open>
        <Toolbar /> {/* keeps content below the AppBar */}
        <NavList mini={openMini} />
      </Drawer>
    </Box>
  );

  // Mobile temporary drawer
  const mobile = (
    <Drawer
      variant="temporary"
      open={mobileOpen}
      onClose={onCloseMobile}
      ModalProps={{ keepMounted: true }}
      sx={{
        display: { xs: "block", md: "none" },
        "& .MuiDrawer-paper": { boxSizing: "border-box", width: DRAWER_WIDTH },
      }}
    >
      <Toolbar />
      <NavList mini={false} />
    </Drawer>
  );

  return (
    <>
      {mobile}
      {desktop}
    </>
  );
}

function NavList({ mini }: { mini: boolean }) {
  const items = [
    { icon: <DevicesIcon />, label: "Devices" },
    { icon: <HistoryIcon />, label: "History" },
    { icon: <SettingsIcon />, label: "Settings" },
  ];

  return (
    <Box sx={{ py: 1 }}>
      <List sx={{ px: 1 }}>
        {items.map((it) => {
          const btn = (
            <ListItemButton
              key={it.label}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                px: 1.25,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: mini ? "auto" : 2,
                  justifyContent: "center",
                }}
              >
                {it.icon}
              </ListItemIcon>
              {!mini && <ListItemText primary={it.label} />}
            </ListItemButton>
          );

          return mini ? (
            <Tooltip title={it.label} placement="right" key={it.label}>
              {btn}
            </Tooltip>
          ) : (
            btn
          );
        })}
      </List>

      <Divider sx={{ my: 1 }} />
    </Box>
  );
}
