import { useMemo, useState } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import Navbar from "./components/Navbar";
import DevicesPage from "./pages/DevicesPage";
import { getTheme } from "./theme";


export default function App() {
  const [mode, setMode] = useState<"light" | "dark">(
    (localStorage.getItem("mode") as "light" | "dark") || "light"
  );
  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navbar
        mode={mode}
        onToggleMode={() => {
          const next = mode === "light" ? "dark" : "light";
          setMode(next);
          localStorage.setItem("mode", next);
        }}
      />
      <DevicesPage />
    </ThemeProvider>
  );
}
