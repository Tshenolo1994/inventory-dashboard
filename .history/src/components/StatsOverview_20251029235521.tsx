import React from "react";
import {
  Grid,
  Paper,
  Typography,
  useTheme,
  Stack,
  Box,
} from "@mui/material";
import DeviceHubIcon from "@mui/icons-material/DeviceHub";
import WifiIcon from "@mui/icons-material/Wifi";
import WifiOffIcon from "@mui/icons-material/WifiOff";
import LanIcon from "@mui/icons-material/Lan";

export default function StatsOverview() {
  const theme = useTheme();

  const stats = [
    {
      label: "Total Devices",
      value: "248",
      icon: <DeviceHubIcon fontSize="medium" />,
      color: theme.palette.primary.main,
      sub: "+12% from last month",
      subColor: theme.palette.success.main,
    },
    {
      label: "Online",
      value: "186",
      icon: <WifiIcon fontSize="medium" />,
      color: theme.palette.success.main,
      sub: "75% availability",
      subColor: theme.palette.text.secondary,
    },
    {
      label: "Offline",
      value: "42",
      icon: <WifiOffIcon fontSize="medium" />,
      color: theme.palette.error.main,
      sub: "17% offline",
      subColor: theme.palette.text.secondary,
    },
    {
      label: "Private IPs",
      value: "20",
      icon: <LanIcon fontSize="medium" />,
      color: theme.palette.primary.dark,
      sub: "in RFC1918 ranges",
      subColor: theme.palette.text.secondary,
    },
  ];

  return (
    <Box
    sx={{
      display: "flex",
      gap: 2,
      width: "100%",
      flexWrap: "wrap",          // allow wrap
    }}
  >
      <Typography
        variant="h6"
        fontWeight={700}
        color="text.primary"
        sx={{ mb: 2.5 }}
      >
        Device Overview
      </Typography>

      {/* Changed: Remove Grid's responsive breakpoints, use flex: 1 */}
      <Box sx={{ display: 'flex', gap: 2, width: '100%' }}>
        {stats.map((item) => (
          <Paper
            key={item.label}
            elevation={0}
            sx={{
                flex: "1 1 240px",      // grow, shrink, preferred min width
                minWidth: 220,   // THIS IS THE KEY - makes each card take equal width
              p: 2.25,
              borderRadius: 2,
              bgcolor: "background.paper",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              border: `1px solid ${theme.palette.divider}`,
              transition: "transform 120ms ease, box-shadow 120ms ease",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: "0 6px 18px rgba(0,0,0,0.10)",
              },
            }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 1.5,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: item.color,
                  backgroundColor: `${item.color}22`,
                  border: `1px solid ${theme.palette.divider}`,
                }}
              >
                {item.icon}
              </Box>

              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="h4"
                  color="text.primary"
                  fontWeight={700}
                  sx={{ lineHeight: 1.1, fontSize: { xs: 24, md: 28 } }}
                >
                  {item.value}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ lineHeight: 1.2 }}
                >
                  {item.label}
                </Typography>

                <Typography
                  variant="caption"
                  sx={{ color: item.subColor, mt: 0.5, display: "block" }}
                >
                  {item.sub}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}