
import { Container, Box, Paper, Typography } from "@mui/material";
import StatsOverview from "../components/StatsOverview";
export default function DevicesPage() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 3 }}>
        <Paper variant="outlined" sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={700}>Devices</Typography>
          <Typography variant="body2" color="text.secondary">
            Dashboard placeholder. We’ll add stats, filters, and the table next.
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
}
