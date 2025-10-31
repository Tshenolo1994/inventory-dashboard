import * as React from "react";
import { Snackbar, Alert } from "@mui/material";

type Severity = "success" | "info" | "warning" | "error";

type SnackbarContextValue = {
  showSnackbar: (message: string, severity?: Severity) => void;
};

const SnackbarContext = React.createContext(
  null as unknown as SnackbarContextValue
);

export function useSnackbar() {
  return React.useContext(SnackbarContext);
}

export default function SnackbarProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const [message, setMessage] = React.useState("");
  const [severity, setSeverity] = React.useState<Severity>("info");
  const [autoHide, setAutoHide] = React.useState(3000);

  function showSnackbar(msg: string, sev: Severity = "info", ms = 3000) {
    setMessage(msg);
    setSeverity(sev);
    setAutoHide(ms);
    setOpen(true);
  }

  const value: SnackbarContextValue = { showSnackbar };

  return (
    <SnackbarContext.Provider value={value}>
      {children}

      <Snackbar
        open={open}
        autoHideDuration={autoHide}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setOpen(false)}
          severity={severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {message}
        </Alert>
      </Snackbar>
    </SnackbarContext.Provider>
  );
}
