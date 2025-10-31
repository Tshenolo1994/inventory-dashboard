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
      {/* ADD THIS WRAPPER DIV */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem' }}>
        <DevicesPage />
      </div>
    </ThemeProvider>
  );
}