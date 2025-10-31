
import { Container, Box, Paper, Typography } from "@mui/material";
import StatsOverview from "../components/StatsOverview";
export default function DevicesPage() {
  return (
    <Container maxWidth="lg">
      <Box>
        <Paper variant="outlined" sx={{ p: 3 }}>
        <StatsOverview />
        </Paper>
      </Box>
    </Container>
  );
}
