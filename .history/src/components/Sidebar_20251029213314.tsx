import * as React from "react";
import {
  Drawer, Toolbar, Box, List, ListItemButton, ListItemIcon, ListItemText,
  Tooltip, Divider, IconButton
} from "@mui/material";
import DevicesIcon from "@mui/icons-material/Devices";
import HistoryIcon from "@mui/icons-material/History";
import SettingsIcon from "@mui/icons-material/Settings";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export const DRAWER_WIDTH = 240;
export const MINI_WIDTH = 72;

type SidebarProps = {
  collapsed: boolean;           // true = mini (icon-only)
  onToggleCollapse: () => void; // click chevron to toggle
};

export default function Sidebar({ collapsed, onToggleCollapse }: SidebarProps) {
  return (
    <Box
      sx={{
        width: collapsed ? MINI_WIDTH : DRAWER_WIDTH,
        flexShrink: 0,
        display: { xs: "none", md: "block" }, // desktop only
        transition: (t) => t.transitions.create("width", { duration: t.transitions.duration.standard }),
        "& .MuiDrawer-paper": {
          width: collapsed ? MINI_WIDTH : DRAWER_WIDTH,
          boxSizing: "border-box",
          borderRight: "1px solid",
          borderColor: "divider",
          overflowX: "hidden",
          transition: (t) => t.transitions.create("width", { duration: t.transitions.duration.standard }),
        },
      }}
    >
      <Drawer variant="permanent" open>
        <Toolbar
          sx={{
            px: 1,
            justifyContent: collapsed ? "center" : "flex-end",
            minHeight: 64,
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <Tooltip title={collapsed ? "Expand" : "Collapse"}>
            <IconButton onClick={onToggleCollapse} size="small">
              {collapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
            </IconButton>
          </Tooltip>
        </Toolbar>
        <NavList mini={collapsed} />
      </Drawer>
    </Box>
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
          const button = (
            <ListItemButton key={it.label} sx={{ borderRadius: 2, mb: 0.5, px: 1.25 }}>
              <ListItemIcon sx={{ minWidth: 0, mr: mini ? "auto" : 2, justifyContent: "center" }}>
                {it.icon}
              </ListItemIcon>
              {!mini && <ListItemText primary={it.label} />}
            </ListItemButton>
          );
          return mini ? (
            <Tooltip title={it.label} placement="right" key={it.label}>
              {button}
            </Tooltip>
          ) : (
            button
          );
        })}
      </List>
      <Divider sx={{ my: 1 }} />
    </Box>
  );
}
