import * as React from "react";
import { Paper, Typography, useTheme, Stack, Box } from "@mui/material";
import DeviceHubIcon from "@mui/icons-material/DeviceHub";
import WifiIcon from "@mui/icons-material/Wifi";
import WifiOffIcon from "@mui/icons-material/WifiOff";
import LanIcon from "@mui/icons-material/Lan";
import { getDevices, type Device } from "../services/mockApi";
import { useSnackbar } from "./SnackbarProvider";

/** RFC1918 private ranges + optional CGNAT if you later want it */
function isPrivateIPv4(ip: string): boolean {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) return false;
  const [a, b] = parts;

  // 10.0.0.0/8
  if (a === 10) return true;
  // 172.16.0.0/12
  if (a === 172 && b >= 16 && b <= 31) return true;
  // 192.168.0.0/16
  if (a === 192 && b === 168) return true;

  return false;
}

export default function StatsOverview() {
  const theme = useTheme();
  const { showSnackbar } = useSnackbar();

  const [devices, setDevices] = React.useState<Device[] | null>(null);

  React.useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await getDevices();
        if (mounted) setDevices(data);
      } catch {
        showSnackbar("Failed to load device stats", "error");
        if (mounted) setDevices([]);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [showSnackbar]);

  const total = devices?.length ?? 0;
  const online = devices?.filter((d) => d.status === "online").length ?? 0;
  const offline = devices?.filter((d) => d.status === "offline").length ?? 0;
  const privateCount =
    devices?.filter((d) => isPrivateIPv4(d.ipAddress)).length ?? 0;

  // Keep your original card visuals — only values are dynamic now
  const stats = [
    {
      label: "Total Devices",
      value: String(total),
      icon: <DeviceHubIcon fontSize="medium" />,
      color: theme.palette.primary.main,
      sub: total ? "" : "", // keep subtle; you can put a trend later if you want
      subColor: theme.palette.success.main,
    },
    {
      label: "Online",
      value: String(online),
      icon: <WifiIcon fontSize="medium" />,
      color: theme.palette.success.main,
      sub: "",
      subColor: theme.palette.text.secondary,
    },
    {
      label: "Offline",
      value: String(offline),
      icon: <WifiOffIcon fontSize="medium" />,
      color: theme.palette.error.main,
      sub: "",
      subColor: theme.palette.text.secondary,
    },
    {
      label: "Private IPs",
      value: String(privateCount),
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
        flexWrap: "wrap",
      }}
    >
      <Box sx={{ display: "flex", gap: 2, width: "100%" }}>
        {stats.map((item) => (
          <Paper
            key={item.label}
            elevation={0}
            sx={{
              flex: "1 1 240px",
              minWidth: 220,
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
                  {/* While loading (devices === null), show a dash */}
                  {devices === null ? "—" : item.value}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ lineHeight: 1.2 }}
                >
                  {item.label}
                </Typography>

                {item.sub ? (
                  <Typography
                    variant="caption"
                    sx={{ color: item.subColor, mt: 0.5, display: "block" }}
                  >
                    {item.sub}
                  </Typography>
                ) : null}
              </Box>
            </Stack>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}