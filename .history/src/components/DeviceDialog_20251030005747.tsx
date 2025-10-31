import * as React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
} from "@mui/material";

export type DeviceStatus = "online" | "offline";

export type DeviceForm = {
  id?: string;              // present when editing
  name: string;
  ipAddress: string;
  status: DeviceStatus;
};

type Props = {
  open: boolean;
  mode: "create" | "edit";
  initial?: Partial<DeviceForm>;
  onCancel: () => void;
  onSubmit: (values: DeviceForm) => void; // lastSeenAt will be added by the service later
};

// Basic IPv4 dotted-quad check
const isValidIPv4 = (ip: string) => {
  const parts = ip.trim().split(".");
  if (parts.length !== 4) return false;
  return parts.every((p) => /^\d{1,3}$/.test(p) && +p >= 0 && +p <= 255);
};

export default function DeviceDialog({
  open,
  mode,
  initial,
  onCancel,
  onSubmit,
}: Props) {
  const [name, setName] = React.useState(initial?.name ?? "");
  const [ipAddress, setIpAddress] = React.useState(initial?.ipAddress ?? "");
  const [status, setStatus] = React.useState<DeviceStatus>(
    (initial?.status as DeviceStatus) ?? "online"
  );

  const [nameErr, setNameErr] = React.useState<string | null>(null);
  const [ipErr, setIpErr] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!open) return;
    setName(initial?.name ?? "");
    setIpAddress(initial?.ipAddress ?? "");
    setStatus((initial?.status as DeviceStatus) ?? "online");
    setNameErr(null);
    setIpErr(null);
  }, [open, initial]);

  const handleSubmit = () => {
    let ok = true;

    if (!name.trim()) {
      setNameErr("Name is required.");
      ok = false;
    } else setNameErr(null);

    if (!ipAddress.trim()) {
      setIpErr("IP address is required.");
      ok = false;
    } else if (!isValidIPv4(ipAddress)) {
      setIpErr("Must be a valid IPv4 (e.g., 192.168.0.10).");
      ok = false;
    } else setIpErr(null);

    if (!ok) return;

    onSubmit({
      id: initial?.id,
      name: name.trim(),
      ipAddress: ipAddress.trim(),
      status,
    });
  };

  return (
    <Dialog open={open} onClose={onCancel} fullWidth maxWidth="sm">
      <DialogTitle>{mode === "create" ? "Add Device" : "Edit Device"}</DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2} sx={{ mt: 0.5 }}>
          <TextField
            label="Device Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={!!nameErr}
            helperText={nameErr ?? " "}
            autoFocus
            fullWidth
          />

          <TextField
            label="IP Address (IPv4)"
            value={ipAddress}
            onChange={(e) => setIpAddress(e.target.value)}
            error={!!ipErr}
            helperText={ipErr ?? " "}
            placeholder="e.g., 192.168.1.10"
            fullWidth
            inputProps={{ inputMode: "numeric" }}
          />

          <FormControl fullWidth>
            <InputLabel id="status-label">Status</InputLabel>
            <Select
              labelId="status-label"
              value={status}
              label="Status"
              onChange={(e: SelectChangeEvent) =>
                setStatus(e.target.value as DeviceStatus)
              }
            >
              <MenuItem value="online">Online</MenuItem>
              <MenuItem value="offline">Offline</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button variant="outlined" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="contained" onClick={handleSubmit}>
          {mode === "create" ? "Add Device" : "Save Changes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}