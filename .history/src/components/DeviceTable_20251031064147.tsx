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
  IconButton,
  Menu,
  MenuItem as MuiMenuItem,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  CircularProgress,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LanIcon from "@mui/icons-material/Lan";
import WifiIcon from "@mui/icons-material/Wifi";
import WifiOffIcon from "@mui/icons-material/WifiOff";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import ReplayIcon from "@mui/icons-material/Replay";
import DeviceDialog, { type DeviceForm } from "./DeviceDialog";
import { useSnackbar } from "./SnackbarProvider";
import {
  type Device,
  getDevices,
  createDevice,
  updateDevice,
  deleteDevice,
  reseedDevices,
} from "../services/mockApi";

/* ---------- Helpers ---------- */
function isValidIPv4(ip: string): boolean {
  const parts = ip.trim().split(".");
  if (parts.length !== 4) return false;
  return parts.every((p) => /^\d{1,3}$/.test(p) && Number(p) >= 0 && Number(p) <= 255);
}

type IpClass = "Private" | "Public" | "CGNAT" | "Invalid";
function classifyIPv4(ip: string): IpClass {
  if (!isValidIPv4(ip)) return "Invalid";
  const [a, b] = ip.split(".").map(Number);
  if (a === 10) return "Private";
  if (a === 172 && b >= 16 && b <= 31) return "Private";
  if (a === 192 && b === 168) return "Private";
  if (a === 100 && b >= 64 && b <= 127) return "CGNAT";
  return "Public";
}

function formatRelative(iso: string) {
  const d = new Date(iso);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
  return d.toLocaleDateString();
}

