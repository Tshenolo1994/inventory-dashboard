import * as React from "react";
import { Box, Paper, Toolbar, List, ListItemButton, ListItemIcon, ListItemText, Tooltip, IconButton, Divider } from "@mui/material";
import DevicesIcon from "@mui/icons-material/Devices";
import HistoryIcon from "@mui/icons-material/History";
import SettingsIcon from "@mui/icons-material/Settings";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export const FULL_WIDTH = 240;
export const MINI_WIDTH = 72;

type Props = {
  collapsed: boolean;            // true = mini (icon-only)
  onToggleCollapse: () => void;  // click to toggle
  appBarHeight: number;          // to fill remaining height
};

export default function Sidebar({ collapsed, onToggleCollapse, appBarHeight }: Props) {
  const width = collapsed ? MINI_WIDTH : FULL_WIDTH;

  return (
    <Box
      component="aside"
      sx={{
        display: { xs: "none", md: "block" }, // desktop only
        width,
        transition: (t) => t.transitions.create("width", { duration: t.transitions.duration.standard }),
      }}
    >
      <Paper
        elevation={0}
        sx={{
          height: `calc(100vh - ${appBarHeight}px)`,
          borderRight: 1,
          borderColor: "divider",
          overflow: "hidden",
        }}
      >
        {/* local header row inside the sidebar */}
        <Toolbar
          disableGutters
          sx={{
            px: 1,
            minHeight: 56,
            borderBottom: 1,
            borderColor: "divider",
            justifyContent: collapsed ? "center" : "flex-end",
          }}
        >
          <Tooltip title={collapsed ? "Expand" : "Collapse"}>
            <IconButton onClick={onToggleCollapse} size="small">
              {collapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
            </IconButton>
          </Tooltip>
        </Toolbar>

        <List sx={{ px: 1, py: 1 }}>
          {[
            { icon: <DevicesIcon />, label: "Devices" },
            { icon: <HistoryIcon />, label: "History" },
            { icon: <SettingsIcon />, label: "Settings" },
          ].map((it) => {
            const item = (
              <ListItemButton key={it.label} sx={{ borderRadius: 2, mb: 0.5, px: 1.25 }}>
                <ListItemIcon sx={{ minWidth: 0, mr: collapsed ? "auto" : 2, justifyContent: "center" }}>
                  {it.icon}
                </ListItemIcon>
                {!collapsed && <ListItemText primary={it.label} />}
              </ListItemButton>
            );
            return collapsed ? (
              <Tooltip key={it.label} title={it.label} placement="right">
                {item}
              </Tooltip>
            ) : (
              item
            );
          })}
        </List>

        <Divider sx={{ mt: "auto" }} />
      </Paper>
    </Box>
  );
}
