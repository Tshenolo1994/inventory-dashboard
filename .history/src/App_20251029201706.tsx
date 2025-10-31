import { useMemo, useState } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import Navbar from "./components/Navbar";
import DevicesPage from "./pages/DevicesPage";
import { getTheme } from "./theme";
import "./App.css";
import "./styles.scss"; // ok if empty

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
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem' }}>
        <DevicesPage />
      </div>
    </ThemeProvider>
  );
}
