import React from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  useTheme,
  Stack,
  IconButton,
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
      value: "12",
      icon: <DeviceHubIcon fontSize="large" />,
      color: theme.palette.primary.main,
    },
    {
      label: "Online",
      value: "9",
      icon: <WifiIcon fontSize="large" />,
      color: theme.palette.success.main,
    },
    {
      label: "Offline",
      value: "3",
      icon: <WifiOffIcon fontSize="large" />,
      color: theme.palette.error.main,
    },
    {
      label: "Private IPs",
      value: "7",
      icon: <LanIcon fontSize="large" />,
      color: theme.palette.primary.dark,
    },
  ];

  return (
    <Box sx={{ width: "100%", py: 3 }}>
      <Typography
        variant="h5"
        fontWeight={700}
        color="text.primary"
        sx={{ mb: 3 }}
      >
        Dashboard Overview
      </Typography>

      <Grid container spacing={3}>
        {stats.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.label}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                bgcolor: theme.palette.background.paper,
                boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
                transition: "all 0.2s ease",
                "&:hover": {
                  transform: "scale(1.02)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
                },
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2}>
                <IconButton
                  disableRipple
                  sx={{
                    backgroundColor: `${item.color}1A`,
                    color: item.color,
                    p: 1.5,
                    borderRadius: 2,
                  }}
                >
                  {item.icon}
                </IconButton>

                <Box>
                  <Typography
                    variant="h4"
                    fontWeight={700}
                    color="text.primary"
                    lineHeight={1.2}
                  >
                    {item.value}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                  >
                    {item.label}
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
