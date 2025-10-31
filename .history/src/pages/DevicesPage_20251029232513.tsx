
import { Container, Box, Paper, Typography } from "@mui/material";
import StatsOverview from "../components/StatsOverview";
export default function DevicesPage() {
  return (

      <Box>
        <Paper variant="outlined" sx={{ p: 3 }}>
        <StatsOverview />
        </Paper>
      </Box>
    </Container>
  );
}
