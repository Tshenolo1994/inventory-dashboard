
import { Container, Box, Paper, Typography } from "@mui/material";

export default function DevicesPage() {
  return (
    <Container maxWidth="lg">
       <Box sx={{ width: "100%", py: 3 }}>
      <StatsOverview />
      {/* ↓ The table section will come next */}
    </Box>
    </Container>
  );
}