/* ---------- Chips ---------- */
function StatusChip({ status }: { status: Device["status"] }) {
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

function IpClassChip({ ip }: { ip: string }) {
  const cls = classifyIPv4(ip);
  const colors: Record<IpClass, { fg: string; bg: string }> = {
    Private: { fg: "#4527A0", bg: "rgba(103,58,183,0.14)" },
    Public: { fg: "#6A1B9A", bg: "rgba(156,39,176,0.14)" },
    CGNAT: { fg: "#B26A00", bg: "rgba(244,197,66,0.18)" },
    Invalid: { fg: "#B71C1C", bg: "rgba(231,76,60,0.18)" },
  };
  const { fg, bg } = colors[cls];
  return <Chip size="small" label={cls} sx={{ color: fg, bgcolor: bg, border: "1px solid rgba(0,0,0,0.06)" }} />;
}

/* ---------- Main Component ---------- */
export default function DeviceTable() {
  const theme = useTheme();
  const { showSnackbar } = useSnackbar();

  const [rows, setRows] = React.useState<Device[]>([]);
  const [loading, setLoading] = React.useState(true);

  const [menuAnchor, setMenuAnchor] = React.useState<null | HTMLElement>(null);
  const [menuRow, setMenuRow] = React.useState<Device | null>(null);

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [dialogMode, setDialogMode] = React.useState<"create" | "edit">("create");

  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<Device | null>(null);

  // Load from API
  const load = React.useCallback(async () => {
    setLoading(true);
    const data = await getDevices();
    setRows(data);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  // Handlers
  const handleAddDevice = () => {
    setDialogMode("create");
    setMenuRow(null);
    setDialogOpen(true);
  };

  const handleEditDevice = (row: Device) => {
    setDialogMode("edit");
    setMenuRow(row);
    setDialogOpen(true);
    setMenuAnchor(null);
  };

  const handleDeleteDevice = (row: Device) => {
    setDeleteTarget(row);
    setConfirmOpen(true);
    setMenuAnchor(null);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    await deleteDevice(deleteTarget.id);
    await load();
    setConfirmOpen(false);
    showSnackbar(`Device “${deleteTarget.name}” deleted`, "success");
  };

  const handleDialogSubmit = async (form: DeviceForm) => {
    if (dialogMode === "create") {
      await createDevice({
        name: form.name,
        ipAddress: form.ipAddress,
        status: form.status,
      });
      showSnackbar(`Device “${form.name}” added`, "success");
    } else if (dialogMode === "edit" && menuRow) {
      await updateDevice(menuRow.id, {
        name: form.name,
        ipAddress: form.ipAddress,
        status: form.status,
      });
      showSnackbar(`Device “${form.name}” updated`, "success");
    }
    setDialogOpen(false);
    await load();
  };

  const handleResetDevices = async () => {
    setLoading(true);
    await reseedDevices();
    await load();
    showSnackbar("Restored demo dataset (15 devices)", "info");
  };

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
      {/* Header */}
      <Box sx={{ p: 2.25 }}>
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

          <Stack direction="row" spacing={1}>
            <Button
              variant="text"
              startIcon={<ReplayIcon />}
              onClick={handleResetDevices}
            >
              Reset Devices
            </Button>
            <Button variant="contained" startIcon={<AddIcon />} onClick={handleAddDevice}>
              Add Device
            </Button>
          </Stack>
        </Stack>

        {/* Filters (UI only for now) */}
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems={{ xs: "stretch", sm: "center" }}>
          <TextField
            placeholder="Search by name or IP..."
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
              <MenuItem value="all">All IP Classes</MenuItem>
              <MenuItem value="Private">Private</MenuItem>
              <MenuItem value="Public">Public</MenuItem>
              <MenuItem value="CGNAT">CGNAT</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Box>

      <Divider />

      {/* Table */}
      {loading ? (
        <Box sx={{ py: 6, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <CircularProgress size={28} />
        </Box>
      ) : (
        <TableContainer>
          <Table size="medium" aria-label="devices table">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>IP Address</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>IP Class</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Last Seen</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="right">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <LanIcon sx={{ fontSize: 18, color: theme.palette.primary.main }} />
                      <Typography fontWeight={600}>{row.name}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Typography component="code" sx={{ fontFamily: "monospace" }}>
                      {row.ipAddress}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <IpClassChip ip={row.ipAddress} />
                  </TableCell>
                  <TableCell>
                    <StatusChip status={row.status} />
                  </TableCell>
                  <TableCell sx={{ color: "text.secondary" }}>{formatRelative(row.lastSeenAt)}</TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        setMenuAnchor(e.currentTarget);
                        setMenuRow(row);
                      }}
                      aria-label="row actions"
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Actions Menu */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={() => setMenuAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MuiMenuItem onClick={() => setMenuAnchor(null)}>
          <VisibilityIcon fontSize="small" sx={{ mr: 1 }} /> View Details
        </MuiMenuItem>
        <MuiMenuItem onClick={() => menuRow && handleEditDevice(menuRow)}>
          <EditIcon fontSize="small" sx={{ mr: 1 }} /> Edit Device
        </MuiMenuItem>
        <MuiMenuItem onClick={() => menuRow && handleDeleteDevice(menuRow)} sx={{ color: "error.main" }}>
          <DeleteIcon fontSize="small" sx={{ mr: 1 }} /> Delete
        </MuiMenuItem>
      </Menu>

      {/* Delete Confirmation */}
      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete <strong>{deleteTarget?.name}</strong>?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={confirmDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      <Divider />

      {/* Footer */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems="center"
        justifyContent="space-between"
        sx={{ p: 2 }}
        spacing={1.5}
      >
        <Typography variant="body2" color="text.secondary">
          Showing {rows.length} of {rows.length} devices
        </Typography>
        <Pagination count={3} page={1} color="primary" />
      </Stack>

      {/* Add/Edit Device Dialog */}
      <DeviceDialog
        open={dialogOpen}
        mode={dialogMode}
        initial={
          dialogMode === "edit" && menuRow
            ? { name: menuRow.name, ipAddress: menuRow.ipAddress, status: menuRow.status }
            : undefined
        }
        onCancel={() => setDialogOpen(false)}
        onSubmit={handleDialogSubmit}
      />
    </Paper>
  );
}