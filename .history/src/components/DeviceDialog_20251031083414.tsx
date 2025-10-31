import * as React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
  MenuItem,
  FormHelperText,
} from "@mui/material";

export type DeviceForm = {
  name: string;
  ipAddress: string;
  status: "online" | "offline";
};

type Props = {
  open: boolean;
  mode: "create" | "edit";
  initial?: DeviceForm;
  onCancel: () => void;
  onSubmit: (form: DeviceForm) => void;
};

export default function DeviceDialog({
  open,
  mode,
  initial,
  onCancel,
  onSubmit,
}: Props) {
  const [form, setForm] = React.useState<DeviceForm>({
    name: "",
    ipAddress: "",
    status: "online",
  });

  const [errors, setErrors] = React.useState<{
    name?: string;
    ipAddress?: string;
  }>({});

  React.useEffect(() => {
    if (initial) setForm(initial);
    else setForm({ name: "", ipAddress: "", status: "online" });
  }, [initial, open]);

  function validate(): boolean {
    const errs: typeof errors = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(form.ipAddress.trim()))
      errs.ipAddress = "Must be a valid IPv4 address";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    onSubmit(form);
  }

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontWeight: 700 }}>
        {mode === "create" ? "Add Device" : "Edit Device"}
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Device Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            error={!!errors.name}
            helperText={errors.name}
            fullWidth
          />

          <TextField
            label="IP Address"
            value={form.ipAddress}
            onChange={(e) => setForm({ ...form, ipAddress: e.target.value })}
            error={!!errors.ipAddress}
            helperText={errors.ipAddress}
            fullWidth
          />

          <TextField
            select
            label="Status"
            value={form.status}
            onChange={(e) =>
              setForm({
                ...form,
                status: e.target.value as "online" | "offline",
              })
            }
            fullWidth
          >
            <MenuItem value="online">Online</MenuItem>
            <MenuItem value="offline">Offline</MenuItem>
          </TextField>

          {mode === "edit" && (
            <FormHelperText sx={{ mt: -1 }}>
              Editing will overwrite this device’s current info.
            </FormHelperText>
          )}
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onCancel}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">
          {mode === "create" ? "Add" : "Save Changes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
