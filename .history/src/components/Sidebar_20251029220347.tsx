import * as React from "react";
import {
  Box,
  Paper,
  Toolbar,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  IconButton,
  Divider,
  SwipeableDrawer,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import DevicesIcon from "@mui/icons-material/Devices";
import HistoryIcon from "@mui/icons-material/History";
import SettingsIcon from "@mui/icons-material/Settings";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export const FULL_WIDTH = 240;
export const MINI_WIDTH = 72;

export type NavKey = "devices" | "history" | "settings";

type Props = {
  // Desktop behavior
  collapsed: boolean;                 // true = mini (icon-only)
  onToggleCollapse: () => void;

  // Mobile behavior
  mobileOpen: boolean;                // controls SwipeableDrawer visibility
  onMobileOpen: () => void;
  onMobileClose: () => void;

  // Shared
  appBarHeight: number;
  active: NavKey;
  onSelect: (k: NavKey) => void;
};

export default function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onMobileOpen,
  onMobileClose,
  appBarHeight,
  active,
  onSelect,
}: Props) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  const content = (
    <>
      {/* Local header row + chevron (desktop only) */}
      {isDesktop && (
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
      )}

      <NavList
        mini={isDesktop ? collapsed : false}
        active={active}
        onSelect={(k) => {
          onSelect(k);
          if (!isDesktop) onMobileClose();
        }}
      />
      <Divider sx={{ mt: "auto" }} />
    </>
  );

  // Desktop: plain left column under navbar
  if (isDesktop) {
    const width = collapsed ? MINI_WIDTH : FULL_WIDTH;
    return (
      <Box
        component="aside"
        sx={{
          display: { xs: "none", md: "block" },
          width,
          transition: (t) =>
            t.transitions.create("width", { duration: t.transitions.duration.standard }),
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
          {content}
        </Paper>
      </Box>
    );
  }

  // Mobile: swipeable drawer (full height below navbar)
  return (
    <SwipeableDrawer
      open={mobileOpen}
      onOpen={onMobileOpen}
      onClose={onMobileClose}
      disableDiscovery={false}
      PaperProps={{
        sx: {
          width: FULL_WIDTH,
          top: appBarHeight,
          height: `calc(100% - ${appBarHeight}px)`,
          borderRight: 1,
          borderColor: "divider",
        },
      }}
    >
      {/* No chevron on mobile; always expanded width */}
      <Toolbar sx={{ minHeight: 8 }} /> {/* small spacer */}
      {content}
    </SwipeableDrawer>
  );
}

function NavList({
  mini,
  active,
  onSelect,
}: {
  mini: boolean;
  active: NavKey;
  onSelect: (k: NavKey) => void;
}) {
  const items: { key: NavKey; icon: React.ReactNode; label: string }[] = [
    { key: "devices", icon: <DevicesIcon />, label: "Devices" },
    { key: "history", icon: <HistoryIcon />, label: "History" },
    { key: "settings", icon: <SettingsIcon />, label: "Settings" },
  ];

  return (
    <List sx={{ px: 1, py: 1 }}>
      {items.map((it) => {
        const btn = (
          <ListItemButton
            key={it.key}
            selected={active === it.key}
            onClick={() => onSelect(it.key)}
            sx={{
              borderRadius: 2,
              mb: 0.5,
              px: 1.25,
              "&.Mui-selected": { bgcolor: "action.selected" },
              "&.Mui-selected:hover": { bgcolor: "action.selected" },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: mini ? "auto" : 2,
                justifyContent: "center",
                color: active === it.key ? "primary.main" : "inherit",
              }}
            >
              {it.icon}
            </ListItemIcon>
            {!mini && (
              <ListItemText
                primary={it.label}
                primaryTypographyProps={{
                  color: active === it.key ? "primary" : "inherit",
                  fontWeight: active === it.key ? 600 : 500,
                }}
              />
            )}
          </ListItemButton>
        );
        return mini ? (
          <Tooltip key={it.key} title={it.label} placement="right">
            {btn}
          </Tooltip>
        ) : (
          btn
        );
      })}
    </List>
  );
}
