<Box
  sx={{
    display: "flex",
    gap: 2,
    width: "100%",
    flexWrap: "wrap",          // allow wrap
  }}
>
  {stats.map((item) => (
    <Paper
      key={item.label}
      elevation={0}
      sx={{
        flex: "1 1 240px",      // grow, shrink, preferred min width
        minWidth: 220,          // guardrail so content doesn’t crush
        p: 2.25,
        borderRadius: 2,
        bgcolor: "background.paper",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        border: (t) => `1px solid ${t.palette.divider}`,
        transition: "transform 120ms ease, box-shadow 120ms ease",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: "0 6px 18px rgba(0,0,0,0.10)",
        },
        "@media (prefers-reduced-motion: reduce)": {
          transition: "none",
          "&:hover": { transform: "none", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
        },
      }}
    >
      {/* ...inner Stack as you have... */}
    </Paper>
  ))}
</Box>
