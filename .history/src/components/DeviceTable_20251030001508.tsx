import * as React from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Stack,
  MenuItem,
  Select,
  FormControl,
  Pagination,
  Divider,
  useTheme,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LanIcon from "@mui/icons-material/Lan";
import WifiIcon from "@mui/icons-material/Wifi";
import WifiOffIcon from "@mui/icons-material/WifiOff";

type Row = {
  name: string;
  ip: string;
  type: "Router" | "Switch" | "Firewall" | "Access Point";
  status: "online" | "offline";
  location: string;
  lastSeen: string;
};

const ROWS: Row[] = [
  { name: "Core-Router-01", ip: "192.168.1.1",  type: "Router",       status: "online",  location: "Data Center A", lastSeen: "2 min ago" },
  { name: "Switch-Floor-2", ip: "192.168.1.10", type: "Switch",       status: "online",  location: "Floor 2",       lastSeen: "5 min ago" },
  { name: "Firewall-Main",  ip: "192.168.1.2",  type: "Firewall",     status: "online",  location: "Data Center A", lastSeen: "1 min ago" },
  { name: "AP-Lobby-01",    ip: "192.168.1.50", type: "Access Point", status: "offline", location: "Lobby",         lastSeen: "2 hours ago" },
  { name: "Switch-Floor-3", ip: "192.168.1.11", type: "Switch",       status: "online",  location: "Floor 3",       lastSeen: "10 min ago" },
  { name: "Router-Backup",  ip: "192.168.1.3",  type: "Router",       status: "online",  location: "Data Center B", lastSeen: "3 min ago" },
];

function StatusChip({ status }: { status: Row["status"] }) {
  const isOnline = status === "online";
  const icon = isOnline ? <WifiIcon sx={{ fontSize: 16 }} /> : <WifiOffIcon sx={{ fontSize: 16 }} />;
  return (
    <Chip
      size="small"
      icon={icon}
      label={status}
      sx={{
        textTransform: "capitalize",
        color: isOnline ? "#1B5E20" : "#B71C1C",
        bgcolor: isOnline ? "rgba(46, 204, 113, 0.18)" : "rgba(231, 76, 60, 0.18)",
        border: "1px solid rgba(0,0,0,0.06)",
      }}
    />
  );
}

export default function DeviceTable() {
  const theme = useTheme();

  return (
    <Paper
      elevation={0}
      sx={{
        mt: 3,
        borderRadius: 2,
        border: `1px solid ${theme.palette.divider}`,
        boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
        overflow: "hidden",
        bgcolor: "background.paper",
      }}
    >
      {/* Header / Filters */}
      <Box sx={{ p: 2.25 }}>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
          Device Inventory
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          alignItems={{ xs: "stretch", sm: "center" }}
        >
          <TextField
            placeholder="Search devices…"
            size="small"
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />

          <FormControl size="small" sx={{ minWidth: 160 }}>
            <Select defaultValue="all">
              <MenuItem value="all">All Status</MenuItem>
              <MenuItem value="online">Online</MenuItem>
              <MenuItem value="offline">Offline</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 160 }}>
            <Select defaultValue="all">
              <MenuItem value="all">All Types</MenuItem>
              <MenuItem value="Router">Router</MenuItem>
              <MenuItem value="Switch">Switch</MenuItem>
              <MenuItem value="Firewall">Firewall</MenuItem>
              <MenuItem value="Access Point">Access Point</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Box>

      <Divider />

      {/* Table */}
      <TableContainer>
        <Table size="medium" aria-label="devices table">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Device Name</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>IP Address</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Type</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Location</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Last Seen</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Last Seen</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {ROWS.map((row) => (
              <TableRow key={row.name} hover>
                <TableCell>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <LanIcon sx={{ fontSize: 18, color: theme.palette.primary.main }} />
                    <Typography fontWeight={600}>{row.name}</Typography>
                  </Stack>
                </TableCell>
                <TableCell>
                  <Typography component="code" sx={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>
                    {row.ip}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip size="small" label={row.type} variant="outlined" />
                </TableCell>
                <TableCell>
                  <StatusChip status={row.status} />
                </TableCell>
                <TableCell>{row.location}</TableCell>
                <TableCell sx={{ color: "text.secondary" }}>{row.lastSeen}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

 
      <Divider />
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems="center"
        justifyContent="space-between"
        sx={{ p: 2 }}
        spacing={1.5}
      >
        <Typography variant="body2" color="text.secondary">
          Showing 1 to {ROWS.length} of {ROWS.length} devices
        </Typography>
        <Pagination count={3} page={1} color="primary" />
      </Stack>
    </Paper>
  );
}