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
  IconButton,
  Menu,
  Button,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import WifiIcon from "@mui/icons-material/Wifi";
import WifiOffIcon from "@mui/icons-material/WifiOff";
import LanIcon from "@mui/icons-material/Lan";
import AddIcon from "@mui/icons-material/Add";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";

export default function DeviceTable() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [selected, setSelected] = React.useState<string | null>(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, id: string) => {
    setAnchorEl(event.currentTarget);
    setSelected(id);
  };
  const handleMenuClose = () => setAnchorEl(null);

  const rows = [
    {
      id: "1",
      name: "Core-Router-01",
      ip: "192.168.1.1",
      type: "Router",
      status: "online",
      location: "Data Center A",
      lastSeen: "2 min ago",
    },
    {
      id: "2",
      name: "Switch-Floor-2",
      ip: "192.168.1.10",
      type: "Switch",
      status: "online",
      location: "Floor 2",
      lastSeen: "5 min ago",
    },
    {
      id: "3",
      name: "Firewall-Main",
      ip: "192.168.1.2",
      type: "Firewall",
      status: "online",
      location: "Data Center A",
      lastSeen: "1 min ago",
    },
    {
      id: "4",
      name: "AP-Lobby-01",
      ip: "192.168.1.50",
      type: "Access Point",
      status: "offline",
      location: "Lobby",
      lastSeen: "2 hours ago",
    },
  ];

  return (
    <Box sx={{ width: "100%", py: 3 }}>
      {/* Header with Add Button */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "stretch", sm: "center" }}
        justifyContent="space-between"
        spacing={1.5}
        sx={{ mb: 2 }}
      >
        <Typography variant="h6" fontWeight={700}>
          Device Inventory
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />}>
          Add Device
        </Button>
      </Stack>

      {/* Filters */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.5}
        alignItems="center"
        sx={{ mb: 2 }}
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
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <Select defaultValue="all">
            <MenuItem value="all">All Status</MenuItem>
            <MenuItem value="online">Online</MenuItem>
            <MenuItem value="offline">Offline</MenuItem>
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <Select defaultValue="all">
            <MenuItem value="all">All Types</MenuItem>
            <MenuItem value="Router">Router</MenuItem>
            <MenuItem value="Switch">Switch</MenuItem>
            <MenuItem value="Firewall">Firewall</MenuItem>
            <MenuItem value="Access Point">Access Point</MenuItem>
          </Select>
        </FormControl>
      </Stack>

      {/* Table */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 3,
          overflow: "hidden",
          border: "1px solid #eee",
        }}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Device Name</TableCell>
                <TableCell>IP Address</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Location</TableCell>
                <TableCell>Last Seen</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <LanIcon sx={{ fontSize: 18, color: "#C6A700" }} />
                      <Typography fontWeight={600}>{r.name}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>{r.ip}</TableCell>
                  <TableCell>
                    <Chip label={r.type} size="small" variant="outlined" />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={r.status}
                      size="small"
                      color={r.status === "online" ? "success" : "error"}
                      icon={
                        r.status === "online" ? (
                          <WifiIcon sx={{ fontSize: 16 }} />
                        ) : (
                          <WifiOffIcon sx={{ fontSize: 16 }} />
                        )
                      }
                    />
                  </TableCell>
                  <TableCell>{r.location}</TableCell>
                  <TableCell>{r.lastSeen}</TableCell>
                  <TableCell align="right">
                    <IconButton
                      onClick={(e) => handleMenuOpen(e, r.id)}
                      size="small"
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Actions Menu */}
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleMenuClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
        >
          <MenuItem onClick={handleMenuClose}>
            <VisibilityIcon fontSize="small" sx={{ mr: 1 }} /> View Details
          </MenuItem>
          <MenuItem onClick={handleMenuClose}>
            <EditIcon fontSize="small" sx={{ mr: 1 }} /> Edit Device
          </MenuItem>
          <MenuItem
            onClick={handleMenuClose}
            sx={{ color: "error.main" }}
          >
            <DeleteIcon fontSize="small" sx={{ mr: 1 }} /> Delete
          </MenuItem>
        </Menu>
      </Paper>

      {/* Pagination */}
      <Stack alignItems="flex-end" sx={{ mt: 2 }}>
        <Pagination count={3} page={1} variant="outlined" color="primary" />
      </Stack>
    </Box>
  );
}